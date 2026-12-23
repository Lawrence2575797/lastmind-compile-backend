// node scripts/build-checks.js [-v] [--subject biology]   (maths when no subject is given)
// Lesson checks: lessons/maths/checks/<lesson id>.js -> lastmind-frontend/assets/lessons/maths/checks/<lesson id>.js and index.js.
// A source file: module.exports = { lesson, C: { concept: { t, main, spare, mis, probes, teach } }, plan: [concept id | work], Q: {}, MIS: {} }
// Concept, question and misconception ids are shared by the whole course, so a lesson's plan can use an idea taught in an earlier lesson:
// that idea's questions and teaching are copied in, and it is skipped for a student who has already shown it.
// Every lesson is played through by rule before it is written: a perfect run, a slip on every question, "Show me" on every question.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const FRONT = path.join(__dirname, '..', '..', 'lastmind-frontend');
global.Engine = require(path.join(FRONT, 'assets/lessons/check/engine.js'));
global.LMWords = require(path.join(FRONT, 'assets/lessons/check/words.js'));   // written answers ('text' questions)
const SUBJ = (process.argv[process.argv.indexOf('--subject') + 1] && process.argv.includes('--subject')) ? process.argv[process.argv.indexOf('--subject') + 1] : 'maths';
const K = require(path.join(FRONT, 'assets/lessons/check/core.js'));
const SRC = path.join(__dirname, '..', 'lessons', SUBJ, 'checks'), OUT = path.join(FRONT, 'assets/lessons/' + SUBJ + '/checks');
const course = require(path.join(__dirname, '..', 'lessons', SUBJ, 'course.js'));
const C0 = course.MATHS_COURSE || course.course || course, LESSONS = (C0.topics || C0).flatMap((t) => t.lessons);
const ORDER = LESSONS.map((l) => l.id), TITLE = Object.fromEntries(LESSONS.map((l) => [l.id, l.title]));
const verbose = process.argv.includes('-v');
const RUNNER = ['M01', 'M03', 'M04', 'M50', 'M51', 'M52', 'M60', 'M61', 'M62', 'M80', 'M81', 'M82', 'M90', 'M91', 'MB0', 'MB1'];
const problems = [], bad = (where, what) => problems.push(where + ': ' + what);

