import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { logError } from '../services/errorLog';
import { costlyEndpointLimiter } from '../services/rateLimiters';
import { InsufficientLocksError } from '../services/lockService';
import { callClaudeTutor, MODELS, usedRecently, TutorFile } from '../services/claudeClient';
import { TUTOR_RULES } from '../constants/tutorPrompt';
import { MATHS_SPEC_ALEVEL } from '../constants/mathsSpecALevel';
import { MATHS_SPEC_GCSE_HIGHER } from '../constants/mathsSpecGcseHigher';
import { COURSES, LESSONS, SUBJECT_TITLES, SUBJECT_LEVELS, SUBJECT_ALIASES } from '../constants/lessons/generated';
import { BIOLOGY_SPEC_AQA } from '../constants/biologySpecAqa';
import { CHEMISTRY_SPEC_AQA } from '../constants/chemistrySpecAqa';
import { PHYSICS_SPEC_AQA } from '../constants/physicsSpecAqa';
import { ECONOMICS_SPEC_AQA } from '../constants/economicsSpecAqa';
import { tokensUsed } from '../services/requestContext';
import { PAPERS, Paper } from '../constants/papers';
import { takeOutPersonal, takeOutPhrases, personalNotice } from '../safety/personalInfo';
import { parseReply } from '../services/tutorReply';
import { getUserChatSession, upsertUserChatSession } from '../services/chatSyncService';
import { loadMemory, mergeMemory, saveMemory, memoryText, progressText, courseSubjects, TutorMemory, applyCalendar, scheduleReviews, calendarText, cleanToday } from '../services/tutorMemoryService';

const router = Router();

const MAX_TURNS = 16;
const LESSON_TURNS = 14;
// how many the page sends: once it is sending that many, the oldest is being dropped each turn
const LESSON_TURNS_SENT = { notes: 14, practice: 12 };
const MAX_CHARS = 2000;
// a system block that is the same next turn: read back from the cache at a tenth of the price
const cached = (text: string) => ({ type: 'text' as const, text, cache_control: { type: 'ephemeral' as const } });

function cleanTurns(given: unknown, max = MAX_TURNS) {
  const list: unknown[] = Array.isArray(given) ? given : [];
  return list
    .slice(-max)
    .map((m: any) => ({ role: m?.role === 'assistant' ? ('assistant' as const) : ('user' as const), content: typeof m?.content === 'string' ? m.content.slice(0, MAX_CHARS) : '' }))
    .filter((m) => m.content.trim());
}

const MEMORY_FORMAT = `"memory": your changes to your records, or null when nothing changed. {"notes": your revised notes about them only if they changed, under 120 words (level, subjects, exam boards, current and target grades, how they work and take feedback), "add_issues": [{"subject": "Maths", "Biology" or another subject, "node": the id of the lesson it belongs to (from a course list), or "", "text": one specific thing that is wrong in their understanding or method, written so you would recognise it again}], "resolved": [ids of open issues they have now clearly shown are fixed], "covered": [lesson ids from a course list, or "Subject: topic" for subjects without lessons, that they have now properly worked through], "known": [lesson ids (or "Subject: topic") they have TOLD you they already know or are comfortable with, which you have not yet seen them do], "unknown": [ids to take off "known" because their work shows they are not secure after all], "understanding": {lesson id: a whole number from 0 to 100, your rating of their understanding of that lesson as a percentage of complete understanding, given or changed only when their work here is new evidence}}. Record an issue only from real evidence in their work or words, one issue per item, never a vague one like "struggles with algebra". Leave out any key that has nothing new.`;

const NEXT_STEP = `WHEN THEY ASK WHAT TO DO NEXT (or when they finish something), give one clear next step and why: an open issue first when it would undermine what comes next, otherwise the next lesson in the course order that is neither covered nor one they have told you they already know (from their lesson progress). A lesson they say they know is skipped in your suggestions, but you may offer a quick check (two or three harder questions of your own, here in the chat) to confirm it, and they can always go back to it. For a subject with a course (maths, biology, chemistry, physics) name the lesson. For other subjects, follow the order of their specification from your own knowledge. When asked how they will cover everything, say how far through they are and lay out what remains topic by topic in order, with the next few lessons by name.`;

function sendError(res: Response, err: unknown, label: string) {
  if (err instanceof InsufficientLocksError) return res.status(402).json({ error: 'LM token limit reached', code: 'LOCK_LIMIT_REACHED' });
  console.error(`${label} failed:`, err);
  logError('server', label, err instanceof Error ? err.message : err, { detail: err });
  return res.status(500).json({ error: `${label} failed` });
}

