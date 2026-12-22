import { createHash } from 'crypto';
import { outputLimit } from '../constants/modelPricing';
import { currentUserId } from './requestContext';
import Anthropic from '@anthropic-ai/sdk';
import { chargeForClaudeCall } from './generationCostService';
import { applyStructuredPIIFilter } from '../safety/piiFilterStructured';
import { takeOutPersonal } from '../safety/personalInfo';
import { applyContextualPIIFilter } from '../safety/piiFilterContextual';
import { assertLocksAvailable } from './lockService';

// Every metered Claude call first checks that the account still has Locks, so a route that forgot its own check cannot run for free past the limit.
async function gateLocks(userId: string | undefined): Promise<void> {
  if (userId) await assertLocksAvailable(userId);
}

// Applied here, centrally, rather than left to each route to remember to
// call - a route that forgot this (as /math-help, /diagnostics and every
// knowledge-map-v2 grading route previously did) sent a student's raw
// free-text answer straight to Anthropic with no filtering at all. Every
// text call in this app goes through callClaudeJSON/callClaudeJSONWithImages
// below, so filtering there covers every current AND future call site with
// nothing left for a route to opt into or forget. /compile is the one
// exception worth naming: it already runs both filters itself (plus a
// harmful-content filter this function doesn't apply) before calling the
// separate processNotes() below, so filtering again here would just be a
// harmless no-op on text that's already clean - not a reason to skip
// filtering everywhere else.
function sanitizeForClaude(text: string): string {
  return applyContextualPIIFilter(applyStructuredPIIFilter(text));
}

// One voice for every piece of generated copy a learner can see. Keeping
// this at the shared model boundary means a new lesson, simulation or
// assistant route cannot quietly fall back to generic AI prose just because
// its author forgot to repeat the style rules in one local prompt.
const USER_FACING_VOICE = `

GLOBAL USER-FACING VOICE — apply this to every string the learner/player will see, while preserving the requested JSON schema, factual constraints, labels and machine-only fields.
- Write to the person using the product, never to the developer who wrote the request and never about "the user", "the student", "the prompt", "the input" or "the response".
- Sound like a thoughtful human teacher, coach, analyst or editor who cares whether the person genuinely understands. Be warm, candid and specific without becoming sentimental, theatrical or over-familiar.
- Do not echo or paraphrase the request before answering. Do not say "as requested", "based on your prompt", "I generated", "the AI", "great question", "I'd be happy to help", or other assistant boilerplate.
- Prefer concrete, natural sentences and contractions over templated headings, corporate language, vague praise and stock transitions. Say what matters first.
- Address the learner as "you" only when it feels natural. In simulations, stay inside the world and speak in the role the interface establishes; do not mention models, prompts, schemas or simulation machinery.
- Praise only when it is earned and name what was good. When something is wrong or risky, say so kindly and plainly, then give a useful next step.
- Explanations should feel written for many real learners, not as a private reply to whoever commissioned the feature. Never refer to product-development instructions or the conversation that created the content.
- Do not make factual, marking or safety language less precise in pursuit of warmth. Human means clear, attentive and honest, not wordier.`;

function withUserFacingVoice(systemPrompt: string): string {
  return systemPrompt.includes('GLOBAL USER-FACING VOICE') ? systemPrompt : systemPrompt + USER_FACING_VOICE;
}

const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY;

if (!CLAUDE_API_KEY) {
  // Fail loudly at startup rather than silently at request time.
  console.error(
    'CLAUDE_API_KEY is not set. Create a .env from .env.example and put a ' +
      'freshly-generated key there (never in code or chat).'
  );
}

