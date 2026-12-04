/* Lesson: Exponential functions and e (Edexcel A level 9MA0, P6.1, P6.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-exponentials',
    subject: 'maths-a',
    title: 'Exponential functions and e',
    spec: ['P6.1', 'P6.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'y = aˣ' },
      { id: 'a-1', type: 'p', lines: ['An <b>exponential</b> function has the variable in the power: $y = a^x$ with $a > 0$',
        '>every graph passes through $(0, 1)$, since $a^0 = 1$',
        '>always positive: the $x$-axis is an asymptote',
        '>$a > 1$: growth (increasing); $0 < a < 1$: decay (decreasing)',
        '>$y = \\left(\\tfrac{1}{2}\\right)^x = 2^{-x}$ is the reflection of $y = 2^x$ in the $y$-axis'] },
      { id: 'a-fig', type: 'fig', plot: { x: [-3, 3], y: [-0.5, 8], w: 380, h: 280, stepX: 1, gridX: 1, stepY: 1, gridY: 1, curves: [{ fn: function (x) { return Math.pow(2, x); }, color: G }, { fn: function (x) { return Math.pow(3, x); }, color: B }, { fn: function (x) { return Math.pow(0.5, x); }, color: R, dash: true }], dots: [{ at: [0, 1], label: '(0, 1)', pos: 'se' }], labels: [{ at: [2.6, 5.2], text: '2ˣ', color: G, pos: 'c' }, { at: [1.5, 6.6], text: '3ˣ', color: B, pos: 'c' }, { at: [-2.3, 5.8], text: '(½)ˣ', color: R, pos: 'c' }] }, alt: 'y = 2ˣ, y = 3ˣ and y = (1/2)ˣ all pass through (0, 1); the first two rise steeply to the right, the last falls, and all approach the x-axis on one side.' },

      { id: 'b-h', type: 'h', text: 'The special base e' },
      { id: 'b-1', type: 'p', lines: ['For any $a^x$, the gradient is proportional to the height: gradient $= k \\times a^x$',
        '>for $2^x$, $k \\approx 0.69$; for $3^x$, $k \\approx 1.10$',
        '>somewhere between $2$ and $3$ there is a base where $k = 1$ exactly: the gradient <b>equals</b> the height',
        '>that base is $e = 2.71828\\dots$'] },
      { id: 'b-eq', type: 'eq', tex: 'y = e^x \\;\\Rightarrow\\; \\frac{dy}{dx} = e^x \\qquad y = e^{kx} \\;\\Rightarrow\\; \\frac{dy}{dx} = ke^{kx}' },
      { id: 'b-2', type: 'p', lines: ['So in $y = Ae^{kx}$ the rate of change is $k$ times the current amount',
        '>$k > 0$: exponential growth; $k < 0$: exponential decay',
        '>this is why $e$ appears in population, interest, cooling and radioactive decay models',
        'Gradient of $y = e^{3x}$ at $x = 0.5$: $3e^{1.5} = 13.4$'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-2, 2.2], y: [-0.5, 7], w: 380, h: 280, stepX: 1, gridX: 0.5, stepY: 1, gridY: 1, curves: [{ fn: Math.exp, color: G }, { fn: function (x) { return Math.exp(-x); }, color: R, dash: true }, { fn: function (x) { return Math.exp(1) * (x - 1) + Math.exp(1); }, color: B }], dots: [{ at: [1, Math.E], label: '(1, e)', pos: 'nw' }], labels: [{ at: [1.95, 5.3], text: 'eˣ', color: G, pos: 'w' }, { at: [-1.6, 5.2], text: 'e⁻ˣ', color: R, pos: 'c' }] }, alt: 'y = eˣ with its tangent at (1, e), which has gradient e, the same as the height; y = e⁻ˣ is its reflection in the y-axis.' },

      { id: 'c-h', type: 'h', text: 'Transformations' },
      { id: 'c-1', type: 'p', lines: ['$y = Ae^{kx} + c$',
        '>$y$-intercept at $A + c$',
        '>horizontal asymptote $y = c$',
        '>$y = 5 - 3e^{-2x}$: crosses the $y$-axis at $2$, rises towards $y = 5$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$e^x$ is never zero or negative',
        'Differentiating $e^{kx}$ brings down the $k$; the power does not drop by one',
        'State the asymptote on any sketch'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Sketch $y = 5 - 3e^{-2x}$, stating the coordinates of the point where it crosses the $y$-axis and the equation of its asymptote.', scheme: 'B1 increasing curve approaching from below. B1 (0, 2). B1 asymptote y = 5.' },
      { id: 'q2', marks: 2, tex: 'Find the gradient of $y = e^{3x}$ at the point where $x = 0.5$, to $3$ significant figures.', scheme: 'M1 dy/dx = 3e^(3x). A1 3e^1.5 = 13.4.' },
      { id: 'q3', marks: 3, tex: 'The curve $y = Ae^{kx}$ passes through $(0, 4)$ and has gradient $-2$ at that point. Find $A$ and $k$.', scheme: 'B1 A = 4. M1 dy/dx = Ake^(kx), at x = 0 this is 4k. A1 k = −1/2.' },
      { id: 'q4', marks: 2, tex: 'Explain why the curve $y = e^x$ never meets the line $y = -1$.', scheme: 'B1 eˣ > 0 for all real x. B1 so eˣ = −1 has no solutions (the curve is always above the x-axis).' },
      { id: 'q5', marks: 3, tex: 'On the same axes sketch $y = 2^x$ and $y = \\left(\\tfrac{1}{2}\\right)^x$. Describe the transformation that maps one onto the other, and give the point both curves pass through.', scheme: 'B1 both shapes correct. B1 reflection in the y-axis, since (1/2)ˣ = 2⁻ˣ. B1 (0, 1).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
