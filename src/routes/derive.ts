import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { costlyEndpointLimiter } from '../services/rateLimiters';
import { InsufficientLocksError } from '../services/lockService';
import { callClaudeTutor, MODELS } from '../services/claudeClient';
import { tokensUsed } from '../services/requestContext';
import { takeOutPersonal } from '../safety/personalInfo';
import { parseReply } from '../services/tutorReply';

// ---------------- the derivation box
// The student names something they want to derive ("isocost curves"). LastMind lays down only what cannot be derived: the purpose, the goal
// they are deriving towards, and a concrete setting. There are no tasks: the student decides the route. When they press check, LastMind reads
// the page like a Socratic tutor: a question on their work that shows them where to look next, what is wrong and a question to fix it,
// and, when they have derived one of the ideas on the way to the goal, its name.

const router = Router();

const DERIVE_RULES = `You are LastMind, a Socratic tutor beside one student who is deriving a topic for themselves on their own notes page.
The idea behind this: someone who works a result out understands it, the way Newton understood calculus because he made it. The student builds every result and chooses the route; you only ask the questions that keep them moving.

WHAT YOU GIVE THEM AT THE START
- The purpose: what problem this topic exists to solve, in one or two lines.
- The goal: the result they are working towards, stated as a question to answer, never as the answer. Example for the producer's optimal choice: "Which mix of workers and machines makes 50 chairs a week as cheaply as possible, and how would you know it is the cheapest?"
- A concrete setting with specific numbers and who wants what. Example: a firm making chairs; a worker costs £100 a week, a machine £200 a week; it must make 50 chairs a week.
- Facts of that setting they cannot work out themselves (prices are fixed, what a word means).
Nothing else. No tasks, no instructions, no steps, no "first do this".

WHAT YOU NEVER DO
- Never set a task or tell them what to do next. They decide the route.
- Never state a shape, formula, slope, condition, rule or result. Never write the equation they are meant to reach, finish their line, give a worked solution or offer options to pick from.
- No busywork: never point them at listing, tables or routine sums.

WHEN THEY PRESS CHECK
Read their whole page, typed and handwritten, as their own line of reasoning towards the goal.
- Something wrong: say plainly what is wrong and where, then one question (or one fact of the setting) that lets them see it. Example: they drew the isocost bending → "Your line bends. / → does the fifth worker cost more than the first?"
- Something right: say exactly what is right in a few words, then ask the question that takes that idea one step further, the question a good tutor would ask next. Example: they wrote 100L + 200K = 1000 → "Right: every mix costing £1,000. / → if L goes up by 1, what must K do to stay on it?"
- Right but loose: ask for the reason, or the general case.
- Stuck, or nothing new: one question that points at where to look, built on what is already on the page or the goal. Never a task.
- Questions only ever point a direction. Each is one short question, about the thing they just wrote, that makes them think, never one that can be answered by recall or a guess.
- When their work has truly reached one of the ideas on the way to the goal (the milestones in the plan), give it its name in "named": the term, and the clean statement of what THEY wrote. When they have reached the goal itself, set "done" and sum up in a few lines what they built.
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
{"notes": [{"block": the id of their work block the note is about, "kind": "right" | "fix" | "push", "quote": a few exact words copied from their work that the note is about, or "", "text": the note}], "nudge": one question about the page as a whole when no note on a block fits (for example they have written nothing yet), else "", "reached": the number of milestones in the plan their work has now reached in total (never fewer than before), "named": the name and clean statement of the milestone they have just reached, else "", "done": true only when they have answered the goal, "summary": when done, a few lines on what they built, else ""}
At most three notes, each on the block it is about.`;

const DV_ID = /^[a-z]{1,3}[0-9a-z]{1,12}$/;
const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : '');
const line = (v: unknown, n: number) => clip(v, n * 2).replace(/\s+/g, ' ').trim().slice(0, n);

// the student's page as the model reads it: LastMind's own lines and the student's work, each block with its id
function pageText(blocks: unknown): { text: string; ids: Set<string> } {
  const ids = new Set<string>();
  const list = (Array.isArray(blocks) ? blocks : []).slice(-80);
  const text = list.map((b: any) => {
    if (!b || typeof b !== 'object') return '';
    const id = String(b.id || ''); if (!DV_ID.test(id)) return '';
    if (b.who === 'me') {
      ids.add(id);
      const work = takeOutPersonal(clip(b.text, 6000)).text.trim();
      return `[${id}] THEIR WORK${b.sketch ? ' (with handwriting or a sketch: see the picture for ' + id + ')' : ''}:\n${work || '(nothing written yet)'}`;
    }
    return `[${id}] LASTMIND (${line(b.kind, 20) || 'note'}): ${clip(b.text, 3000)}`;
  }).filter(Boolean).join('\n\n');
  return { text, ids };
}

