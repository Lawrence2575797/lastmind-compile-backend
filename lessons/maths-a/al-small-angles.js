/* Lesson: Small angle approximations (Edexcel A level 9MA0, P5.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-small-angles',
    subject: 'maths-a',
    title: 'Small angle approximations',
    spec: ['P5.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The approximations' },
      { id: 'a-1', type: 'p', lines: ['When $\\theta$ is small and <b>in radians</b>',
        '>$\\sin\\theta \\approx \\theta$',
        '>$\\tan\\theta \\approx \\theta$',
        '>$\\cos\\theta \\approx 1 - \\dfrac{\\theta^2}{2}$',
        'They are the first terms of each function’s expansion; the error shrinks very fast as $\\theta \\to 0$'] },
      { id: 'a-fig', type: 'fig', plot: { x: [-1.6, 1.6], y: [-1.6, 1.6], w: 380, h: 300, stepX: 0.5, gridX: 0.5, stepY: 0.5, gridY: 0.5, xLabel: 'θ (radians)', curves: [{ fn: Math.sin, color: G }, { fn: function (x) { return x; }, color: B, dash: true }, { fn: Math.cos, color: R }, { fn: function (x) { return 1 - x * x / 2; }, color: M, dash: true }], labels: [{ at: [1.15, 1.45], text: 'y = θ', color: B, pos: 'c' }, { at: [1.35, 0.75], text: 'sin θ', color: G, pos: 'c' }, { at: [-1.2, 0.55], text: 'cos θ', color: R, pos: 'c' }] }, alt: 'Near θ = 0, y = sin θ hugs the line y = θ, and y = cos θ hugs the parabola y = 1 − θ²/2; they separate as θ grows.' },

      { id: 'b-h', type: 'h', text: 'Why they hold' },
      { id: 'b-1', type: 'p', lines: ['Sector of radius $1$ and angle $\\theta$: arc length $\\theta$, and the perpendicular height is $\\sin\\theta$',
        '>for a thin sector, the arc and the height are almost the same length, so $\\sin\\theta \\approx \\theta$',
        '>the tangent line at the end of the radius has length $\\tan\\theta$, also almost the arc: $\\tan\\theta \\approx \\theta$',
        '$\\cos\\theta = 1 - 2\\sin^2\\tfrac{\\theta}{2} \\approx 1 - 2\\left(\\tfrac{\\theta}{2}\\right)^2 = 1 - \\dfrac{\\theta^2}{2}$ (double angle formula, later lesson)'] },
      { id: 'b-fig', type: 'fig', geo: { w: 340, h: 220, view: [-0.15, 1.45, -0.15, 0.85], items: [
        { t: 'arc', c: [0, 0], r: 1, from: 0, to: 30, color: G, w: 3 },
        { t: 'seg', a: [0, 0], b: [1, 0], color: B }, { t: 'seg', a: [0, 0], b: [Math.tan(Math.PI / 6), 0], color: B },
        { t: 'seg', a: [0, 0], b: [1, Math.tan(Math.PI / 6)], color: M, dash: true },
        { t: 'seg', a: [Math.cos(Math.PI / 6), 0], b: [Math.cos(Math.PI / 6), 0.5], color: R, w: 2 },
        { t: 'seg', a: [1, 0], b: [1, Math.tan(Math.PI / 6)], color: B, w: 2 },
        { t: 'text', at: [0.8, 0.25], text: 'sin θ', color: R, pos: 'w' }, { t: 'text', at: [1, 0.29], text: 'tan θ', color: B, pos: 'e' }, { t: 'text', at: [0.93, 0.47], text: 'arc θ', color: G, pos: 'ne' },
        { t: 'text', at: [0.17, 0.02], text: 'θ', pos: 'ne' }, { t: 'text', at: [0.5, 0], text: '1', pos: 's' }] },
        alt: 'A thin sector of radius 1: the height sin θ, the arc θ and the tangent length tan θ are all close in length when θ is small.' },

      { id: 'c-h', type: 'h', text: 'Using them' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Approximate as a polynomial', lines: ['$4\\cos 3\\theta - 2 + 5\\sin\\theta$ for small $\\theta$',
        '>$\\cos 3\\theta \\approx 1 - \\dfrac{(3\\theta)^2}{2} = 1 - \\dfrac{9\\theta^2}{2}$: square the whole of $3\\theta$',
        '>$4 - 18\\theta^2 - 2 + 5\\theta = 2 + 5\\theta - 18\\theta^2$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'A limit-style approximation', lines: ['$\\dfrac{\\sin 3\\theta\\tan 2\\theta}{1 - \\cos 4\\theta}$ for small $\\theta$',
        '>top $\\approx 3\\theta \\times 2\\theta = 6\\theta^2$',
        '>bottom $\\approx 1 - \\left(1 - \\dfrac{16\\theta^2}{2}\\right) = 8\\theta^2$',
        '>ratio $\\approx \\dfrac{6}{8} = \\dfrac{3}{4}$'] },
      { id: 'c-1', type: 'p', lines: ['Degrees must be converted first: $5° = \\dfrac{5\\pi}{180} = 0.0873$ rad, so $\\sin 5° \\approx 0.0873$ (true value $0.0872$)'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Radians only',
        '$\\cos k\\theta \\approx 1 - \\dfrac{k^2\\theta^2}{2}$: the $k$ is squared too',
        'Keep terms up to the power the question asks for'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Given that $\\theta$ is small, show that $4\\cos 3\\theta - 2 + 5\\sin\\theta \\approx 2 + 5\\theta - 18\\theta^2$.', scheme: 'B1 cos 3θ ≈ 1 − 9θ²/2. M1 substitutes both approximations. A1 4 − 18θ² − 2 + 5θ = 2 + 5θ − 18θ².' },
      { id: 'q2', marks: 3, tex: 'Given that $\\theta$ is small, find the approximate value of $\\dfrac{\\sin 3\\theta\\tan 2\\theta}{1 - \\cos 4\\theta}$.', scheme: 'Answer 3/4. M1 numerator 6θ². M1 1 − cos 4θ ≈ 8θ². A1 3/4.' },
      { id: 'q3', marks: 3, tex: 'Use a small angle approximation to estimate $\\sin 0.1$. Find the percentage error in this estimate, to $2$ significant figures.', scheme: 'B1 sin 0.1 ≈ 0.1. M1 (0.1 − 0.0998334)/0.0998334 × 100. A1 0.17%.' },
      { id: 'q4', marks: 2, tex: 'A student says that $\\sin 5° \\approx 5$. Explain the mistake and give a correct approximation.', scheme: 'B1 the approximation needs θ in radians. B1 5° = 0.0873 rad, so sin 5° ≈ 0.0873.' },
      { id: 'q5', marks: 3, tex: 'Given that $\\theta$ is small, find the approximate value of $\\dfrac{1 - \\cos 2\\theta}{\\theta\\sin\\theta}$.', scheme: 'Answer 2. M1 1 − cos 2θ ≈ 2θ². M1 θ sin θ ≈ θ². A1 2.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
