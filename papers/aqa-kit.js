// The pieces of a science practice paper in the AQA layout, and what writes the two files: question pages for the site, and the mark scheme for the backend.
const fs = require('fs'), path = require('path');
module.exports = function kit(ID) {
  const PARTS = [], pages = [];
  const seen = (part, marks, lesson, text, scheme) => { PARTS.push({ part, q: parseInt(part, 10), marks, lesson, text, scheme }); };
  const digits = (q, p) => `<span class="nb"><i>0</i><i>${q}</i>${p ? `<b>.</b><i>${p}</i>` : ''}</span>`;
  // the number is printed on a question's first stem only
  const started = new Set();
  const stem = (q, html) => { const first = !started.has(q); started.add(q); return `<div class="q aq-q" data-q="${q}">${first ? digits(q) : '<span></span>'}<div>${html}</div></div>`; };
  const mk = (id, n) => `<div class="mk" data-part="${id}">[${n} mark${n > 1 ? 's' : ''}]</div>`;
  // `note` is the room left under the answer for the marking
  function part(id, marks, html, answer, note) {
    const [q, p] = id.split('.');
    return `<div class="q aq-q" data-q="${q}" data-p="${id}">${digits(q, p)}<div>${html}${mk(id, marks)}${answer}</div></div><div class="after" style="--h:${note == null ? 54 : note}px"></div>`;
  }
  const lines = (id, n, sub) => `<div class="pp-lines" data-part="${id}"${sub ? ` data-sub="${sub}"` : ''} style="--n:${n}">${'<i></i>'.repeat(n)}</div>`;
  const labelled = (id, subs) => subs.map(([s, shown, n]) => `<div class="ln"><span>${shown}</span>${lines(id, n || 1, s)}</div>`).join('');
  const calc = (id, h, label, unit, noEquals) => `<div class="space" style="--h:${h}px"></div><div class="ans"><span>${label}${noEquals ? '' : ' ='}</span><span class="pp-ans" data-part="${id}"></span>${unit ? `<span>${unit}</span>` : ''}</div>`;
  const ticks = (id, opts) => `<p class="tickhd">Tick (✓) <b>one</b> box.</p><div class="pp-ticks" data-part="${id}">${opts.map((o) => `<button type="button" class="pp-tick" data-v="${o}" aria-pressed="false"><span>${o}</span><i></i></button>`).join('')}</div>`;
  const fig = (n, svg) => `<p class="figt">Figure ${n}</p><div class="fig">${svg}</div>`;
  const table = (n, head, rows) => `<p class="figt">Table ${n}</p><table class="tb aqt"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c, i) => (i || !/[a-z]/i.test(c) ? `<td>${c}</td>` : `<td class="rowh">${c}</td>`)).join('')}</tr>`).join('')}</table>`;
  const qend = (q, n) => `<div class="qendrow"><div class="total qbox" data-q="${q}"><span class="qgot"></span><span class="qof">${n}</span></div></div>`;
  const turn = '<div class="over">Turn over for the next question</div>';
  const page = (...h) => pages.push(h.join('\n'));
  const L = (d, w = 1.5, x = '') => `<path d="${d}" fill="none" stroke="#111" stroke-width="${w}" ${x}/>`;
  const T = (x, y, s, a = 'start', x2 = '') => `<text x="${x}" y="${y}" text-anchor="${a}" ${x2}>${s}</text>`;

  function build(o) {
    const total = PARTS.reduce((s, p) => s + p.marks, 0), qTot = {}, html = pages.join('');
    if (total !== o.total) throw new Error('total is ' + total);
    PARTS.forEach((p) => {
      qTot[p.q] = (qTot[p.q] || 0) + p.marks;
      if (!html.includes(`class="mk" data-part="${p.part}">[${p.marks} `)) throw new Error('mark mismatch ' + p.part);
    });
    if ((html.match(/class="mk"/g) || []).length !== PARTS.length) throw new Error('a part is missing from one side');
    Object.keys(qTot).forEach((q) => { if (!html.includes(`data-q="${q}"><span class="qgot"></span><span class="qof">${qTot[q]}</span>`)) throw new Error(`question ${q} totals ${qTot[q]}`); });
    const cover = `<section class="sheet cover aq"><div class="aqcv">
<h1>LastMind GCSE (9–1) Practice Paper</h1>
<div class="cvsub"><h2>${o.heading}</h2><div class="cvref">${o.ref}</div></div>
<div class="cvline"><span>${o.tier}</span><span>${o.set || 'Practice Set A'}</span></div>
<div class="cvtime">Time allowed: ${o.time}</div>
<div class="cvgrid"><div class="cvtext">
<h4>Materials</h4><p>For this paper you need:</p><ul>${o.materials || '<li>a ruler</li><li>a scientific calculator.</li>'}</ul>
<h4>Instructions</h4><ul><li>Answer <b>all</b> questions.</li><li>Type written answers on the lines. Put the answer to a calculation in its answer box.</li><li>Show your working for calculations in the space above the answer box.</li><li>You can write, draw and make notes anywhere on the paper.</li></ul>
<h4>Information</h4><ul><li>The maximum mark for this paper is ${o.total}.</li><li>The marks for each question are shown in brackets.</li><li>You are expected to use a calculator where appropriate.</li><li>In question${/ and /.test(o.longAnswers) ? 's' : ''} ${o.longAnswers} the organisation of your answer counts as well as the science in it.</li><li>The paper covers ${o.covers}.</li></ul></div>
<table class="cvmarks"><tr><th>Question</th><th>Mark</th></tr>${Object.keys(qTot).map((q) => `<tr><td>${q}</td><td class="pp-qm" data-q="${q}"></td></tr>`).join('')}<tr class="tt"><td>TOTAL</td><td class="pp-total"></td></tr></table></div>
</div><div class="grow"></div><div class="aqfoot"><span>LastMind practice material</span><i>Turn over ►</i></div></section>`;
    const sheet = (h, i) => `<section class="sheet aq"><div class="aqpn">${i + 2}</div><div class="aqside"><span>Do not write outside the box</span></div><div class="aqbody">${h}<div class="grow"></div></div><div class="aqfoot"><span></span><i>${i < pages.length - 1 && i % 2 ? 'Turn over ►' : ''}</i></div></section>`;
    const front = `// LastMind practice paper: ${o.heading}. Question pages only: the mark scheme is kept on the server.\n// Built by lastmind-compile-backend/papers/${ID}.js (file ${o.file || 'practice-1'}.js)\nwindow.LM_PAPERS = window.LM_PAPERS || {};\nwindow.LM_PAPERS['${ID}'] = {\n  id: '${ID}',\n  title: '${o.title}',\n  total: ${o.total},\n  look: 'pp-aqa',\n  sheets: [${[cover, ...pages.map(sheet)].map((h) => JSON.stringify(h)).join(',\n    ')}],\n};\n`;
    const q = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
    const back = `// Built by papers/${ID}.js: edit that, not this. The questions as the student sees them and the mark scheme, which never leaves the backend.\nimport type { Paper } from './mathsPractice1';\n\nexport const ${o.backConst}: Paper = {\n  id: '${ID}',\n  title: ${q(o.markerTitle)},\n  total: ${o.total},\n  subject: '${o.subject}',\n  parts: [\n${PARTS.map((p) => `    { part: '${p.part}', q: ${p.q}, marks: ${p.marks}, lesson: '${p.lesson}', answerBox: true,\n      text: ${q(p.text)},\n      scheme: ${q(p.scheme)} },`).join('\n')}\n  ],\n};\n`;
    const out = path.join(__dirname, '../../lastmind-frontend/assets/papers', o.subject);
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, (o.file || 'practice-1') + '.js'), front);
    fs.writeFileSync(path.join(__dirname, '../src/constants/papers', o.backName + '.ts'), back);
    console.log('built', PARTS.length, 'parts,', total, 'marks,', pages.length + 1, 'pages', JSON.stringify(qTot));
  }
  return { seen, stem, part, lines, labelled, calc, ticks, fig, table, qend, turn, page, L, T, build };
};
