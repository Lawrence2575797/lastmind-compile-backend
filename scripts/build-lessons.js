// Builds the lessons from their sources in lessons/<subject>/ (course.js plus one file per lesson):
//  - lastmind-frontend/assets/lessons/<subject>/<id>.js: the lesson for the site, with the mark schemes taken out;
//  - lastmind-frontend/assets/lessons/<subject>/course.js: the topics and lessons, and which lessons are written;
//  - src/constants/lessons/generated.ts: the course and every lesson's notes, questions and mark schemes, for the tutor.
// It stops if a lesson has a duplicate block id, a question without a mark scheme, or maths that does not render.
//   node scripts/build-lessons.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const FRONT = path.join(ROOT, '..', 'lastmind-frontend');
const katex = require(path.join(FRONT, 'assets', 'vendor', 'katex-0.16.11', 'katex.min.js'));
// every folder in lessons/ with a course.js is a subject
const SUBJECTS = fs.readdirSync(path.join(ROOT, 'lessons')).filter((d) => fs.existsSync(path.join(ROOT, 'lessons', d, 'course.js'))).sort((a, b) => (a === 'maths' ? -1 : b === 'maths' ? 1 : a.localeCompare(b)));

const plain = (html) => String(html)
  .replace(/<span class="lx-eq">([\s\S]*?)<\/span>/g, ' $1 ')
  .replace(/<li>/g, '\n- ').replace(/<br\s*\/?>/g, '\n')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').trim();
// lines become indented text: "- " for a point, "  -> " for a sub-point, deeper for deeper ones
const linesText = (lines) => lines.map((raw) => { const d = (/^>*/.exec(raw) || [''])[0].length; return (d ? '  '.repeat(d) + '-> ' : '- ') + plain(raw.slice(d)); }).join('\n');

function notesText(l) {
  return l.blocks.map((b) => {
    const tag = `[${b.id}]`;
    if (b.type === 'h') return `\n${tag} ## ${b.text}`;
    if (b.type === 'p') return b.lines ? `${tag}\n${linesText(b.lines)}` : `${tag} ${plain(b.html)}`;
    if (b.type === 'eq') return `${tag} $$${b.tex}$$`;
    if (b.type === 'fig') return `${tag} (Diagram) ${b.alt}` + (b.callouts ? '\n' + b.callouts.map((c) => `  Explanation beside it, with an arrow to (${c.at.join(', ')}):\n` + linesText(c.lines).replace(/^/gm, '  ')).join('\n') : '');
    if (b.type === 'box') return b.lines ? `${tag} (${b.kind}: ${b.title})\n${linesText(b.lines)}` : `${tag} (${b.kind}: ${b.title}) ${plain(b.html)}`;
    return '';
  }).join('\n').trim();
}

// every piece of maths in a lesson must render
function checkMaths(l) {
  const bad = [];
  const scan = (where, s) => {
    String(s || '').replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, d, i) => {
      try { katex.renderToString(d != null ? d : i, { displayMode: d != null, throwOnError: true }); } catch (e) { bad.push(`${where}: ${e.message.split('\n')[0]}`); }
      return '';
    });
  };
  l.blocks.forEach((b) => {
    if (b.lines) b.lines.forEach((x) => scan(b.id, x));
    if (b.html) scan(b.id, b.html);
    if (b.type === 'eq') scan(b.id, '$$' + b.tex + '$$');
    (b.callouts || []).forEach((c) => c.lines.forEach((x) => scan(b.id + ' callout', x)));
  });
  l.questions.forEach((q) => scan(q.id, q.tex));
  return bad;
}

