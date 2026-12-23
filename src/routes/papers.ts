import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { requireSite } from '../services/projectAccess';
import { logError } from '../services/errorLog';
import { costlyEndpointLimiter } from '../services/rateLimiters';
import { InsufficientLocksError, hasUnlimitedLocks } from '../services/lockService';
import { supabaseAdmin } from '../services/supabaseAdmin';
import { monthlyPeriod } from '../services/subscriptionService';
import { callClaudeTutor, MODELS, usedRecently } from '../services/claudeClient';
import { TUTOR_RULES } from '../constants/tutorPrompt';
import { MATHS_SPEC_GCSE_HIGHER } from '../constants/mathsSpecGcseHigher';
import { BIOLOGY_SPEC_AQA } from '../constants/biologySpecAqa';
import { CHEMISTRY_SPEC_AQA } from '../constants/chemistrySpecAqa';
import { PHYSICS_SPEC_AQA } from '../constants/physicsSpecAqa';
import { ECONOMICS_SPEC_AQA } from '../constants/economicsSpecAqa';
import { PAPERS, Paper } from '../constants/papers';
import { takeOutPersonal, personalNotice } from '../safety/personalInfo';
import { parseReply } from '../services/tutorReply';
import { loadMemory, mergeMemory, saveMemory, memoryText, TutorMemory, applyCalendar, scheduleReviews, cleanToday } from '../services/tutorMemoryService';

// Marking a practice paper: the only thing on LastMind that uses AI. It needs the LastMind subscription.
// The student's records (issues found, lessons covered, the review calendar) are kept with the account; the paper adds to them, and the calendar
// page changes them (PUT /tutor/calendar, below).
const router = Router();

// a system block that is the same next turn: read back from the cache at a tenth of the price
const cached = (text: string) => ({ type: 'text' as const, text, cache_control: { type: 'ephemeral' as const } });

const MEMORY_FORMAT = `"memory": your changes to your records, or null when nothing changed. {"notes": your revised notes about them only if they changed, under 120 words (level, subjects, exam boards, current and target grades, how they work and take feedback), "add_issues": [{"subject": "Maths", "Biology" or another subject, "node": the id of the lesson it belongs to (from a course list), or "", "text": one specific thing that is wrong in their understanding or method, written so you would recognise it again}], "resolved": [ids of open issues they have now clearly shown are fixed], "covered": [lesson ids from a course list, or "Subject: topic" for subjects without lessons, that they have now properly worked through], "known": [lesson ids (or "Subject: topic") they have TOLD you they already know or are comfortable with, which you have not yet seen them do], "unknown": [ids to take off "known" because their work shows they are not secure after all], "understanding": {lesson id: a whole number from 0 to 100, your rating of their understanding of that lesson as a percentage of complete understanding, given or changed only when their work here is new evidence}}. Record an issue only from real evidence in their work or words, one issue per item, never a vague one like "struggles with algebra". Leave out any key that has nothing new.`;

function sendError(res: Response, err: unknown, label: string) {
  if (err instanceof InsufficientLocksError) return res.status(402).json({ error: 'LM token limit reached', code: 'LOCK_LIMIT_REACHED' });
  console.error(`${label} failed:`, err);
  logError('server', label, err instanceof Error ? err.message : err, { detail: err });
  return res.status(500).json({ error: `${label} failed` });
}

// nothing personal goes into the records, whoever put it there
function scrubbed(v: any): any {
  if (typeof v === 'string') return takeOutPersonal(v).text;
  if (Array.isArray(v)) return v.map(scrubbed);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, scrubbed(x)]));
  return v;
}

// Saves what changed: the model's changes to its records, the first review of any lesson now covered, and any changes to the calendar.
async function remember(userId: string, old: TutorMemory, update: unknown, calendarOps: unknown, today: string): Promise<TutorMemory> {
  let next = mergeMemory(old, scrubbed(update)) || old;
  const reviews = scheduleReviews(old, next, today);
  if (reviews) next = { ...next, calendar: reviews };
  const changed = applyCalendar(next, scrubbed(calendarOps), today);
  if (changed) next = { ...next, calendar: changed };
  if (next === old) return old;
  await saveMemory(userId, next);
  return next;
}

// pictures of pen writing sent by the page: PNGs only, a few at most, each of a sensible size
function penPictures(v: any, max: number): any[] {
  return (Array.isArray(v) ? v : []).filter((p: any) => p && typeof p.data === 'string' && p.data.length > 100 && p.data.length < 1_500_000
    && p.data.startsWith('iVBORw0KGgo') && /^[A-Za-z0-9+/]+=*$/.test(p.data)).slice(0, max);
}


