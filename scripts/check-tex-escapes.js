// Finds lesson maths where a TeX command lost its backslash (a single \ in the JS source turns "\dfrac" into "dfrac" silently,
// and "\begin", "\theta", "\frac" into control characters). Usage: node scripts/check-tex-escapes.js lessons/maths-a
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
const words = ['dfrac', 'frac', 'sqrt', 'times', 'left', 'right', 'pm', 'int', 'sum', 'theta', 'alpha', 'beta', 'pi', 'ln', 'sin', 'cos', 'tan', 'cdot', 'infty', 'leq', 'geq', 'neq', 'begin', 'end', 'text', 'mathbb', 'lambda', 'mu', 'sigma', 'equiv', 'approx', 'propto', 'cup', 'cap', 'circ', 'mathrm', 'quad', 'ldots', 'dots', 'tfrac', 'binom', 'bar', 'hat', 'vec', 'overrightarrow'];
const CTRL = /[\u0008\u000b\u000c\u0009\u000d]/;
let bad = 0;
fs.readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'course.js').forEach((f) => {
  const l = require(path.resolve(dir, f));
  const texts = [];
  const walk = (o) => { if (typeof o === 'string') texts.push(o); else if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (typeof o[k] !== 'function') walk(o[k]); }); };
  walk(l.blocks); l.questions.forEach((q) => { texts.push(q.tex); });
  texts.forEach((t) => {
    if (CTRL.test(t)) { bad++; console.log(f + ' control character: ' + JSON.stringify(t.slice(0, 70))); return; }
    (t.match(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g) || []).forEach((m) => {
      const hit = words.find((w) => new RegExp('(^|[^\\\\a-zA-Z])' + w + '(?![a-zA-Z])').test(m.replace(/\\[a-zA-Z]+/g, ' ')));
      if (hit) { bad++; console.log(f + ' "' + hit + '" without a backslash: ' + m.slice(0, 80)); }
    });
  });
});
console.log(bad ? bad + ' suspect' : 'clean');
