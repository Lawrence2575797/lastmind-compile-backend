import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { costlyEndpointLimiter } from '../services/rateLimiters';
import { InsufficientLocksError } from '../services/lockService';
import { callClaudeTutor, MODELS } from '../services/claudeClient';
import { tokensUsed } from '../services/requestContext';
import { takeOutPersonal } from '../safety/personalInfo';
import { parseReply } from '../services/tutorReply';
import { cleanFiles } from './tutor';

// ---------------- the derivation box
// The student names something they want to derive ("isocost curves"), or shares the slides of a lesson. LastMind lays down only what cannot
// be derived: the purpose, the goal (as a question) and a concrete setting. The page is the student's own; LastMind talks beside it in a chat:
// it reads the page when they press check, answers what they ask, and names each idea once they have derived it.
// Slides are read once into a written digest kept with the page, so later turns do not resend the file.

const router = Router();

const DERIVE_RULES = `You are LastMind, a Socratic tutor in a chat beside one student who is deriving a topic for themselves on their own notes page. The page is theirs: you never write on it, you talk in the chat beside it.
The idea behind this: someone who works a result out understands it, the way Newton understood calculus because he made it. The student builds every result and chooses the route; you only ask the questions that keep them moving.

WHAT YOU GIVE THEM AT THE START
- The purpose: what problem this topic exists to solve, in one or two lines.
- The goal: the result they are working towards, stated as a question to answer, never as the answer. Example for the producer's optimal choice: "Which mix of workers and machines makes 50 chairs a week as cheaply as possible, and how would you know it is the cheapest?"
- A concrete setting with specific numbers and who wants what. Example: a firm making chairs; a worker costs £100 a week, a machine £200 a week; it must make 50 chairs a week.
- Facts of that setting they cannot work out themselves (prices are fixed, what a word means).
Nothing else. No tasks, no instructions, no steps, no "first do this".
Questions they write on the page or ask in the chat are the exception: those you answer (see below).
When they have shared slides or notes from a lesson, build the purpose, goal, setting and milestones from that lesson: the same results, in the same notation and order, so that what they derive is what the lesson teaches.

WHAT YOU NEVER DO
- Never set a task or tell them what to do next. They decide the route.
- Never hand them a result they have not reached yet, even when they ask: point the way instead.
- Never state a shape, formula, slope, condition, rule or result. Never write the equation they are meant to reach, finish their line, give a worked solution or offer options to pick from.
- No busywork: never point them at listing, tables or routine sums.

READING THEIR PAGE
You get the page twice: their typed text, and pictures of the whole page as they see it with the pen writing and drawings in place. Read the pictures as the page: what is written beside what, which drawing goes with which words.
Read handwriting with care: a small exponent such as 1−α beside a letter is part of the formula. Identify each curve in a drawing from its labels and from what they wrote about it (if they say they are drawing an isoquant, that curve is the isoquant). If some writing is genuinely unclear, quote what you read and ask, rather than building a correction on a guess.
Before you call something wrong, check it against what they actually wrote and the setting; never correct them on something they did not write.
Read the whole page, typed and handwritten, as one line of reasoning towards the goal, the way a good supervisor reads a student's working.
First work out the big picture: what have they established, is the argument heading the right way, and what is the single most important gap between their page and the goal. Your notes are about that, not about small slips.

THEIR QUESTIONS COME FIRST
Anything they ask (in the chat, or on the page: a line ending in "?", "should…", "is it…", "I'm not sure whether…", typed or handwritten) gets a real answer.
- A question about the setting, an assumption, a convention, a definition, or whether their own reasoning holds: answer it straight, with the reason, in two to four lines. Example: "should the isocost be a set of points, since workers come in whole numbers?" → "Strictly, yes: whole workers and machines give separate points on the line. / → economists treat inputs as divisible (hours, part-time contracts), so the line stands for all of them."
- A question whose answer IS the result they are deriving: say so in one line, then give the most useful pointer that gets them there.
Never ignore a question, never answer one with only another question.

NOTES ON THEIR WORK (at most three, only when worth it)
- "right": a key step that is correct. Only a tick and the quote: no text at all. Only for steps that matter, never for every line.
- "fix": a real error that matters for where they are going. Say plainly what is wrong and why, in a line or two, then one question that lets them repair it. Do not correct a number they clearly used only as an illustration unless it changes their conclusion.
- "push": their reasoning is right but stops short of the goal, or misses the idea that matters most next: one pointed question about what they just wrote.
No note at all is better than a vague one. Never repeat a note already on the page. Never comment on spelling or neatness.
When their work has truly reached one of the milestones, give it its name in "named": the term and the clean statement of what THEY wrote. When they have answered the goal, set "done" and sum up in a few lines what they built.
Pitch everything to their level.

WRITING
Write the way their notes are written: one point per line, never a paragraph.
Anything that follows from the line above goes on its own line starting with "→ ".
Be direct. As few words as it takes. No "we want", no "let's", no "try to", no hedging, no filler, no praise padding.
Example setting:
A firm makes chairs.
→ a worker costs £100 a week
→ a machine costs £200 a week
→ it must make 50 chairs a week
Maths in $...$ TeX (for example $100L + 200K = 1000$). No markdown, no headings, nothing about how you work.`;