// timeout/maxRetries both override real SDK defaults, not just
// documentation - checked directly against the installed package
// (node_modules/@anthropic-ai/sdk/core.js): the SDK defaults to a 600
// SECOND (10 minute) per-attempt timeout and its OWN internal
// maxRetries:2, neither of which this codebase had ever overridden.
// That's two full retry layers stacked on top of each other - the SDK's
// own (silent: it never reaches withTransientRetry's console.warn below,
// so none of this ever showed up in logs) exponential-backoff retries,
// THEN this file's own deliberate 3-retry wrapper on whatever the SDK
// eventually gives up and throws. A single stalled/slow attempt could
// legitimately sit for up to 10 minutes before even failing over once -
// real reported symptom: grading an immediate recall "taking forever",
// which persisted even after ruling out a cold Render backend, exactly
// what an occasional slow/stalled Anthropic-side response looks like
// under a 10-minute default. maxRetries:0 here doesn't remove retries,
// it removes the DUPLICATE, invisible layer - withTransientRetry already
// retries the same class of transient errors deliberately and visibly.
// 30s is generous for what these calls actually are (a streamed
// response starts producing tokens almost immediately; the timeout is
// how long a single attempt can go with no response starting at all,
// not how long a large generation is allowed to take once streaming).
const anthropic = new Anthropic({
  apiKey: CLAUDE_API_KEY,
  timeout: 30_000,
  maxRetries: 0,
});

// One model per task, not one model for everything. Centralized here so a
// future model swap is a one-line change, not a search-and-replace across
// the codebase.
// The only thing LastMind uses AI for is marking a practice paper ("paper-mark"). Every way into the model goes through a function below, and each one
// checks its label first, so nothing else (an old page, a hand-made request, a route that was left behind) can reach the model or spend a student's allowance.
const AI_ALLOWED = new Set(['paper-mark']);
export class AiOffError extends Error { constructor(reason: string) { super(`AI is switched off for "${reason}": it is only used for marking papers`); this.name = 'AiOffError'; } }
export function assertAiAllowed(reason?: string): void { if (!reason || !AI_ALLOWED.has(reason)) throw new AiOffError(reason || 'unlabeled'); }

export const MODELS = {
  // Compile — everyday note restructuring, high volume.
  compile: process.env.CLAUDE_MODEL || 'claude-sonnet-5',
  // Dependency chain generation + its fact-check pass — rare (generated
  // once per concept+qualification+examBoard, then cached and reused
  // across every student who hits that same tier), but high-leverage: a
  // wrong chain silently corrupts every diagnosis built on top of it.
  // factCheck stays on Opus unconditionally regardless of which
  // generation model drafted the chain — it's the actual quality gate
  // (it can rewrite the whole graph via corrected_graph), so cost savings
  // on the draft never come at the expense of the final result. See
  // chainService.ts's isUniversityLevel for how chainGeneration vs
  // chainGenerationSimple is chosen.
  chainGeneration: 'claude-opus-4-8',
  chainGenerationSimple: process.env.CLAUDE_MODEL || 'claude-sonnet-5',
  factCheck: 'claude-opus-4-8',
  // The diagnostic tree itself — corrections, contrastive cues, the
  // nuanced pedagogical judgment calls.
  diagnosticTree: process.env.CLAUDE_MODEL || 'claude-sonnet-5',
  // Simple, high-volume, low-stakes calls — a single retrieval question,
  // the careless-slip micro-probe. Runs on every diagnostic event, so
  // savings here compound across the whole user base.
  simpleQuestion: 'claude-haiku-5-5',
  // General chat with LastMind (Cortex): a conversation, not a structured
  // generation, so it runs on the small fast model.
  chat: 'claude-haiku-5-5',
} as const;

const TUTOR_SYSTEM_PROMPT =
  "You are a thoughtful tutor helping someone turn their own notes into clear, structured revision material. Preserve their meaning, make difficult ideas easier to follow, and write for the learner who will revise from the finished page.";

const FALLBACK_MESSAGE = 'There was an issue processing your notes. Please try again.';

/**
 * Sends already-filtered text to Claude and returns its response.
 * `safeText` must already have passed through both PII filters and the
 * harmful-content filter before it reaches this function — this module
 * does not re-check that; the route handler is responsible for ordering.
 */
