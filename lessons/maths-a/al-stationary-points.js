/* Lesson: Stationary points, increasing functions and the second derivative (Edexcel A level 9MA0, P7.1, P7.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-stationary-points',
    subject: 'maths-a',
    title: 'Stationary points, increasing functions and the second derivative',
    spec: ['P7.1', 'P7.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Increasing and decreasing' },
      { id: 'a-1', type: 'p', lines: ['$f$ is <b>increasing</b> on an interval if $f\'(x) > 0$ there (or $\\geq 0$), <b>decreasing</b> if $f\'(x) < 0$',
        '>$f(x) = x^3 - 3x^2 - 9x$: $f\'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)$',
        '>$f\'(x) > 0$ when $x < -1$ or $x > 3$: increasing there; decreasing for $-1 < x < 3$'] },

      { id: 'b-h', type: 'h', text: 'Stationary points' },
      { id: 'b-1', type: 'p', lines: ['A <b>stationary point</b> is where $f\'(x) = 0$: the tangent is horizontal',
        'Its nature, from the <b>second derivative</b> $f\'\'(x)$, the rate of change of the gradient',
        '>$f\'\'(x) < 0$: gradient decreasing through zero, so a <b>maximum</b>',
        '>$f\'\'(x) > 0$: gradient increasing through zero, so a <b>minimum</b>',
        '>$f\'\'(x) = 0$: test inconclusive; check the sign of $f\'(x)$ either side'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-0.3, 3.3], y: [-1, 11], w: 380, h: 300, stepX: 1, gridX: 0.5, stepY: 2, gridY: 1, curves: [{ fn: function (x) { return 2 * x * x * x - 9 * x * x + 12 * x + 1; }, color: G }], lines: [{ from: [0.6, 6], to: [1.4, 6], color: B }, { from: [1.6, 5], to: [2.4, 5], color: B }], dots: [{ at: [1, 6], label: 'max (1, 6)', pos: 'n' }, { at: [2, 5], label: 'min (2, 5)', pos: 's' }] }, alt: 'y = 2x³ − 9x² + 12x + 1 with a local maximum at (1, 6) and a local minimum at (2, 5), each with a horizontal tangent.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Finding and classifying', lines: ['$y = 2x^3 - 9x^2 + 12x + 1$',
        '>$\\dfrac{dy}{dx} = 6x^2 - 18x + 12 = 6(x - 1)(x - 2) = 0$: $x = 1$ or $2$',
        '>points $(1, 6)$ and $(2, 5)$',
        '>$\\dfrac{d^2y}{dx^2} = 12x - 18$: $-6$ at $x = 1$ (maximum), $6$ at $x = 2$ (minimum)'] },

      { id: 'c-h', type: 'h', text: 'Concave, convex and inflection' },
      { id: 'c-1', type: 'p', lines: ['<b>Convex</b> (bends upwards, like a cup): $f\'\'(x) \\geq 0$',
        '<b>Concave</b> (bends downwards, like a cap): $f\'\'(x) \\leq 0$',
        'A <b>point of inflection</b> is where the curve changes between the two: $f\'\'(x)$ changes sign',
        '>$y = x^3 - 6x^2 + 5$: $y\'\' = 6x - 12$, negative for $x < 2$, positive for $x > 2$',
        '>inflection at $(2, -11)$; it is not stationary, since $y\' = -12$ there',
        '>$y = x^4$ has $y\'\'= 0$ at $0$ but no inflection (it is convex on both sides)'] },

      { id: 'd-h', type: 'h', text: 'Optimisation' },
      { id: 'd-1', type: 'p', lines: ['Write the quantity in terms of <b>one</b> variable, using the constraint to remove the other',
        '>differentiate, set to zero, solve',
        '>show it is a maximum or minimum, then answer the question asked'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Smallest surface for a can', lines: ['Closed cylinder, volume $500$ cm³',
        '>$\\pi r^2h = 500$, so $h = \\dfrac{500}{\\pi r^2}$',
        '>$A = 2\\pi r^2 + 2\\pi rh = 2\\pi r^2 + \\dfrac{1000}{r}$',
        '>$\\dfrac{dA}{dr} = 4\\pi r - \\dfrac{1000}{r^2} = 0$, $r^3 = \\dfrac{250}{\\pi}$, $r = 4.30$ cm',
        '>$\\dfrac{d^2A}{dr^2} = 4\\pi + \\dfrac{2000}{r^3} > 0$, a minimum: $A = 349$ cm²'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Give both coordinates of each stationary point',
        'Always justify max or min',
        'Inflection needs a sign change in $f\'\'$, not just $f\'\' = 0$'] },
    ],
    questions: [
      { id: 'q1', marks: 6, tex: 'Find the coordinates of the stationary points of $y = 2x^3 - 9x^2 + 12x + 1$ and determine their nature.', scheme: 'M1 dy/dx = 6x² − 18x + 12. M1 sets = 0 and solves. A1 x = 1, 2. A1 (1, 6), (2, 5). M1 d²y/dx² = 12x − 18. A1 (1, 6) maximum, (2, 5) minimum.' },
      { id: 'q2', marks: 3, tex: 'Find the set of values of $x$ for which $f(x) = x^3 - 3x^2 - 9x$ is increasing.', scheme: 'M1 f′(x) = 3x² − 6x − 9 > 0. M1 critical values −1 and 3. A1 x < −1 or x > 3.' },
      { id: 'q3', marks: 5, tex: 'An open box is made from a $24$ cm by $24$ cm square sheet by cutting a square of side $x$ cm from each corner and folding up the sides. Show that $V = x(24 - 2x)^2$ and find the maximum volume.', scheme: 'B1 V = x(24 − 2x)². M1 dV/dx = (24 − 2x)² − 4x(24 − 2x) or 12x² − 192x + 576. M1 = 0 gives x = 4 or 12 (12 gives no box). A1 x = 4, V = 1024 cm³. B1 justifies maximum (second derivative 24x − 192 = −96 < 0 at x = 4).' },
      { id: 'q4', marks: 3, tex: 'For $y = x^3 - 6x^2 + 5$, find the coordinates of the point of inflection and the interval on which the curve is convex.', scheme: 'M1 y″ = 6x − 12. A1 (2, −11), y″ changes sign there. A1 convex for x > 2.' },
      { id: 'q5', marks: 6, tex: 'A closed cylinder has volume $500$ cm³. Show that its surface area is $A = 2\\pi r^2 + \\dfrac{1000}{r}$ and find the minimum value of $A$, justifying that it is a minimum.', scheme: 'M1 h = 500/(πr²). A1 A shown. M1 dA/dr = 4πr − 1000/r². A1 r = 4.30. A1 A = 349 cm². B1 d²A/dr² = 4π + 2000/r³ > 0, so minimum.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