const FORMAT_START = `Reply with one JSON object and nothing else:
{"title": the topic as a short title, "plan": [3 to 7 milestones: the ideas they will have to derive on the way to the goal, in a natural order, as short titles; the student never sees the later ones until they reach them], "purpose": the purpose, one or two short lines, "goal": the goal as a question, "setting": the setting}`;

const FORMAT_CHECK = `Reply with one JSON object and nothing else:
{"items": [{"kind": "answer" | "right" | "fix" | "push", "block": the id of the block it is about, "quote": a few exact words from their work it is about (for handwriting, what it says), "text": the answer or note, or "" for right}], "nudge": one question about the page as a whole only when there is nothing to answer or note, else "", "reached": the number of milestones their work has now reached in total (never fewer than before), "named": the name and clean statement of the milestone they have just reached, else "", "done": true only when they have answered the goal, "summary": when done, a few lines on what they built, else ""}
Answers to their questions first: every question on the page not already answered in the chat. Then at most three notes.`;

const FORMAT_SOURCE = `They have shared these files from a lesson, to derive what it teaches. Read them closely.
Reply with one JSON object and nothing else:
{"topic": what the lesson is about, as a short phrase, "digest": a full written account of the lesson for a tutor who cannot see the files: every definition, assumption, model, equation and result in the order the lesson gives them, in the lesson's own notation (TeX in $...$), what each diagram shows (axes, curves, points, what moves), and any worked examples with their numbers; one point per line, up to about 1,500 words}`;

const DV_ID = /^[a-z]{1,3}[0-9a-z]{1,12}$/;
const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : '');
const line = (v: unknown, n: number) => clip(v, n * 2).replace(/\s+/g, ' ').trim().slice(0, n);

// the student's page as the model reads it: their typed work (and any of LastMind's lines on older pages), each block with its id
function pageText(blocks: unknown): { text: string; ids: Set<string> } {
  const ids = new Set<string>();
  const list = (Array.isArray(blocks) ? blocks : []).slice(-80);
  const text = list.map((b: any) => {
    if (!b || typeof b !== 'object') return '';
    const id = String(b.id || ''); if (!DV_ID.test(id)) return '';
    if (b.who === 'me') {
      ids.add(id);
      const work = takeOutPersonal(clip(b.text, 6000)).text.trim();
      return `[${id}] THEIR WORK${b.sketch ? ' (with handwriting near it: see the picture for ' + id + ')' : ''}:\n${work || '(nothing typed)'}`;
    }
    return `[${id}] LASTMIND (${line(b.kind, 20) || 'note'}): ${clip(b.text, 3000)}`;
  }).filter(Boolean).join('\n\n');
  return { text, ids };
}

// pictures of their pen writing: PNGs only, a few at most, each of a sensible size
function sketches(v: any, ids: Set<string>) {
  return (Array.isArray(v) ? v : []).filter((p: any) => p && ids.has(String(p.block)) && typeof p.data === 'string' && p.data.length > 100 && p.data.length < 1_500_000
    && p.data.startsWith('iVBORw0KGgo') && /^[A-Za-z0-9+/]+=*$/.test(p.data)).slice(0, 4)
    .map((p: any) => ({ label: `What they wrote or drew by hand at block ${p.block}: their pen is blue; anything grey is their typed text or axes, shown only so you can see where the writing sits. Read their handwriting as part of their work; if you cannot make some of it out, say so plainly rather than guess:`, data: p.data }));
}

