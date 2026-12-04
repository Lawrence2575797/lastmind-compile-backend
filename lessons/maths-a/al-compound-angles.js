/* Lesson: Addition and double angle formulae (Edexcel A level 9MA0, P5.6, P5.8). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var d = Math.PI / 180, A = 30 * d, Bn = 28 * d, S = 4;
  var Q = [S * Math.cos(Bn) * Math.cos(A), S * Math.cos(Bn) * Math.sin(A)], P = [S * Math.cos(A + Bn), S * Math.sin(A + Bn)];
  var LESSON = {
    id: 'al-compound-angles',
    subject: 'maths-a',
    title: 'Addition and double angle formulae',
    spec: ['P5.6', 'P5.8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Where sin(A + B) comes from' },
      { id: 'a-1', type: 'p', lines: ['$\\sin(A + B)$ is <b>not</b> $\\sin A + \\sin B$: try $A = B = 90°$',
        'Geometric proof: put a line $OP$ of length $1$ at angle $A + B$',
        '>drop a perpendicular from $P$ onto the line at angle $A$, meeting it at $Q$',
        '>in triangle $OQP$: $OQ = \\cos B$ and $QP = \\sin B$',
        '>height of $Q$ above the axis: $OQ\\sin A = \\cos B\\sin A$',
        '>$QP$ makes angle $A$ with the vertical, so it climbs a further $\\sin B\\cos A$',
        '>height of $P$ is $\\sin(A + B)$, so $\\sin(A + B) = \\sin A\\cos B + \\cos A\\sin B$'] },
      { id: 'a-fig', type: 'fig', geo: { w: 340, h: 300, view: [-0.4, 4.4, -0.5, 3.6], items: [
        { t: 'seg', a: [0, 0], b: [4.3, 0], color: M },
        { t: 'seg', a: [0, 0], b: [4 * Math.cos(A) * 1.08, 4 * Math.sin(A) * 1.08], color: M, dash: true },
        { t: 'seg', a: [0, 0], b: P, color: B, w: 2.4, label: '1', pos: 'nw' },
        { t: 'seg', a: [0, 0], b: Q, color: G, w: 2.2 },
        { t: 'seg', a: Q, b: P, color: R, w: 2.2 },
        { t: 'angle', at: Q, a: [0, 0], b: P, right: true },
        { t: 'seg', a: [P[0], 0], b: P, color: M, dash: true }, { t: 'seg', a: [Q[0], 0], b: Q, color: M, dash: true }, { t: 'seg', a: [P[0], Q[1]], b: Q, color: M, dash: true },
        { t: 'dot', at: P, label: 'P', pos: 'n' }, { t: 'dot', at: Q, label: 'Q', pos: 'e' }, { t: 'text', at: [0, 0], text: 'O', pos: 'sw' },
        { t: 'text', at: [Q[0] * 0.42, Q[1] * 0.42], text: 'cos B', color: G, pos: 'se' }, { t: 'text', at: [(Q[0] + P[0]) / 2, (Q[1] + P[1]) / 2], text: 'sin B', color: R, pos: 'ne' },
        { t: 'arc', c: [0, 0], r: 0.7, from: 0, to: 30, color: G, w: 1.4 }, { t: 'text', at: [0.75, 0.15], text: 'A', color: G, pos: 'e' },
        { t: 'arc', c: [0, 0], r: 1.0, from: 30, to: 58, color: R, w: 1.4 }, { t: 'text', at: [0.72, 0.82], text: 'B', color: R, pos: 'ne' }] },
        alt: 'OP of length 1 at angle A + B. Q is the foot of the perpendicular from P to the line at angle A, so OQ = cos B and QP = sin B. Dashed verticals show the heights of Q and P.' },
      { id: 'a-2', type: 'p', lines: ['The others follow: replace $B$ by $-B$, or use $\\cos x = \\sin(90° - x)$'] },
      { id: 'a-eq', type: 'eq', tex: '\\begin{aligned} \\sin(A \\pm B) &= \\sin A\\cos B \\pm \\cos A\\sin B \\\\ \\cos(A \\pm B) &= \\cos A\\cos B \\mp \\sin A\\sin B \\\\ \\tan(A \\pm B) &= \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B} \\end{aligned}' },
      { id: 'a-3', type: 'p', lines: ['Note the sign flip in $\\cos$: $\\cos(A + B)$ has a minus',
        'Exact values: $\\cos 15° = \\cos(45° - 30°) = \\tfrac{\\sqrt{2}}{2}\\cdot\\tfrac{\\sqrt{3}}{2} + \\tfrac{\\sqrt{2}}{2}\\cdot\\tfrac{1}{2} = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$',
        '>$\\tan 75° = \\tan(45° + 30°) = \\dfrac{1 + \\tfrac{1}{\\sqrt{3}}}{1 - \\tfrac{1}{\\sqrt{3}}} = 2 + \\sqrt{3}$'] },

      { id: 'b-h', type: 'h', text: 'Double angle formulae' },
      { id: 'b-1', type: 'p', lines: ['Put $B = A$ in the addition formulae'] },
      { id: 'b-eq', type: 'eq', tex: '\\begin{aligned} \\sin 2A &= 2\\sin A\\cos A \\\\ \\cos 2A &= \\cos^2 A - \\sin^2 A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A \\\\ \\tan 2A &= \\frac{2\\tan A}{1 - \\tan^2 A} \\end{aligned}' },
      { id: 'b-2', type: 'p', lines: ['Choose the $\\cos 2A$ form that matches the rest of the equation',
        '>$\\cos 2x = \\sin x$: use $1 - 2\\sin^2 x$, giving $2\\sin^2 x + \\sin x - 1 = 0$',
        '>$(2\\sin x - 1)(\\sin x + 1) = 0$: $x = 30°, 150°, 270°$ in $0°$ to $360°$',
        'Rearranged, they turn squares into double angles (used in integration): $\\cos^2 A = \\tfrac{1}{2}(1 + \\cos 2A)$, $\\sin^2 A = \\tfrac{1}{2}(1 - \\cos 2A)$'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Proving an identity', lines: ['Prove $\\dfrac{1 - \\cos 2x}{\\sin 2x} \\equiv \\tan x$',
        '>LHS $= \\dfrac{1 - (1 - 2\\sin^2 x)}{2\\sin x\\cos x} = \\dfrac{2\\sin^2 x}{2\\sin x\\cos x}$',
        '>$= \\dfrac{\\sin x}{\\cos x} = \\tan x$ = RHS'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$\\sin 2x = \\cos x$: factorise $\\cos x(2\\sin x - 1) = 0$, do not divide by $\\cos x$',
        'Use a right-angled triangle to get $\\cos A$ from $\\sin A$ when $A$ is acute',
        'The formulae are in the formula booklet; knowing which one to use is the skill'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Using $\\cos(45° - 30°)$, find the exact value of $\\cos 15°$.', scheme: 'Answer (√6 + √2)/4. M1 cos 45 cos 30 + sin 45 sin 30. M1 exact values substituted. A1 (√6 + √2)/4.' },
      { id: 'q2', marks: 4, tex: 'Angles $A$ and $B$ are acute, with $\\sin A = \\tfrac{3}{5}$ and $\\cos B = \\tfrac{12}{13}$. Find the exact values of (a) $\\sin(A + B)$ (b) $\\cos(A - B)$.', scheme: 'B1 cos A = 4/5 and sin B = 5/13. (a) M1 (3/5)(12/13) + (4/5)(5/13). A1 56/65. (b) A1 (4/5)(12/13) + (3/5)(5/13) = 63/65.' },
      { id: 'q3', marks: 2, tex: 'Given that $\\tan x = \\tfrac{1}{3}$, find the exact value of $\\tan 2x$.', scheme: 'M1 2(1/3)/(1 − 1/9). A1 3/4.' },
      { id: 'q4', marks: 5, tex: 'Solve $\\cos 2x = \\sin x$ for $0° \\leq x < 360°$.', scheme: 'Answer 30°, 150°, 270°. M1 uses cos 2x = 1 − 2 sin²x. A1 2 sin²x + sin x − 1 = 0. M1 (2 sin x − 1)(sin x + 1) = 0. A1 30°, 150°. A1 270°.' },
      { id: 'q5', marks: 4, tex: 'Solve $\\sin 2x = \\cos x$ for $0° \\leq x < 360°$.', scheme: 'Answer 30°, 90°, 150°, 270°. M1 2 sin x cos x = cos x. M1 cos x(2 sin x − 1) = 0. A1 90°, 270°. A1 30°, 150°.' },
      { id: 'q6', marks: 3, tex: 'Prove that $\\dfrac{1 - \\cos 2x}{\\sin 2x} \\equiv \\tan x$.', scheme: 'M1 1 − cos 2x = 2 sin²x. M1 sin 2x = 2 sin x cos x. A1 simplifies to sin x/cos x = tan x.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
