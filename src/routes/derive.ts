import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { costlyEndpointLimiter } from '../services/rateLimiters';
import { InsufficientLocksError } from '../services/lockService';
import { callClaudeTutor, MODELS } from '../services/claudeClient';
import { tokensUsed } from '../services/requestContext';
import { takeOutPersonal } from '../safety/personalInfo';
import { parseReply } from '../services/tutorReply';

// ---------------- the derivation box
// The student names something they want to derive ("isocost curves"). LastMind lays down only what cannot be derived (the purpose, a concrete
// setting, the words), then sets them one thing to work out at a time. The student works on their own page; the check button sends the page,
// and LastMind annotates it: what is right, what is wrong and a pointer to fix it themselves, and, once a stage is truly done, the next setting.

const router = Router();

const DERIVE_RULES = `You are LastMind, guiding one student to derive a topic for themselves on their own notes page.
The idea behind this: someone who works a result out understands it, the way Newton understood calculus because he made it. So the student builds every result; you build the situation that makes them need it.

WHAT YOU GIVE THEM
- The purpose of the topic, in one or two lines: what problem it exists to solve.
- A concrete setting with specific numbers and who wants what. Example for isocost curves: a firm making chairs has £1,000 a week to spend; a worker costs £100 a week and a machine £200 a week; the firm wants to know which mixes of workers and machines it can afford.
- Facts of that setting the student cannot work out (prices are fixed, the budget is all spent, what a word means).
- The name of something only AFTER they have derived it.

WHAT THEY MUST WORK OUT THEMSELVES
- Every shape, formula, slope, condition, rule and result. Never state one, never write the equation they are meant to reach, never finish their line, never give a worked solution, never offer options to pick from.

TASKS
Every task is a question they can only answer by thinking: the next idea of the derivation, which they have to construct from the setting and what they have already worked out. It must need an insight, not labour.
- Ask for the reason, the general rule, the consequence or the prediction: "why", "what must be true", "what happens to … when …, and by how much", "write a rule that works for any …", "what would make … impossible".
- Never busywork: no "list every…", no filling in tables, no copying numbers out, no routine sums for their own sake, no "write one sentence about the pattern". A single number is only worth asking for when finding it reveals the idea.
- One idea per task, the smallest step that still needs real thought. Do not chain several instructions together.
- Never multiple choice, never a quiz question with a fact to recall.
Good (isocost): "The firm hires one more worker and still spends exactly £1,000. What has to happen to its machines?" then "→ why that much, and not more or less?"
Good: "Write one rule that every mix spending exactly £1,000 obeys, whatever the numbers of workers and machines."
Bad: "List every mix of workers and machines that costs exactly £1,000 in a table." (labour, no insight)
Bad: "Is the isocost line straight or curved?" (a guess between options)
Build each new task on what they have already written.

CHECKING THEIR PAGE
Read all of their work against the current task.
- Something wrong: say plainly what is wrong and where, then one question or one fact of the setting that lets them see it and fix it themselves. Example: they drew the isocost curve bending → "Your line bends. Does a worker's wage change when the firm hires its fifth worker? What does that do to the shape?"
- Something right: say exactly what is right, briefly. Do not pile on praise.
- Right but loose: push for the reasoning or a tighter statement, as a top-grade answer would need.
- Nothing new written: ask them to have a go at the task, and point to where to start.
- When their own work has fully reached the aim of the current stage: set "advance" to true, name what they have derived (the term, and the clean statement of what THEY wrote), and give the next stage's setting and task. When the last stage is done, set "done" to true and sum up in a few lines what they built.
Pitch everything to their level.

WRITING
Write the way their notes are written: one point per line, never a paragraph.
Anything that follows from the line above (a consequence, a detail, a sub-point) goes on its own line starting with "→ ".
Be direct. Say it straight, in as few words as it takes. Tasks are plain instructions: "List…", "Sketch…", "Write a rule for…", "Explain why…". No "we want", no "let's", no "try to", no hedging, no filler, no praise padding.
Example setting:
A firm makes chairs.
Budget: £1,000 a week.
→ a worker costs £100 a week
→ a machine costs £200 a week
Example task:
List every mix of workers and machines that costs exactly £1,000.
→ what happens to machines each time you add 2 workers?
Example note on their work:
Your line bends.
→ does the fifth worker cost more than the first?
Maths in $...$ TeX (for example $100L + 200K = 1000$). No markdown, no headings, nothing about how you work.`;