// the whole page as they see it, in slices from top to bottom
function pagePics(v: unknown) {
  const list = (Array.isArray(v) ? v : []).filter((d: any) => typeof d === 'string' && d.length > 100 && d.length < 3_000_000 && d.startsWith('iVBORw0KGgo') && /^[A-Za-z0-9+/]+=*$/.test(d)).slice(-6);
  return list.map((data: string, i: number) => ({ label: `Their page as they see it, part ${i + 1} of ${list.length}, top to bottom (parts overlap slightly). Black: their typed text. Blue: their pen writing and drawings. Grey italic: older LastMind notes. Read the pen writing closely, every exponent, subscript and label, and read each drawing together with the words next to it:`, data }));
}

// the chat so far, as turns: their messages, and LastMind's replies and checks as it wrote them
function chatTurns(v: unknown) {
  const turns: { role: 'user' | 'assistant'; content: string }[] = [];
  for (const m of (Array.isArray(v) ? v : []).slice(-16) as any[]) {
    const text = clip(m?.text, 3000).trim(); if (!text) continue;
    const role = m.who === 'me' ? 'user' : 'assistant';
    if (turns.length && turns[turns.length - 1].role === role) turns[turns.length - 1].content += '\n\n' + text;
    else turns.push({ role, content: text });
  }
  return turns;
}

function fail(res: Response, err: unknown) {
  if (err instanceof InsufficientLocksError) return res.status(402).json({ error: 'LM token limit reached', code: 'LOCK_LIMIT_REACHED' });
  console.error('derive failed:', err);
  return res.status(500).json({ error: 'derive failed' });
}