export async function processNotes(safeText: string, userId: string): Promise<string> {
  assertAiAllowed(undefined);                // nothing calls this any more
  await gateLocks(userId);
  try {
    const response = await anthropic.messages.create({
      model: MODELS.compile,
      max_tokens: 1024,
      system: withUserFacingVoice(TUTOR_SYSTEM_PROMPT),
      // This call is a raw SDK call rather than going through
      // makeMessageRequest below, so it doesn't get that function's own
      // NO_THINKING handling for free - needs the same explicit
      // opt-out here, or MODELS.compile resolving to a sonnet-5/opus-5
      // variant silently runs with adaptive thinking on, billed as output
      // tokens on top of this call's own max_tokens.
      ...NO_THINKING,
      messages: [
        {
          role: 'user',
          content: safeText,
        },
      ],
    });
    // Same raw-SDK-call reasoning as the thinking opt-out above - this
    // doesn't go through callClaudeJSON, so it doesn't get metered for
    // free either; charged explicitly here instead.
    await chargeForClaudeCall(userId, MODELS.compile, response.usage as ClaudeCallUsage, 'compile-notes');

    const textBlock = response.content.find((block) => block.type === 'text');
    if (textBlock && textBlock.type === 'text') {
      return textBlock.text;
    }

    return FALLBACK_MESSAGE;
  } catch (err) {
    console.error('Claude API request failed:', err);
    return FALLBACK_MESSAGE;
  }
}

function isTemperatureDeprecatedError(err: unknown): boolean {
  const message = err && typeof err === 'object' && 'message' in err ? String((err as { message: unknown }).message) : '';
  return message.includes('temperature') && message.includes('deprecated');
}

// A transient Anthropic-side failure (rate limited, momentarily overloaded,
// a network blip, a request that simply timed out) used to propagate
// straight up through every caller with zero retries — one blip on ANY
// grading/generation call anywhere in the app (encoding lessons,
// diagnostics, verification, chain generation, Cortex...) killed the whole
// request outright, surfacing to the student as an opaque "could not
// process this answer" dead end with no way to just try again. A student
// working through a multi-step lesson makes many sequential Claude calls
// in one sitting, so even a low per-call failure rate compounds into
// hitting this often. Retried here, not per-caller, so every one of them
// gets this for free.
function isTransientClaudeError(err: unknown): boolean {
  if (err instanceof Anthropic.APIConnectionError) return true; // includes APIConnectionTimeoutError
  if (err instanceof Anthropic.RateLimitError) return true; // 429
  if (err instanceof Anthropic.InternalServerError) return true; // 500+
  // Anthropic's "overloaded_error" (HTTP 529) has no dedicated SDK class at
  // this SDK version (0.32.1) — it surfaces as a generic APIError with
  // status 529, so check status directly rather than the specific classes
  // above for anything else in the 5xx/429 range.
  if (err instanceof Anthropic.APIError && typeof err.status === 'number' && (err.status === 429 || err.status >= 500)) return true;
  return false;
}

const TRANSIENT_RETRY_DELAYS_MS = [500, 1500, 4000];

async function withTransientRetry<T>(fn: () => Promise<T>, signal?: AbortSignal): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (signal?.aborted) throw err; // the caller gave up: never spend another call on it
      if (!isTransientClaudeError(err) || attempt >= TRANSIENT_RETRY_DELAYS_MS.length) throw err;
      const delay = TRANSIENT_RETRY_DELAYS_MS[attempt];
      console.warn(`Claude API call hit a transient error — retrying in ${delay}ms (attempt ${attempt + 1}/${TRANSIENT_RETRY_DELAYS_MS.length}).`, err);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

/**
 * Generic call for anything expecting a strict JSON response (chain
 * generation, fact-checking, diagnostic tree steps). Unlike processNotes,
 * this does NOT swallow errors into a fallback string — a caller building
 * a dependency chain needs to know a real failure happened, not silently
 * receive fallback text formatted as if it were valid JSON.
 *
 * On a "temperature is deprecated for this model" error, automatically
 * retries once WITHOUT temperature, rather than trying to predict ahead of
 * time which models will reject it. Predicting via model-name pattern
 * matching turned out fragile in practice — it depends on correctly
 * guessing every current and future naming variant Anthropic might use,
 * including whatever a deployment's CLAUDE_MODEL env var happens to be
 * set to, which this code has no visibility into. Reacting to the actual
 * error Anthropic returns works regardless of the model or naming scheme
 * involved, now or in the future.
 */
