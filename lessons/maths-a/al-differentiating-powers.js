/* Lesson: Differentiating powers, tangents and normals (Edexcel A level 9MA0, P7.3, P7.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-differentiating-powers',
    subject: 'maths-a',
    title: 'Differentiating powers, tangents and normals',
    spec: ['P7.3', 'P7.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The power rule' },
      { id: 'a-eq', type: 'eq', tex: 'y = ax^n \\;\\Rightarrow\\; \\frac{dy}{dx} = anx^{n - 1}' },
      { id: 'a-1', type: 'p', lines: ['Works for every real $n$: negative, fractional, zero',
        '>multiply by the power, then drop the power by one',
        '>a constant term differentiates to $0$ (a flat line has no gradient)',
        '>differentiate a sum term by term'] },
      { id: 'a-2', type: 'p', lines: ['First write every term as a power of $x$',
        '>$\\sqrt{x} = x^{1/2}$, $\\dfrac{1}{x^2} = x^{-2}$, $\\dfrac{3}{\\sqrt{x}} = 3x^{-1/2}$',
        '>split fractions: $\\dfrac{x^2 + 3}{\\sqrt{x}} = x^{3/2} + 3x^{-1/2}$',
        '>expand brackets: $(2x - 1)^2 = 4x^2 - 4x + 1$',
        'Then $\\dfrac{d}{dx}\\left(x^{3/2} + 3x^{-1/2}\\right) = \\tfrac{3}{2}x^{1/2} - \\tfrac{3}{2}x^{-3/2}$'] },

      { id: 'b-h', type: 'h', text: 'Tangents and normals' },
      { id: 'b-1', type: 'p', lines: ['Tangent at $x = a$: the line through the point with gradient $f\'(a)$',
        '>$y - f(a) = f\'(a)(x - a)$',
        'Normal: the line through the point <b>perpendicular</b> to the tangent',
        '>gradient $= -\\dfrac{1}{f\'(a)}$'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-1, 4.5], y: [-3.5, 3], w: 380, h: 300, stepX: 1, gridX: 1, stepY: 1, gridY: 1, curves: [{ fn: function (x) { return x * x - 3 * x; }, color: G }, { fn: function (x) { return -x - 1; }, color: B }, { fn: function (x) { return x - 3; }, color: R, dash: true }], dots: [{ at: [1, -2], label: '(1, −2)', pos: 'w' }, { at: [3, 0], label: '(3, 0)', pos: 'se' }], labels: [{ at: [-0.6, 0.9], text: 'tangent', color: B, pos: 'c' }, { at: [4, 1.6], text: 'normal', color: R, pos: 'c' }] }, alt: 'y = x² − 3x with the tangent at (1, −2), gradient −1, and the normal there, gradient 1, which meets the curve again at (3, 0).' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Normal meeting the curve again', lines: ['$y = x^2 - 3x$ at $(1, -2)$',
        '>$\\dfrac{dy}{dx} = 2x - 3 = -1$ at $x = 1$',
        '>normal gradient $= 1$: $y + 2 = x - 1$, so $y = x - 3$',
        '>meets the curve where $x^2 - 3x = x - 3$, $(x - 1)(x - 3) = 0$: again at $(3, 0)$'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Working backwards', lines: ['Where does $y = x^3 - 3x$ have gradient $9$?',
        '>$3x^2 - 3 = 9$, $x^2 = 4$, $x = \\pm 2$',
        '>points $(2, 2)$ and $(-2, -2)$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Rewrite as powers before differentiating; never differentiate a fraction top and bottom separately',
        'Find the $y$-coordinate from the curve, not from the derivative',
        'Normal gradient is the negative reciprocal'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find the equation of the tangent to $y = 4\\sqrt{x} + \\dfrac{8}{x}$ at the point where $x = 4$.', scheme: 'Answer y = ½x + 8. M1 dy/dx = 2x^(−1/2) − 8x^(−2). A1 at x = 4, gradient 1 − ½ = ½. B1 y = 10 at x = 4. A1 y − 10 = ½(x − 4), y = ½x + 8.' },
      { id: 'q2', marks: 5, tex: 'Find the equation of the normal to $y = x^2 - 3x$ at the point $(1, -2)$, and the coordinates of the point where the normal meets the curve again.', scheme: 'M1 dy/dx = 2x − 3 = −1. A1 normal gradient 1, y = x − 3. M1 x² − 3x = x − 3. M1 (x − 1)(x − 3) = 0. A1 (3, 0).' },
      { id: 'q3', marks: 3, tex: 'Given $y = \\dfrac{x^2 + 3}{\\sqrt{x}}$, find $\\dfrac{dy}{dx}$.', scheme: 'M1 y = x^(3/2) + 3x^(−1/2). A1 one term correct. A1 (3/2)x^(1/2) − (3/2)x^(−3/2).' },
      { id: 'q4', marks: 3, tex: 'Find the equation of the tangent to $y = x^3 - 6x^2 + 9x + 2$ at the point where $x = 4$.', scheme: 'Answer y = 9x − 30. M1 dy/dx = 3x² − 12x + 9 = 9 at x = 4. B1 y = 6. A1 y = 9x − 30.' },
      { id: 'q5', marks: 3, tex: 'Find the coordinates of the points on $y = x^3 - 3x$ where the gradient is $9$.', scheme: 'M1 3x² − 3 = 9. A1 x = ±2. A1 (2, 2) and (−2, −2).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
