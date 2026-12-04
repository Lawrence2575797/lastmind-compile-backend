/* Lesson: sec, cosec and cot (Edexcel A level 9MA0, P5.4, P5.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var d = Math.PI / 180;
  function safe(f, g) { return function (x) { return Math.abs(g(x)) < 0.08 ? NaN : f(x); }; }
  var LESSON = {
    id: 'al-reciprocal-trig',
    subject: 'maths-a',
    title: 'sec, cosec and cot',
    spec: ['P5.4', 'P5.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Three new functions' },
      { id: 'a-1', type: 'p', lines: ['Each is one over a familiar function',
        '>$\\sec x = \\dfrac{1}{\\cos x}$',
        '>$\\operatorname{cosec} x = \\dfrac{1}{\\sin x}$',
        '>$\\cot x = \\dfrac{1}{\\tan x} = \\dfrac{\\cos x}{\\sin x}$',
        'Memory aid: the third letter of each name is the function it flips (se<b>c</b> ↔ cos, co<b>s</b>ec ↔ sin, co<b>t</b> ↔ tan)',
        'Each is undefined where the function it flips is zero'] },

      { id: 'b-h', type: 'h', text: 'Their graphs' },
      { id: 'b-1', type: 'p', lines: ['To sketch $y = \\dfrac{1}{f(x)}$ from $y = f(x)$',
        '>where $f(x) = 0$: vertical asymptote',
        '>where $f(x) = \\pm 1$: the graphs meet',
        '>where $f$ is small, $\\dfrac{1}{f}$ is large, and the sign stays the same',
        '$y = \\sec x$: period $360°$, asymptotes at $x = 90°, 270°$, never between $-1$ and $1$'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-20, 380], y: [-4, 4], w: 440, h: 260, stepX: 90, gridX: 90, stepY: 1, gridY: 1, xLabel: 'x°', curves: [{ fn: function (x) { return Math.cos(x * d); }, color: M, dash: true }, { fn: safe(function (x) { return 1 / Math.cos(x * d); }, function (x) { return Math.cos(x * d); }), color: G }], lines: [{ from: [90, -4], to: [90, 4], color: M, dash: true }, { from: [270, -4], to: [270, 4], color: M, dash: true }], dots: [{ at: [0, 1], label: '(0, 1)', pos: 'ne' }, { at: [180, -1], label: '(180°, −1)', pos: 's' }] }, alt: 'y = sec x (solid) with y = cos x dashed: sec x has U shapes above 1 and below −1, with asymptotes at 90° and 270°.' },
      { id: 'b-fig2', type: 'fig', plot: { x: [-20, 380], y: [-4, 4], w: 440, h: 260, stepX: 90, gridX: 90, stepY: 1, gridY: 1, xLabel: 'x°', curves: [{ fn: safe(function (x) { return 1 / Math.sin(x * d); }, function (x) { return Math.sin(x * d); }), color: G }, { fn: safe(function (x) { return 1 / Math.tan(x * d); }, function (x) { return Math.sin(x * d); }), color: B, dash: true }], labels: [{ at: [90, 1.5], text: 'cosec x', color: G, pos: 'c' }, { at: [225, -3], text: 'cot x', color: B, pos: 'c' }] }, alt: 'y = cosec x (solid), U shapes with turning points (90°, 1) and (270°, −1), and y = cot x (dashed), decreasing, both with asymptotes at 0°, 180° and 360°.' },

      { id: 'c-h', type: 'h', text: 'Two more identities' },
      { id: 'c-1', type: 'p', lines: ['Divide $\\sin^2 x + \\cos^2 x \\equiv 1$ through',
        '>by $\\cos^2 x$: $\\tan^2 x + 1 \\equiv \\sec^2 x$',
        '>by $\\sin^2 x$: $1 + \\cot^2 x \\equiv \\operatorname{cosec}^2 x$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Solving with an identity', lines: ['$\\sec^2 x = 3\\tan x + 5$, $0° \\leq x \\leq 360°$',
        '>$1 + \\tan^2 x = 3\\tan x + 5$, so $\\tan^2 x - 3\\tan x - 4 = 0$',
        '>$(\\tan x - 4)(\\tan x + 1) = 0$',
        '>$\\tan x = 4$: $x = 76.0°, 256.0°$; $\\tan x = -1$: $x = 135°, 315°$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Exact values from one ratio', lines: ['$\\sin\\theta = \\tfrac{3}{5}$ and $\\theta$ is obtuse',
        '>$\\cos^2\\theta = 1 - \\tfrac{9}{25} = \\tfrac{16}{25}$; obtuse, so $\\cos\\theta = -\\tfrac{4}{5}$',
        '>$\\sec\\theta = -\\tfrac{5}{4}$, $\\operatorname{cosec}\\theta = \\tfrac{5}{3}$, $\\cot\\theta = -\\tfrac{4}{3}$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Solve $\\sec x = k$ as $\\cos x = \\dfrac{1}{k}$',
        'Pick the identity that leaves one function: $\\sec$ with $\\tan$, $\\operatorname{cosec}$ with $\\cot$',
        '$\\sec x = \\tfrac{1}{2}$ has no solutions, since $|\\sec x| \\geq 1$'] },
    ],
    questions: [
      { id: 'q1', marks: 5, tex: 'Solve $\\sec^2 x = 3\\tan x + 5$ for $0° \\leq x \\leq 360°$, giving answers to $1$ decimal place where appropriate.', scheme: 'Answer 76.0°, 135°, 256.0°, 315°. M1 uses sec²x = 1 + tan²x. A1 tan²x − 3 tan x − 4 = 0. M1 (tan x − 4)(tan x + 1) = 0. A1 76.0°, 256.0°. A1 135°, 315°.' },
      { id: 'q2', marks: 5, tex: 'Solve $\\cot^2 x = 2\\operatorname{cosec} x + 2$ for $0° \\leq x < 360°$, giving answers to $1$ decimal place where appropriate.', scheme: 'Answer 19.5°, 160.5°, 270°. M1 uses cot²x = cosec²x − 1. A1 cosec²x − 2 cosec x − 3 = 0. M1 cosec x = 3 or −1, so sin x = 1/3 or −1. A1 19.5°, 160.5°. A1 270°.' },
      { id: 'q3', marks: 3, tex: 'Prove that $\\sec x - \\cos x \\equiv \\sin x\\tan x$.', scheme: 'M1 1/cos x − cos x = (1 − cos²x)/cos x. M1 = sin²x/cos x. A1 = sin x × (sin x/cos x) = sin x tan x.' },
      { id: 'q4', marks: 3, tex: 'Sketch $y = \\sec x$ for $0° \\leq x \\leq 360°$, stating the equations of the asymptotes and the coordinates of the turning points.', scheme: 'B1 correct shape (U, ∩, U). B1 asymptotes x = 90°, x = 270°. B1 turning points (0, 1), (180°, −1), (360°, 1).' },
      { id: 'q5', marks: 3, tex: 'Given that $\\sin\\theta = \\tfrac{3}{5}$ and $\\theta$ is obtuse, find the exact values of $\\sec\\theta$ and $\\cot\\theta$.', scheme: 'M1 cos θ = −4/5 (negative since obtuse). A1 sec θ = −5/4. A1 cot θ = −4/3.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