// Prompt caching lives only under the beta.promptCaching namespace at this
// SDK version (0.32.1) — cache_control isn't typed on the plain
// anthropic.messages.create() here (that only happened in later SDK
// releases, once caching went GA). Its cache_control shape is also older:
// {type: 'ephemeral'} only, no ttl variant — every cache write here uses
// the fixed ~5 minute default TTL, not the 1h option newer SDKs expose.
// response.content/.stop_reason/.usage.{input,output}_tokens are the same
// shape as the plain endpoint's Message, so callers below don't need to
// know or care which path served a given call.
// claude-sonnet-5 and claude-opus-5 run ADAPTIVE THINKING BY DEFAULT when
// the `thinking` param is simply omitted — a behavior change from every
// prior model (Opus 4.8/4.7, Sonnet 4.6, ...), which ran with no thinking
// unless explicitly requested. Every call in this codebase is a rule-driven
// structured-JSON task (chain generation, lesson generation, answer
// checking) that doesn't need extended reasoning — but with thinking on
// and no explicit budget, the model can spend the ENTIRE max_tokens
// allowance on internal thinking and return zero actual output
// (stop_reason: max_tokens, content: [thinking], no text block at all).
// Explicitly disabling it here is what actually fixes that, not a bigger
// max_tokens — a bigger budget just gives it more room to think instead of
// answering. Sent on every call, whatever the model, so a model swap can never
// turn thinking back on.
const NO_THINKING = { thinking: { type: 'disabled' as const } };

// Haiku 5.5 does not take sampling settings at all.
function modelTakesNoTemperature(model: string): boolean {
  return model.startsWith('claude-haiku-5-5');
}

// The runtime Message.usage object always carries these fields (confirmed
// against the SDK's own .d.ts) regardless of which of makeMessageRequest's
// two branches (plain vs promptCaching) produced it - but TypeScript infers
// the function's return type as a union of both branches' own Message
// types, and the cache fields aren't present on every member of that
// union, so `response.usage` itself can't be typed precisely without this.
// Defined here (not imported from the SDK) so generationCostService.ts
// doesn't need its own Anthropic import just to type this one value.
export interface ClaudeCallUsage {
  input_tokens: number;
  output_tokens: number;
  cache_creation_input_tokens?: number | null;
  cache_read_input_tokens?: number | null;
}

// Prompts this server has sent in the last five minutes, which is how long the cache keeps one. The first use in a while is sent plainly, so a
// one-off call never pays to write something nobody reads; a second use within five minutes writes it, and later ones read it.
const CACHE_MS = 5 * 60 * 1000;
const lastUsed = new Map<string, number>();
export function usedRecently(model: string, prompt: string, now = Date.now()): boolean {
  const key = model + ':' + createHash('sha256').update(prompt).digest('base64');
  const before = lastUsed.get(key);
  if (lastUsed.size > 500) for (const [k, at] of lastUsed) if (now - at > CACHE_MS) lastUsed.delete(k);
  lastUsed.set(key, now);
  return before !== undefined && now - before < CACHE_MS;
}

async function makeMessageRequest(
  model: string,
  systemPrompt: string,
  content: string | Array<Anthropic.Messages.TextBlockParam | Anthropic.Messages.ImageBlockParam>,
  maxTokens: number | undefined,
  temperature: number | undefined,
  includeTemperature: boolean,
  cacheSystemPrompt: boolean,
  signal?: AbortSignal
) {
  systemPrompt = withUserFacingVoice(systemPrompt);
  const params = {
    model,
    max_tokens: outputLimit(model, maxTokens ?? 2048),
    ...(includeTemperature && !modelTakesNoTemperature(model) ? { temperature } : {}),
    ...NO_THINKING,
    messages: [{ role: 'user' as const, content }],
  };
  // Writing to the cache costs 25% more than plain input and reading it back costs a tenth, so a prompt is marked when its caller says it is
  // worth it, or when the same prompt has been used in the last few minutes (see usedRecently). A marker on a prompt below the model's minimum
  // does nothing.
  // Streamed rather than a single blocking request, even though nothing
  // here consumes the incremental events — .stream().finalMessage() waits
  // for the same complete Message this used to get from .create(), but
  // over a connection that sends data continuously instead of one that
  // sits silent until the entire (possibly tens-of-thousands-of-tokens)
  // response is ready. A large max_tokens on a non-streaming call risks
  // exactly that silent wait tripping either the SDK's own long-request
  // guard or a platform-level idle-connection timeout (this runs on
  // Render) — streaming sidesteps both, which is what actually makes a
  // generous max_tokens (see callers like cortexService.ts) safe to use.
  const repeated = usedRecently(model, systemPrompt);
  if (cacheSystemPrompt || repeated) {
    return anthropic.beta.promptCaching.messages
      .stream({
        ...params,
        system: [{ type: 'text', text: systemPrompt, cache_control: { type: 'ephemeral' } }],
      }, signal ? { signal } : undefined)
      .finalMessage();
  }
  return anthropic.messages.stream({ ...params, system: systemPrompt }, signal ? { signal } : undefined).finalMessage();
}