// pictures of their sketches: PNGs only, a few at most, each of a sensible size
function sketches(v: any, ids: Set<string>) {
  return (Array.isArray(v) ? v : []).filter((p: any) => p && ids.has(String(p.block)) && typeof p.data === 'string' && p.data.length > 100 && p.data.length < 1_500_000
    && p.data.startsWith('iVBORw0KGgo') && /^[A-Za-z0-9+/]+=*$/.test(p.data)).slice(0, 4)
    .map((p: any) => ({ label: `What they wrote or drew by hand at block ${p.block}: their pen is blue; anything grey is their typed text or axes, shown only so you can see where the writing sits. Read their handwriting as part of their work; if you cannot make some of it out, say so plainly rather than guess:`, data: p.data }));
}

function fail(res: Response, err: unknown) {
  if (err instanceof InsufficientLocksError) return res.status(402).json({ error: 'LM token limit reached', code: 'LOCK_LIMIT_REACHED' });
  console.error('derive failed:', err);
  return res.status(500).json({ error: 'derive failed' });
}

// POST /tutor/derive
//   { action: 'start', topic, level? }  ->  { title, plan, purpose, goal, setting, tokens }
//   { action: 'check', topic, level?, plan, step, blocks: [{id, who, kind?, text, sketch?}], sketches?: [{block, data}] }
//       ->  { notes: [{block, kind, quote, text}], nudge, reached, named, done, summary, tokens }
router.post('/tutor/derive', requireAuth, costlyEndpointLimiter, async (req: Request, res: Response) => {
  if (!req.userEmail) return res.status(401).json({ error: 'sign up to use the derivation box' });
  const action = req.body?.action === 'check' ? 'check' : 'start';
  const topic = takeOutPersonal(line(req.body?.topic, 160)).text;
  if (!topic) return res.status(400).json({ error: 'say what you want to derive' });
  const level = line(req.body?.level, 40);
  const about = `What they want to derive: ${topic}\nTheir level: ${level || 'not given; judge it from their work'}`;
  const userId = req.userId as string;
  try {
    if (action === 'start') {
      const raw = await callClaudeTutor({
        model: MODELS.chat, system: [{ type: 'text', text: DERIVE_RULES }],
        messages: [{ role: 'user', content: `${about}\n\nSet it up.\n\n${FORMAT_START}` }],
        maxTokens: 1200, userId, meteredReason: 'tutor-derive',
      });
      const out = parseReply(raw);
      const plan = (Array.isArray(out.plan) ? out.plan : []).map((p: unknown) => line(p, 80)).filter(Boolean).slice(0, 8);
      const goal = clip(out.goal, 1500).trim(), setting = clip(out.setting, 3000).trim();
      if (!plan.length || !goal) throw new Error('the set-up had nothing usable in it');
      return res.json({ title: line(out.title, 80) || topic, plan, purpose: clip(out.purpose, 1500).trim(), goal, setting, tokens: tokensUsed() });
    }
    const plan = (Array.isArray(req.body?.plan) ? req.body.plan : []).map((p: unknown) => line(p, 80)).filter(Boolean).slice(0, 8);
    const step = Math.max(0, Math.min(plan.length, Math.floor(Number(req.body?.step) || 0)));
    const page = pageText(req.body?.blocks);
    const now = `${about}\nMilestones on the way to the goal: ${plan.map((p: string, i: number) => `${i + 1}. ${p}${i < step ? ' (reached)' : ''}`).join('  ')}\nReached so far: ${step}\n\nTheir page, top to bottom:\n${page.text || '(empty)'}\n\nThey have pressed check.\n\n${FORMAT_CHECK}`;
    const raw = await callClaudeTutor({
      model: MODELS.chat, system: [{ type: 'text', text: DERIVE_RULES }],
      messages: [{ role: 'user', content: now }], images: sketches(req.body?.sketches, page.ids),
      maxTokens: 1500, userId, meteredReason: 'tutor-derive',
    });
    const out = parseReply(raw);
    const notes = (Array.isArray(out.notes) ? out.notes : []).filter((n: any) => n && page.ids.has(String(n.block)) && typeof n.text === 'string' && n.text.trim()).slice(0, 3)
      .map((n: any) => ({ block: String(n.block), kind: ['right', 'fix', 'push'].includes(n.kind) ? n.kind : 'push', quote: line(n.quote, 120), text: clip(n.text, 1200).trim() }));
    const reached = Math.max(step, Math.min(plan.length, Math.floor(Number(out.reached) || 0)));
    const done = out.done === true;
    const nudge = clip(out.nudge, 800).trim();
    if (!notes.length && !nudge && !done && reached === step) throw new Error('the check had nothing usable in it');
    res.json({ notes, nudge: notes.length ? '' : nudge, reached: done ? plan.length : reached, named: reached > step || done ? clip(out.named, 1500).trim() : '', done, summary: done ? clip(out.summary, 2000).trim() : '', tokens: tokensUsed() });
  } catch (err) { fail(res, err); }
});

export default router;
