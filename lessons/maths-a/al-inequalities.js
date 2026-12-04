/* Lesson: Inequalities and regions (Edexcel A level 9MA0, P2.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'al-inequalities',
    subject: 'maths-a',
    title: 'Inequalities and regions',
    spec: ['P2.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Linear inequalities' },
      { id: 'a-1', type: 'p', lines: ['Solve like an equation, with one difference',
        '>multiplying or dividing by a <b>negative</b> number reverses the sign',
        '>because it swaps the order: $2 < 5$ but $-2 > -5$',
        '>$4 - 3x > 10$: $-3x > 6$, so $x < -2$',
        'Avoid the trap by moving the $x$ terms to the side where they stay positive: $4 - 10 > 3x$'] },

      { id: 'b-h', type: 'h', text: 'Quadratic inequalities' },
      { id: 'b-1', type: 'p', lines: ['Never divide by $x$ or square-root both sides; use the graph',
        '>rearrange to $\\text{quadratic} > 0$ (or $< 0$, $\\geq$, $\\leq$)',
        '>find the critical values: the roots of the quadratic',
        '>sketch the curve and read off where it is above (or below) the $x$-axis'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-3, 6], y: [-8, 8], w: 400, h: 300, stepY: 2, curves: [{ fn: function (x) { return x * x - 3 * x - 4; }, color: G }], dots: [{ at: [-1, 0], color: B, label: '−1', pos: 'nw' }, { at: [4, 0], color: B, label: '4', pos: 'ne' }], labels: [{ at: [-2.4, 6], text: '> 0', color: B, pos: 'c' }, { at: [5.4, 6], text: '> 0', color: B, pos: 'c' }, { at: [1.5, -2], text: '< 0', color: B, pos: 'c' }] }, alt: 'y = x² − 3x − 4 crosses the x-axis at −1 and 4. It is below the axis between them and above the axis outside them.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Solve x² − 3x > 4', lines: ['$x^2 - 3x - 4 > 0$, $(x + 1)(x - 4) > 0$: critical values $-1$ and $4$',
        '>a ∪ curve is above the axis <b>outside</b> the roots',
        '>$x < -1$ or $x > 4$',
        'In set notation: $\\{x : x < -1\\} \\cup \\{x : x > 4\\}$',
        '$x^2 - 3x - 4 < 0$ would give the inside: $-1 < x < 4$, or $\\{x : -1 < x < 4\\}$'] },
      { id: 'b-2', type: 'p', lines: ['Set notation',
        '>$\\cup$ (union, “or”): either piece',
        '>$\\cap$ (intersection, “and”): both at once, e.g. $\\{x : x > -1\\} \\cap \\{x : x < 4\\}$',
        'With a fraction like $\\dfrac{6}{x} > 2$, multiply both sides by $x^2$ (always positive) rather than $x$: $6x > 2x^2$'] },
      { id: 'b-3', type: 'p', lines: ['The discriminant often leads to a quadratic inequality',
        '>“$x^2 + kx + 9 = 0$ has two distinct real roots”: $k^2 - 36 > 0$, so $k < -6$ or $k > 6$'] },

      { id: 'c-h', type: 'h', text: 'Regions on a graph' },
      { id: 'c-1', type: 'p', lines: ['$y > f(x)$ is the region <b>above</b> the curve $y = f(x)$; $y < f(x)$ is below',
        '>a strict inequality ($<$, $>$) has a <b>dashed</b> boundary (points on it are not included)',
        '>$\\leq$, $\\geq$ have a <b>solid</b> boundary',
        'Several inequalities: the region satisfying all of them is where the regions overlap',
        'Check a point that is clearly inside, such as the origin, in every inequality'] },
      { id: 'c-fig', type: 'fig', geo: { w: 380, h: 340, view: [-3, 5, -2, 8], axes: true, grid: true, items: [
        { t: 'poly', pts: (function () { var p = []; for (var i = 0; i <= 40; i++) { var x = -1 + 4 * i / 40; p.push([x, 3 + 2 * x - x * x + 0 * x]); } return p; })().concat([[3, 0], [-1, 0]]), fill: 'greenSoft', color: 'none', w: 0 },
        { t: 'poly', open: true, pts: (function () { var p = []; for (var i = 0; i <= 60; i++) { var x = -1.8 + 5.6 * i / 60; p.push([x, 3 + 2 * x - x * x]); } return p; })(), color: G, w: 2.4 },
        { t: 'text', at: [2.6, 4.2], text: 'y = 3 + 2x − x²', color: G, pos: 'e' }, { t: 'text', at: [1, 1.4], text: 'R', color: 'navy', pos: 'c' }] },
        alt: 'The region R between the x-axis and the curve y = 3 + 2x − x², for x from −1 to 3, is shaded: it is described by y ≥ 0 and y ≤ 3 + 2x − x².' },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Two separate pieces are written with “or”, never as one double inequality like $4 < x < -1$',
        'Reverse the sign when multiplying or dividing by a negative',
        'Dashed for strict, solid for “or equal to”'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find the set of values of $x$ for which $2x^2 - 5x - 12 \\leq 0$.', scheme: 'Answer −3/2 ≤ x ≤ 4. M1 (2x + 3)(x − 4) or formula. A1 critical values −3/2 and 4. M1 chooses the inside region. A1 −3/2 ≤ x ≤ 4.' },
      { id: 'q2', marks: 5, tex: 'Find the set of values of $x$ for which both $3x - 7 > 2$ and $x^2 - 9x + 14 > 0$. Give your answer in set notation.', scheme: 'Answer {x : x > 7}. B1 x > 3. M1 (x − 2)(x − 7) > 0. A1 x < 2 or x > 7. M1 combines with x > 3. A1 {x : x > 7}.' },
      { id: 'q3', marks: 5, tex: 'The equation $x^2 + (k - 3)x + (3 - 2k) = 0$ has two distinct real roots. Show that $k^2 + 2k - 3 > 0$, and hence find the set of possible values of $k$.', scheme: 'Answer k < −3 or k > 1. M1 (k − 3)² − 4(3 − 2k) > 0. A1 k² − 6k + 9 − 12 + 8k > 0 gives k² + 2k − 3 > 0 (given answer, all steps). M1 (k + 3)(k − 1) critical values −3, 1. M1 outside region. A1 k < −3 or k > 1.' },
      { id: 'q4', marks: 3, tex: 'Solve $\\dfrac{4}{x} < 2$, where $x \\neq 0$.', scheme: 'Answer x < 0 or x > 2. M1 multiply by x²: 4x < 2x², so 2x² − 4x > 0. M1 2x(x − 2) > 0, critical values 0 and 2. A1 x < 0 or x > 2.' },
      { id: 'q5', marks: 3, tex: 'Write down the inequalities that define the region $R$ bounded by the curve $y = 3 + 2x - x^2$ and the $x$-axis, including its boundary.', scheme: 'B1 y ≥ 0. B1 y ≤ 3 + 2x − x². B1 both with ≥/≤ (solid boundary); −1 ≤ x ≤ 3 may also be stated but is implied.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
