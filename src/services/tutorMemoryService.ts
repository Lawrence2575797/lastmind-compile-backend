import { supabaseAdmin } from './supabaseAdmin';
import { LESSON_IDS, LESSON_LIST, SUBJECT_TITLES, SUBJECT_LEVELS, SUBJECT_ALIASES } from '../constants/lessons/generated';

// What LastMind remembers about a student. Not a score: its own short notes, the specific issues it has seen in their work
// (each tied to the maths lesson it belongs to where there is one, and marked fixed once they have shown it is), and what has been covered.
// The aim is full marks in every subject, so what matters is what is still wrong and what is still to cover.
// Kept in tutor_memory (scripts/2026-12-01_create_tutor_memory.sql). Until that table exists, the copy the browser sends is used and handed back updated.
export interface TutorIssue { id: string; subject: string; node: string; text: string; status: 'open' | 'fixed'; at: string }
// The student's calendar. Reviews are scheduled by the server when a lesson is covered, and again at a longer gap each time one is done;
// everything else is added by LastMind when the student asks, or by the student on the calendar page. Anything not to do with study is kept only as "Busy".
export const EVENT_KINDS = ['exam', 'test', 'review', 'study', 'busy', 'other'] as const;
export type EventKind = typeof EVENT_KINDS[number];
// doing: started but not finished (shown as in progress on the home page's list for today)
export interface CalEvent { id: string; date: string; time: string; title: string; kind: EventKind; subject: string; lesson: string; step: number; done: boolean; doing?: boolean; note: string }
// covered: lessons LastMind has seen them work through; known: lessons they have said they already know, not yet seen
// understanding: LastMind's rating of how well they understand a lesson (a course lesson's id, or a lesson it made them, my-...), 0 to 100
export interface TutorMemory { notes: string; issues: TutorIssue[]; covered: string[]; known: string[]; calendar: CalEvent[]; understanding: Record<string, number> }

const NODES = new Set(LESSON_IDS);
const RATED = (id: unknown): id is string => typeof id === 'string' && (NODES.has(id) || /^my-[a-z0-9]{4,16}$/.test(id));
const percent = (v: unknown) => { const n = Math.round(Number(v)); return Number.isFinite(n) && v !== null && v !== '' ? Math.max(0, Math.min(100, n)) : null; };
function cleanUnderstanding(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (raw && typeof raw === 'object') for (const [k, v] of Object.entries(raw).slice(-MAX_COVERED)) { const p = percent(v); if (RATED(k) && p !== null) out[k] = p; }
  return out;
}
const MAX_NOTES = 1500, MAX_ISSUES = 80, MAX_COVERED = 400, MAX_EVENTS = 300;
// days from one review of a lesson to the next: each gap is longer than the last
export const REVIEW_DAYS = [3, 7, 14, 30, 60, 120];
let tableMissing = false;

