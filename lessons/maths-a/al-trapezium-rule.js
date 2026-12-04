/* Lesson: The trapezium rule (Edexcel A level 9MA0, P9.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-trapezium-rule',
    subject: 'maths-a',
    title: 'The trapezium rule',
    spec: ['P9.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Strips instead of an integral' },
      { id: 'a-1', type: 'p', lines: ['When a function cannot be integrated exactly, split the area into $n$ strips of equal width $h = \\dfrac{b - a}{n}$ and treat each as a trapezium',
        '>strip with parallel sides $y_i$ and $y_{i+1}$: area $\\tfrac{1}{2}h(y_i + y_{i+1})$',
        '>adding them, every inside height is used twice and the two ends once'] },
      { id: 'a-eq', type: 'eq', tex: '\\int_a^b y\\,dx \\approx \\tfrac{1}{2}h\\left[y_0 + y_n + 2(y_1 + y_2 + \\dots + y_{n-1})\\right]' },
      { id: 'a-fig', type: 'fig', plot: { x: [-0.1, 2.2], y: [-0.2, 3.4], w: 380, h: 280, stepX: 0.5, gridX: 0.5, stepY: 1, gridY: 0.5, curves: [{ fn: function (x) { return Math.sqrt(1 + x * x * x); }, color: G }], polylines: [{ pts: (function () { var p = [[0, 0]]; for (var i = 0; i <= 4; i++) { var x = i / 2; p.push([x, Math.sqrt(1 + x * x * x)]); } p.push([2, 0]); return p; })(), color: B, fill: 'navySoft' }], lines: [0.5, 1, 1.5].map(function (x) { return { from: [x, 0], to: [x, Math.sqrt(1 + x * x * x)], color: B }; }), labels: [{ at: [0.25, 0.5], text: 'y₀', color: B, pos: 'c' }, { at: [1.85, 0.5], text: 'y₄', color: B, pos: 'c' }] }, alt: 'Four trapezia of width 0.5 under y = √(1 + x³) from 0 to 2; the curve bends upwards, so the straight tops sit slightly above it.' },
      { id: 'a-ex', type: 'box', kind: 'example', title: '√(1 + x³) from 0 to 2, 4 strips', lines: ['$h = 0.5$; heights $1, 1.0607, 1.4142, 2.0917, 3$',
        '>$\\tfrac{1}{2}(0.5)[1 + 3 + 2(1.0607 + 1.4142 + 2.0917)] = 3.283$',
        '>a calculator gives $3.241$: the estimate is too big'] },

      { id: 'b-h', type: 'h', text: 'Over or under?' },
      { id: 'b-1', type: 'p', lines: ['It depends on how the curve bends',
        '><b>convex</b> (bending up, $f\'\' > 0$): straight tops lie above the curve, so the rule <b>overestimates</b>',
        '>concave (bending down, $f\'\' < 0$): straight tops lie below the curve, so it <b>underestimates</b>',
        '>$\\displaystyle\\int_1^3 \\ln x\\,dx$ with $4$ strips gives $1.282$; the true value is $3\\ln 3 - 2 = 1.296$: an underestimate, since $\\ln x$ is concave',
        'More strips give a better estimate: halving $h$ roughly quarters the error'] },
      { id: 'b-2', type: 'p', lines: ['Percentage error $= \\dfrac{|\\text{estimate} - \\text{true}|}{\\text{true}} \\times 100\\%$',
        '>for $\\ln x$: $\\dfrac{1.2958 - 1.2821}{1.2958} \\times 100 = 1.06\\%$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$n$ strips need $n + 1$ heights',
        'Radians if the function has trig in it',
        'Explain over/under from the shape, not from the numbers alone'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Use the trapezium rule with $4$ strips to estimate $\\displaystyle\\int_0^2 \\sqrt{1 + x^3}\\,dx$, giving your answer to $3$ decimal places.', scheme: 'B1 h = 0.5. B1 heights 1, 1.0607, 1.4142, 2.0917, 3. M1 ½(0.5)[1 + 3 + 2(4.5666)]. A1 3.283.' },
      { id: 'q2', marks: 2, tex: 'Explain whether your answer to the previous question is an overestimate or an underestimate.', scheme: 'B1 the curve is convex (bends upwards) on [0, 2]. B1 so the trapezia lie above the curve: an overestimate.' },
      { id: 'q3', marks: 5, tex: '(a) Use the trapezium rule with $4$ strips to estimate $\\displaystyle\\int_1^3 \\ln x\\,dx$. (b) Given that the exact value is $3\\ln 3 - 2$, find the percentage error.', scheme: '(a) B1 h = 0.5 and heights 0, 0.4055, 0.6931, 0.9163, 1.0986. M1 trapezium formula. A1 1.282. (b) M1 (1.2958 − 1.2821)/1.2958 × 100. A1 1.06%.' },
      { id: 'q4', marks: 2, tex: 'State how the accuracy of a trapezium rule estimate can be improved, and why.', scheme: 'B1 use more strips (smaller h). B1 the straight tops then follow the curve more closely.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
