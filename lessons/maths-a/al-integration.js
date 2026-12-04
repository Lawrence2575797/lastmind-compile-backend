/* Lesson: Integrating powers of x (Edexcel A level 9MA0, P8.1, P8.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var f = function (x) { return 0.3 * x * x - 0.6 * x + 2; };
  var LESSON = {
    id: 'al-integration',
    subject: 'maths-a',
    title: 'Integrating powers of x',
    spec: ['P8.1', 'P8.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Undoing differentiation' },
      { id: 'a-1', type: 'p', lines: ['<b>Integration</b> reverses differentiation: given $\\dfrac{dy}{dx}$, find $y$',
        '>$x^3$, $x^3 + 5$ and $x^3 - 2$ all differentiate to $3x^2$',
        '>so $\\displaystyle\\int 3x^2\\,dx = x^3 + c$; the <b>constant of integration</b> $c$ stands for every possible constant',
        'Reverse the power rule: add one to the power, divide by the new power'] },
      { id: 'a-eq', type: 'eq', tex: '\\int ax^n\\,dx = \\frac{ax^{n + 1}}{n + 1} + c, \\quad n \\neq -1' },
      { id: 'a-2', type: 'p', lines: ['As with differentiating, write every term as a power of $x$ first',
        '>$\\displaystyle\\int \\frac{x^2 + 3}{\\sqrt{x}}\\,dx = \\int \\left(x^{3/2} + 3x^{-1/2}\\right)dx = \\tfrac{2}{5}x^{5/2} + 6x^{1/2} + c$',
        '>dividing by a fraction: $x^{5/2} \\div \\tfrac{5}{2} = \\tfrac{2}{5}x^{5/2}$',
        '$n = -1$ would divide by zero: $\\displaystyle\\int \\frac{1}{x}\\,dx$ is $\\ln|x| + c$ (a later lesson)'] },

      { id: 'b-h', type: 'h', text: 'Finding the constant' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'A curve through a point', lines: ['$\\dfrac{dy}{dx} = 3x^2 - 2$ and the curve passes through $(1, 4)$',
        '>$y = x^3 - 2x + c$',
        '>$4 = 1 - 2 + c$, so $c = 5$',
        '>$y = x^3 - 2x + 5$'] },

      { id: 'c-h', type: 'h', text: 'The fundamental theorem of calculus' },
      { id: 'c-1', type: 'p', lines: ['Let $A(x)$ be the area under $y = f(x)$ from a fixed point $a$ up to $x$',
        '>increase $x$ by a small $h$: the extra area is a thin strip, about $f(x) \\times h$',
        '>so $\\dfrac{A(x + h) - A(x)}{h} \\approx f(x)$, and as $h \\to 0$, $A\'(x) = f(x)$',
        '>the area function is an integral of $f$: this links areas to integration (next lesson)'] },
      { id: 'c-fig', type: 'fig', plot: { x: [0, 5], y: [0, 6], w: 380, h: 260, stepX: 1, gridX: 1, stepY: 1, gridY: 1, noTicks: true, curves: [{ fn: f, color: G }], polylines: [{ pts: (function () { var p = [[1, 0]]; for (var i = 0; i <= 20; i++) { var x = 1 + 2.5 * i / 20; p.push([x, f(x)]); } p.push([3.5, 0]); return p; })(), color: B }, { pts: [[3.5, 0], [3.5, f(3.5)], [3.9, f(3.5)], [3.9, 0]], color: R }], labels: [{ at: [2.2, 1.0], text: 'A(x)', color: B, pos: 'c' }, { at: [3.7, 0.4], text: 'h', color: R, pos: 'c' }, { at: [1, -0.05], text: 'a', pos: 's' }, { at: [3.5, -0.05], text: 'x', pos: 's' }, { at: [3.9, -0.05], text: 'x + h', pos: 's' }] }, alt: 'The area A(x) under a curve from a to x, with a thin extra strip of width h and height about f(x) added on the right.' },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Every indefinite integral needs $+ c$',
        'Rewrite roots and fractions as powers first',
        'There is no product rule for integrals: expand brackets first'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Find $\\displaystyle\\int (6x^2 - 4x + 3)\\,dx$.', scheme: 'M1 one power raised correctly. A1 2x³ − 2x² + 3x. A1 + c.' },
      { id: 'q2', marks: 4, tex: 'Find $\\displaystyle\\int \\frac{x^2 + 3}{\\sqrt{x}}\\,dx$.', scheme: 'M1 x^(3/2) + 3x^(−1/2). M1 raises a power by one. A1 (2/5)x^(5/2). A1 6x^(1/2) + c.' },
      { id: 'q3', marks: 3, tex: 'A curve has gradient $\\dfrac{dy}{dx} = 3x^2 - 2$ and passes through $(1, 4)$. Find its equation.', scheme: 'M1 y = x³ − 2x + c. M1 substitutes (1, 4). A1 y = x³ − 2x + 5.' },
      { id: 'q4', marks: 3, tex: 'Given $f\'(x) = \\dfrac{2}{\\sqrt{x}}$ and $f(4) = 10$, find $f(x)$.', scheme: 'M1 f(x) = 4x^(1/2) + c. M1 8 + c = 10. A1 f(x) = 4√x + 2.' },
      { id: 'q5', marks: 2, tex: 'Explain why the rule $\\displaystyle\\int x^n\\,dx = \\frac{x^{n + 1}}{n + 1} + c$ cannot be used to integrate $\\dfrac{1}{x}$.', scheme: 'B1 1/x = x^(−1), so n = −1. B1 n + 1 = 0 and the formula would divide by zero.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