const str = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const isDate = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v + 'T00:00:00Z'));
export function addDays(date: string, n: number): string { const d = new Date(date + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
// the student's own date (their device sends it), so "in three days" means their three days
export function cleanToday(v: unknown): string { return isDate(v) ? v : new Date().toISOString().slice(0, 10); }
const lessonTitle = (id: string) => (LESSON_LIST.find((l) => l.id === id) || { title: id }).title;
// the subject a lesson belongs to, as the student sees it (Maths, Biology)
const lessonSubject = (id: string) => { const l = LESSON_LIST.find((x) => x.id === id); return l ? SUBJECT_TITLES[l.subject] || l.subject : ''; };

function cleanEvent(e: any, k: number): CalEvent | null {
  if (!e || !isDate(e.date)) return null;
  const kind: EventKind = (EVENT_KINDS as readonly string[]).includes(e.kind) ? e.kind : 'other';
  const lesson = NODES.has(e.lesson) ? e.lesson : '';
  const title = kind === 'busy' ? 'Busy' : str(e.title, 120) || (lesson ? lessonTitle(lesson) : '');
  if (!title) return null;
  return { id: str(e.id, 12) || 'e' + (k + 1), date: e.date, time: /^\d{2}:\d{2}$/.test(e.time) ? e.time : '', title, kind, subject: kind === 'busy' ? '' : str(e.subject, 40), lesson, step: Math.max(0, Math.min(REVIEW_DAYS.length - 1, Number(e.step) || 0)), done: e.done === true, ...(e.doing === true && e.done !== true ? { doing: true } : {}), note: kind === 'busy' ? '' : str(e.note, 400) };
}

export function cleanMemory(raw: any): TutorMemory {
  const notes = str(raw?.notes, MAX_NOTES);
  const issues: TutorIssue[] = (Array.isArray(raw?.issues) ? raw.issues : [])
    .map((i: any, k: number) => ({ id: str(i?.id, 12) || 'i' + (k + 1), subject: str(i?.subject, 40) || 'Maths', node: NODES.has(i?.node) ? i.node : '', text: str(i?.text, 300), status: i?.status === 'fixed' ? 'fixed' : 'open', at: str(i?.at, 30) || new Date().toISOString() }))
    .filter((i: TutorIssue) => i.text);
  const covered = new Set<string>((Array.isArray(raw?.covered) ? raw.covered : []).map((c: unknown) => str(c, 80)).filter(Boolean));
  // an older copy recorded nodes as secure / working / shaky: secure ones count as covered
  if (raw?.topics && typeof raw.topics === 'object') for (const [k, v] of Object.entries(raw.topics)) if (v === 'secure' && NODES.has(k)) covered.add(k);
  const seen = new Set<string>();
  const calendar = (Array.isArray(raw?.calendar) ? raw.calendar : []).map(cleanEvent)
    .filter((e: CalEvent | null): e is CalEvent => !!e && !seen.has(e.id) && !!seen.add(e.id))
    .sort((a: CalEvent, b: CalEvent) => (a.date + a.time).localeCompare(b.date + b.time));
  const known = [...new Set<string>((Array.isArray(raw?.known) ? raw.known : []).map((c: unknown) => str(c, 80)).filter((c: string) => c && !covered.has(c)))];
  return { notes, issues: issues.slice(-MAX_ISSUES), covered: [...covered].slice(-MAX_COVERED), known: known.slice(-MAX_COVERED), calendar: trimCalendar(calendar), understanding: cleanUnderstanding(raw?.understanding) };
}

// the oldest past events go first when the calendar is long
function trimCalendar(list: CalEvent[]): CalEvent[] {
  const out = list.slice();
  while (out.length > MAX_EVENTS) out.splice(0, 1);
  return out;
}

function nextEventId(list: CalEvent[]): () => string {
  let n = list.reduce((m, e) => Math.max(m, Number(e.id.slice(1)) || 0), 0);
  return () => 'e' + (++n);
}

// A change to the calendar, from LastMind or from the calendar page.
//   add: {op, date, time?, title, kind, subject?, lesson?, note?}   move: {op, id, date, time?}   remove: {op, id}
//   done: {op, id}: a review is done, so the next one is booked at the next, longer gap   note: {op, id, note}
//   status: {op, id, status: todo | doing | done}: from the home page's list for today
// Returns the events changed, or null when nothing did.
export function applyCalendar(memory: TutorMemory, ops: unknown, today: string): CalEvent[] | null {
  if (!Array.isArray(ops) || !ops.length) return null;
  const list = memory.calendar.map((e) => ({ ...e }));
  const newId = nextEventId(list);
  let changed = false;
  for (const op of ops.slice(0, 20) as any[]) {
    if (!op || typeof op !== 'object') continue;
    const at = list.findIndex((e) => e.id === op.id);
    if (op.op === 'add') {
      const e = cleanEvent({ ...op, id: newId(), done: false, step: 0 }, 0);
      if (!e) continue;
      // the same thing on the same day is not added twice
      if (list.some((x) => x.date === e.date && x.title.toLowerCase() === e.title.toLowerCase() && x.kind === e.kind)) continue;
      list.push(e); changed = true;
    } else if (op.op === 'move' && at >= 0 && isDate(op.date)) {
      list[at].date = op.date; if (typeof op.time === 'string') list[at].time = /^\d{2}:\d{2}$/.test(op.time) ? op.time : '';
      changed = true;
    } else if (op.op === 'remove' && at >= 0) {
      list.splice(at, 1); changed = true;
    } else if (op.op === 'note' && at >= 0 && list[at].kind !== 'busy') {
      list[at].note = str(op.note, 400); changed = true;
    } else if (op.op === 'status' && at >= 0 && (op.status === 'todo' || op.status === 'doing') && (list[at].done || !!list[at].doing !== (op.status === 'doing'))) {
      list[at].done = false;
      if (op.status === 'doing') list[at].doing = true; else delete list[at].doing;
      changed = true;
    } else if ((op.op === 'done' || (op.op === 'status' && op.status === 'done')) && at >= 0 && !list[at].done) {
      const e = list[at]; e.done = true; delete e.doing; changed = true;
      if (e.kind === 'review' && e.lesson && e.step + 1 < REVIEW_DAYS.length) {
        const step = e.step + 1;
        list.push({ id: newId(), date: addDays(today, REVIEW_DAYS[step]), time: '', title: 'Review: ' + lessonTitle(e.lesson), kind: 'review', subject: lessonSubject(e.lesson), lesson: e.lesson, step, done: false, note: '' });
      }
    }
  }
  if (!changed) return null;
  return trimCalendar(list.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)));
}

