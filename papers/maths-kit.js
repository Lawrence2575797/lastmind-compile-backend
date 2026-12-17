// The pieces of a calculator maths practice paper in the Edexcel layout, and what writes its two files: question pages for the site, and the mark scheme for the backend.
const fs = require('fs'), path = require('path'), assert = require('assert');
module.exports = function kit(N) {
const ID = 'maths-practice-' + N, PARTS = [], pages = [];

// ---- the pieces of a page
const em = (s) => `<em>${s}</em>`, x = em('x'), fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`, sq = (s) => `<span class="sq">√<i>${s}</i></span>`;
const L = (d, w = 1.6, o = '') => `<path d="${d}" fill="none" stroke="#111" stroke-width="${w}" ${o}/>`;
const T = (a, b, s, o = '') => `<text x="${a}" y="${b}" ${o}>${s}</text>`, I = (a, b, s) => T(a, b, s, 'class="it"');
const svg = (w, h, s, o = '') => `<svg ${o} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
const fig = (s) => `<div class="fig">${s}</div>`, space = (h) => `<div class="space" style="--h:${h}px"></div>`;
// `sub` names one of several answers to the same part
const ans = (p, o = {}) => `<div class="ans">${o.pre ? `<span>${o.pre}</span>` : ''}<span class="pp-ans${o.wide ? ' pp-ans-wide' : ''}" data-part="${p}"${o.sub ? ` data-sub="${o.sub}"` : ''}></span>${o.unit ? `<span>${o.unit}</span>` : ''}</div>`;
const words = (p) => `<div class="ans ans-lines"><span class="pp-ans pp-ans-lines" data-part="${p}"></span></div>`;
const seen = (part, marks, lesson, text, scheme, box = true) => PARTS.push({ part, q: parseInt(part, 10), marks, lesson, text, scheme, box });
const mk = (p) => `<div class="mk" data-part="${p}">(${PARTS.find((y) => y.part === p).marks})</div>`;
const part = (p, html) => `<div class="part"><span>(${p.slice(-1)})</span><span>${html}</span></div>`;
const q = (n, html, o = {}) => {
  const t = PARTS.filter((p) => p.q === n).reduce((s, p) => s + p.marks, 0);
  return `<div class="q" data-q="${n}">${o.more ? '<span></span>' : `<b>${n}</b>`}<div>\n${html}\n</div></div>` + (o.open ? '' : `\n<div class="total qend" data-q="${n}">(Total for Question ${n} is ${t} mark${t > 1 ? 's' : ''})</div>`);
};
const page = (...h) => pages.push(h.join('\n'));

function build() {
const html = pages.join(''), total = PARTS.reduce((s, p) => s + p.marks, 0);
assert.strictEqual(total, 80);
PARTS.forEach((p) => {
  const n = PARTS.filter((y) => y.q === p.q).length;
  assert.strictEqual(html.includes(`class="mk" data-part="${p.part}"`), n > 1, 'marks shown for ' + p.part);
  assert.strictEqual(new RegExp(`(pp-ans|pp-plot)[^>]*data-part="${p.part}"`).test(html), p.box, 'answer box for ' + p.part);
});
assert(!/undefined|NaN/.test(html) && pages.length === 19, 'pages: ' + pages.length);
const course = fs.readFileSync(path.join(__dirname, '../../lastmind-frontend/assets/lessons/maths/course.js'), 'utf8');
PARTS.forEach((p) => assert(course.includes(`"id":"${p.lesson}"`), 'no lesson ' + p.lesson));
const strip = `<div class="strip">${'<span>DO NOT WRITE IN THIS AREA</span>'.repeat(3)}</div>`, keys = [34, 47, 60].flatMap((b) => [16, 30, 44].map((a) => `<rect x="${a}" y="${b}" width="9" height="8"/>`)).join('');
const cover = `<section class="sheet cover"><div class="frame">
<div class="cv">
<h1>LastMind GCSE (9–1) Practice Paper</h1>
<div class="date">Practice Set A</div>
<div class="refrow"><span>Time: 1 hour 30 minutes</span><div class="ref"><b>Paper<br>reference</b><strong>LM-${N}H</strong></div></div>
<div class="subj"><div><h2>Mathematics</h2><h3>PAPER ${N} (Calculator)</h3><h3>Higher Tier</h3></div><svg width="70" height="90" viewBox="0 0 70 90" aria-label="Calculator allowed"><rect x="10" y="6" width="50" height="78" rx="5" fill="#ddd" stroke="#333" stroke-width="2"/><rect x="16" y="12" width="38" height="16" fill="#fff" stroke="#333"/><g fill="#555">${keys}<rect x="16" y="73" width="23" height="7"/><rect x="44" y="73" width="9" height="7"/></g></svg></div>
<div class="must"><div><b>You need:</b> a calculator, a ruler marked in cm and mm, a protractor, compasses, a pen, a pencil and an eraser. Tracing paper is allowed.</div><div class="pp-totalbox">Total Marks<span class="pp-total"></span></div></div>
</div>
<div class="cvtext">
<h4>Instructions</h4><ul><li>Attempt <b>every</b> question.</li><li>Put each final answer in its answer box, and set out your working in the space around the question.</li><li>Show every step: marks are given for method as well as for answers.</li><li>You may use a calculator. If yours has no π button, take π to be 3.142 unless a question says otherwise.</li><li>${html.includes('pp-plot') ? 'On a grid, click to plot a point. Use the pen or the line tool to join points.' : 'Use the pen or the line tool to draw on a graph or a diagram.'}</li><li>Diagrams are not drawn to scale unless a question says they are.</li></ul>
<h4>Information</h4><ul><li>The paper is worth 80 marks in total.</li><li>The number in brackets beside each part is its marks: let it guide how long you spend.</li></ul>
<h4>Advice</h4><ul><li>Read each question all the way through before you begin.</li><li>Have a go at every question, even if you are unsure.</li><li>Keep some time at the end to check your work.</li></ul>
</div>
<div class="grow"></div>
<div class="foot"><span>LastMind practice material</span><i>Turn over ▶</i></div>
</div></section>`;
const sheets = [cover, ...pages.map((h, i) => `<section class="sheet ${i % 2 ? 'l' : 'r'}">${strip}<div class="frame">\n${h}\n<div class="grow"></div><div class="foot">${i % 2 ? `<span></span><span>${i + 2} &nbsp; <i>Turn over ▶</i></span>` : `<span>${i + 2}</span><span></span>`}</div>\n</div></section>`)];
fs.writeFileSync(path.join(__dirname, '../../lastmind-frontend/assets/papers/maths', `practice-${N}.js`), `// LastMind practice paper: Mathematics Paper ${N} (Calculator), Higher Tier. Question pages only: the mark scheme is kept on the server.
// Built by lastmind-compile-backend/papers/${ID}.js
window.LM_PAPERS = window.LM_PAPERS || {};
window.LM_PAPERS['${ID}'] = {
  id: '${ID}',
  title: 'Practice Paper ${N}',
  total: 80,
  sheets: [${sheets.map((s) => JSON.stringify(s)).join(',\n')}],
};
`);
const s = JSON.stringify;
fs.writeFileSync(path.join(__dirname, `../src/constants/papers/mathsPractice${N}.ts`), `// Built by papers/${ID}.js: edit that, not this. The questions as the student sees them and the mark scheme, which never leaves the backend.
import type { Paper } from './mathsPractice1';

export const MATHS_PRACTICE_${N}: Paper = {
  id: '${ID}',
  title: 'Practice Paper ${N}: Mathematics, Paper ${N} (Calculator), Higher Tier',
  total: 80,
  parts: [
${PARTS.map((p) => `    { part: ${s(p.part)}, q: ${p.q}, marks: ${p.marks}, lesson: ${s(p.lesson)}, answerBox: ${p.box},\n      text: ${s(p.text)},\n      scheme: ${s(p.scheme)} },`).join('\n')}
  ],
};
`);
console.log('built', PARTS.length, 'parts,', total, 'marks,', sheets.length, 'pages');
}
return { em, x, fr, sq, L, T, I, svg, fig, space, ans, words, seen, mk, part, q, page, build };
};
