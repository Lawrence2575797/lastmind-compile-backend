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

export default router;