async function sendWithTemperatureRetry(
  model: string,
  systemPrompt: string,
  content: string | Array<Anthropic.Messages.TextBlockParam | Anthropic.Messages.ImageBlockParam>,
  maxTokens: number | undefined,
  temperature: number | undefined,
  cacheSystemPrompt = false,
  signal?: AbortSignal
): Promise<{ text: string; usage: ClaudeCallUsage }> {
  let response;
  try {
    response = await withTransientRetry(() => makeMessageRequest(model, systemPrompt, content, maxTokens, temperature, true, cacheSystemPrompt, signal), signal);
  } catch (err) {
    if (signal?.aborted || !isTemperatureDeprecatedError(err)) throw err;
    console.warn(`Claude call to "${model}" rejected temperature — retrying without it.`);
    response = await withTransientRetry(() => makeMessageRequest(model, systemPrompt, content, maxTokens, temperature, false, cacheSystemPrompt, signal), signal);
  }

  const textBlock = response.content.find((block) => block.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    // Bare "no text content" alone isn't enough to diagnose which of several
    // very different causes this was (ran out of max_tokens before any text
    // block started, a refusal, an empty content array) — stop_reason and
    // the actual block types are the only things that tell them apart, and
    // there's no way to get them again after the fact, so log them now.
    throw new Error(
      `Claude response contained no text content (model=${model}, stop_reason=${response.stop_reason}, ` +
        `blocks=[${response.content.map((b) => b.type).join(', ')}], output_tokens=${response.usage?.output_tokens})`
    );
  }
  return { text: textBlock.text, usage: response.usage as ClaudeCallUsage };
}

export async function callClaudeJSON(params: {
  model: string;
  systemPrompt: string;
  userContent: string;
  maxTokens?: number;
  temperature?: number;
  // Opt-in ephemeral cache_control (1h TTL) on the system prompt — only
  // worth setting for large, FIXED prompts reused verbatim across many
  // calls (e.g. chain generation, encoding lesson batch generation). See
  // makeMessageRequest's comment for why this isn't just always-on.
  cacheSystemPrompt?: boolean;
  // Meters this call against the given user's real Locks balance, priced
  // off this exact call's own response.usage (see generationCostService.ts)
  // - omit entirely for a call that's already covered by some other
  // pre-flight lock spend (the two /start routes' own flat charge) or that
  // genuinely shouldn't be metered. This is the ONLY thing that actually
  // turns metering on for a given call site - everything else about this
  // function is unchanged either way.
  userId?: string;
  // Short, stable label for the lock_transactions ledger (e.g.
  // 'knowledge-map-v2-node-lesson') - optional so existing call sites
  // don't all need updating at once, but every call site worth
  // distinguishing later should set one. Falls back to 'unlabeled' rather
  // than silently omitting the reason column.
  meteredReason?: string;
}): Promise<string> {
  assertAiAllowed(params.meteredReason);
  await gateLocks(params.userId ?? currentUserId());
  const { text, usage } = await sendWithTemperatureRetry(params.model, params.systemPrompt, sanitizeForClaude(params.userContent), params.maxTokens, params.temperature, params.cacheSystemPrompt);
  // Every AI call is charged to a student's Locks: the explicit userId if the
  // call site passed one, otherwise whoever's request this call is serving.
  const chargeUserId = params.userId ?? currentUserId();
  if (chargeUserId) {
    // Deliberately not awaited into the request's critical path beyond
    // this point being reached — see chargeForClaudeCall's own comment on
    // why it never throws, but it IS awaited (not fire-and-forget) so a
    // charge is never silently skipped by the process exiting before it
    // lands.
    await chargeForClaudeCall(chargeUserId, params.model, usage, params.meteredReason || 'unlabeled');
  }
  return text;
}

