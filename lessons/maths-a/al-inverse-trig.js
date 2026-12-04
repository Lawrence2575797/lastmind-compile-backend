/* Lesson: Inverse trig functions (Edexcel A level 9MA0, P5.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-inverse-trig',
    subject: 'maths-a',
    title: 'arcsin, arccos and arctan',
    spec: ['P5.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Restricting the domain' },
      { id: 'a-1', type: 'p', lines: ['A function needs to be one-to-one to have an inverse, and $\\sin x$ is not: many $x$ give the same output',
        '>so we keep one piece of each graph that takes every output exactly once',
        '>$\\sin x$ on $-\\dfrac{\\pi}{2} \\leq x \\leq \\dfrac{\\pi}{2}$',
        '>$\\cos x$ on $0 \\leq x \\leq \\pi$',
        '>$\\tan x$ on $-\\dfrac{\\pi}{2} < x < \\dfrac{\\pi}{2}$',
        'The inverses are $\\arcsin x$, $\\arccos x$, $\\arctan x$ (also written $\\sin^{-1} x$ and so on, which does not mean $\\dfrac{1}{\\sin x}$)'] },
      { id: 'a-2', type: 'p', lines: ['Domain and range swap over',
        '>$\\arcsin$: domain $-1 \\leq x \\leq 1$, range $-\\dfrac{\\pi}{2} \\leq y \\leq \\dfrac{\\pi}{2}$',
        '>$\\arccos$: domain $-1 \\leq x \\leq 1$, range $0 \\leq y \\leq \\pi$',
        '>$\\arctan$: domain all real $x$, range $-\\dfrac{\\pi}{2} < y < \\dfrac{\\pi}{2}$'] },

      { id: 'b-h', type: 'h', text: 'The graphs' },
      { id: 'b-1', type: 'p', lines: ['Each is the reflection of the restricted graph in $y = x$'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-1.8, 1.8], y: [-1.8, 3.4], w: 360, h: 340, stepX: 0.5, gridX: 0.5, stepY: 0.5, gridY: 0.5, curves: [{ fn: function (x) { return Math.abs(x) > 1 ? NaN : Math.asin(x); }, color: G }, { fn: function (x) { return Math.abs(x) > 1 ? NaN : Math.acos(x); }, color: B }], dots: [{ at: [1, Math.PI / 2], label: '(1, π/2)', pos: 'e' }, { at: [-1, -Math.PI / 2], label: '(−1, −π/2)', pos: 'w' }, { at: [-1, Math.PI], label: '(−1, π)', pos: 'w' }, { at: [1, 0], label: '(1, 0)', pos: 'se' }], labels: [{ at: [0.55, 0.3], text: 'arcsin', color: G, pos: 'c' }, { at: [-0.4, 2.3], text: 'arccos', color: B, pos: 'c' }] }, alt: 'y = arcsin x rises from (−1, −π/2) through the origin to (1, π/2); y = arccos x falls from (−1, π) through (0, π/2) to (1, 0).' },
      { id: 'b-fig2', type: 'fig', plot: { x: [-6, 6], y: [-2, 2], w: 420, h: 220, stepX: 2, gridX: 1, stepY: 1, gridY: 0.5, curves: [{ fn: Math.atan, color: G }], lines: [{ from: [-6, Math.PI / 2], to: [6, Math.PI / 2], color: M, dash: true }, { from: [-6, -Math.PI / 2], to: [6, -Math.PI / 2], color: M, dash: true }], labels: [{ at: [4, 1.85], text: 'y = π/2', color: M, pos: 'c' }, { at: [-4, -1.85], text: 'y = −π/2', color: M, pos: 'c' }] }, alt: 'y = arctan x passes through the origin and levels off towards horizontal asymptotes y = π/2 and y = −π/2.' },

      { id: 'c-h', type: 'h', text: 'Working with them' },
      { id: 'c-1', type: 'p', lines: ['Exact values come from the special triangles, kept inside the range',
        '>$\\arcsin(-\\tfrac{1}{2}) = -\\dfrac{\\pi}{6}$ (not $\\dfrac{7\\pi}{6}$, which is outside the range)',
        '>$\\arccos(-\\tfrac{\\sqrt{3}}{2}) = \\dfrac{5\\pi}{6}$',
        '$\\sin(\\arcsin x) = x$ always, but $\\arcsin(\\sin x) = x$ only when $x$ is in the restricted range',
        '>$\\arcsin(\\sin\\tfrac{5\\pi}{6}) = \\arcsin\\tfrac{1}{2} = \\dfrac{\\pi}{6}$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Using a triangle', lines: ['Find $\\tan(\\arcsin x)$ for $-1 < x < 1$',
        '>let $\\theta = \\arcsin x$, so $\\sin\\theta = x$',
        '>$\\cos\\theta = \\sqrt{1 - x^2}$ (positive, since $\\theta$ is between $-\\tfrac{\\pi}{2}$ and $\\tfrac{\\pi}{2}$)',
        '>$\\tan\\theta = \\dfrac{x}{\\sqrt{1 - x^2}}$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Answers must lie in the range of the inverse function',
        '$\\sin^{-1} x$ is $\\arcsin x$, not $\\operatorname{cosec} x$',
        'Work in radians unless told otherwise'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Find the exact values of (a) $\\arcsin(-\\tfrac{1}{2})$ (b) $\\arccos(-\\tfrac{\\sqrt{3}}{2})$ (c) $\\arctan\\sqrt{3}$.', scheme: '(a) B1 −π/6. (b) B1 5π/6. (c) B1 π/3.' },
      { id: 'q2', marks: 3, tex: 'Sketch the graph of $y = \\arccos x$, giving the coordinates of its end points and of the point where it meets the $y$-axis. State its domain and range.', scheme: 'B1 decreasing curve from (−1, π) to (1, 0). B1 (0, π/2). B1 domain −1 ≤ x ≤ 1, range 0 ≤ y ≤ π.' },
      { id: 'q3', marks: 3, tex: 'Show that $\\tan(\\arcsin x) = \\dfrac{x}{\\sqrt{1 - x^2}}$ for $-1 < x < 1$.', scheme: 'M1 θ = arcsin x, sin θ = x. M1 cos θ = √(1 − x²), positive as −π/2 < θ < π/2. A1 tan θ = x/√(1 − x²).' },
      { id: 'q4', marks: 2, tex: 'Solve $\\arcsin(2x - 1) = \\dfrac{\\pi}{6}$.', scheme: 'M1 2x − 1 = sin(π/6) = 1/2. A1 x = 3/4.' },
      { id: 'q5', marks: 2, tex: 'Find the value of $\\arcsin\\left(\\sin\\dfrac{5\\pi}{6}\\right)$, explaining why it is not $\\dfrac{5\\pi}{6}$.', scheme: 'B1 π/6. B1 the range of arcsin is −π/2 to π/2, and 5π/6 is outside it; sin(5π/6) = 1/2, and arcsin(1/2) = π/6.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
