// Real per-million-token USD pricing, fetched live from claude.com/pricing
// (2026-09-08) - the source of truth for the usage-based Locks charge on
// every metered Claude call (see generationCostService.ts). Update here if
// pricing changes; nothing else needs touching. Cache write/read multipliers
// follow Anthropic's standard ratios (1.25x base input to write, 0.1x base
// input to read) - not independently fetched per model, since none of this
// app's cache_control calls have had their exact cache-tier price quoted
// separately from the live pricing page.
export interface ModelPricing {
  input: number; // $ per 1M input tokens
  output: number; // $ per 1M output tokens
  cacheWrite: number; // $ per 1M tokens written to the prompt cache
  cacheRead: number; // $ per 1M tokens read from the prompt cache
}

function withCacheTiers(input: number, output: number): ModelPricing {
  return { input, output, cacheWrite: input * 1.25, cacheRead: input * 0.1 };
}

// Keyed by BASE model name - resolveModelPricing below matches a
// dated/pinned snapshot (e.g. "claude-sonnet-5-20260115") back to its base
// the same way claudeClient.ts's own modelThinksByDefault does, so a
// CLAUDE_MODEL override doesn't silently price as "unknown model".
export const MODEL_PRICING_PER_MTOK: Record<string, ModelPricing> = {
  'claude-sonnet-5': withCacheTiers(2, 10),
  'claude-haiku-5-5': withCacheTiers(0.1, 0.5),
  'claude-haiku-4-5-20251001': withCacheTiers(1, 5),
  'claude-haiku-4-5': withCacheTiers(1, 5),
  'claude-opus-4-8': withCacheTiers(5, 25),
};

// A conservative fallback for any model string that doesn't match a known
// base (should never happen in practice, but a metering system silently
// charging $0 for an unrecognised model is a worse failure than slightly
// over-charging against the most expensive tier this app actually uses).
const FALLBACK_PRICING = MODEL_PRICING_PER_MTOK['claude-opus-4-8'];

// Haiku 5.5 charges five times as much for a whole request once its prompt passes 100,000 tokens (a very large upload).
const LONG_PROMPT_TOKENS = 100_000;
const LONG_PROMPT_PRICING: Record<string, ModelPricing> = { 'claude-haiku-5-5': withCacheTiers(0.5, 2.5) };

// Haiku 5.5 counts about 30% more tokens for the same text than the limits across the app were set for, so it is given that much more room
// to finish. Only what is actually written is charged.
export function outputLimit(model: string, maxTokens: number): number {
  return model.startsWith('claude-haiku-5-5') ? Math.ceil(maxTokens * 1.35) : maxTokens;
}

export function resolveModelPricing(model: string, promptTokens = 0): ModelPricing {
  if (promptTokens > LONG_PROMPT_TOKENS) {
    const long = Object.keys(LONG_PROMPT_PRICING).find((b) => model === b || model.startsWith(`${b}-`));
    if (long) return LONG_PROMPT_PRICING[long];
  }
  const exact = MODEL_PRICING_PER_MTOK[model];
  if (exact) return exact;
  const base = Object.keys(MODEL_PRICING_PER_MTOK).find((b) => model.startsWith(`${b}-`));
  return base ? MODEL_PRICING_PER_MTOK[base] : FALLBACK_PRICING;
}

// The exchange rate itself: 1 Lock = $0.0001 (1/100th of a cent) of real
// Claude API cost. This is the app's ONE real economy - constants/locks.ts's
// flat per-lesson costs and its monthly allotment are both derived FROM
// this rate (see that file's own comment), not a second, independently
// calibrated number.
export const USD_PER_LOCK = 0.0001;