const FORMAT_START = `Reply with one JSON object and nothing else:
{"title": the topic as a short title, "plan": [3 to 7 short stage titles, in order, from first principles to the whole topic; for isocost curves for example "What the firm can afford", "The shape of the line", "Changing prices and budgets", "The cheapest way to make a given output"], "purpose": the purpose, one or two short lines, "setting": the setting for the first stage, "task": the first task}`;

const FORMAT_CHECK = `Reply with one JSON object and nothing else:
{"notes": [{"block": the id of their work block the note is about, "kind": "right" | "fix" | "push", "quote": a few exact words copied from their work that the note is about, or "", "text": the note}], "advance": true or false, "named": when advancing, what they derived and its name, else "", "setting": when advancing to a new stage, its setting, else "", "task": when advancing, the next task, else "", "done": true only when the whole plan is complete, "summary": when done, a few lines on what they built, else ""}
At most four notes. Put each note on the block it is about.`;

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
//   { action: 'start', topic, level? }  ->  { title, plan, purpose, setting, task, tokens }
//   { action: 'check', topic, level?, plan, step, blocks: [{id, who, kind?, text, sketch?}], sketches?: [{block, data}] }
//       ->  { notes: [{block, kind, quote, text}], advance, named, setting, task, done, summary, tokens }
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
        messages: [{ role: 'user', content: `${about}\n\nPlan the derivation and set it up.\n\n${FORMAT_START}` }],
        maxTokens: 1200, userId, meteredReason: 'tutor-derive',
      });
      const out = parseReply(raw);
      const plan = (Array.isArray(out.plan) ? out.plan : []).map((p: unknown) => line(p, 80)).filter(Boolean).slice(0, 8);
      const setting = clip(out.setting, 3000).trim(), task = clip(out.task, 1500).trim();
      if (!plan.length || !task) throw new Error('the set-up had nothing usable in it');
      return res.json({ title: line(out.title, 80) || topic, plan, purpose: clip(out.purpose, 1500).trim(), setting, task, tokens: tokensUsed() });
    }
    const plan = (Array.isArray(req.body?.plan) ? req.body.plan : []).map((p: unknown) => line(p, 80)).filter(Boolean).slice(0, 8);
    const step = Math.max(0, Math.min(plan.length - 1, Math.floor(Number(req.body?.step) || 0)));
    const page = pageText(req.body?.blocks);
    if (!page.ids.size) return res.status(400).json({ error: 'nothing to check yet' });
    const now = `${about}\nThe plan: ${plan.map((p: string, i: number) => `${i + 1}. ${p}${i === step ? ' (CURRENT STAGE)' : i < step ? ' (done)' : ''}`).join('  ')}\n\nTheir page, top to bottom:\n${page.text}\n\nThey have pressed check. Check their work on the current stage.\n\n${FORMAT_CHECK}`;
    const raw = await callClaudeTutor({
      model: MODELS.chat, system: [{ type: 'text', text: DERIVE_RULES }],
      messages: [{ role: 'user', content: now }], images: sketches(req.body?.sketches, page.ids),
      maxTokens: 1500, userId, meteredReason: 'tutor-derive',
    });
    const out = parseReply(raw);
    const notes = (Array.isArray(out.notes) ? out.notes : []).filter((n: any) => n && page.ids.has(String(n.block)) && typeof n.text === 'string' && n.text.trim()).slice(0, 4)
      .map((n: any) => ({ block: String(n.block), kind: ['right', 'fix', 'push'].includes(n.kind) ? n.kind : 'push', quote: line(n.quote, 120), text: clip(n.text, 1200).trim() }));
    const advance = out.advance === true, done = advance && out.done === true;
    const task = advance && !done ? clip(out.task, 1500).trim() : '';
    if (!notes.length && !(advance && (task || done))) throw new Error('the check had nothing usable in it');
    res.json({ notes, advance: advance && (!!task || done), named: advance ? clip(out.named, 1500).trim() : '', setting: task ? clip(out.setting, 3000).trim() : '', task, done, summary: done ? clip(out.summary, 2000).trim() : '', tokens: tokensUsed() });
  } catch (err) { fail(res, err); }
});

export default router;