const lessons = {}, problems = [], all = [], courseTexts = {};
const indexFile = path.join(FRONT, 'learn', 'index.html');
let html = fs.readFileSync(indexFile, 'utf8');
const versions = [];
SUBJECTS.forEach((SUBJECT) => {
  const SRC = path.join(ROOT, 'lessons', SUBJECT);
  const OUT = path.join(FRONT, 'assets', 'lessons', SUBJECT);
  delete require.cache[require.resolve(path.join(SRC, 'course.js'))];
  const course = JSON.parse(JSON.stringify(require(path.join(SRC, 'course.js'))));
  fs.mkdirSync(OUT, { recursive: true });
  course.topics.forEach((t) => t.lessons.forEach((entry) => {
    const file = path.join(SRC, entry.id + '.js');
    if (lessons[entry.id] || all.some((x) => x.id === entry.id)) problems.push(`${SUBJECT}/${entry.id}: this lesson id is already used by another lesson`);
    if (!fs.existsSync(file)) { entry.ready = false; all.push({ id: entry.id, title: entry.title, topic: t.title, subject: SUBJECT, spec: entry.spec, ready: false }); return; }
    delete require.cache[require.resolve(file)];
    const l = require(file);
    const ids = new Set();
    l.blocks.forEach((b) => { if (ids.has(b.id)) problems.push(`${entry.id}: duplicate block id ${b.id}`); ids.add(b.id); });
    if (l.id !== entry.id) problems.push(`${entry.id}: the file says its id is ${l.id}`);
    l.questions.forEach((q) => { if (!q.scheme) problems.push(`${entry.id} ${q.id}: no mark scheme`); });
    l.questions.forEach((q) => { if (/let me|\(correct:|…\s*check/i.test(q.scheme || '')) problems.push(`${entry.id} ${q.id}: the mark scheme still has working notes in it`); });
    checkMaths(l).forEach((m) => problems.push(`${entry.id} ${m}`));
    // the site's copy: the same file without the mark schemes
    const source = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
    let site = source.replace(/, scheme: '(?:[^'\\]|\\.)*'/g, '');
    // a course with practice: false keeps its questions in the source only
    if (course.practice === false) {
      site = site.replace(/\n    questions: \[[\s\S]*?\n?(?:    )?\],\n  \};/, '\n    questions: [],\n  };');
      if (/marks:/.test(site)) problems.push(`${entry.id}: its questions could not be left out`);
    }
    if (/scheme:/.test(site)) problems.push(`${entry.id}: a mark scheme could not be removed (write each question on one line, scheme last)`);
    fs.writeFileSync(path.join(OUT, entry.id + '.js'), site);
    entry.ready = true;
    entry.v = crypto.createHash('sha1').update(site).digest('hex').slice(0, 8);
    lessons[entry.id] = { subject: SUBJECT, title: l.title, topic: t.title, notes: notesText(l), blockIds: l.blocks.map((b) => b.id), questions: (course.practice === false ? [] : l.questions).map((q) => ({ id: q.id, marks: q.marks, text: plain(q.tex), scheme: q.scheme })) };
    all.push({ id: entry.id, title: entry.title, topic: t.title, subject: SUBJECT, spec: entry.spec, ready: true });
  }));

  // the course for the site, and the page's link to it (added if the page does not have one yet)
  const siteCourse = `/* GENERATED by lastmind-compile-backend/scripts/build-lessons.js from lessons/${SUBJECT}/course.js. Do not edit by hand. */
(function (root) { root.LM_COURSES = root.LM_COURSES || {}; root.LM_COURSES[${JSON.stringify(SUBJECT)}] = ${JSON.stringify(course)}; })(this);
`;
  fs.writeFileSync(path.join(OUT, 'course.js'), siteCourse);
  const courseV = crypto.createHash('sha1').update(siteCourse).digest('hex').slice(0, 8);
  versions.push(SUBJECT + ' ' + courseV);
  const tagRe = new RegExp('/assets/lessons/' + SUBJECT + '/course\\.js\\?v=[a-z0-9]+');
  if (tagRe.test(html)) html = html.replace(tagRe, `/assets/lessons/${SUBJECT}/course.js?v=${courseV}`);
  else html = html.replace(/(<script src="\/assets\/lessons\/maths\/course\.js\?v=[a-z0-9]+"><\/script>)/, `$1\n<script src="/assets/lessons/${SUBJECT}/course.js?v=${courseV}"></script>`);

  courseTexts[SUBJECT] = [`THE COURSE: ${course.level} ${course.title}, in stages, in teaching order. ${course.ordered ? 'Each lesson assumes the lessons named after "after" (and what those need) and nothing else, so the order matters.' : 'Each lesson teaches its own prerequisites.'} Lessons marked (written) have a lesson page with notes${course.practice === false ? ' and a video; there is no Practice section and there are no lesson questions at the moment, so never send them to any' : ' and practice'}.`]
    .concat(course.topics.map((t) => `${t.title}: ` + t.lessons.map((l) => `${l.id} "${l.title}" [${l.spec.join(', ')}]${(l.needs || []).length ? ' after ' + l.needs.join(' + ') : ''}${l.ready ? ' (written)' : ''}`).join('; '))).join('\n');
});
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
fs.writeFileSync(indexFile, html);

// the tutor's copy
const titles = {}, levels = {}, aliases = {};
SUBJECTS.forEach((S) => { const c = require(path.join(ROOT, 'lessons', S, 'course.js')); titles[S] = c.title; levels[S] = /^A-level/i.test(c.level) ? 'A-level' : /^GCSE/i.test(c.level) ? 'GCSE' : /^University/i.test(c.level) ? 'University' : ''; if (Array.isArray(c.aliases)) aliases[S] = c.aliases.map((a) => String(a).toLowerCase()); });
const out = [
  '// GENERATED by scripts/build-lessons.js from lessons/. Do not edit by hand.',
  `export const SUBJECT_TITLES: Record<string, string> = ${JSON.stringify(titles)};`,
  `export const SUBJECT_LEVELS: Record<string, string> = ${JSON.stringify(levels)};`,
  `// other names a student may give a course (university modules): lower case
  export const SUBJECT_ALIASES: Record<string, string[]> = ${JSON.stringify(aliases)};`,
  `export const COURSES: Record<string, string> = ${JSON.stringify(courseTexts)};`,
  `export const LESSON_LIST: { id: string; title: string; topic: string; subject: string; spec: string[]; ready: boolean }[] = ${JSON.stringify(all)};`,
  `export const LESSON_IDS: string[] = ${JSON.stringify(all.map((l) => l.id))};`,
  'export const LESSONS: Record<string, { subject: string; title: string; topic: string; notes: string; blockIds: string[]; questions: { id: string; marks: number; text: string; scheme: string }[] }> = {',
  ...Object.entries(lessons).map(([id, l]) => `  ${JSON.stringify(id)}: ${JSON.stringify(l)},`),
  '};',
  '',
];
fs.mkdirSync(path.join(ROOT, 'src', 'constants', 'lessons'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'src', 'constants', 'lessons', 'generated.ts'), out.join('\n'));
console.log(`built ${Object.keys(lessons).length} of ${all.length} lessons; ${versions.join(', ')}`);