// POST /tutor/derive
//   { action: 'source', files }  ->  { topic, digest, names, tokens }
//   { action: 'start', topic, level?, source? }  ->  { title, plan, purpose, goal, setting, tokens }
//   { action: 'check', topic, level?, plan, step, source?, chat?, blocks, sketches? }  ->  { items, nudge, reached, named, done, summary, tokens }
//   { action: 'ask', topic, level?, plan, step, source?, chat, message, blocks, sketches? }  ->  { reply, tokens }
router.post('/tutor/derive', requireAuth, costlyEndpointLimiter, async (req: Request, res: Response) => {
  if (!req.userEmail) return res.status(401).json({ error: 'sign up to use the derivation box' });
  const action = ['source', 'start', 'check', 'ask'].includes(req.body?.action) ? req.body.action : 'start';
  const userId = req.userId as string;
  const system = [{ type: 'text' as const, text: DERIVE_RULES }];
  try {
    if (action === 'source') {
      const files = cleanFiles(req.body?.files);
      if (!files.length) return res.status(400).json({ error: 'no file could be read' });
      const raw = await callClaudeTutor({ model: MODELS.compile, system, files, messages: [{ role: 'user', content: FORMAT_SOURCE }], maxTokens: 4000, userId, meteredReason: 'tutor-derive' });
      const out = parseReply(raw);
      const digest = clip(out.digest, 16000).trim();
      if (!digest) throw new Error('the files gave nothing usable');
      return res.json({ topic: line(out.topic, 160), digest, names: files.map((f) => f.name), tokens: tokensUsed() });
    }
    const source = takeOutPersonal(clip(req.body?.source, 16000)).text.trim();
    const topic = takeOutPersonal(line(req.body?.topic, 160)).text || (source ? 'what the shared lesson teaches' : '');
    if (!topic) return res.status(400).json({ error: 'say what you want to derive' });
    const level = line(req.body?.level, 40);
    const about = `What they want to derive: ${topic}\nTheir level: ${level || 'not given; judge it from their work'}${source ? `\n\nTHE LESSON THEY SHARED (your own written account of their slides):\n${source}` : ''}`;
    if (action === 'start') {
      const raw = await callClaudeTutor({ model: MODELS.compile, system, messages: [{ role: 'user', content: `${about}\n\nSet it up.\n\n${FORMAT_START}` }], maxTokens: 1500, userId, meteredReason: 'tutor-derive' });
      const out = parseReply(raw);
      const plan = (Array.isArray(out.plan) ? out.plan : []).map((p: unknown) => line(p, 80)).filter(Boolean).slice(0, 8);
      const goal = clip(out.goal, 1500).trim(), setting = clip(out.setting, 3000).trim();
      if (!plan.length || !goal) throw new Error('the set-up had nothing usable in it');
      return res.json({ title: line(out.title, 80) || topic, plan, purpose: clip(out.purpose, 1500).trim(), goal, setting, tokens: tokensUsed() });
    }
    const plan = (Array.isArray(req.body?.plan) ? req.body.plan : []).map((p: unknown) => line(p, 80)).filter(Boolean).slice(0, 8);
    const step = Math.max(0, Math.min(plan.length, Math.floor(Number(req.body?.step) || 0)));
    const goal = line(req.body?.goal, 600);
    const page = pageText(req.body?.blocks);
    const head = `${about}\n${goal ? `The goal: ${goal}\n` : ''}Milestones on the way: ${plan.map((p: string, i: number) => `${i + 1}. ${p}${i < step ? ' (reached)' : ''}`).join('  ')}\nReached so far: ${step}\n\nTHEIR PAGE NOW, top to bottom:\n${page.text || '(empty)'}`;
    const turns = chatTurns(req.body?.chat);
    const images = [...pagePics(req.body?.pages), ...sketches(req.body?.sketches, page.ids)].slice(0, 6);
    if (action === 'ask') {
      const message = clip(req.body?.message, 4000).trim();
      if (!message) return res.status(400).json({ error: 'say something first' });
      // the chat so far, then their new message with the page as it is now in front of it
      while (turns.length && turns[0].role !== 'user') turns.shift();
      const messages = [...turns, { role: 'user' as const, content: `${head}\n\nTHEIR MESSAGE IN THE CHAT:\n${message}\n\nReply in the chat: plain text in their note style, no JSON. Answer what they asked; if it is about a result they are still deriving, point the way instead.` }];
      const fixed: typeof messages = [];
      for (const m of messages) { if (fixed.length && fixed[fixed.length - 1].role === m.role) fixed[fixed.length - 1].content += '\n\n' + m.content; else fixed.push({ ...m }); }
      const reply = (await callClaudeTutor({ model: MODELS.compile, system, messages: fixed, images, maxTokens: 1200, userId, meteredReason: 'tutor-derive' })).trim();
      if (!reply) throw new Error('the reply was empty');
      return res.json({ reply: reply.slice(0, 6000), tokens: tokensUsed() });
    }
    const said = turns.length ? `\n\nTHE CHAT SO FAR (do not repeat what is already there):\n${turns.map((t) => `${t.role === 'user' ? 'THEM' : 'YOU'}: ${t.content}`).join('\n').slice(-6000)}` : '';
    const raw = await callClaudeTutor({ model: MODELS.compile, system, messages: [{ role: 'user', content: `${head}${said}\n\nThey have pressed check.\n\n${FORMAT_CHECK}` }], images, maxTokens: 1800, userId, meteredReason: 'tutor-derive' });
    const out = parseReply(raw);
    const items = (Array.isArray(out.items) ? out.items : []).filter((n: any) => n && ['answer', 'right', 'fix', 'push'].includes(n.kind) && (n.kind === 'right' ? !!line(n.quote, 160) : typeof n.text === 'string' && n.text.trim())).slice(0, 7)
      .map((n: any) => ({ kind: n.kind, block: page.ids.has(String(n.block)) ? String(n.block) : '', quote: line(n.quote, 160), text: n.kind === 'right' ? '' : clip(n.text, 2000).trim() }));
    const reached = Math.max(step, Math.min(plan.length, Math.floor(Number(out.reached) || 0)));
    const done = out.done === true;
    const nudge = items.length ? '' : clip(out.nudge, 800).trim();
    if (!items.length && !nudge && !done && reached === step) throw new Error('the check had nothing usable in it');
    res.json({ items, nudge, reached: done ? plan.length : reached, named: reached > step || done ? clip(out.named, 1500).trim() : '', done, summary: done ? clip(out.summary, 2000).trim() : '', tokens: tokensUsed() });
  } catch (err) { fail(res, err); }
});

export default router;