// A chat about one piece of text (the Notes page's side panel): the same page is sent with every question, so the page and the conversation so far
// are marked cacheable and only the newest question is new. Haiku 5.5 only caches a prefix of at least 512 tokens (Anthropic's per-model minimum),
// so a short page in a short chat is simply not cached and costs what it always did; a long page, or a chat that has built up, reads the repeated
// part at a tenth of the price. The marker is harmless below the minimum, and the charge follows the real usage (cache reads and writes included).
export function buildCachedChatParams(params: {
  model: string;
  systemPrompt: string;
  pageContext: string;
  messages: { role: 'user' | 'assistant'; content: string }[];
  maxTokens?: number;
  temperature?: number;
}) {
  const turns = params.messages.map((m) => ({ role: m.role, text: sanitizeForClaude(m.content) })).filter((m) => m.text.trim());
  while (turns.length && turns[0].role !== 'user') turns.shift();          // a conversation has to open with the student
  const last = turns.length - 1;
  const messages = turns.map((m, i) => ({
    role: m.role,
    // The breakpoint sits on the last message before the newest question, so the next turn can reuse everything up to there. Once the
    // history is full (four messages) the oldest drops off each turn, so nothing up to there would match and it is not marked.
    content: [{ type: 'text' as const, text: m.text, ...(i === last - 1 && last > 0 && turns.length < 5 ? { cache_control: { type: 'ephemeral' as const } } : {}) }],
  }));
  return {
    model: params.model,
    max_tokens: outputLimit(params.model, params.maxTokens ?? 1024),
    ...(params.temperature != null && !modelTakesNoTemperature(params.model) ? { temperature: params.temperature } : {}),
    ...NO_THINKING,
    system: [
      { type: 'text' as const, text: withUserFacingVoice(params.systemPrompt) },
      { type: 'text' as const, text: sanitizeForClaude(params.pageContext), cache_control: { type: 'ephemeral' as const } },
    ],
    messages,
  };
}