// When LastMind records a maths lesson as covered, its first review is booked three days on, unless one is already waiting.
export function scheduleReviews(before: TutorMemory, after: TutorMemory, today: string): CalEvent[] | null {
  const fresh = after.covered.filter((c) => NODES.has(c) && !before.covered.includes(c));
  if (!fresh.length) return null;
  const list = after.calendar.map((e) => ({ ...e }));
  const newId = nextEventId(list);
  let changed = false;
  for (const lesson of fresh) {
    if (list.some((e) => e.kind === 'review' && e.lesson === lesson && !e.done)) continue;
    list.push({ id: newId(), date: addDays(today, REVIEW_DAYS[0]), time: '', title: 'Review: ' + lessonTitle(lesson), kind: 'review', subject: lessonSubject(lesson), lesson, step: 0, done: false, note: '' });
    changed = true;
  }
  return changed ? trimCalendar(list.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))) : null;
}

// What LastMind is shown of the calendar: today, and what is coming up (with ids, so it can move or remove them).
export function calendarText(m: TutorMemory, today: string): string {
  const weekday = new Date(today + 'T00:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
  const ahead = m.calendar.filter((e) => e.date >= addDays(today, -7) && !(e.done && e.date < today)).slice(0, 40);
  return `TODAY is ${weekday} ${today}.
THE STUDENT'S CALENDAR (from a week ago onwards):
${ahead.map((e) => `- ${e.id} ${e.date}${e.time ? ' ' + e.time : ''} [${e.kind}${e.done ? ', done' : e.doing ? ', in progress' : ''}] ${e.title}${e.lesson ? ' (lesson ' + e.lesson + ')' : ''}${e.note ? ' | note: ' + e.note : ''}`).join('\n') || '- nothing yet'}`;
}

export async function loadMemory(userId: string, fromBrowser: unknown): Promise<TutorMemory> {
  if (!tableMissing) {
    const { data, error } = await supabaseAdmin.from('tutor_memory').select('data').eq('user_id', userId).maybeSingle();
    if (!error && data && data.data) return cleanMemory(data.data);
    if (error) {
      if (/tutor_memory|relation|schema cache|column/i.test(error.message || '')) { tableMissing = true; console.warn('tutor_memory table is missing: memory is kept in the browser until it is created.'); }
      else console.error('Could not read tutor memory:', error.message);
    }
  }
  return cleanMemory(fromBrowser);
}

// The model sends changes: revised notes, new issues, issue ids now fixed, and what has newly been covered.
export function mergeMemory(old: TutorMemory, update: any): TutorMemory | null {
  if (!update || typeof update !== 'object') return null;
  const next: TutorMemory = { notes: old.notes, issues: old.issues.map((i) => ({ ...i })), covered: [...old.covered], known: [...(old.known || [])], calendar: old.calendar, understanding: { ...(old.understanding || {}) } };
  let changed = false;
  const notes = str(update.notes, MAX_NOTES);
  if (notes && notes !== old.notes) { next.notes = notes; changed = true; }
  let n = next.issues.reduce((m, i) => Math.max(m, Number(i.id.slice(1)) || 0), 0);
  for (const a of Array.isArray(update.add_issues) ? update.add_issues.slice(0, 6) : []) {
    const text = str(a?.text, 300); if (!text) continue;
    if (next.issues.some((i) => i.status === 'open' && i.text.toLowerCase() === text.toLowerCase())) continue;
    next.issues.push({ id: 'i' + (++n), subject: str(a?.subject, 40) || 'Maths', node: NODES.has(a?.node) ? a.node : '', text, status: 'open', at: new Date().toISOString() });
    changed = true;
  }
  for (const id of Array.isArray(update.resolved) ? update.resolved : []) {
    const i = next.issues.find((x) => x.id === id && x.status === 'open');
    if (i) { i.status = 'fixed'; i.at = new Date().toISOString(); changed = true; }
  }
  for (const c of Array.isArray(update.covered) ? update.covered.slice(0, 20) : []) {
    const v = str(c, 80); if (v && !next.covered.includes(v)) { next.covered.push(v); changed = true; }
  }
  for (const c of Array.isArray(update.known) ? update.known.slice(0, 40) : []) {
    const v = str(c, 80); if (v && !next.known.includes(v) && !next.covered.includes(v)) { next.known.push(v); changed = true; }
  }
  for (const c of Array.isArray(update.unknown) ? update.unknown.slice(0, 40) : []) {
    const k = next.known.indexOf(str(c, 80)); if (k >= 0) { next.known.splice(k, 1); changed = true; }
  }
  if (update.understanding && typeof update.understanding === 'object') {
    for (const [k, v] of Object.entries(update.understanding).slice(0, 20)) { const p = percent(v); if (RATED(k) && p !== null && next.understanding[k] !== p) { next.understanding[k] = p; changed = true; } }
  }
  // seen worked through: no longer only something they said
  next.known = next.known.filter((c) => !next.covered.includes(c));
  if (!changed) return null;
  // the oldest fixed issues go first when the list is long
  while (next.issues.length > MAX_ISSUES) { const k = next.issues.findIndex((i) => i.status === 'fixed'); next.issues.splice(k >= 0 ? k : 0, 1); }
  next.covered = next.covered.slice(-MAX_COVERED);
  next.known = next.known.slice(-MAX_COVERED);
  return next;
}

export async function saveMemory(userId: string, memory: TutorMemory): Promise<void> {
  if (tableMissing) return;
  const { error } = await supabaseAdmin.from('tutor_memory').upsert({ user_id: userId, data: memory, updated_at: new Date().toISOString() });
  if (error) {
    if (/tutor_memory|relation|schema cache|column/i.test(error.message || '')) tableMissing = true;
    else console.error('Could not save tutor memory:', error.message);
  }
}

const NEXT_LESSONS = 4;
// the courses with lessons that a student's own subject names stand for, at the level each is taken at ('' = any level)
export function courseSubjects(names: string[], levelOf: (name: string) => string = () => ''): string[] {
  const out = new Set<string>();
  const at = (k: string, want: string) => !want || !SUBJECT_LEVELS[k] || SUBJECT_LEVELS[k] === want;
  names.forEach((n) => {
    const want = levelOf(n);
    if (n === 'Combined Science') ['biology', 'chemistry', 'physics'].forEach((k) => { if (at(k, want)) out.add(k); });
    Object.keys(SUBJECT_TITLES).forEach((k) => { if (SUBJECT_TITLES[k] === n && at(k, want)) out.add(k); });
    // a university module by any of its names ("Micro", "EC109", "Microeconomics 1"), only when it is taken at University
    const low = n.toLowerCase().replace(/\s+/g, ' ').trim();
    if (want === 'University') Object.keys(SUBJECT_ALIASES).forEach((k) => { if (SUBJECT_LEVELS[k] === 'University' && (SUBJECT_TITLES[k].toLowerCase() === low || SUBJECT_ALIASES[k].includes(low))) out.add(k); });
  });
  return Object.keys(SUBJECT_TITLES).filter((k) => out.has(k));
}

// How far through these subjects' lessons the student is: how many are left in each topic, and the next few by name, in teaching order.
// It only changes when a lesson is covered or an issue on one opens or closes, so it is sent in a cached block of its own.
export function progressText(m: TutorMemory, subjects: string[]): string {
  const cov = new Set(m.covered), said = new Set(m.known || []);
  const started = new Set(LESSON_LIST.filter((l) => cov.has(l.id)).map((l) => l.subject));
  const keys = subjects.length ? subjects : Object.keys(SUBJECT_TITLES).filter((k) => started.has(k));
  const plans = keys.map((subject) => {
    const list = LESSON_LIST.filter((l) => l.subject === subject);
    const left = list.filter((l) => !cov.has(l.id));
    const ids = new Set(list.map((l) => l.id));
    const open = [...new Set(m.issues.filter((i) => i.status === 'open' && ids.has(i.node)).map((i) => i.node))];
    const topics = [...new Set(list.map((l) => l.topic))].map((t) => `${t} ${left.filter((l) => l.topic === t).length} of ${list.filter((l) => l.topic === t).length}`);
    const next = left.filter((l) => l.ready && !said.has(l.id)).slice(0, NEXT_LESSONS);
    const knownHere = list.filter((l) => said.has(l.id));
    return `${(SUBJECT_LEVELS[subject] ? SUBJECT_LEVELS[subject] + ' ' : '').toUpperCase()}${(SUBJECT_TITLES[subject] || subject).toUpperCase()}: ${list.length - left.length} of ${list.length} lessons covered.
Lessons left in each topic, in course order: ${topics.join('; ')}.
Next lessons in course order: ${next.map((l) => `${l.title} (${l.id})`).join('; ') || 'none left'}.
${knownHere.length ? `They say they already know (not yet checked, so skipped in suggestions): ${knownHere.map((l) => `${l.title} (${l.id})`).join('; ')}.
` : ''}Last covered: ${m.covered.filter((id) => ids.has(id)).slice(-NEXT_LESSONS).map(lessonTitle).join('; ') || 'none yet'}.
Lessons with open issues: ${open.join(', ') || 'none'}.`;
  });
  const other = m.covered.filter((id) => !NODES.has(id)), otherKnown = (m.known || []).filter((id) => !NODES.has(id));
  return `THE STUDENT'S LESSON PROGRESS:\n${plans.join('\n') || 'No lessons covered yet.'}${other.length ? `\nAlso covered: ${other.join('; ')}.` : ''}${otherKnown.length ? `\nThey also say they already know: ${otherKnown.join('; ')}.` : ''}`;
}

export function memoryText(m: TutorMemory): string {
  const open = m.issues.filter((i) => i.status === 'open');
  const fixed = m.issues.filter((i) => i.status === 'fixed').slice(-8);
  return `WHAT YOU REMEMBER ABOUT THIS STUDENT (your own records from earlier sessions):
Notes: ${m.notes || '(nothing yet)'}
Open issues (specific things still wrong, with ids):
${open.map((i) => `- ${i.id} [${i.subject}${i.node ? ', ' + i.node : ''}] ${i.text}`).join('\n') || '- none recorded'}
Recently fixed: ${fixed.map((i) => `${i.id} ${i.text}`).join('; ') || 'none'}
Your ratings of their understanding (lesson id: percent): ${Object.entries(m.understanding || {}).slice(-40).map(([k, v]) => `${k}: ${v}%`).join('; ') || 'none yet'}`;
}
