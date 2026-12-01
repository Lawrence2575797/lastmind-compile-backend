import { supabaseAdmin } from './supabaseAdmin';
import { MATHS_NODE_IDS, MATHS_LESSON_ORDER } from '../constants/lessons/generated';

// What LastMind remembers about a student. Not a score: its own short notes, the specific issues it has seen in their work
// (each tied to a knowledge-map node where there is one, and marked fixed once they have shown it is), and what has been covered.
// The aim is full marks in every subject, so what matters is what is still wrong and what is still to cover.
// Kept in tutor_memory (scripts/2026-12-01_create_tutor_memory.sql). Until that table exists, the copy the browser sends is used and handed back updated.
export interface TutorIssue { id: string; subject: string; node: string; text: string; status: 'open' | 'fixed'; at: string }
export interface TutorMemory { notes: string; issues: TutorIssue[]; covered: string[] }

const NODES = new Set(MATHS_NODE_IDS);
const MAX_NOTES = 1500, MAX_ISSUES = 80, MAX_COVERED = 400;
let tableMissing = false;

const str = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

export function cleanMemory(raw: any): TutorMemory {
  const notes = str(raw?.notes, MAX_NOTES);
  const issues: TutorIssue[] = (Array.isArray(raw?.issues) ? raw.issues : [])
    .map((i: any, k: number) => ({ id: str(i?.id, 12) || 'i' + (k + 1), subject: str(i?.subject, 40) || 'Maths', node: NODES.has(i?.node) ? i.node : '', text: str(i?.text, 300), status: i?.status === 'fixed' ? 'fixed' : 'open', at: str(i?.at, 30) || new Date().toISOString() }))
    .filter((i: TutorIssue) => i.text);
  const covered = new Set<string>((Array.isArray(raw?.covered) ? raw.covered : []).map((c: unknown) => str(c, 80)).filter(Boolean));
  // an older copy recorded nodes as secure / working / shaky: secure ones count as covered
  if (raw?.topics && typeof raw.topics === 'object') for (const [k, v] of Object.entries(raw.topics)) if (v === 'secure' && NODES.has(k)) covered.add(k);
  return { notes, issues: issues.slice(-MAX_ISSUES), covered: [...covered].slice(-MAX_COVERED) };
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
  const next: TutorMemory = { notes: old.notes, issues: old.issues.map((i) => ({ ...i })), covered: [...old.covered] };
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
  if (!changed) return null;
  // the oldest fixed issues go first when the list is long
  while (next.issues.length > MAX_ISSUES) { const k = next.issues.findIndex((i) => i.status === 'fixed'); next.issues.splice(k >= 0 ? k : 0, 1); }
  next.covered = next.covered.slice(-MAX_COVERED);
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

// What is covered and what comes next in maths, worked out from the knowledge map: a lesson counts as covered when it, or all its ideas, are.
function mathsPlan(m: TutorMemory): string {
  const cov = new Set(m.covered);
  const done = (l: typeof MATHS_LESSON_ORDER[number]) => cov.has(l.id) || (l.ideas.length > 0 && l.ideas.every((i) => cov.has(i)));
  const left = MATHS_LESSON_ORDER.filter((l) => !done(l));
  const ready = left.filter((l) => l.needs.every((id) => { const p = MATHS_LESSON_ORDER.find((x) => x.id === id); return !p || done(p); }));
  const blocking = m.issues.filter((i) => i.status === 'open' && i.subject === 'Maths');
  return `MATHS COVERAGE (GCSE Higher map): ${MATHS_LESSON_ORDER.length - left.length} of ${MATHS_LESSON_ORDER.length} lessons covered.
Not yet covered, in teaching order: ${left.map((l) => l.title + (l.written ? '' : ' (no lesson page yet)')).join('; ') || 'none'}.
Ready now (everything they need is covered): ${ready.map((l) => l.title + (l.written ? ' [lesson available]' : '')).join('; ') || 'none'}.
Open maths issues: ${blocking.length}.`;
}

export function memoryText(m: TutorMemory): string {
  const open = m.issues.filter((i) => i.status === 'open');
  const fixed = m.issues.filter((i) => i.status === 'fixed').slice(-8);
  return `WHAT YOU REMEMBER ABOUT THIS STUDENT (your own records from earlier sessions):
Notes: ${m.notes || '(nothing yet)'}
Open issues (specific things still wrong, with ids):
${open.map((i) => `- ${i.id} [${i.subject}${i.node ? ', ' + i.node : ''}] ${i.text}`).join('\n') || '- none recorded'}
Recently fixed: ${fixed.map((i) => `${i.id} ${i.text}`).join('; ') || 'none'}
Covered: ${m.covered.join(', ') || 'nothing recorded yet'}
${mathsPlan(m)}`;
}