// The maths tutor's chat. Its instructions are sent exactly as written (constants/tutorPrompt.ts): the app-wide warm voice is deliberately not
// added, because the tutor is meant to be demanding. The fixed rules and specification come first with the cache marker; what changes goes after.
// A file the student has shared with the home chat, already checked (routes/tutor.ts cleanFiles).
export type TutorFile = { name: string; kind: 'image'; media: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif'; data: string }
  | { name: string; kind: 'pdf'; data: string } | { name: string; kind: 'text'; text: string };
function fileBlocks(f: TutorFile): any[] {
  if (f.kind === 'image') return [{ type: 'text', text: `Picture: ${f.name}` }, { type: 'image', source: { type: 'base64', media_type: f.media, data: f.data } }];
  if (f.kind === 'pdf') return [{ type: 'document', title: f.name, source: { type: 'base64', media_type: 'application/pdf', data: f.data } }];
  return [{ type: 'text', text: `File: ${f.name}\n----\n${f.text}\n----` }];
}

export async function callClaudeTutor(params: {
  model: string;
  system: { type: 'text'; text: string; cache_control?: { type: 'ephemeral' } }[];
  messages: { role: 'user' | 'assistant'; content: string }[];
  maxTokens: number;
  userId: string;
  meteredReason: string;
  // true while the conversation only grows: once its oldest messages are being dropped each turn, the start of it never matches again
  cacheHistory?: boolean;
  // sent in front of the newest message exactly as it is: it has been through the personal-information filter already
  context?: string;
  // pictures (PNG, base64) of what the student wrote with the pen, each with a line saying where it is: sent with the newest message only
  images?: { label: string; data: string }[];
  // files the student has shared (pictures, PDFs, text): put at the start of the conversation and cached there, so each later turn reads them cheaply
  files?: TutorFile[];
}): Promise<string> {
  assertAiAllowed(params.meteredReason);
  await gateLocks(params.userId);
  // the tutor's own filter: it knows a phone number from working, and the student is told what was taken out (safety/personalInfo.ts)
  const turns = params.messages.map((m) => ({ role: m.role, content: m.role === 'user' ? takeOutPersonal(m.content).text : m.content })).filter((m) => m.content.trim());
  while (turns.length && turns[0].role !== 'user') turns.shift();          // a conversation has to open with the student
  if (params.context && turns.length) turns[turns.length - 1].content = `${params.context}\n\n${turns[turns.length - 1].content}`;
  const shared = (params.files || []).flatMap(fileBlocks);
  if (shared.length) {
    shared.unshift({ type: 'text', text: 'Files I have shared with you in this conversation (still attached; I can take them off at any time):' });
    shared[shared.length - 1].cache_control = { type: 'ephemeral' };
  }
  // everything up to the message before the newest one is the same next turn (not with files: the files take that cache mark instead)
  const mark = params.cacheHistory && !shared.length ? turns.length - 2 : -1, newest = turns.length - 1;
  const pictures = (params.images || []).flatMap((p) => [
    { type: 'text' as const, text: p.label },
    { type: 'image' as const, source: { type: 'base64' as const, media_type: 'image/png' as const, data: p.data } },
  ]);
  const messages: any[] = turns.map((m, i) => {
    if (i !== mark && !(i === newest && pictures.length) && !(i === 0 && shared.length)) return m;
    const content: any[] = [{ type: 'text', text: m.content, ...(i === mark ? { cache_control: { type: 'ephemeral' } } : {}) }];
    if (i === 0 && shared.length) content.unshift(...shared);
    if (i === newest && pictures.length) content.push(...pictures);
    return { role: m.role, content };
  });
  const response: any = await withTransientRetry(() => anthropic.beta.promptCaching.messages.create({
    model: params.model, max_tokens: outputLimit(params.model, params.maxTokens), system: params.system, messages,
    // without this, the model thinks first: billed as output, and able to use up max_tokens before the answer is finished
    ...NO_THINKING,
  }));
  await chargeForClaudeCall(params.userId, params.model, response.usage as ClaudeCallUsage, params.meteredReason);
  const textBlock = response.content.find((block: any) => block.type === 'text');
  if (!textBlock || !textBlock.text) throw new Error(`Claude response contained no text content (model=${params.model}, stop_reason=${response.stop_reason})`);
  return textBlock.text;
}

export async function callClaudeChatCached(params: {
  model: string;
  systemPrompt: string;
  pageContext: string;
  messages: { role: 'user' | 'assistant'; content: string }[];
  maxTokens?: number;
  temperature?: number;
  userId: string;
  meteredReason: string;
}): Promise<string> {
  assertAiAllowed(params.meteredReason);
  await gateLocks(params.userId);
  let response;
  const send = (withTemperature: boolean) => withTransientRetry(() => anthropic.beta.promptCaching.messages
    .stream(buildCachedChatParams({ ...params, temperature: withTemperature ? params.temperature : undefined }) as any)
    .finalMessage());
  try {
    response = await send(true);
  } catch (err) {
    if (!isTemperatureDeprecatedError(err)) throw err;
    console.warn(`Claude call to "${params.model}" rejected temperature - retrying without it.`);
    response = await send(false);
  }
  const textBlock = response.content.find((block: any) => block.type === 'text') as any;
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error(`Claude response contained no text content (model=${params.model}, stop_reason=${response.stop_reason}, output_tokens=${response.usage?.output_tokens})`);
  }
  await chargeForClaudeCall(params.userId, params.model, response.usage as ClaudeCallUsage, params.meteredReason);
  return textBlock.text;
}

// Same call as callClaudeJSON, but charges NOTHING itself - for a call site
// that makes several attempts at one deliverable (e.g. derivationGenericGenerate's
// up-to-3-try loop) and wants to charge once, for the accumulated real usage,
// ONLY if a usable result actually comes out the other end. Real, reported
// problem this exists to fix: a student was being charged Locks for every
// failed attempt even when all of them failed and nothing was ever
// delivered - a paid-for API cost with literally nothing to show for it.
// The caller is responsible for calling chargeForClaudeCall itself (summing
// usage across every attempt actually made) once it knows the outcome.
export async function callClaudeJSONUnmetered(params: {
  model: string;
  systemPrompt: string;
  userContent: string;
  maxTokens?: number;
  temperature?: number;
  cacheSystemPrompt?: boolean;
  // Aborting stops the request to Claude (and any retry of it), so generation nobody is waiting for stops costing money.
  signal?: AbortSignal;
}): Promise<{ text: string; usage: ClaudeCallUsage }> {
  assertAiAllowed(undefined);   // unmetered calls are not allowed at all
  return sendWithTemperatureRetry(params.model, params.systemPrompt, sanitizeForClaude(params.userContent), params.maxTokens, params.temperature, params.cacheSystemPrompt, params.signal);
}