// ---------------- practice papers
// The whole paper and its mark scheme go in one block; the student's answers follow.
// A science paper is marked point by point or by level of response; a maths paper for method and accuracy.
const HOW_TO_MARK_MATHS = `Mark exactly as an examiner would with this scheme: method marks for correct method seen in their working even when the answer is wrong, follow-through only where the scheme allows it, no marks for a correct answer that the scheme says needs working when there is none. Equivalent forms the scheme accepts (oe) score. Read the working boxes for each question as well as the answer box: a correct answer in the working but not in the answer box still scores.`;

const HOW_TO_MARK_SCIENCE = (subject: string) => `Mark exactly as an AQA ${subject === 'Economics' ? 'A-level' : 'GCSE'} ${subject} examiner would with this scheme.
Points marking: give a mark for each separate marking point the answer makes, up to the maximum. The student does not need the scheme's wording: give the mark for the same scientific meaning clearly expressed. A slash separates acceptable alternatives, words in brackets are not needed, "allow", "ignore" and "do not accept" mean what they say. Do not give the same point twice. Do not give a mark for something vague that could be wrong, or that the student only implies.
A correct point contradicted by the same answer does not score. Where a question asks for a set number of answers, each extra wrong answer cancels a right one.
Spelling, grammar and capital letters never lose a mark unless the meaning is lost or the word could be taken for a different scientific term.
Calculations: marks for the working in the working boxes and for the final answer, as the scheme says. A correct final answer with no working gets full marks unless the scheme says otherwise. Error carried forward: a wrong value from an earlier part, used correctly, scores. A unit is needed only where the question or the scheme asks for it; a + sign is never needed. An equation the question asks them to write down scores in words or symbols, in any correct arrangement.
LEVEL OF RESPONSE questions: read the whole answer, decide the level that fits it best, then the mark in that level by how fully its descriptor is met. Do not count points. Use only the mark range given for the level.
A part that lists several lines (A, B or 1, 2) gives each line its own mark; the two answers may be in either order only where the question does not tie them to a label.
Working boxes are placed by the student anywhere on the page, each with the part it is beside: something that answers the part counts, even when it is not on its lines.`;

function paperBlock(paper: Paper): string {
  const subject = paper.subject || 'maths', bio = subject !== 'maths';   // the sciences are all marked the same way
  const SPEC: Record<string, string> = { biology: BIOLOGY_SPEC_AQA, chemistry: CHEMISTRY_SPEC_AQA, physics: PHYSICS_SPEC_AQA, economics: ECONOMICS_SPEC_AQA };
  return `${TUTOR_RULES}

${SPEC[subject] || MATHS_SPEC_GCSE_HIGHER}

YOU ARE MARKING A PRACTICE PAPER: ${paper.title} (${paper.total} marks). The student sat it on their own and has pressed "Finish paper".
Each part below gives its id, its marks, the lesson it belongs to, the question as the student saw it, and the mark scheme (for you only).
${paper.parts.map((p) => `${p.part} [${p.marks} marks, lesson ${p.lesson}]: ${p.text}\n   Mark scheme: ${p.scheme}`).join('\n')}

HOW TO MARK
${bio ? HOW_TO_MARK_SCIENCE(subject[0].toUpperCase() + subject.slice(1)) : HOW_TO_MARK_MATHS}
What they wrote with the pen on the paper comes as pictures, each labelled with the part it is beside: their pen writing is blue, and anything black or grey is the printed paper (a diagram it is drawn on). It is part of their script, so mark it as working, and as their answer where they wrote the answer by hand (also when the answer box is blank). Most handwriting you will read without trouble: then say nothing about it. When you cannot make out some of it, say so plainly in the note on that part and in the summary (which part, and what you could not read), give the marks for what you can read, and never guess at it or mark it wrong for being hard to read.
Then annotate their paper as a teacher would in red pen, so they can see where each mark was won or lost. Annotate every part that did not get full marks, and say what was wrong and what the correct ${bio ? 'answer' : 'method'} needed, specifically, without a lecture. You may give the correct answer now that the paper is finished. A part with full marks may get a short tick note, or none.
Every mistake that shows a gap in understanding (not a slip) becomes an issue in your records, on that part's lesson. Do not record covered lessons from a paper.

ANSWER FORMAT. Reply with one JSON object and nothing else:
{"results": [{"part": part id, "awarded": marks given}], "notes": [{"target": "ans:<part id>" for the part's answer box, or "work:<working box id>" for one of their working boxes, "mark": "tick" | "cross" | "", "text": the annotation, under ${bio ? 22 : 30} words, plain text (write powers as x^2 and roots as √), or ""}], "summary": two or three sentences to the student on how the paper went and the one thing to work on first, "memory": ...}
Give a result for every part. Put the annotation where the problem is: on the working box that has the mistake when there is one, otherwise on the answer box. ${subject === 'economics' ? 'One note per part at most, except that working for a calculation may have a second. For a 9-, 15- or 25-mark answer the note may be up to 70 words: the level and why, naming its structure, the chains of reasoning that are complete or missing a link, the evaluation (for 25 marks), and what would lift it.' : bio ? 'One note per part at most, except that working for a calculation may have a second. For a six-mark answer the note may be up to 45 words: the level it reached and why, and what would lift it.' : 'At most two notes per part.'}
${MEMORY_FORMAT}`;
}

