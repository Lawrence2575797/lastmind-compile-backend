import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { costlyEndpointLimiter } from '../services/rateLimiters';
import { callClaudeJSON, MODELS } from '../services/claudeClient';
import { assertLocksAvailable, InsufficientLocksError } from '../services/lockService';
import { FOOTBALL_INSTRUCTION_PROMPT } from '../constants/footballInstructionPrompts';
import { validateRules, GROUPS, Opp } from '../services/footballRules';

// The football manager game: a manager writes tactical instructions in their own words, in one box, about any players of either club, and Haiku
// turns them into the rules the match engine runs. One call when the instructions are saved; nothing here runs during a match. Whatever the model
// returns is checked by validateRules, so only things the engine can run come out.

const router = Router();
router.use('/football', requireAuth, costlyEndpointLimiter);

const clip = (s: unknown, n: number) => (typeof s === 'string' ? s.trim().slice(0, n) : '');

function parseJsonLoose(text: string): any {
  const t = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const start = t.indexOf('{'), end = t.lastIndexOf('}');
  return JSON.parse(start >= 0 && end > start ? t.slice(start, end + 1) : t);
}

type P = { number: number; name: string; group: string; role: string; slot: string };
const readSquad = (raw: unknown): P[] => (Array.isArray(raw) ? raw : []).slice(0, 24).map((p: any) => ({
  number: Math.round(Number(p && p.number)), name: clip(p && p.name, 40), group: (GROUPS as readonly string[]).includes(p && p.group) ? p.group : '', role: clip(p && p.role, 40), slot: clip(p && p.slot, 6),
})).filter((p: P) => Number.isFinite(p.number) && p.number > 0 && p.name);
const line = (p: P) => `#${p.number} ${p.name} (${p.group}${p.slot ? ', ' + p.slot : ''}${p.role ? ', ' + p.role : ''})`;
const asOpp = (l: P[]): Opp[] => l.map((p) => ({ number: p.number, name: p.name, slot: p.slot, group: p.group }));

// POST /football/compile-instruction { text, squad, opponent } -> { rules, notIncluded }
router.post('/football/compile-instruction', async (req: Request, res: Response) => {
  const text = clip(req.body?.text, 3000);
  if (text.length < 3) return res.status(400).json({ error: 'Write the instruction first.' });
  const own = readSquad(req.body?.squad), opp = readSquad(req.body?.opponent);
  const stage = ['build', 'midfield', 'final', 'transAtt', 'transDef', 'press', 'without'].includes(req.body?.stage) ? req.body.stage : '';
  const stageNote = stage ? `\nThe manager is writing these instructions for one stage of play only: "${stage}". The game applies that stage to every rule, so do not repeat it in "when"; write the rest of the situation as usual.\n` : '';
  // The shirts the manager has already placed for this stage: where each player stands at the start of it and by the end of it.
  const num = (v: unknown) => (typeof v === 'number' && isFinite(v) ? Math.round(Math.max(0, Math.min(1, v)) * 100) / 100 : null);
  const placed = (Array.isArray(req.body?.positions) ? req.body.positions : []).slice(0, 24).map((q: any) => {
    const a = q && q.start, b = q && q.end;
    if (!q || num(a && a.d) == null || num(a && a.w) == null || num(b && b.d) == null || num(b && b.w) == null) return '';
    return `#${Math.round(Number(q.number)) || '?'} ${clip(q.name, 30)} (${clip(q.slot, 6)}): start (d ${num(a.d)}, w ${num(a.w)}) -> end (d ${num(b.d)}, w ${num(b.w)})`;
  }).filter(Boolean);
  const placedNote = placed.length ? `\nThe manager has already placed every shirt on two diagrams for this stage, so these positions are given and need no instruction (d is depth, 0 our goal and 1 theirs; w is width, 0 our left touchline and 1 our right). They are rough guides to where each player should be and act, not strict rules:\n${placed.join('\n')}\n` : '';
  try {
    await assertLocksAvailable(req.userId as string);
    const userContent = `${stageNote}${placedNote}Our squad:\n${own.map(line).join('\n') || '(not given)'}\n\nThe opposition's squad:\n${opp.map(line).join('\n') || '(not given)'}\n\nThe manager's instructions:\n"""\n${text}\n"""`;
    let parsed: any = null, lastErr: unknown = null;
    for (let attempt = 0; attempt < 2 && !parsed; attempt++) {
      try {
        const raw = await callClaudeJSON({ model: MODELS.chat, systemPrompt: FOOTBALL_INSTRUCTION_PROMPT, userContent, maxTokens: 4000, temperature: 0, userId: req.userId as string, meteredReason: 'football-instruction' });
        parsed = parseJsonLoose(raw);
      } catch (e) { lastErr = e; }
    }
    if (!parsed) throw lastErr || new Error('no usable answer');
    const { rules, dropped } = validateRules(parsed.rules, asOpp(own), { kind: 'team' }, text, asOpp(opp));
    const notIncluded = (Array.isArray(parsed.notIncluded) ? parsed.notIncluded : []).map((s: unknown) => clip(s, 300)).filter(Boolean).slice(0, 8)
      .concat(dropped.map((d) => 'Could not be turned into something the game can run: ' + d));
    res.json({ rules, notIncluded });
  } catch (err) {
    if (err instanceof InsufficientLocksError) return res.status(402).json({ error: 'LM token limit reached', code: 'LOCK_LIMIT_REACHED', detail: "You're out of LM tokens for now." });
    console.error('Football instruction compile failed:', err);
    res.status(500).json({ error: 'LastMind could not read those instructions just now. Try again.' });
  }
});