// Same call and same Locks charge as callClaudeJSON, but also hands back the usage so the caller can keep a
// dollar budget (LastMind Create's hard testing cap). Thinking stays off for the models that default to it
// (see NO_THINKING) - every call here is a structured JSON task.
export async function callClaudeJSONWithUsage(params: {
  model: string;
  systemPrompt: string;
  userContent: string;
  maxTokens?: number;
  temperature?: number;
  cacheSystemPrompt?: boolean;
  userId?: string;
  meteredReason?: string;
}): Promise<{ text: string; usage: ClaudeCallUsage }> {
  assertAiAllowed(params.meteredReason);
  await gateLocks(params.userId ?? currentUserId());
  const { text, usage } = await sendWithTemperatureRetry(params.model, params.systemPrompt, sanitizeForClaude(params.userContent), params.maxTokens, params.temperature, params.cacheSystemPrompt);
  const chargeUserId = params.userId ?? currentUserId();
  if (chargeUserId) await chargeForClaudeCall(chargeUserId, params.model, usage, params.meteredReason || 'unlabeled');
  return { text, usage };
}

export interface ClaudeFileInput {
  kind: 'image' | 'document';
  mediaType: string;   // an image type, or application/pdf for a document
  base64Data: string;
  label: string;
}

/**
 * Like callClaudeJSONWithImages, but a file can also be a PDF (sent to Claude as a document block).
 */
export async function callClaudeJSONWithFiles(params: {
  model: string;
  systemPrompt: string;
  userText: string;
  files: ClaudeFileInput[];
  maxTokens?: number;
  temperature?: number;
  userId?: string;
  meteredReason?: string;
}): Promise<string> {
  assertAiAllowed(params.meteredReason);
  await gateLocks(params.userId ?? currentUserId());
  const content: any[] = [{ type: 'text', text: sanitizeForClaude(params.userText) }];
  for (const f of params.files) {
    content.push({ type: 'text', text: f.label });
    content.push({ type: f.kind, source: { type: 'base64', media_type: f.mediaType, data: f.base64Data } });
  }
  const { text, usage } = await sendWithTemperatureRetry(params.model, params.systemPrompt, content, params.maxTokens, params.temperature);
  const chargeUserId = params.userId ?? currentUserId();
  if (chargeUserId) await chargeForClaudeCall(chargeUserId, params.model, usage, params.meteredReason || 'unlabeled');
  return text;
}

export interface ClaudeImageInput {
  mediaType: 'image/png' | 'image/jpeg' | 'image/gif' | 'image/webp';
  base64Data: string;
  label: string; // e.g. "Candidate 1: <title>" — precedes the image so Claude can refer back to it by index reliably
}

/**
 * Same as callClaudeJSON, but for calls that need to show Claude one or
 * more images alongside the text (e.g. picking the best diagram candidate).
 * Kept as a separate function rather than an optional param on
 * callClaudeJSON so the common text-only path stays simple.
 */
export async function callClaudeJSONWithImages(params: {
  model: string;
  systemPrompt: string;
  userText: string;
  images: ClaudeImageInput[];
  maxTokens?: number;
  temperature?: number;
  // Same metering opt-in as callClaudeJSON's own userId param.
  userId?: string;
  // Same ledger label as callClaudeJSON's own meteredReason.
  meteredReason?: string;
}): Promise<string> {
  assertAiAllowed(params.meteredReason);
  await gateLocks(params.userId ?? currentUserId());
  const content: Array<Anthropic.Messages.TextBlockParam | Anthropic.Messages.ImageBlockParam> = [{ type: 'text', text: sanitizeForClaude(params.userText) }];
  for (const image of params.images) {
    content.push({ type: 'text', text: image.label });
    content.push({
      type: 'image',
      source: { type: 'base64', media_type: image.mediaType, data: image.base64Data },
    });
  }
  const { text, usage } = await sendWithTemperatureRetry(params.model, params.systemPrompt, content, params.maxTokens, params.temperature);
  const imageChargeUserId = params.userId ?? currentUserId();
  if (imageChargeUserId) {
    await chargeForClaudeCall(imageChargeUserId, params.model, usage, params.meteredReason || 'unlabeled');
  }
  return text;
}