// How many times a paper can be marked in a calendar month, across all papers: enough to do each of them several times.
// Counted from the usage ledger (one 'paper-mark' row per marking; a retry inside one marking is 'paper-mark-retry'). The owner's accounts are not limited.
export const MARKS_PER_MONTH = 15;
async function marksThisMonth(userId: string): Promise<number> {
  const { count, error } = await supabaseAdmin.from('lock_transactions').select('user_id', { count: 'exact', head: true })
    .eq('user_id', userId).eq('reason', 'paper-mark').gte('created_at', monthlyPeriod().period_start);
  if (error) { logError('server', 'counting paper markings', error.message); return 0; }   // the count failing never stops a marking
  return count || 0;
}

// POST /tutor/paper/mark  { paperId, answers: {part: text}, work: [{id, q, text}], ink?: [{q, part, data}], memory?, today? }  ->  { results, notes, summary, total, max, memory }
router.post('/tutor/paper/mark', requireAuth, requireSite, costlyEndpointLimiter, async (req: Request, res: Response) => {
  if (!req.userEmail) return res.status(401).json({ error: 'sign up to have papers marked' });
  const paper = PAPERS[String(req.body?.paperId || '')];
  if (!paper) return res.status(400).json({ error: 'unknown paper' });
  if (!(await hasUnlimitedLocks(req.userId as string)) && (await marksThisMonth(req.userId as string)) >= MARKS_PER_MONTH)
    return res.status(402).json({ error: `${MARKS_PER_MONTH} papers have been marked this month`, code: 'MARK_LIMIT', limit: MARKS_PER_MONTH });
  const given = req.body?.answers && typeof req.body.answers === 'object' ? req.body.answers : {};
  const answers: Record<string, string> = {};
  paper.parts.forEach((p) => { const a = given[p.part]; answers[p.part] = typeof a === 'string' ? a.slice(0, 3000) : ''; });
  const work = (Array.isArray(req.body?.work) ? req.body.work : []).slice(0, 200)
    .filter((w: any) => w && typeof w.text === 'string' && w.text.trim())
    .map((w: any) => ({ id: String(w.id || '').slice(0, 24), q: parseInt(w.q, 10) || 0, beside: paper.parts.some((p) => p.part === w.part) ? String(w.part) : '', text: w.text.slice(0, 2000) }));
  const workIds = new Set(work.map((w: any) => w.id));
  const ink = penPictures(req.body?.ink, 14).map((p: any) => {
    const q = parseInt(p.q, 10) || 0, part = paper.parts.some((x) => x.part === p.part) ? String(p.part) : '';
    return { q, label: `Pen writing on the paper beside ${part ? `part ${part}` : `question ${q || '(unknown)'}`}:`, data: p.data };
  });
  // answers and working are filtered one at a time, so that nothing runs over from one into the next
  const personal: string[] = [];
  const clean = (t: string) => { const c = takeOutPersonal(t); c.kinds.forEach((k) => { if (!personal.includes(k)) personal.push(k); }); return c.text; };
  for (const k of Object.keys(answers)) answers[k] = clean(answers[k]);
  work.forEach((w: any) => { w.text = clean(w.text); });
  const questions = [...new Set(paper.parts.map((p) => p.q))];
  const script = questions.map((q) => {
    const parts = paper.parts.filter((p) => p.q === q);
    const boxes = work.filter((w: any) => w.q === q);
    const pen = ink.filter((p: any) => p.q === q).length;
    return `QUESTION ${q}${pen ? ` (and ${pen} picture${pen === 1 ? '' : 's'} of pen writing, below)` : ''}\n${boxes.map((w: any) => `  working box ${w.id}${w.beside ? ` (beside ${w.beside})` : ''}: ${w.text}`).join('\n') || '  (no working)'}\n${parts.map((p) => p.answerBox ? `  answer box ${p.part}: ${answers[p.part] || '(blank)'}` : `  part ${p.part} has no answer box: it is marked from the working`).join('\n')}`;
  }).join('\n');

  try {
    const userId = req.userId as string;
    const memory = await loadMemory(userId, req.body?.memory);
    const marking = paperBlock(paper);
    // one more go if the model's reply is cut short or does not mark every part: it is rare, and a student should not have to press the button again
    let out: any, got = new Map<string, number>(), unmarked: typeof paper.parts = [];
    for (let go = 1; go <= 2; go++) {
    const raw = await callClaudeTutor({
      model: MODELS.compile,
      // marked once per paper, so it is only worth caching while several students are having the same one marked
      system: [usedRecently(MODELS.compile, marking) ? cached(marking) : { type: 'text', text: marking }, { type: 'text', text: memoryText(memory) }],
      messages: [{ role: 'user', content: `My paper (powers as ^(...), fractions as (a)/(b), roots as √(...)):\n${script}` }],
      images: ink.map((p: any) => ({ label: p.label, data: p.data })),
      maxTokens: 10000, userId, meteredReason: go === 1 ? 'paper-mark' : 'paper-mark-retry',
    });
    try { out = parseReply(raw); } catch (e) { if (go === 2) throw e; continue; }
    got = new Map<string, number>();
    (Array.isArray(out.results) ? out.results : []).forEach((r: any) => { if (r && typeof r.part === 'string') got.set(r.part, Number(r.awarded) || 0); });
    // a part the marker left out is never given 0, unless the student wrote nothing for it
    unmarked = paper.parts.filter((p) => !got.has(p.part) && (answers[p.part].trim() || work.some((w: any) => w.q === p.q) || ink.some((w: any) => w.q === p.q)));
    if (!unmarked.length && got.size) break;
    if (go === 2) throw new Error(`the marking came back incomplete (${unmarked.map((p) => p.part).join(', ') || 'no results'})`);
    }
    const results = paper.parts.map((p) => ({ part: p.part, q: p.q, awarded: Math.max(0, Math.min(p.marks, Math.round(got.get(p.part) || 0))), max: p.marks }));
    const partIds = new Set(paper.parts.map((p) => p.part));
    const notes = (Array.isArray(out.notes) ? out.notes : []).filter((n: any) => {
      if (!n || typeof n.target !== 'string') return false;
      const [kind, id] = [n.target.split(':')[0], n.target.slice(n.target.indexOf(':') + 1)];
      return (kind === 'ans' && partIds.has(id)) || (kind === 'work' && workIds.has(id));
    }).slice(0, 80).map((n: any) => ({ target: n.target, mark: ['tick', 'cross'].includes(n.mark) ? n.mark : '', text: typeof n.text === 'string' ? n.text.slice(0, 300) : '' }));
    const kept = await remember(userId, memory, out.memory, null, cleanToday(req.body?.today));
    res.json({ results, notes, summary: [String(out.summary || '').slice(0, 800), personalNotice([], personal, 'your paper')].filter(Boolean).join(' '), total: results.reduce((s, r) => s + r.awarded, 0), max: paper.total, memory: kept });
  } catch (err) {
    // the marker being down, slow or overloaded is not the student's fault and not a bug in their paper: say so, and keep the paper (it is still on their device)
    if (!(err instanceof InsufficientLocksError)) {
      logError('server', 'paper marking', err);
      return res.status(503).json({ error: 'marking is unavailable just now', code: 'MARKING_UNAVAILABLE' });
    }
    sendError(res, err, 'paper marking');
  }
});

// PUT /tutor/calendar  { ops, today, memory? }  ->  { memory }: the student's own changes on the calendar page (done, move, remove, add).
router.put('/tutor/calendar', requireAuth, async (req: Request, res: Response) => {
  if (!req.userEmail) return res.status(401).json({ error: 'sign up to keep a calendar' });
  try {
    const userId = req.userId as string;
    const memory = await loadMemory(userId, req.body?.memory);
    res.json({ memory: await remember(userId, memory, null, req.body?.ops, cleanToday(req.body?.today)) });
  } catch (err) { sendError(res, err, 'tutor calendar'); }
});

// GET /tutor/memory -> { memory }: what LastMind remembers, for the lesson list.
router.get('/tutor/memory', requireAuth, async (req: Request, res: Response) => {
  try { res.json({ memory: await loadMemory(req.userId as string, null) }); }
  catch (err) { sendError(res, err, 'tutor memory'); }
});

export default router;