const src = fs.existsSync(SRC) ? fs.readdirSync(SRC).filter((f) => f.endsWith('.js')).map((f) => ({ f, d: require(path.join(SRC, f)) })) : [];
const C = {}, Q = {}, MIS = {};
for (const { f, d } of src) {
  if (d.lesson + '.js' !== f) bad(f, 'lesson id does not match the file name');
  if (!ORDER.includes(d.lesson)) bad(f, 'not a course lesson');
  for (const [k, v] of Object.entries(d.C || {})) { if (C[k]) bad(f, 'concept ' + k + ' is also in ' + C[k].lesson); C[k] = { ...v, lesson: d.lesson }; }
  for (const [k, v] of Object.entries(d.Q || {})) { if (Q[k]) bad(f, 'question ' + k + ' is used twice'); Q[k] = { ...v, from: d.lesson }; }
  for (const [k, v] of Object.entries(d.MIS || {})) { if (MIS[k]) bad(f, 'misconception ' + k + ' is used twice'); MIS[k] = v; }
}
// review questions (lessons/maths/review): a new question for an idea, so a review does not ask what the lesson asked
const REVIEW = fs.existsSync(path.join(__dirname, '..', 'lessons', SUBJ, 'review', 'index.js')) ? require(path.join(__dirname, '..', 'lessons', SUBJ, 'review')) : {};
for (const [c, q] of Object.entries(REVIEW)) {
  if (!C[c]) { bad('review', 'no such idea ' + c); continue; }
  const id = 'RV-' + c; if (Q[id]) { bad('review', id + ' is used twice'); continue; }
  const text = (q.q || '').replace(/\s+/g, ' ');
  for (const k of [C[c].main, C[c].spare, ...(C[c].probes || [])]) if (k && Q[k] && Q[k].q && Q[k].q.replace(/\s+/g, ' ') === text) bad('review', id + ' repeats the question ' + k);
  Q[id] = { ...q, from: C[c].lesson }; C[c].rev = [id];
}
// diagrams for the geometry questions
for (const [k, svg] of Object.entries(fs.existsSync(path.join(__dirname, '..', 'lessons', SUBJ, 'figs.js')) ? require('../lessons/' + SUBJ + '/figs.js') : {})) { if (!Q[k]) bad('figs.js', 'no question ' + k); else if (/NaN|undefined|Infinity/.test(svg)) bad('figs.js', 'broken diagram for ' + k); else Q[k].svg = svg; }
const nums = K.nums;
function checkTeach(where, L) {
  if (!L) return bad(where, 'no teaching');
  if (!L.clash || !Array.isArray(L.teach) || !L.teach.length || !Array.isArray(L.g) || L.g.length < 3) bad(where, 'teaching needs clash, teach lines and g [question, answer, why]');
}
function checkQ(id) {
  const q = Q[id], w = 'question ' + id;
  if (!q) return bad(w, 'missing');
  if (!q.q) bad(w, 'no question text');
  if (q.k === 'pick') { if (q.o.filter((o) => o[1] === true).length !== 1) bad(w, 'needs exactly one right option'); q.o.forEach((o) => { if (o[1] && o[1] !== true && !MIS[o[1]]) bad(w, 'unknown misconception ' + o[1]); }); }
  else if (q.k === 'many') { if (!q.o.some((o) => o[1] === true)) bad(w, 'needs a right option'); q.o.forEach((o) => { if (o[2] && !MIS[o[2]]) bad(w, 'unknown misconception ' + o[2]); }); }
  else if (q.k === 'num') { if (!Array.isArray(q.a) || !q.a.every(Number.isFinite)) bad(w, 'a must be a list of numbers'); Object.entries(q.w || {}).forEach(([k, v]) => { if (!nums(k)) bad(w, 'unreadable wrong answer ' + k); if (v[0] && !MIS[v[0]]) bad(w, 'unknown misconception ' + v[0]); const r = K.grade(q, k); if (r.ok) bad(w, 'wrong answer ' + k + ' is marked right'); else if (r.why !== v[1] && !q.simplest) bad(w, 'wrong answer ' + k + ' is not recognised (got: ' + r.why + ')'); }); if (!K.grade(q, q.a.join(', ')).ok) bad(w, 'its own answer is not accepted'); }
  else if (q.k === 'expr') { if (!K.grade(q, q.a).ok) bad(w, 'its own answer is not accepted'); Object.entries(q.w || {}).forEach(([k, v]) => { if (K.grade(q, k).unread) bad(w, 'unreadable wrong answer ' + k); else if (K.grade(q, k).ok) bad(w, 'wrong answer ' + k + ' is marked right'); if (v[0] && !MIS[v[0]]) bad(w, 'unknown misconception ' + v[0]); }); (q.alt || []).forEach((x) => { if (!K.grade(q, x).ok) bad(w, 'other right form ' + x + ' is not accepted'); }); }
  else if (q.k === 'step') {
    if (!q.st || !Array.isArray(q.s) || !q.s.length) return bad(w, 'step questions need st and s (the lines a student would say)');
    const W = K.work(q); q.s.forEach((t) => K.type(q, W, t.replace(/`/g, '')));
    if (!Engine.done(W.st)) bad(w, 'saying its s lines does not finish it (' + W.say + ')');
  } else if (q.k === 'text') {
    if (!Array.isArray(q.pts) || !q.pts.length || !q.pts.every((p) => p.m && Array.isArray(p.any) && p.any.length)) return bad(w, 'text questions need pts: [{ m, any: [forms] }]');
    q.pts.forEach((p) => { if (p.mis && !MIS[p.mis]) bad(w, 'unknown misconception ' + p.mis); if (p.not && p.not[1] && !MIS[p.not[1]]) bad(w, 'unknown misconception ' + p.not[1]); });
    if (!Array.isArray(q.good) || !q.good.length) return bad(w, 'text questions need good: [model answers]');
    q.good.forEach((t) => { const m = LMWords.mark(q, t); if (m.score < m.of) bad(w, 'model answer scores ' + m.score + '/' + m.of + ' (' + m.why + '): ' + t); });
    (q.bad || []).forEach(([t, n]) => { const m = LMWords.mark(q, t); if (m.score !== n) bad(w, 'sample answer should score ' + n + ' but scores ' + m.score + ': ' + t); });
  } else bad(w, 'unknown kind ' + q.k);
}
const out = {}, index = {};
for (const { d } of src) {
  const w = d.lesson, at = ORDER.indexOf(w), need = new Set(), mis = new Set(), used = {};
  const addQ = (id) => { if (!id || need.has(id)) return; need.add(id); const q = Q[id]; if (!q) return bad(w, 'missing question ' + id); (q.o || []).forEach((o) => { const m = q.k === 'many' ? o[2] : o[1]; if (m && m !== true) addM(m); }); Object.values(q.w || {}).forEach((v) => v[0] && addM(v[0])); (q.pts || []).forEach((p) => { if (p.mis) addM(p.mis); if (p.not && p.not[1]) addM(p.not[1]); }); if (q.k === 'step') RUNNER.forEach((m) => MIS[m] && addM(m)); };
  const addM = (m) => { if (mis.has(m)) return; if (!MIS[m]) return bad(w, 'missing misconception ' + m); mis.add(m); if (MIS[m].check) addQ(MIS[m].check); if (MIS[m].other) addM(MIS[m].other); };
  const addC = (c) => {
    const x = C[c]; if (!x) return bad(w, 'unknown concept ' + c);
    if (ORDER.indexOf(x.lesson) > at) bad(w, 'uses ' + c + ', which is taught later, in ' + x.lesson);
    used[c] = x; [x.main, x.spare, ...(x.probes || []), ...(x.rev || [])].forEach(addQ); if (x.mis) addM(x.mis);
    if (!x.teach && !(x.mis && MIS[x.mis])) bad(w, c + ' has no teaching'); if (x.teach) checkTeach(c, x.teach);
    if (x.main && !x.spare) bad(w, c + ' has no spare question');
  };
  (d.plan || []).forEach((p) => { if (typeof p === 'string') { addC(p); if (!C[p] || !C[p].main) bad(w, p + ' has no main question'); } else { addQ(p.work); addQ(p.again); p.parts.forEach(addC); Object.keys(p.part || {}).forEach(addM); } });
  need.forEach(checkQ); mis.forEach((m) => checkTeach(m, MIS[m]));
  const data = { lesson: w, plan: d.plan, C: used, Q: Object.fromEntries([...need].filter((k) => Q[k]).map((k) => { const { from, ...q } = Q[k]; return [k, q]; })), MIS: Object.fromEntries([...mis].filter((k) => MIS[k]).map((k) => [k, MIS[k]])), titles: TITLE };
  // play it through
  try {
    const X = K.make(data, {}), a = (v) => ({ e: 'answer', v }), right = (id) => { const q = data.Q[id]; return q.k === 'pick' ? [a(q.o.findIndex((o) => o[1] === true))] : q.k === 'many' ? [a(q.o.map((o, i) => (o[1] === true ? i : -1)).filter((i) => i >= 0))] : q.k === 'num' ? [a(q.a.join(', '))] : q.k === 'expr' ? [a(q.a)] : q.k === 'text' ? [a(q.good[0])] : q.s.map((t) => ({ e: 'step', t: t.replace(/`/g, '') })).concat([{ e: 'next' }]); };
    const wrongOf = (id) => { const q = data.Q[id]; if (q.k === 'pick') return a(q.o.findIndex((o) => o[1] !== true)); if (q.k === 'many') return a([]); if (q.k === 'num') return a(Object.keys(q.w || {})[0] || '999999'); if (q.k === 'expr') return a(Object.keys(q.w || {})[0] || '999'); if (q.k === 'text') return a(q.bad && q.bad.length ? q.bad[0][0] : 'I am not sure'); return { e: 'step', t: q.bad || 'x=999' }; };
    const run = (mode) => {
      const ev = [{ e: 'start' }]; let S = X.replay(ev), guard = 0;
      while (S.phase !== 'done' && guard++ < 400) {
        if (S.phase === 'teach') { const L = X.lesson(S.L.m, S.L.row); ev.push({ e: 'guided', v: L.g[1] }); }
        else if (S.phase === 'marked') ev.push({ e: 'next' });
        else if (S.phase === 'wrong') ev.push(mode === 'help' ? { e: 'help' } : { e: 'retry' });
        else { const q = data.Q[S.q], first = !S.tries && !(S.W && S.W.steps.length) && mode !== 'perfect' && !(S.W && S.W.taught); if (first) ev.push(wrongOf(S.q)); else { const r = right(S.q); if (q.k === 'step') { const n = S.W.steps.length; ev.push(r[n] && r[n].e === 'step' ? r[n] : { e: 'next' }); } else ev.push(r[0]); } }
        S = X.replay(ev);
      }
      if (S.phase !== 'done') bad(w, mode + ' run did not finish (stuck at ' + S.q + ', ' + S.phase + ')');
      return S;
    };
    const P = run('perfect'), res = X.result(P);
    if (Object.values(res).some((s) => s !== 'yes')) bad(w, 'a perfect run was not marked mastered: ' + JSON.stringify(res));
    const slip = run('slip'), helped = run('help');
    if (verbose) console.log(w.padEnd(24), 'perfect', P.n, '| slips', slip.n, '| show me', helped.n, '| concepts', Object.keys(used).length, '| questions', need.size);
  } catch (e) { bad(w, 'play-through failed: ' + e.message); }
  out[w] = data;
}
if (problems.length) { console.log(problems.join('\n')); console.log(problems.length + ' problems, nothing written'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
for (const [w, data] of Object.entries(out)) {
  const body = JSON.stringify(data), v = crypto.createHash('md5').update(body).digest('hex').slice(0, 8);
  fs.writeFileSync(path.join(OUT, w + '.js'), '/* GENERATED by lastmind-compile-backend/scripts/build-checks.js. Do not edit by hand. */\n(window.LM_CHECKS = window.LM_CHECKS || {})[' + JSON.stringify(w) + '] = ' + body + ';\n');
  index[w] = v;
}
const ideas = {}; for (const w of Object.keys(out)) ideas[w] = out[w].plan.flatMap((p) => (typeof p === 'string' ? [p] : p.parts));
for (const f of fs.readdirSync(OUT)) if (f !== 'index.js' && !out[f.replace(/\.js$/, '')]) fs.unlinkSync(path.join(OUT, f));
const ix = '/* GENERATED by build-checks.js: the lessons that have a check, and their versions */\n(window.LM_CHECK_INDEX = window.LM_CHECK_INDEX || {})[' + JSON.stringify(SUBJ) + '] = ' + JSON.stringify(index) + ';\n/* the ideas each lesson asks about, in order */\n(window.LM_CHECK_IDEAS = window.LM_CHECK_IDEAS || {})[' + JSON.stringify(SUBJ) + '] = ' + JSON.stringify(ideas) + ';\n';
fs.writeFileSync(path.join(OUT, 'index.js'), ix);
const iv = crypto.createHash('md5').update(ix).digest('hex').slice(0, 8), page = path.join(FRONT, 'learn/index.html');
let html = fs.readFileSync(page, 'utf8');
const tag = '<script src="/assets/lessons/' + SUBJ + '/checks/index.js?v=' + iv + '"></script>';
const old = new RegExp('<script src="/assets/lessons/' + SUBJ + '/checks/index\\.js\\?v=[^"]*"></script>'), after = new RegExp('(<script src="/assets/lessons/' + SUBJ + '/course\\.js\\?v=[^"]*"></script>)');
html = old.test(html) ? html.replace(old, tag) : html.replace(after, '$1\n' + tag);
fs.writeFileSync(page, html);
console.log(Object.keys(out).length + ' lesson checks written, ' + Object.keys(C).length + ' concepts, ' + Object.keys(Q).length + ' questions, ' + Object.keys(MIS).length + ' misconceptions');