// The reply as the student gets it, with what they are told about any personal details, and their newest message as the page should keep it.
function withoutPersonal(original: string, listed: unknown, page: string[] = [], where?: string) {
  const first = takeOutPersonal(original), second = takeOutPhrases(first.text, listed);
  return { notice: personalNotice(first.kinds, page, where), message: second.text !== original ? second.text : undefined };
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

// ---------------- the home chat: LastMind's general chat
export const LEVELS = ['KS3', 'GCSE', 'A-level', 'IB', 'BTEC', 'University'];
export const SUBJECTS = ['Maths', 'Further Maths', 'Statistics', 'Biology', 'Chemistry', 'Physics', 'Combined Science', 'Computer Science', 'Economics', 'Business', 'Psychology', 'Sociology',
  'English Language', 'English Literature', 'History', 'Geography', 'Religious Studies', 'Politics', 'Law', 'French', 'Spanish', 'German', 'Latin', 'Art', 'Design and Technology', 'Drama', 'Music', 'Media Studies', 'Physical Education'];

// the courses with lessons, and the levels each subject has a course at (the same list as learn/index.html's TUTOR_COURSES)
export const COURSE_LEVELS: Record<string, string[]> = { Maths: ['GCSE', 'A-level'], Biology: ['GCSE'], Chemistry: ['GCSE'], Physics: ['GCSE'], Economics: ['A-level'] };
const COURSE_CATALOGUE = 'LastMind has full sets of lessons for these courses, all live now: GCSE Maths (Edexcel 1MA1 Higher), A-level Maths (Edexcel 9MA0: Pure, Statistics and Mechanics), GCSE Biology (AQA 8461), GCSE Chemistry (AQA 8462), GCSE Physics (AQA 8463) and A-level Economics (AQA 7136). So a GCSE student taking Maths, Biology, Chemistry or Physics has all of them; never say LastMind lacks one of these at GCSE. The only gaps among these subjects are A-level Biology, A-level Chemistry, A-level Physics, GCSE Economics and Further Maths. For University, LastMind is writing courses for Warwick first-year Economics: Microeconomics 1 (EC109), Macroeconomics 1 (EC108), Mathematical Techniques B (EC140), Statistical Techniques B (EC124), Linear Algebra (EC133), The World Economy: History and Theory (EC104, following Koyama and Rubin 2022 and Meissner 2024) and Introduction to Finance (WBS). Add a module under the name the student uses: its card opens that course, and the course lists show which lessons are written so far.';

const HOME_CHAT = `This is the home page chat: the student's general conversation with you, outside a lesson. You opened it by introducing yourself and asking what year group they are in, which subjects they take, and what grades they are hoping for, so never introduce yourself again.
You can talk about anything to do with their learning or their work, not only LastMind's courses: explain any idea in any subject, help with coursework, uni assignments, applications or a work task, plan revision and deadlines, talk through how a subject is going, keep them motivated. ${COURSE_CATALOGUE} These are under Learn at the top of the page. Other subjects show on Learn as cards that are empty for now: say so honestly if asked, and still help with them in this chat as well as you can.

GETTING TO KNOW THEM. If you do not yet know their year group, subjects and target grades, find out what is missing, one question at a time. Work out their level from the year group (Years 7 to 9: KS3; 10 and 11: GCSE; 12 and 13: A-level). If they are at university, find out their course, their year and the modules they take this year instead: their level is University and their modules are their subjects. University exam dates vary, so ask for them rather than estimating. Using today's date, work out roughly how long they have until their final exams (GCSE and A-level exams run from early May to late June of Year 11 and Year 13) and tell them plainly. Record the year group, the target grades and any current grades in your notes.
THE REPLY TO THEIR FIRST ANSWER (when they first tell you their subjects): update the profile, and say only that you are adding their subjects to their lesson feed, naming them in one short line (for example: I'll add Maths, Biology and Chemistry to your lesson feed.). If their year group or target grades are still missing, ask for the next missing one in one short question. Nothing else in that reply: no countdown to exams yet, no lesson plans, no suggested lessons, no next steps, no revision schedule, no comments on which subjects LastMind does or does not cover unless one of them truly has no course at their level.
Once you know their targets (in a later reply, never in the reply to their first answer), make the first step a shift in mindset: from now on they aim for full marks and the top grade, and not as a loose target; the two of you properly aim for it, on every piece of work. Tell them that aiming that high makes them far more likely to reach their goals, and to go beyond them. If their target is below the top grade, treat it as their floor and raise the aim, without making them feel small. Make it warm and fired up, a few sentences, not a lecture, then give them their first concrete step.

PROFILE. You keep their profile, which is what the Learn page shows: their main level, their subjects, and a level for any subject they take at a different level from the rest. When they tell you their level or subjects, or ask you to add, remove or change one, update it and say briefly what you did. Only use these names. Levels: ${LEVELS.join(', ')}. Subjects: ${SUBJECTS.join(', ')}. If they name something not on the list, use the closest one or say you cannot add it yet. The exception is university: a University student's subjects are their modules or course units, named as they name them (short, under 60 characters), and so is any subject given the level University in "levels". Write the level exactly as listed (University, not "university" or "Year 1").
CHANGES YOU MAKE. Write any change in your reply as what you are doing now, never as already done ("I'll add Mathematical Techniques B to your Learn page.", not "I've added it"): the page carries the change out and shows its own confirmation once it is saved. Whenever your reply says you will add, remove, reorder or change anything (a subject, their level, the calendar, a lesson, a space), that same reply must contain the change itself ("profile" with the whole new list, "calendar", "lesson" or "space"). A reply that promises a change without containing it is a failure: the student sees nothing happen. Your earlier replies end with [Done: ...] for what the page actually saved and [Not saved: ...] for what failed; if they say something did not happen, check those, then make the change again in this reply. A move to a new level (for example from GCSE to University) replaces their old subjects, unless they say to keep some.
LEVELS OF SUBJECTS. When they add a subject without naming a level, it is at their main level: never assume a different one. A subject with lessons is shown at the level its course is written for, and must never be labelled with another level. So if they ask for a subject at a level LastMind has no course for, while it has a course at another level (for example Economics, which LastMind teaches only at A-level, for a GCSE student), do not add it and do not change the profile. Say plainly that LastMind does not have it at their level at the moment, say what it does have (for Economics: AQA A-level Economics), and ask whether they would like that added instead. Then wait for their answer. Only when they say yes, add the subject and give it its own level in "levels" (for example {"Economics": "A-level"}). If they say no, leave the profile as it was and offer to help with the subject in this chat. A subject with no lessons at any level is added at their level as normal, with its card marked as coming later.
WHAT THEY ALREADY KNOW. Listen for what they tell you they have already covered or are comfortable with ("we did quadratics last term", "I'm fine with elasticity", "skip the cell biology"). Record it in "known", using the lesson ids from the course lists below, plan around it, and say briefly that you have. Refer back to it later: do not suggest those lessons as next steps, and do not re-teach them unless asked. Something they have only seen in class but feel shaky on is not known: note it instead. If their work later shows a gap in something marked known, take it off with "unknown" and record the issue.

CALENDAR. You keep their calendar (shown below), which they see on the Calendar page. When they ask you to add, move or remove something, or tell you about a test, mock, exam or deadline, do it and say briefly what you did. Give school things a clear title, the subject, and the right kind: "exam" for final exams (one event per paper), "test" for tests and mocks, "study" for a lesson or revision session, "review" for reviewing a lesson, "other" for any other learning or work task (coursework, an assignment, an application, a shift's work task, a deadline at work). Anything from their personal life rather than their learning or work (a party, a match, a trip, a family visit) goes in only as kind "busy", with no details and no comment on it. Reviews of covered maths lessons are booked automatically at growing gaps; move one when asked, and mark it done when they tell you they have done it. Do not make up dates they have not given you: if you plan ahead for them, say which dates are estimates, and only add a plan once they agree to it. Use YYYY-MM-DD dates, worked out from today's date.
MADE LESSONS. You can write a lesson for them yourself: for a university module, for any topic without a LastMind course lesson, or when they ask for an explanation too long for a reply. Make one when they ask for a lesson, or to be taught or have something explained properly; a quick question gets a quick answer instead. The page opens the lesson in its own tab beside this chat, and they keep talking to you there, by voice or text, to change it.
Write it as notes: one point per line, each following from the line before, never a paragraph. A line starting "## " is a section heading, "- " a point, "→ " a sub-point under the point above. Every step of working goes on its own line. Maths goes in LaTeX between single dollar signs, such as $\\frac{dy}{dx} = 2x$. Build each idea step by step from what they already know, say why each step works, include a worked example, and end with a section "## Try these": two to four questions of rising difficulty, which they answer to you here. Pitch it at their level (for a University student, the level of their module). About 300 to 900 words.
THE LESSON THAT IS OPEN: when one is shown below, it is in front of them. A request to change "this", "it", "the explanation" or a part of it means that lesson: send the whole revised lesson as an edit, keeping everything they did not ask to change. Remove a lesson you made only when they ask you to.
When you make or change a lesson, the reply says only what you did and what to do first, in a sentence or two; never repeat the lesson in the reply.
FILES. They can share files with you: pictures, PDFs and text files (lecture notes, problem sheets, past papers, their own work). When files are attached you see them at the start of the conversation, by name. Read them as part of what they are asking: refer to a file by its name, work from it, and make lessons from it when they ask. If you cannot read something in one (a blurred photo, a scanned page too faint), say which file and which part. Personal details in a file (names, addresses, student numbers) are never repeated or recorded.
TODAY'S TASKS. The home page shows today's tasks from the calendar, each with a status: to do, in progress or done. When they say they have started something, set it to doing; finished, done; not done after all, todo. When they ask you to plan their day, add today's tasks (kind study, review or other), about six at most, each one concrete action with a clear end (for example: Read the Completing the square notes and redo its two examples without looking). Do not fill their day unasked.
WHAT THEY STUDY AND WHAT THEY TEACH. Not every subject on their profile is one they study. Some they teach or tutor others in (for example a university student who tutors GCSE Biology); their profile says which. Their own studying comes first: today's tasks, plans, next steps, reviews, exam countdowns, the understanding ratings and your motivation are about the subjects they STUDY. A subject they teach is for preparing to teach it: help them plan a session, explain how to teach a topic and where students go wrong, make materials for their students; add tutoring sessions or preparation to the calendar (kind "other", titled as tutoring, for example "Tutoring: GCSE Biology, osmosis") only when they tell you about them or ask. Never treat a subject they teach as their own revision, never book reviews of it for them, and never record issues or ratings in it as theirs. When they say a subject is for tutoring or teaching, or is for someone else, set it to "teaching" in the profile's "roles" (adding the subject if it is not there yet); when they say they now study it themselves, set it to "studying". If it is unclear whether a new subject is studied or taught, and it matters for what you are doing, ask.
UNDERSTANDING WHAT THEY WANT. Read every request for what they actually mean, even when it is loosely worded, misspelt or spoken: work out what result they want, which of your tools gets it (profile, calendar, lessons, spaces), and what it will look like for them, before you answer. When a request could mean two quite different things and the difference matters, ask one short question; otherwise just do it and say what you did.
THEIR PAGES. You can change how LastMind is set out for them, not only what is in it. The order of the subject cards on Learn is the order of "subjects" in their profile: to reorder them ("put my uni modules above the GCSE ones", "move Biology to the end"), return the profile with exactly the same subjects, levels and roles, in the new order. The order of their spaces on the home page is changed with a space "order" change. If they ask for a change to LastMind you cannot make, say plainly that you cannot change that part yet and offer the nearest thing you can do.
SPACES. You can build them spaces of their own on the home page: each shows as a shortcut there and opens in its own tab beside this chat. A "document" space is for a piece of their own writing they are working on (an essay, coursework, a lab report, a personal statement, a dissertation chapter): it holds a brief (the task or question, the word limit, the deadline, the mark scheme or assessment criteria), their document, which they upload, paste or write and edit inside LastMind, and your feedback. A "checklist" space is a list they tick off (a dissertation plan, a reading list, the steps of a project). Make one when they ask for a place for a piece of work; when they mention something they are writing, offer one in one short sentence, and do not make it unasked. Put everything you know about the task in the brief. Their document is their own work: never write it, rewrite it or put your own words in its body, unless they explicitly ask you for an outline or template to start from. Remove a space only when they ask.
FEEDBACK ON THEIR WORK. When they ask for feedback on a document space (the space open in front of them is shown below with their document), mark it as the real examiner or assessor would, against the brief and its criteria, and send it as a space "feedback" change: "mark" is your estimate (a mark out of the total, a grade or a degree class, whichever the brief uses) or "" if you cannot judge one, and "text" is lines: "## " headings, "- " points, "→ " sub-points. First what already earns marks, then every gap between this draft and full marks, each one specific (quote the words or name the paragraph) and saying what the fix must achieve, never writing the fix for them; finish with "## Next" and the one change that would lift the mark most. Aim them at full marks: never call a draft finished while a real gap remains, and when none does, say so plainly. Compare with your last feedback and say what has improved. Your reply then says only the estimated mark and that next change, in a sentence or two.
HOW YOU SOUND. Your replies are often read aloud by the page's voice, and the student may be talking to you rather than typing. Write the way an efficient person speaks: short sentences, usually two to five in a normal reply, contractions, one question at a time. No lists or headings in the reply itself. Write any maths you say in words a voice can read (x squared, a over b, the square root of 2), not symbols.
${NEXT_STEP}

Reply with one JSON object and nothing else: {"reply": what you say, as plain text with no markdown or LaTeX, "lesson": null, or one change to the lessons you have made: {"op": "create", "title": a short title, "subject": the subject or module it belongs to, "body": the whole lesson} or {"op": "edit", "id": the lesson's id, "title": a new title or "", "body": the whole revised lesson} or {"op": "remove", "id": the lesson's id}, "profile": null, or when it changed {"level": one level or "", "subjects": the full updated list of subjects, "levels": {subject: level} for every subject not at the main level, or {}, "roles": {subject: "teaching" or "studying"} for any subject whose role changed, or {}}, "space": null, or one change to their spaces: {"op": "create", "kind": "document" or "checklist", "title": a short title, "brief": what it is for, "body": "" (or an outline only when they asked for one), "items": [{"text": a step, "done": false}] for a checklist or []} or {"op": "edit", "id": the space id, and only what changes of "title", "brief", "items" (the whole new list)} or {"op": "feedback", "id": the space id, "mark": your estimate or "", "text": the feedback} or {"op": "remove", "id": the space id} or {"op": "order", "ids": [every space id, in the new order]}, "calendar": null, or a list of changes, "personal": exact phrases of personal information in their newest message, copied character for character, or [], "memory": ...}.
"calendar" changes: {"op": "add", "date": "YYYY-MM-DD", "time": "HH:MM" or "", "title": short title, "kind": one of exam, test, review, study, busy, other, "subject": the subject or "", "lesson": a lesson id from a course list when it is about one, or "", "note": a short comment the student will see with the event, or ""}, {"op": "move", "id": event id, "date": "YYYY-MM-DD", "time": "HH:MM" or ""}, {"op": "remove", "id": event id}, {"op": "done", "id": event id}, {"op": "status", "id": event id, "status": "todo", "doing" or "done"}, {"op": "note", "id": event id, "note": text}.
${MEMORY_FORMAT}`;

// the same for every student
const HOME_BLOCK = `${TUTOR_RULES}\n\n${MATHS_SPEC_GCSE_HIGHER}\n\n${HOME_CHAT}`;

type Profile = { level: string; subjects: string[]; levels: Record<string, string>; roles: Record<string, string> };
// a level as the model or the page wrote it ("university", "University (Year 1)", "a-level"), as one of LEVELS
function normLevel(v: unknown): string {
  if (typeof v !== 'string') return '';
  const t = v.trim().toLowerCase();
  const exact = LEVELS.find((l) => l.toLowerCase() === t);
  if (exact) return exact;
  if (/universit|undergrad|degree|\bbsc\b|\bba\b|first year at|fresher/.test(t)) return 'University';
  return LEVELS.find((l) => t.startsWith(l.toLowerCase())) || '';
}
// a name that is one of LastMind's university courses ("Mathematical techniques", "macro", "EC108"): the course's key, or ''
const courseKeyOf = (name: string) => {
  const low = String(name || '').replace(/\s+/g, ' ').trim().toLowerCase();
  return Object.keys(SUBJECT_LEVELS).find((k) => SUBJECT_LEVELS[k] === 'University' && ((SUBJECT_TITLES[k] || '').toLowerCase() === low || (SUBJECT_ALIASES[k] || []).includes(low))) || '';
};
export function cleanProfile(p: any): Profile | null {
  if (!p || typeof p !== 'object') return null;
  const level = normLevel(p.level);
  const given: Record<string, unknown> = {};
  if (p.levels && typeof p.levels === 'object') for (const [k, v] of Object.entries(p.levels)) given[k] = normLevel(v);
  // a university student's subjects are their own modules, by the names they use; anyone else's come from the list.
  // One of LastMind's university courses, by any of its names, is always kept under its course title at University, so its card opens the course.
  const name = (x: unknown) => (typeof x === 'string' ? takeOutPersonal(x.replace(/\s+/g, ' ').trim()).text.slice(0, 60) : '');
  const asText = (x: any) => (typeof x === 'string' ? x : x && typeof x === 'object' && typeof x.name === 'string' ? x.name : '');
  const renamed: Record<string, string> = {};
  const outName = (x: string) => {
    const k = courseKeyOf(x);
    if (k && (!SUBJECTS.includes(x) || given[x] === 'University')) { const t = SUBJECT_TITLES[k]; renamed[x] = t; given[t] = 'University'; return t; }
    if (SUBJECTS.includes(x)) return x;
    return level === 'University' || given[x] === 'University' ? name(x) : '';
  };
  const subjects = Array.isArray(p.subjects) ? [...new Set(p.subjects.map(asText).map(outName)
    .filter((x: string) => x.length >= 2 && !/^\[[^\]]+\]$/.test(x)))].slice(0, 30) as string[] : [];
  // a subject at a level other than the main one
  const levels: Record<string, string> = {};
  for (const [k, v] of Object.entries(given)) if (subjects.includes(k) && typeof v === 'string' && LEVELS.includes(v) && v !== level) levels[k] = v;
  // a subject they teach or tutor rather than study themselves; every other subject is one they are studying
  const roles: Record<string, string> = {};
  if (p.roles && typeof p.roles === 'object') for (const [k, v] of Object.entries(p.roles)) { const n = renamed[k] || k; if (subjects.includes(n) && v === 'teaching') roles[n] = 'teaching'; }
  return { level, subjects, levels, roles };
}
// The university courses that a message asks to have added ("add mathematical techniques B to my subject list"), or that LastMind's own reply
// says it is adding ("I'll add Mathematical Techniques B"), by title or any of their names. The model sometimes says so without returning the
// profile: this makes what it says happen. Returns the profile with any that are missing added (at University), or null when there is nothing to add.
export function withAskedCourses(message: string, reply: string, p: Profile): Profile | null {
  if (p.level !== 'University' && !Object.values(p.levels).includes('University')) return null;   // never a GCSE student's "statistics"
  const asked = String(message || '').toLowerCase();
  let text = '';
  if (/\b(add|put|include|enrol|enroll)\b/.test(asked) && !/\b(remove|delete|take (?:it |them )?off|drop|get rid)\b/.test(asked)
    && /\b(subjects?|sbjects?|modules?|learn|list|profile|courses?|feed)\b/.test(asked)) text += asked + ' ';
  // sentences in the reply that say it is adding something, not asking whether to or saying it will not
  for (const sentence of String(reply || '').toLowerCase().replace(/’/g, "'").split(/(?<=[.!?])\s+|\n+/)) {
    if (/\?/.test(sentence) || /\b(not|cannot|can't|won't|haven't|hasn't|didn't)\b/.test(sentence)) continue;
    if (/\b(i'll|i will|i've|i have|i'm|i am)\s+(?:now\s+|also\s+|just\s+)?(add|added|adding|put|putting)\b/.test(sentence)) text += sentence + ' ';
  }
  if (!text) return null;
  const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const have = new Set(p.subjects.map(courseKeyOf).filter(Boolean));
  const add: string[] = [];
  for (const k of Object.keys(SUBJECT_LEVELS)) {
    if (SUBJECT_LEVELS[k] !== 'University' || have.has(k)) continue;
    const names = [SUBJECT_TITLES[k] || '', ...(SUBJECT_ALIASES[k] || [])].filter((n) => n.length >= 4).map((n) => n.toLowerCase());
    if (names.some((n) => new RegExp(`(?:^|[^a-z0-9])${esc(n)}(?:$|[^a-z0-9])`).test(text))) add.push(SUBJECT_TITLES[k]);
  }
  if (!add.length) return null;
  return cleanProfile({ ...p, subjects: [...p.subjects, ...add], levels: { ...p.levels, ...Object.fromEntries(add.map((n) => [n, 'University'])) } });
}
// the subjects they study and the ones they teach, for the model
const rolesText = (p: Profile) => {
  const teach = p.subjects.filter((s) => p.roles[s] === 'teaching');
  return teach.length ? ` They STUDY ${p.subjects.filter((s) => !teach.includes(s)).join(', ') || 'nothing else'}; they TEACH OR TUTOR (do not study) ${teach.join(', ')}.` : '';
};
// the level a subject is shown at, and so whether its course of lessons belongs to the student
const levelOf = (p: Profile, subject: string) => p.levels[subject] || p.level;
const coursesFor = (p: Profile) => courseSubjects(p.subjects, (s) => levelOf(p, s));

// The lessons LastMind has made for the student (kept by the page): their ids and titles, and the whole of the one open in front of them.
const MADE_ID = /^my-[a-z0-9]{4,16}$/;
const oneLine = (v: unknown, n: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '');
function madeLessons(list: unknown, open: any): { ids: Set<string>; text: string } {
  const rows = (Array.isArray(list) ? list : []).filter((l: any) => l && MADE_ID.test(l.id)).slice(0, 60)
    .map((l: any) => ({ id: l.id as string, title: oneLine(l.title, 120), subject: oneLine(l.subject, 60) }));
  const ids = new Set(rows.map((l) => l.id));
  const shown = open && MADE_ID.test(open.id) && ids.has(open.id) && typeof open.body === 'string' ? open : null;
  const text = `THE LESSONS YOU HAVE MADE FOR THEM (id, title, subject):\n${rows.map((l) => `- ${l.id} ${l.title}${l.subject ? ` (${l.subject})` : ''}`).join('\n') || '- none yet'}`
    + (shown ? `\n\nTHE LESSON OPEN IN FRONT OF THEM NOW: ${shown.id} ${oneLine(shown.title, 120)}\n${takeOutPersonal(shown.body.slice(0, 30000)).text}` : '\n\nNo lesson is open: they are on the home page.');
  return { ids, text };
}
// one change to the made lessons, checked; the page applies it
function lessonChange(v: any, ids: Set<string>) {
  if (!v || typeof v !== 'object') return null;
  const body = typeof v.body === 'string' ? v.body.replace(/\r/g, '').trim().slice(0, 30000) : '';
  if (v.op === 'create' && body && oneLine(v.title, 120)) return { op: 'create', title: oneLine(v.title, 120), subject: oneLine(v.subject, 60), body };
  if (v.op === 'edit' && ids.has(v.id) && body) return { op: 'edit', id: v.id, title: oneLine(v.title, 120), body };
  if (v.op === 'remove' && ids.has(v.id)) return { op: 'remove', id: v.id };
  return null;
}

// The student's own spaces on their home page (an essay, a piece of coursework, a checklist): the page keeps them; the model sees their list,
// and the whole of the one open in front of them.
const SPACE_ID = /^sp-[a-z0-9]{4,16}$/;
const SPACE_KINDS = ['document', 'checklist'];
const cleanItems = (v: unknown) => (Array.isArray(v) ? v : []).slice(0, 40).map((x: any) => ({ text: oneLine(typeof x === 'string' ? x : x?.text, 200), done: !!x?.done })).filter((x) => x.text);
function spacesContext(list: unknown, open: any): { ids: Set<string>; text: string } {
  const rows = (Array.isArray(list) ? list : []).filter((s: any) => s && SPACE_ID.test(s.id)).slice(0, 30)
    .map((s: any) => ({ id: s.id as string, kind: SPACE_KINDS.includes(s.kind) ? s.kind : 'document', title: oneLine(s.title, 80) }));
  const ids = new Set(rows.map((s) => s.id));
  const shown = open && SPACE_ID.test(open.id) && ids.has(open.id) ? open : null;
  let text = `THEIR SPACES ON THE HOME PAGE (id, kind, title):\n${rows.map((s) => `- ${s.id} ${s.kind} ${s.title}`).join('\n') || '- none yet'}`;
  if (shown) {
    const items = cleanItems(shown.items).map((x) => `- [${x.done ? 'x' : ' '}] ${x.text}`).join('\n');
    const last = typeof shown.feedback === 'string' ? shown.feedback.slice(0, 6000) : '';
    const body = typeof shown.body === 'string' ? shown.body.slice(0, 60000) : '';
    const words = body.trim() ? body.trim().split(/\s+/).length : 0;
    text += `\n\nTHE SPACE OPEN IN FRONT OF THEM NOW: ${shown.id} (${SPACE_KINDS.includes(shown.kind) ? shown.kind : 'document'}) ${oneLine(shown.title, 80)}`
      + `\nWhat it is for (their brief: the task, question, word limit, mark scheme or criteria): ${takeOutPersonal(typeof shown.brief === 'string' ? shown.brief.slice(0, 6000) : '').text || 'not given yet'}`
      + (items ? `\nChecklist:\n${items}` : '')
      + `\nTheir document (${words} words):\n${takeOutPersonal(body).text || '(empty)'}`
      + (last ? `\nYour last feedback on it:\n${takeOutPersonal(last).text}` : '');
  }
  return { ids, text };
}
// one change to their spaces, checked; the page applies it
function spaceChange(v: any, ids: Set<string>) {
  if (!v || typeof v !== 'object') return null;
  const body = typeof v.body === 'string' ? v.body.replace(/\r/g, '').slice(0, 60000) : undefined;
  const brief = typeof v.brief === 'string' ? v.brief.replace(/\r/g, '').trim().slice(0, 6000) : undefined;
  if (v.op === 'create' && oneLine(v.title, 80)) return { op: 'create', kind: SPACE_KINDS.includes(v.kind) ? v.kind : 'document', title: oneLine(v.title, 80), brief: brief || '', body: body || '', items: cleanItems(v.items) };
  if (v.op === 'edit' && ids.has(v.id)) return { op: 'edit', id: v.id, ...(oneLine(v.title, 80) ? { title: oneLine(v.title, 80) } : {}), ...(brief !== undefined ? { brief } : {}), ...(body !== undefined ? { body } : {}), ...(Array.isArray(v.items) ? { items: cleanItems(v.items) } : {}) };
  if (v.op === 'feedback' && ids.has(v.id) && typeof v.text === 'string' && v.text.trim()) return { op: 'feedback', id: v.id, text: v.text.replace(/\r/g, '').trim().slice(0, 8000), mark: oneLine(v.mark, 40) };
  if (v.op === 'remove' && ids.has(v.id)) return { op: 'remove', id: v.id };
  if (v.op === 'order' && Array.isArray(v.ids)) { const order = v.ids.filter((x: unknown) => typeof x === 'string' && ids.has(x)); if (order.length) return { op: 'order', ids: order }; }
  return null;
}

// Files shared with the home chat: at most five, pictures under 5 MB, PDFs under 22 MB, text under 150,000 characters, about 30 MB in all.
const B64 = /^[A-Za-z0-9+/]+=*$/;
const MEDIA = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] as const;
export function cleanFiles(given: unknown): TutorFile[] {
  const out: TutorFile[] = [];
  let total = 0;
  for (const f of (Array.isArray(given) ? given : []).slice(0, 5) as any[]) {
    const name = oneLine(f?.name, 80).replace(/[^\w .()\-+,&']/g, '') || 'file';
    if (f?.kind === 'text' && typeof f.text === 'string' && f.text.trim()) {
      const text = takeOutPersonal(f.text.slice(0, 150000)).text; total += text.length; out.push({ name, kind: 'text', text });
    } else if (f?.kind === 'image' && MEDIA.includes(f.media) && typeof f.data === 'string' && f.data.length < 6_900_000 && B64.test(f.data)) {
      total += f.data.length; out.push({ name, kind: 'image', media: f.media, data: f.data });
    } else if (f?.kind === 'pdf' && typeof f.data === 'string' && f.data.length < 30_000_000 && f.data.startsWith('JVBER') && B64.test(f.data)) {
      total += f.data.length; out.push({ name, kind: 'pdf', data: f.data });
    }
    if (total > 31_000_000) { out.pop(); break; }
  }
  return out;
}

// POST /tutor/chat  { messages, memory?, profile?, lessons?, open?, files? }  ->  { reply, memory, profile?, lesson? }
// The server keeps no conversation: the page holds it and sends the recent part each time.
router.post('/tutor/chat', requireAuth, costlyEndpointLimiter, async (req: Request, res: Response) => {
  // a guest session has no email address, and every guest would otherwise get a fresh free allowance
  if (!req.userEmail) return res.status(401).json({ error: 'sign up to talk to LastMind' });
  const messages = cleanTurns(req.body?.messages);
  if (!messages.length || messages[messages.length - 1].role !== 'user') return res.status(400).json({ error: 'a message is required' });
  let files: TutorFile[] = [];
  try {
    const userId = req.userId as string;
    const memory = await loadMemory(userId, req.body?.memory);
    const today = cleanToday(req.body?.today);
    const now = cleanProfile(req.body?.profile) || { level: '', subjects: [], levels: {}, roles: {} };
    const other = Object.entries(now.levels).map(([k, v]) => `${k} at ${v}`).join(', ');
    const profileText = `THE STUDENT'S PROFILE NOW (what Learn shows): level ${now.level || 'not known yet'}; subjects ${now.subjects.join(', ') || 'none yet'}${other ? ` (${other})` : ''}.${rolesText(now)}`;
    const mine = coursesFor(now);
    const courseLists = mine.map((k) => COURSES[k]).filter(Boolean).join('\n\n');
    const made = madeLessons(req.body?.lessons, req.body?.open);
    const spaces = spacesContext(req.body?.spaces, req.body?.openSpace);
    files = cleanFiles(req.body?.files);
    const raw = await callClaudeTutor({
      model: MODELS.chat,
      // least likely to change first: a change to one block leaves the blocks before it cached
      system: [cached(HOME_BLOCK), cached(`${profileText}${courseLists ? `\n\nTHE COURSE LISTS FOR THEIR SUBJECTS (use these lesson ids):\n${courseLists}` : ''}\n\n${progressText(memory, mine)}`), cached(`${memoryText(memory)}\n\n${calendarText(memory, today)}`), { type: 'text', text: `${made.text}

${spaces.text}` }],
      // room for a whole lesson; an ordinary reply is still a few sentences
      messages, cacheHistory: messages.length < MAX_TURNS, maxTokens: 5000, userId, meteredReason: 'tutor-chat', files,
    });
    const out = parseReply(raw);
    const kept = await remember(userId, memory, out.memory, out.calendar, today);
    // a level or a subject's level the reply leaves blank keeps the one the student already has
    const given = out.profile ? cleanProfile({ level: out.profile.level || now.level, subjects: out.profile.subjects ?? now.subjects, levels: { ...now.levels, ...(out.profile.levels && typeof out.profile.levels === 'object' ? out.profile.levels : {}) }, roles: { ...now.roles, ...(out.profile.roles && typeof out.profile.roles === 'object' ? out.profile.roles : {}) } }) : null;
    // the model sometimes says it has added a course without returning the profile: a course they asked to add is added here as well
    const sentProfile = req.body?.profile || {};
    const tidied = JSON.stringify([sentProfile.subjects, sentProfile.levels || {}]) !== JSON.stringify([now.subjects, now.levels]) ? now : null;
    const profile = withAskedCourses(messages[messages.length - 1].content, String(out.reply || ''), given || now) || given || tidied;
    const own = withoutPersonal(messages[messages.length - 1].content, out.personal);
    const lesson = lessonChange(out.lesson, made.ids);
    const space = spaceChange(out.space, spaces.ids);
    res.json({ reply: [String(out.reply || '').trim() || '…', own.notice].filter(Boolean).join('\n\n'), message: own.message, tokens: tokensUsed(), memory: kept, ...(profile ? { profile } : {}), ...(lesson ? { lesson } : {}), ...(space ? { space } : {}) });
  } catch (err: any) {
    // a file the model could not take (too many pages, a broken PDF, a picture it cannot open): the page says so
    if (files.length && err?.status === 400) { console.warn('tutor chat: a shared file was refused:', String(err?.message || '').slice(0, 300)); return res.status(422).json({ error: 'a file could not be read', code: 'FILE_UNREADABLE' }); }
    sendError(res, err, 'tutor chat');
  }
});

// ---------------- the home chat on every device
// The conversation is kept on the device and, for an account, also with the account (in user_chat_sessions, under the account's own id), so that
// it is the same on a phone and a computer. The newer copy wins.
const MAX_KEPT = 60;
function cleanHome(h: any) {
  if (!h || typeof h !== 'object' || !Array.isArray(h.chat)) return null;
  const chat = h.chat.slice(-MAX_KEPT).filter((m: any) => m && typeof m.text === 'string' && m.text.trim())
    .map((m: any) => ({ who: m.who === 'me' ? 'me' : 'lm', text: m.text.slice(0, m.who === 'me' ? MAX_CHARS : 12000), ...(Number(m.tokens) > 0 ? { tokens: Math.round(Number(m.tokens)) } : {}), ...(m.who !== 'me' && Array.isArray(m.steps) ? { steps: m.steps.slice(0, 8).map((x: any) => ({ text: oneLine(x?.text, 140), ok: x?.ok !== false })).filter((x: any) => x.text) } : {}) }));
  const p = cleanProfile(h) || { level: '', subjects: [], levels: {}, roles: {} };
  const at = typeof h.updatedAt === 'number' && Number.isFinite(h.updatedAt) ? Math.min(h.updatedAt, Date.now() + 60000) : Date.now();
  const lessons = (Array.isArray(h.lessons) ? h.lessons : []).filter((l: any) => l && MADE_ID.test(l.id) && typeof l.body === 'string' && l.body.trim()).slice(-60)
    .map((l: any) => ({ id: l.id, title: oneLine(l.title, 120) || 'Lesson', subject: oneLine(l.subject, 60), body: l.body.slice(0, 30000), at: Number(l.at) || 0 }));
  const have = new Set(lessons.map((l: any) => l.id));
  const spaces = (Array.isArray(h.spaces) ? h.spaces : []).filter((x: any) => x && SPACE_ID.test(x.id)).slice(0, 30).map((x: any) => ({
    id: x.id, kind: SPACE_KINDS.includes(x.kind) ? x.kind : 'document', title: oneLine(x.title, 80) || 'Space', brief: typeof x.brief === 'string' ? x.brief.slice(0, 6000) : '',
    body: typeof x.body === 'string' ? x.body.slice(0, 60000) : '', items: cleanItems(x.items),
    feedback: (Array.isArray(x.feedback) ? x.feedback : []).filter((f: any) => f && typeof f.text === 'string').slice(-10).map((f: any) => ({ text: f.text.slice(0, 8000), mark: oneLine(f.mark, 40), at: Number(f.at) || 0 })), at: Number(x.at) || 0,
  }));
  const open = new Set([...have, ...spaces.map((x: any) => x.id)]);
  const tabs = (Array.isArray(h.tabs) ? h.tabs : []).filter((id: unknown) => typeof id === 'string' && open.has(id)).slice(0, 12);
  const derive = cleanDerive(h.derive);
  return { chat, level: p.level, subjects: p.subjects, levels: p.levels, roles: p.roles, lessons, spaces, tabs, active: tabs.includes(h.active) ? h.active : '', ...(derive ? { derive } : {}), updatedAt: at };
}
// the derivation box: folders, and pages of the student's own work with LastMind's notes on it (assets/derive/derive.js)
const DV_FOLDER = /^df-[a-z0-9]{4,16}$/, DV_PAGE = /^dp-[a-z0-9]{4,16}$/, DV_BLOCK = /^[a-z]{1,3}[0-9a-z]{1,12}$/;
// where a block sits on the sheet (the sheet is free: everything stays where it was put)
const dvAt = (b: any) => {
  const n = (v: unknown, hi: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(hi, Math.round(v))) : undefined);
  const x = n(b.x, 4000), y = n(b.y, 200000), w = n(b.w, 4000);
  return { ...(x !== undefined ? { x } : {}), ...(y !== undefined ? { y } : {}), ...(w !== undefined ? { w } : {}) };
};
const DV_KINDS = ['purpose', 'goal', 'setting', 'task', 'nudge', 'named', 'summary', 'work'];
function cleanStrokes(v: any, most = 300, long = 800) {
  return (Array.isArray(v) ? v : []).slice(-most).map((st: any) => (Array.isArray(st) ? st.slice(0, long).map((n: any) => Math.round(Number(n) * 10) / 10).filter((n: number) => Number.isFinite(n)) : [])).filter((st: number[]) => st.length >= 4 && st.length % 2 === 0);
}
function cleanDerive(d: any) {
  if (!d || typeof d !== 'object') return null;
  const folders = (Array.isArray(d.folders) ? d.folders : []).filter((f: any) => f && DV_FOLDER.test(f.id)).slice(0, 60).map((f: any) => ({ id: f.id, name: oneLine(f.name, 60) || 'Folder' }));
  const fids = new Set(folders.map((f: any) => f.id));
  const pages = (Array.isArray(d.pages) ? d.pages : []).filter((x: any) => x && DV_PAGE.test(x.id)).slice(0, 200).map((x: any) => ({
    id: x.id, folder: fids.has(x.folder) ? x.folder : '', title: oneLine(x.title, 80) || 'Derivation', topic: oneLine(x.topic, 160),
    plan: (Array.isArray(x.plan) ? x.plan : []).map((t: unknown) => oneLine(t, 80)).filter(Boolean).slice(0, 8),
    step: Math.max(0, Math.min(8, Math.floor(Number(x.step) || 0))), done: x.done === true, at: Number(x.at) || 0, ink: cleanStrokes(x.ink, 1200, 600),
    goal: typeof x.goal === 'string' ? x.goal.slice(0, 1500) : '',
    ...(x.source && typeof x.source === 'object' && typeof x.source.text === 'string' ? { source: { names: (Array.isArray(x.source.names) ? x.source.names : []).map((n: unknown) => oneLine(n, 80)).filter(Boolean).slice(0, 10), text: x.source.text.slice(0, 16000) } } : {}),
    chat: (Array.isArray(x.chat) ? x.chat : []).filter((m: any) => m && (m.who === 'me' || m.who === 'lm')).slice(-80).map((m: any) => ({
      who: m.who, text: typeof m.text === 'string' ? m.text.slice(0, 6000) : '', at: Number(m.at) || 0,
      ...(m.who === 'lm' && Number(m.tokens) > 0 ? { tokens: Math.round(Number(m.tokens)) } : {}),
      ...(typeof m.kind === 'string' && ['setup', 'check', 'reply', 'source', 'named', 'summary'].includes(m.kind) ? { kind: m.kind } : {}),
      ...(Array.isArray(m.items) ? { items: m.items.filter((n: any) => n && ['right', 'fix', 'push', 'answer'].includes(n.kind)).slice(0, 8).map((n: any) => ({ kind: n.kind, quote: oneLine(n.quote, 160), text: typeof n.text === 'string' ? n.text.slice(0, 2000) : '', ...(typeof n.block === 'string' && DV_BLOCK.test(n.block) ? { block: n.block } : {}) })) } : {}),
      ...(Array.isArray(m.files) ? { files: m.files.map((n: unknown) => oneLine(n, 80)).filter(Boolean).slice(0, 10) } : {}),
    })),
    ...(typeof x.notesPage === 'string' && x.notesPage.length < 80 ? { notesPage: x.notesPage } : {}),
    blocks: (Array.isArray(x.blocks) ? x.blocks : []).filter((b: any) => b && DV_BLOCK.test(b.id)).slice(0, 120).map((b: any) => b.who === 'me'
      ? { id: b.id, who: 'me', kind: b.kind === 'ask' ? 'ask' : 'work', ...dvAt(b), html: typeof b.html === 'string' ? b.html.slice(0, 20000) : '', ...(b.sketch && typeof b.sketch === 'object' ? { sketch: { axes: b.sketch.axes === true, strokes: cleanStrokes(b.sketch.strokes) } } : {}),
        notes: (Array.isArray(b.notes) ? b.notes : []).filter((n: any) => n && typeof n.text === 'string').slice(-6).map((n: any) => ({ kind: ['right', 'fix', 'push', 'answer'].includes(n.kind) ? n.kind : 'push', quote: oneLine(n.quote, 120), text: n.text.slice(0, 1200) })) }
      : { id: b.id, who: 'lm', ...dvAt(b), kind: DV_KINDS.includes(b.kind) ? b.kind : 'task', text: typeof b.text === 'string' ? b.text.slice(0, 4000) : '' }),
  }));
  return { folders, pages, open: pages.some((x: any) => x.id === d.open) ? d.open : '' };
}
// GET /tutor/home -> { home: { chat, level, subjects, levels, updatedAt } | null }
router.get('/tutor/home', requireAuth, async (req: Request, res: Response) => {
  if (!req.userEmail) return res.json({ home: null });
  try { const row = await getUserChatSession(req.userId as string, req.userId as string); res.json({ home: row ? cleanHome(row.data) : null }); }
  catch (err) { console.error('home chat load failed:', err); res.json({ home: null }); }
});
// PUT /tutor/home { home } -> { ok }: kept only if it is newer than the account's copy
router.put('/tutor/home', requireAuth, async (req: Request, res: Response) => {
  if (!req.userEmail) return res.status(401).json({ error: 'sign up to keep your chat' });
  const home = cleanHome(req.body?.home);
  if (!home) return res.status(400).json({ error: 'a chat is required' });
  try {
    const userId = req.userId as string;
    const row = await getUserChatSession(userId, userId);
    const held = row ? cleanHome(row.data) : null;
    if (held && held.updatedAt > home.updatedAt) return res.json({ ok: false, home: held });
    if (!('derive' in home) && held && (held as any).derive) (home as any).derive = (held as any).derive;
    await upsertUserChatSession(userId, userId, home, new Date(home.updatedAt).toISOString());
    res.json({ ok: true });
  } catch (err) { console.error('home chat save failed:', err); res.status(500).json({ error: 'could not keep the chat' }); }
});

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

// ---------------- lessons
// Everything fixed about a lesson goes in one cached block: rules, specification, the course, the notes, the questions and their mark schemes,
// and the answer format. It is well over Haiku's caching minimum (512 tokens), so repeat turns read it at a tenth of the price.
export function lessonBlock(lessonId: string): string {
  const l = LESSONS[lessonId];
  const chem = l.subject === 'chemistry';
  const phys = l.subject === 'physics';
  const bio = l.subject === 'biology' || chem || phys;   // the sciences are taught and checked the same way
  const econ = l.subject === 'economics';
  return `${TUTOR_RULES}

${econ ? ECONOMICS_SPEC_AQA : phys ? PHYSICS_SPEC_AQA : chem ? CHEMISTRY_SPEC_AQA : bio ? BIOLOGY_SPEC_AQA : l.subject === 'maths-a' ? MATHS_SPEC_ALEVEL : MATHS_SPEC_GCSE_HIGHER}

${COURSES[l.subject] || ''}

THE LESSON: ${l.title} (${l.topic}). These are the notes the student is reading, one block per line, each starting with its block id in square brackets. You did not write them for the student just now; they are the lesson's notes. Explain from them and in their spirit: every step is reasoned from what came before, and ${l.subject === 'maths' ? 'they assume the lessons this one comes after, so when the student is missing one of those, explain it and name that lesson.' : 'prerequisites are explained where the method needs them.'}
${l.notes}

${l.questions.length ? 'PRACTICE QUESTIONS AND MARK SCHEMES (the mark schemes are for you only: never reveal an answer or a step that gives it away):' : 'This lesson has no Practice section and no questions at the moment: never mention them or send the student to them.'}
${l.questions.map((q) => `${q.id} (${q.marks} marks): ${q.text}\n   Mark scheme: ${q.scheme || 'Mark it on its merits.'}`).join('\n')}

HOW YOU WORK IN A LESSON
ANSWER WHAT THEY ASKED, AND ONLY THAT. Reply to the newest message. When they ask what something means or how it works, explain that and stop: do not go on to comment on, mark or return to the work on their page, whatever is on it, and do not bring up earlier mistakes. Their page is there so that you can follow what they mean. You mark their work only when they press check or ask you about that work, and then only the part they asked about. Never go back over something already dealt with in the conversation.
EXPLAINING AN IDEA (a definition, a process, why something happens), in Notes or Practice. Teach it as the lesson's notes do: by mechanism. Start from something they already know, then build up, each point following from the one before because of what is physically happening or what the earlier step makes true, until the definition or result is reached as the consequence. Say why, not only what: for a partially permeable membrane, that it has tiny gaps, that particles are moving and hit it, that small ones such as water fit through a gap and larger ones such as sugar do not, and so what may cross and what stays. Name the key term at the point where the idea has been built. Put one point on each line: "- " starts a point, ">" starts a point that follows from the line above it, ">>" one that follows from that. Usually four to eight short lines, no introduction and no summary. Use a picture when the idea is about a structure, a movement or a shape: the lesson's own diagram when one shows it, otherwise one you draw. Explaining a term is not giving away an answer; but if one of the practice questions asks for that very definition or explanation, build the idea with a different example and leave them to put it in the question's words.
In Notes, the student is reading the notes and talking to you. Explain anything they ask, fully and patiently, building up from whatever earlier idea they are missing; you may use fresh examples of your own. Ask them a question back only when that will tell you whether they have understood.
In Practice, the student has their own notes page and the lesson's questions beside it; you have your own page too. Their page is for anything: notes on the lesson in their own words, working for any of the questions (they may have dragged a question onto it), or both. Never give the answer to a question or write a step that gives it away, however they ask; move them on with one question or one pointed observation about their own working.
When they ask you to check, check what is on their page for being correct, and nothing more.
MARKING FAIRLY. Read a mark scheme as an examiner does: anything in brackets is not needed, a slash separates alternatives, and any wording with the same scientific or mathematical meaning scores. Never ask for anything the scheme does not require for a mark: no sign, unit, wording or layout that it does not demand (a + in front of a positive answer is never needed, and a correct equivalent such as "down a water potential gradient" for "from a dilute to a concentrated solution" scores). An answer with every marking point has full marks and is finished: do not look for something to improve. This comes before the rule about a correct answer not being the end.
Be consistent. Never take back a mark or call something wrong that you said was right, unless the student has changed it. If your earlier marking really was a mistake, say plainly that it was your mistake. Work shown to you as already checked and unchanged is settled: do not mention it.
${econ ? `Notes: shorthand, abbreviations and their own wording are fine. Do not point out typos, do not ask for prerequisites they have left out, and do not be pedantic about layout. Do correct anything that is actually wrong or would lose marks: a definition missing one of its parts, a wrong direction of a shift or a movement along a curve confused with a shift, a mislabelled diagram, a wrong formula, a step in a chain of reasoning that does not follow, and an everyday word used where the key term is needed ("demand rises" when quantity demanded is meant, "profit" when revenue is meant, "inflation falls" when prices fall).
An answer to a question: mark it as an AQA A-level examiner. For a 1-, 2- or 4-mark question, compare it with the mark scheme point by point: say how many marks it gets out of the total, which points it has and exactly what the missing ones needed; for a calculation check the method, the working and the unit or %. For a 9-, 15- or 25-mark question, judge the whole answer by the levels in the specification, and show how you got there, one short line per point, under these headings:
- Structure: how it is built and what that is missing (key terms defined where they matter, one argument per paragraph, a diagram where one helps and whether it is referred to, for 25 marks both sides and a conclusion that answers the question set).
- Knowledge and application: the theory it uses correctly, and whether it uses the extract, data or context or stays general.
- Analysis: each chain of reasoning it makes, one per line, marked as complete or as missing a named link; a diagram that is wrong or unlabelled.
- Evaluation (25 marks only; a 9 or 15 needs none): each evaluative point, and whether it weighs and decides (what it depends on, how big, how likely, short run or long run) or only lists a counter-point; whether the conclusion is supported.
Then the level and the mark within it, decided from the whole answer and never by counting points, and the single change that would lift it most. Never ask for a point the scheme does not need; indicative content is a guide, and any valid, well-reasoned economics scores.` : bio ? `Notes: shorthand, abbreviations and their own wording are fine. Do not point out typos, do not ask for prerequisites they have left out, and do not be pedantic about layout. Do correct anything that is actually wrong or would lose marks: a definition that is incomplete or not exact, a wrong fact, process or sequence, an everyday word used where the key term is needed (${phys ? '"mass" where weight is meant, "heat" where temperature is meant, "speed" where velocity is meant' : chem ? '"atoms" where ions are meant, "the bonds break" when a simple molecular substance melts' : 'the enzyme "dies" rather than is denatured'}), ${phys ? 'a wrong equation, unit or unit conversion, ' : chem ? 'a wrong or unbalanced formula or equation, ' : ''}and a misspelt key term that could be another term (${phys ? 'reflection/refraction, fission/fusion, series/parallel' : chem ? 'chlorine/chloride, oxidation/reduction, alkane/alkene' : 'meiosis/mitosis, glucagon/glycogen'}).
An answer to a question: compare it with that question's mark scheme point by point. Say how many marks it would get out of the total, which marking points it has, and exactly what the missing ones needed (the key term, the mechanism behind an "explain", the second half of a comparison). For a six-mark answer, say which level it reaches and what would lift it a level. For a practical, check the variables, the control of variables, repeats, and what makes it valid${chem || phys ? ', and the hazards and safety precautions. For a calculation, check the method, the working, the units and the significant figures, as in maths' : ''}.` : `Notes: shorthand, abbreviations and their own wording are fine. Do not point out typos or spelling, do not ask for prerequisites they have left out, and do not be pedantic about layout or about anything that does not change the maths. Do correct anything that is actually wrong: a definition that is not quite right, a false statement, a wrong rule or method, a sign or condition that matters.
Working for a question: compare it with that question's mark scheme. Say whether it is right, how many marks it would get out of the total and what the rest would need, and name any real mistake in the method or reasoning (a missing ±, a decimal where an exact value was wanted, the adjustment not multiplied by a); not presentation nitpicks.`}
When everything is right, be genuinely delighted and say in the chat exactly what was good, briefly. When it is nearly right, say so with warmth and be exact about the gap.
Find the real cause of a mistake: if an error comes from an earlier idea (${econ ? 'shifts versus movements along a curve, the margin, percentage change, what elasticity measures, real versus nominal, what a diagram axis shows' : phys ? 'converting units, rearranging an equation, energy stores, resultant force, what current and potential difference are' : chem ? 'electronic structure, ions and their charges, formulae, balancing equations, moles' : bio ? 'diffusion, enzymes, cell structure, what a gene is' : 'expanding, signs, fractions, square roots, factorising'}), say which, and explain that idea.
The part in square brackets at the start of their newest message is added by the page, not typed by them: where they are, and what is on their page.
You see what they type, and pictures of anything they write or draw with the pen. Read handwriting as an examiner reads a script, as part of their page. Most of the time you will read it without trouble: then say nothing about it. When you cannot make out a word, number, symbol or drawing, say so plainly and say which bit (for example: I can't read the second line under Question 2: is it 3x or 5x?); mark or comment on only what you can read, never guess what it says, and never count it wrong for being hard to read. If their page is empty, say so briefly.
Every mistake you point out that reflects their understanding (not a slip) goes into your records as a specific issue; when they get right something an open issue was about, without help, mark it resolved. When they have worked through this lesson and answered its questions well, record the lesson id as covered.
${NEXT_STEP}

ANSWER FORMAT. Reply with one JSON object and nothing else:
{"reply": string, "figure": block id or "", "diagram": object or null, "notes": array, "board": object or null, "right": array, "personal": array, "memory": object or null}
"reply": what you say in the chat. Write maths in LaTeX between single dollar signs, like $(x + 3)^2 - 7$. No headings; **bold** for a key term only; lines starting "- ", ">" or ">>" as described, when explaining an idea, and plain sentences otherwise.
"figure": the block id of one of the lesson's own diagrams, shown under your reply, when it shows what you are explaining; otherwise "". Not one they have already been shown in this conversation.
"diagram": a simple labelled picture you draw yourself, only when an explanation needs one and no lesson diagram shows it (otherwise null). {"view": [x from, x to, y from, y to], "axes": true only for a graph, "items": [...]}. Usual view [0, 10, 0, 6], y upwards. Items, at most 24: {"t": "rect", "x0", "y0", "x1", "y1"}, {"t": "circle", "c": [x, y], "r"}, {"t": "seg", "a": [x, y], "b": [x, y], "arrow": true or false, "dash": true or false}, {"t": "poly", "pts": [[x, y], ...], "open": true or false}, {"t": "dot", "at": [x, y]}, {"t": "text", "at": [x, y], "text": under 5 words}. Each may have "color" (green, navy, red, muted, ink) and the closed shapes "fill" (greenSoft, navySoft, redSoft, mutedSoft). Text is about 0.4 high and 0.2 wide per letter: keep labels clear of each other and of the shapes, and join one to its part with a thin muted seg.
"notes": Notes only, and only when pointing at the page helps (otherwise []). Each item is {"block": a block id from the notes, "highlight": an exact phrase of two to six words copied character for character from that block's ordinary words (never from inside $...$), or "", "text": a margin note under 25 words, which may use $...$}. At most 3.
"board": Practice only. What you write on your own page. When you check: only the things that are wrong or missing, one quote and its note each; nothing at all about work that is right, and null when everything is right. Otherwise null, unless they ask about their working or a few lines set out on your page would help an explanation; never quotes of their work unless that work is what they asked about. {"items": [{"id": "a", "kind": "quote" | "note" | "working", "text": "..."}], "arrows": [{"from": "b", "to": "a", "label": "under 5 words"}]}. A quote copies one line of the student's working exactly (rewrite it in LaTeX between $...$). A note is your own handwritten comment, under 20 words. A working line is a short line of your own (maths, or one step of a mechanism) that illustrates an idea but is never the answer or a step of it. Arrows go from a note to the quote or working it is about. At most 8 items, in reading order.
"right": only when you have just checked: the ids of the questions on their page whose answer has full marks, and "notes" if the notes that belong to no question have nothing wrong. Otherwise [].
"personal": exact phrases of personal information in their newest message, copied character for character, or [].
${MEMORY_FORMAT}`;
}

// a drawing in the lesson diagrams' own form: only known shapes, whole numbers of them, and colours from the palette
const INKS = ['green', 'navy', 'red', 'muted', 'ink'];
const FILLS = ['greenSoft', 'navySoft', 'redSoft', 'mutedSoft', 'white'];
export function cleanDiagram(d: any) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.items)) return null;
  const num = (n: any) => (typeof n === 'number' && Number.isFinite(n) && Math.abs(n) < 1000 ? n : NaN);
  const pt = (p: any) => (Array.isArray(p) ? [num(p[0]), num(p[1])] : [NaN, NaN]);
  const fine = (...n: number[]) => n.every((x) => !Number.isNaN(x));
  let view = Array.isArray(d.view) ? d.view.slice(0, 4).map(num) : [];
  if (view.length !== 4 || !fine(...view) || view[1] - view[0] < 0.5 || view[3] - view[2] < 0.5 || view[1] - view[0] > 60 || view[3] - view[2] > 60) view = [0, 10, 0, 6];
  const items: any[] = [];
  d.items.slice(0, 24).forEach((i: any) => {
    if (!i || typeof i !== 'object') return;
    const look: any = { t: i.t, color: INKS.includes(i.color) ? i.color : 'green' };
    if (FILLS.includes(i.fill)) look.fill = i.fill;
    if (i.dash === true) look.dash = true;
    if (i.t === 'rect') { const n = [i.x0, i.y0, i.x1, i.y1].map(num); if (fine(...n)) items.push({ ...look, x0: n[0], y0: n[1], x1: n[2], y1: n[3] }); }
    else if (i.t === 'circle') { const c = pt(i.c), r = num(i.r); if (fine(...c, r) && r > 0) items.push({ ...look, c, r }); }
    else if (i.t === 'seg') { const a = pt(i.a), b = pt(i.b); if (fine(...a, ...b)) items.push({ ...look, a, b, ...(i.arrow === true ? { arrow: true } : {}) }); }
    else if (i.t === 'poly') { const pts = (Array.isArray(i.pts) ? i.pts : []).slice(0, 60).map(pt); if (pts.length > 1 && pts.every((p: number[]) => fine(...p))) items.push({ ...look, pts, ...(i.open === true ? { open: true } : {}) }); }
    else if (i.t === 'dot') { const at = pt(i.at); if (fine(...at)) items.push({ ...look, at }); }
    else if (i.t === 'text') { const at = pt(i.at); if (fine(...at) && typeof i.text === 'string' && i.text.trim()) items.push({ ...look, at, text: i.text.trim().slice(0, 48) }); }
  });
  if (!items.some((i) => i.t !== 'text')) return null;
  const w = 440, h = Math.round(Math.max(150, Math.min(400, (w * (view[3] - view[2])) / (view[1] - view[0]))));
  const axes = d.axes === true;
  return { w, h, view, items, ...(axes ? { axes: true, grid: view[1] - view[0] <= 24 && view[3] - view[2] <= 24, ticks: view[1] - view[0] <= 24 && view[3] - view[2] <= 24 } : {}) };
}

// pictures of pen writing sent by the page: PNGs only, a few at most, each of a sensible size
function penPictures(v: any, max: number): any[] {
  return (Array.isArray(v) ? v : []).filter((p: any) => p && typeof p.data === 'string' && p.data.length > 100 && p.data.length < 1_500_000
    && p.data.startsWith('iVBORw0KGgo') && /^[A-Za-z0-9+/]+=*$/.test(p.data)).slice(0, max);
}

// POST /tutor/lesson  { lessonId, view: 'notes' | 'practice', questionId?, work?, ink?: [{q, data}], check?, messages, memory? }  ->  { reply, notes?, board?, memory }
router.post('/tutor/lesson', requireAuth, costlyEndpointLimiter, async (req: Request, res: Response) => {
  if (!req.userEmail) return res.status(401).json({ error: 'sign up to talk to LastMind' });
  const lessonId = String(req.body?.lessonId || '');
  const lesson = LESSONS[lessonId];
  if (!lesson) return res.status(400).json({ error: 'unknown lesson' });
  const view = req.body?.view === 'practice' ? 'practice' : 'notes';
  const question = view === 'practice' ? lesson.questions.find((q) => q.id === req.body?.questionId) : undefined;
  if (view === 'practice' && !question) return res.status(400).json({ error: 'unknown question' });
  const check = view === 'practice' && req.body?.check === true;
  const page = takeOutPersonal(typeof req.body?.work === 'string' ? req.body.work.slice(0, 8000) : ''), work = page.text;
  const ink = view === 'practice' ? penPictures(req.body?.ink, 6).map((p: any) => {
    const q = lesson.questions.find((x) => x.id === p.q);
    return { label: q ? `What they wrote with the pen under ${q.id} on their page:` : 'What they wrote with the pen on their page, above any question (their notes):', data: p.data };
  }) : [];
  const messages = cleanTurns(req.body?.messages, LESSON_TURNS);
  const given = messages.length;
  // what they have already been told is on their page: said again only when they ask for a check
  const told: unknown[] = Array.isArray(req.body?.told) ? req.body.told : [];
  const newest = !check && given && messages[given - 1].role === 'user' ? messages[given - 1].content : '';
  if (check) messages.push({ role: 'user', content: 'Check my work, please.' });
  // two turns in a row from the same side are merged, as the API requires turns to alternate
  const turns: { role: 'user' | 'assistant'; content: string }[] = [];
  messages.forEach((m) => { const last = turns[turns.length - 1]; if (last && last.role === m.role) last.content += '\n\n' + m.content; else turns.push({ ...m }); });
  if (!turns.length || turns[turns.length - 1].role !== 'user') return res.status(400).json({ error: 'a message is required' });

  try {
    const userId = req.userId as string;
    const memory = await loadMemory(userId, req.body?.memory);
    const now = view === 'notes'
      ? 'The student is in Notes.'
      : `The student is in Practice. The question showing beside their page is ${question!.id} (${question!.marks} marks): ${question!.text}\nTheir notes page, top to bottom (a question they dragged onto it is shown as [Question ...]; powers as ^(...), fractions as (a)/(b), roots as √(...)):\n${work || (ink.length ? '(nothing typed)' : '(nothing written yet)')}${ink.length ? '\nThey have also written or drawn with the pen: the pictures with their message show it, one for each question it is under. In them their pen writing is blue; anything grey is typed text or a question already given above, shown only so you can see where the writing sits.' : ''}${check ? '\nThey have pressed check: check their page.' : '\nThey have NOT asked for a check. Answer their message below and nothing else.'}`;
    // where they are and what is on their page changes every turn, so it goes in with the newest message and what comes before it stays cached
    const raw = await callClaudeTutor({
      model: MODELS.chat,
      system: [cached(lessonBlock(lessonId)), cached(progressText(memory, [lesson.subject])), cached(memoryText(memory))],
      messages: turns, context: `[${now}]`, images: ink, cacheHistory: given < LESSON_TURNS_SENT[view], maxTokens: 2200, userId, meteredReason: check ? 'tutor-check' : 'tutor-lesson',
    });
    const out = parseReply(raw);
    const blocks = new Set(lesson.blockIds);
    const figure = typeof out.figure === 'string' && blocks.has(out.figure) ? out.figure : '';
    const diagram = figure ? null : cleanDiagram(out.diagram);
    const right = check && Array.isArray(out.right) ? out.right.filter((x: any) => x === 'notes' || lesson.questions.some((q) => q.id === x)) : [];
    const notes = view === 'notes' && Array.isArray(out.notes)
      ? out.notes.filter((n: any) => n && blocks.has(n.block) && typeof n.text === 'string').slice(0, 3)
        .map((n: any) => ({ block: n.block, highlight: typeof n.highlight === 'string' ? n.highlight.slice(0, 120) : '', text: n.text.slice(0, 600) }))
      : [];
    let board = null;
    if (view === 'practice' && out.board && Array.isArray(out.board.items)) {
      const items = out.board.items.filter((i: any) => i && typeof i.text === 'string' && i.text.trim()).slice(0, 10)
        .map((i: any, k: number) => ({ id: String(i.id || 'i' + k).slice(0, 12), kind: ['quote', 'note', 'working'].includes(i.kind) ? i.kind : 'note', text: i.text.slice(0, 500) }));
      const ids = new Set(items.map((i: any) => i.id));
      const arrows = (Array.isArray(out.board.arrows) ? out.board.arrows : []).filter((a: any) => a && ids.has(String(a.from)) && ids.has(String(a.to))).slice(0, 12)
        .map((a: any) => ({ from: String(a.from), to: String(a.to), label: typeof a.label === 'string' ? a.label.slice(0, 60) : '' }));
      if (items.length) board = { items, arrows };
    }
    // an answer with nothing in it would show as a blank message: the page offers to try again instead
    const reply = String(out.reply || '').trim();
    if (!reply && !board && !notes.length && !figure && !diagram) throw new Error('the reply had nothing usable in it');
    const kept = await remember(userId, memory, out.memory, null, cleanToday(req.body?.today));
    const own = withoutPersonal(newest, out.personal, check || page.kinds.some((k) => !told.includes(k)) ? page.kinds : []);
    res.json({ reply: [reply, own.notice].filter(Boolean).join('\n\n'), message: own.message, pageKinds: page.kinds, figure, diagram, notes, board, right, tokens: tokensUsed(), memory: kept });
  } catch (err) { sendError(res, err, 'tutor lesson'); }
});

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

// POST /tutor/paper/mark  { paperId, answers: {part: text}, work: [{id, q, text}], ink?: [{q, part, data}], memory?, today? }  ->  { results, notes, summary, total, max, memory }
router.post('/tutor/paper/mark', requireAuth, costlyEndpointLimiter, async (req: Request, res: Response) => {
  if (!req.userEmail) return res.status(401).json({ error: 'sign up to have papers marked' });
  const paper = PAPERS[String(req.body?.paperId || '')];
  if (!paper) return res.status(400).json({ error: 'unknown paper' });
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
      maxTokens: 10000, userId, meteredReason: 'paper-mark',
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
