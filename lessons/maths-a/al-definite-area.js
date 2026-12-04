/* Lesson: Definite integrals and areas (Edexcel A level 9MA0, P8.3, P8.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-definite-area',
    subject: 'maths-a',
    title: 'Definite integrals and areas',
    spec: ['P8.3', 'P8.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Definite integrals' },
      { id: 'a-1', type: 'p', lines: ['A <b>definite integral</b> has limits and gives a number'] },
      { id: 'a-eq', type: 'eq', tex: '\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)' },
      { id: 'a-2', type: 'p', lines: ['$F$ is any integral of $f$: the $+ c$ cancels when you subtract',
        '>$\\displaystyle\\int_1^9 \\sqrt{x}\\,dx = \\left[\\tfrac{2}{3}x^{3/2}\\right]_1^9 = 18 - \\tfrac{2}{3} = \\tfrac{52}{3}$'] },

      { id: 'b-h', type: 'h', text: 'Area under a curve' },
      { id: 'b-1', type: 'p', lines: ['Area between $y = f(x)$, the $x$-axis and $x = a$, $x = b$ is the limit of a sum of thin rectangles',
        '>$\\displaystyle\\sum f(x)\\,\\delta x \\to \\int_a^b f(x)\\,dx$ as $\\delta x \\to 0$ (the $\\int$ is a stretched S for “sum”)',
        'Regions <b>below</b> the $x$-axis give a negative integral',
        '>find the roots, integrate each part separately, and add the sizes'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-0.5, 4], y: [-1.6, 3.4], w: 380, h: 280, stepX: 1, gridX: 1, stepY: 1, gridY: 1, curves: [{ fn: function (x) { return x * x - 4 * x + 3; }, color: G }], polylines: [{ pts: (function () { var p = [[0, 0]]; for (var i = 0; i <= 20; i++) { var x = i / 20; p.push([x, x * x - 4 * x + 3]); } p.push([1, 0]); return p; })(), color: B, fill: 'greenSoft' }, { pts: (function () { var p = [[1, 0]]; for (var i = 0; i <= 30; i++) { var x = 1 + 2 * i / 30; p.push([x, x * x - 4 * x + 3]); } return p; })(), color: R, fill: 'redSoft' }], labels: [{ at: [0.35, 0.8], text: '4/3', color: B, pos: 'c' }, { at: [2, -0.5], text: '−4/3', color: R, pos: 'c' }] }, alt: 'y = x² − 4x + 3 from 0 to 3: the region from 0 to 1 above the axis has integral 4/3; the region from 1 to 3 below the axis has integral −4/3. The integral from 0 to 3 is 0, but the total area is 8/3.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Area above and below', lines: ['$y = x^2 - 4x + 3 = (x - 1)(x - 3)$ from $x = 0$ to $x = 3$',
        '>$\\displaystyle\\int_0^1 = \\tfrac{4}{3}$; $\\displaystyle\\int_1^3 = -\\tfrac{4}{3}$',
        '>integral from $0$ to $3$ is $0$, but the area is $\\tfrac{4}{3} + \\tfrac{4}{3} = \\tfrac{8}{3}$'] },

      { id: 'c-h', type: 'h', text: 'Area between two curves' },
      { id: 'c-1', type: 'p', lines: ['Integrate (upper curve − lower curve) between the intersection points',
        '>this works even if part of the region is below the $x$-axis'] },
      { id: 'c-fig', type: 'fig', plot: { x: [-1.8, 3.8], y: [-1, 10], w: 380, h: 300, stepX: 1, gridX: 1, stepY: 2, gridY: 1, curves: [{ fn: function (x) { return x * x; }, color: G }, { fn: function (x) { return 2 * x + 3; }, color: B }], polylines: [{ pts: (function () { var p = []; for (var i = 0; i <= 40; i++) { var x = -1 + 4 * i / 40; p.push([x, x * x]); } p.push([-1, 1]); return p; })(), color: 'none', fill: 'greenSoft' }], dots: [{ at: [-1, 1], label: '(−1, 1)', pos: 'w' }, { at: [3, 9], label: '(3, 9)', pos: 'e' }] }, alt: 'The region between the line y = 2x + 3 (above) and the parabola y = x² (below), from x = −1 to x = 3, shaded.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Between a line and a curve', lines: ['$y = 2x + 3$ and $y = x^2$',
        '>meet where $x^2 - 2x - 3 = 0$: $x = -1, 3$',
        '>area $= \\displaystyle\\int_{-1}^{3} (2x + 3 - x^2)\\,dx = \\left[x^2 + 3x - \\tfrac{x^3}{3}\\right]_{-1}^{3} = 9 - \\left(-\\tfrac{5}{3}\\right) = \\tfrac{32}{3}$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Sketch first to see which parts are below the axis',
        'Show the substitution of both limits',
        'Area is never negative: give its size'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Evaluate $\\displaystyle\\int_1^4 \\frac{4}{x^2}\\,dx$.', scheme: 'M1 [−4x^(−1)]. M1 substitutes limits: −1 − (−4). A1 3.' },
      { id: 'q2', marks: 5, tex: 'Find the total area enclosed between the curve $y = x^2 - 4x + 3$, the $x$-axis and the lines $x = 0$ and $x = 3$.', scheme: 'Answer 8/3. B1 roots x = 1, 3. M1 integrates to x³/3 − 2x² + 3x. A1 4/3 for 0 to 1. A1 −4/3 for 1 to 3. A1 total 8/3.' },
      { id: 'q3', marks: 5, tex: 'Find the area of the region enclosed by the line $y = 2x + 3$ and the curve $y = x^2$.', scheme: 'Answer 32/3. M1 x² = 2x + 3. A1 x = −1, 3. M1 ∫(2x + 3 − x²) dx. M1 limits substituted. A1 32/3.' },
      { id: 'q4', marks: 4, tex: 'Find the area enclosed between the curve $y = 4x - x^2$ and the line $y = x$.', scheme: 'Answer 9/2. M1 4x − x² = x, x = 0, 3. M1 ∫₀³(3x − x²) dx. A1 [3x²/2 − x³/3]. A1 9/2.' },
      { id: 'q5', marks: 3, tex: 'Given that $\\displaystyle\\int_1^k (2x - 1)\\,dx = 6$, where $k > 1$, find $k$.', scheme: 'M1 [x² − x] from 1 to k = k² − k. M1 k² − k − 6 = 0. A1 k = 3.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