// POST /football/compile-condition { text, squad, opponent } -> { summary, when }
// The manager describes in their own words when a tactics page should be used ("when our full-backs have stepped high and we are drawing").
// It is read once, when they save it, into the same "when" the instruction rules use, which the match then checks as it plays. Nothing here
// runs during a match.
router.post('/football/compile-condition', async (req: Request, res: Response) => {
  const text = clip(req.body?.text, 400);
  if (text.length < 3) return res.status(400).json({ error: 'Write when this page should be used first.' });
  const own = readSquad(req.body?.squad), opp = readSquad(req.body?.opponent);
  // ready-made situations the game already knows (the page sends the ones that make sense for this page)
  const presets: Array<{ key: string; label: string }> = (Array.isArray(req.body?.presets) ? req.body.presets : []).slice(0, 14)
    .map((p: any) => ({ key: clip(p && p.key, 30), label: clip(p && p.label, 80) })).filter((p: { key: string; label: string }) => /^[a-z_]+$/.test(p.key) && p.label);
  const presetNote = presets.length ? ` These ready-made situations are known to the game: ${presets.map((p) => `"${p.key}" (${p.label})`).join(', ')}. If what the manager wrote means exactly one of them and nothing more, also return "preset" with its key at the top level of the JSON, next to "rules"; otherwise leave "preset" out.` : '';
  try {
    await assertLocksAvailable(req.userId as string);
    const preface = `The manager is not giving an instruction. They are describing WHEN one of their tactics pages should be used. Return exactly one rule: scope {"kind":"team"}, effects [{"type":"tempo","delta":0.1}] as a placeholder that will be thrown away, and the whole situation they describe in "when". Use the "expr" condition for anything the other fields cannot say, for example where our full-backs, our midfield or their players stand (use a group or line entity with "agg", never {"e":"me"}). "summary" is the situation in plain words starting with "when", in the manager's terms, for example "when our full-backs have stepped high". If the situation cannot be written as a condition, return an empty rules array and say why in notIncluded.${presetNote}\n\n`;
    const userContent = `${preface}Our squad:\n${own.map(line).join('\n') || '(not given)'}\n\nThe opposition's squad:\n${opp.map(line).join('\n') || '(not given)'}\n\nWhen the page should be used:\n"""\n${text}\n"""`;
    let parsed: any = null, lastErr: unknown = null;
    for (let attempt = 0; attempt < 2 && !parsed; attempt++) {
      try {
        const raw = await callClaudeJSON({ model: MODELS.chat, systemPrompt: FOOTBALL_INSTRUCTION_PROMPT, userContent, maxTokens: 1500, temperature: 0, userId: req.userId as string, meteredReason: 'football-condition' });
        parsed = parseJsonLoose(raw);
      } catch (e) { lastErr = e; }
    }
    if (!parsed) throw lastErr || new Error('no usable answer');
    const { rules } = validateRules(parsed.rules, asOpp(own), { kind: 'team' }, text, asOpp(opp));
    const r: any = rules[0];
    const preset = presets.find((p) => p.key === parsed.preset);
    const when = r && r.when && typeof r.when === 'object' ? r.when : null;
    if (preset && r) return res.json({ summary: clip(r.summary, 160) || preset.label, when: when || {}, preset: preset.key });
    if (!when || !Object.keys(when).length) {
      const why = (Array.isArray(parsed.notIncluded) ? parsed.notIncluded : []).map((s: unknown) => clip(s, 300)).filter(Boolean)[0];
      return res.status(422).json({ error: why || 'That could not be turned into a situation the game can check. Try describing it with the score, the minute, where the ball is, or where a group of players stands.' });
    }
    res.json({ summary: clip(r.summary, 160) || text, when });
  } catch (err) {
    if (err instanceof InsufficientLocksError) return res.status(402).json({ error: 'LM token limit reached', code: 'LOCK_LIMIT_REACHED', detail: "You're out of LM tokens for now." });
    console.error('Football condition compile failed:', err);
    res.status(500).json({ error: 'LastMind could not read that just now. Try again.' });
  }
});

export default router;
