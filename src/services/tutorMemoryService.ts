import { supabaseAdmin } from './supabaseAdmin';
import { MATHS_NODE_IDS } from '../constants/lessons/generated';

// What LastMind remembers about a student: its own short notes, and how secure each knowledge-map node is.
// Kept in tutor_memory (scripts/2026-12-01_create_tutor_memory.sql). Until that table exists, the copy the browser
// sends is used and handed back updated, so memory still works on that device.
export interface TutorMemory { notes: string; topics: Record<string, 'secure' | 'working' | 'shaky'> }

const LEVELS = new Set(['secure', 'working', 'shaky']);
const NODES = new Set(MATHS_NODE_IDS);
const MAX_NOTES = 1500;
let tableMissing = false;

export function cleanMemory(raw: any): TutorMemory {
  const notes = typeof raw?.notes === 'string' ? raw.notes.slice(0, MAX_NOTES) : '';
  const topics: TutorMemory['topics'] = {};
  if (raw?.topics && typeof raw.topics === 'object') {
    for (const [k, v] of Object.entries(raw.topics)) if (NODES.has(k) && LEVELS.has(String(v))) topics[k] = v as any;
  }
  return { notes, topics };
}

export async function loadMemory(userId: string, fromBrowser: unknown): Promise<TutorMemory> {
  if (!tableMissing) {
    const { data, error } = await supabaseAdmin.from('tutor_memory').select('notes, topics').eq('user_id', userId).maybeSingle();
    if (!error && data) return cleanMemory(data);
    if (error) {
      if (/tutor_memory|relation|schema cache/i.test(error.message || '')) { tableMissing = true; console.warn('tutor_memory table is missing: memory is kept in the browser until it is created.'); }
      else console.error('Could not read tutor memory:', error.message);
    }
  }
  return cleanMemory(fromBrowser);
}

// The model sends back its revised notes and any topics whose security changed.
export function mergeMemory(old: TutorMemory, update: any): TutorMemory | null {
  if (!update || typeof update !== 'object') return null;
  const next = cleanMemory({ notes: typeof update.notes === 'string' ? update.notes : old.notes, topics: { ...old.topics, ...(update.topics || {}) } });
  if (next.notes === old.notes && JSON.stringify(next.topics) === JSON.stringify(old.topics)) return null;
  return next;
}

export async function saveMemory(userId: string, memory: TutorMemory): Promise<void> {
  if (tableMissing) return;
  const { error } = await supabaseAdmin.from('tutor_memory').upsert({ user_id: userId, notes: memory.notes, topics: memory.topics, updated_at: new Date().toISOString() });
  if (error) {
    if (/tutor_memory|relation|schema cache/i.test(error.message || '')) tableMissing = true;
    else console.error('Could not save tutor memory:', error.message);
  }
}

export function memoryText(m: TutorMemory): string {
  const topics = Object.entries(m.topics).map(([k, v]) => `${k}: ${v}`).join(', ');
  return `WHAT YOU REMEMBER ABOUT THIS STUDENT (your own notes from earlier sessions):\n${m.notes || '(nothing yet)'}\nKnowledge-map nodes: ${topics || '(none recorded yet)'}`;
}
