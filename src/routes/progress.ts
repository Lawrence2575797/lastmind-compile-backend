import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { getUserChatSession, upsertUserChatSession } from '../services/chatSyncService';

// What the student has shown in the lesson checks, kept with the account so every device has it.
const router = Router();

// Mastery of ideas from the lesson checks: { concept: { s, from, at, c?, n?, r?, d? } } (c confidence 0-100, n times asked, r reviews passed, d next review due: frontend assets/lessons/check/sure.js). Kept in user_chat_sessions under the id 'mastery' (no new table).
// Each idea keeps whichever copy is newest, so two devices merge instead of overwriting each other.
const MASTERY_ID = 'mastery';
interface Shown { s: string; from: string; at: number; c?: number; n?: number; r?: number; d?: number }
function cleanMastery(raw: any): Record<string, Shown> {
  const out: Record<string, Shown> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const c of Object.keys(raw).slice(0, 3000)) {
    const x = raw[c];
    if (!/^[a-z0-9.-]{1,60}$/.test(c) || !x || !['yes', 'fixed', 'no'].includes(x.s)) continue;
    out[c] = { s: x.s, from: typeof x.from === 'string' ? x.from.slice(0, 60) : '', at: Number.isFinite(x.at) ? x.at : 0 };
    for (const [k, max] of [['c', 100], ['n', 1e6], ['r', 100], ['d', 1e14]] as const) if (typeof x[k] === 'number' && x[k] >= 0 && x[k] <= max) out[c][k] = x[k];
  }
  return out;
}
function mergeMastery(a: ReturnType<typeof cleanMastery>, b: ReturnType<typeof cleanMastery>) {
  const out = { ...a };
  for (const c of Object.keys(b)) if (!out[c] || b[c].at > out[c].at) out[c] = b[c];
  return out;
}
// GET /tutor/mastery -> { mastery }
router.get('/tutor/mastery', requireAuth, async (req: Request, res: Response) => {
  try { const row = await getUserChatSession(req.userId as string, MASTERY_ID); res.json({ mastery: cleanMastery(row && row.data) }); }
  catch (err) { console.error('mastery load failed:', err); res.json({ mastery: {} }); }
});
// PUT /tutor/mastery { mastery } -> { ok, mastery }: merged with the account's copy
router.put('/tutor/mastery', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.userId as string;
    const row = await getUserChatSession(userId, MASTERY_ID);
    const merged = mergeMastery(cleanMastery(row && row.data), cleanMastery(req.body?.mastery));
    await upsertUserChatSession(userId, MASTERY_ID, merged, new Date().toISOString());
    res.json({ ok: true, mastery: merged });
  } catch (err) { console.error('mastery save failed:', err); res.status(500).json({ error: 'could not keep mastery' }); }
});

// The schedule (frontend assets/plan/plan.js): what the student chose, this week's lessons, and the minutes they have worked each day. Same table, under the id 'plan'.
// { set: { subjects, science, tier, year, hours, days, start, over, ready, at }, week: { start, items, load, at }, log: { day: { device: minutes } }, times: { lesson: minutes } }
const PLAN_ID = 'plan';
const DAY = /^\d{4}-\d{2}-\d{2}$/, LESSON = /^[a-z0-9-]{1,60}$/, COURSES = ['maths', 'biology', 'chemistry', 'physics'];
const num = (x: any, max: number) => (typeof x === 'number' && x >= 0 && x <= max ? Math.round(x * 100) / 100 : 0);
function cleanPlan(raw: any): any {
  const out: any = { log: {}, times: {} };
  if (!raw || typeof raw !== 'object') return out;
  const s = raw.set, w = raw.week;
  if (s && typeof s === 'object' && Array.isArray(s.subjects)) {
    out.set = { subjects: COURSES.filter((c) => s.subjects.includes(c)), science: s.science === 'combined' ? 'combined' : 'separate', tier: s.tier === 'foundation' ? 'foundation' : 'higher', year: num(s.year, 2100), hours: num(s.hours, 14), days: [0, 1, 2, 3, 4, 5, 6].map((i) => !!(Array.isArray(s.days) && s.days[i])), start: DAY.test(s.start) ? s.start : '', over: {}, ready: s.ready === true, at: num(s.at, 1e14) };
    for (const d of Object.keys(s.over || {}).filter((d) => DAY.test(d)).sort().slice(-8)) out.set.over[d] = num(s.over[d], 14);
    out.set.scratch = {};
    for (const c of COURSES) { const t = num(s.scratch && s.scratch[c], 1e14); if (t) out.set.scratch[c] = t; }   // when they chose to start a subject from its first lesson
  }
  if (w && typeof w === 'object' && DAY.test(w.start) && Array.isArray(w.items)) {
    out.week = { start: w.start, load: num(w.load, 2000), at: num(w.at, 1e14), items: w.items.slice(0, 120).filter((x: any) => x && ['l', 'p'].includes(x.k) && COURSES.includes(x.s) && LESSON.test(x.id)).map((x: any) => ({ k: x.k, s: x.s, id: x.id, ...(x.c ? { c: 1 } : {}) })) };
    if (w.last && DAY.test(w.last.start)) out.week.last = { start: w.last.start, done: num(w.last.done, 200), all: num(w.last.all, 200) };   // how the week before went
  }
  for (const d of Object.keys(raw.log || {}).filter((d) => DAY.test(d)).sort().slice(-200)) {
    out.log[d] = {};
    for (const dev of Object.keys(raw.log[d] || {}).slice(0, 8)) if (/^[a-z0-9]{1,12}$/.test(dev)) out.log[d][dev] = num(raw.log[d][dev], 1440);
  }
  for (const id of Object.keys(raw.times || {}).slice(0, 600)) if (LESSON.test(id)) out.times[id] = num(raw.times[id], 600);
  return out;
}
// two devices: the newest choices and week, and for time the larger of the two copies, so nothing is counted twice or lost
function mergePlan(a: any, b: any): any {
  const newer = (x: any, y: any) => (!x ? y : !y ? x : y.at > x.at ? y : x);
  const out: any = { set: newer(a.set, b.set), week: newer(a.week, b.week), log: { ...a.log }, times: { ...a.times } };
  for (const d of Object.keys(b.log)) { out.log[d] = { ...(out.log[d] || {}) }; for (const dev of Object.keys(b.log[d])) out.log[d][dev] = Math.max(out.log[d][dev] || 0, b.log[d][dev]); }
  for (const id of Object.keys(b.times)) out.times[id] = Math.max(out.times[id] || 0, b.times[id]);
  return out;
}
// GET /tutor/plan -> { plan }
router.get('/tutor/plan', requireAuth, async (req: Request, res: Response) => {
  try { const row = await getUserChatSession(req.userId as string, PLAN_ID); res.json({ plan: cleanPlan(row && row.data) }); }
  catch (err) { console.error('plan load failed:', err); res.status(500).json({ error: 'could not load the schedule' }); }
});
// PUT /tutor/plan { plan } -> { ok, plan }: merged with the account's copy
router.put('/tutor/plan', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.userId as string, row = await getUserChatSession(userId, PLAN_ID);
    const merged = cleanPlan(mergePlan(cleanPlan(row && row.data), cleanPlan(req.body?.plan)));
    await upsertUserChatSession(userId, PLAN_ID, merged, new Date().toISOString());
    res.json({ ok: true, plan: merged });
  } catch (err) { console.error('plan save failed:', err); res.status(500).json({ error: 'could not keep the schedule' }); }
});

export default router;
