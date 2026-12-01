/* Lesson: Gradients and areas under graphs (Edexcel GCSE Higher, A14, A15). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'rates-graphs',
    subject: 'maths',
    title: 'Gradients and areas under graphs',
    spec: ['A14', 'A15'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Gradient means rate of change' },
      { id: 'a-1', type: 'p', lines: ['The gradient of a graph is $\\dfrac{\\text{change in } y}{\\text{change in } x}$',
        '>so it tells you how fast the $y$-quantity changes per unit of the $x$-quantity',
        '>>its units are “$y$-units per $x$-unit”'] },
      { id: 'a-2', type: 'p', lines: ['Distance–time graph: gradient $=$ speed (m/s, km/h)',
        'Velocity–time graph: gradient $=$ acceleration (m/s²)',
        '>a negative gradient on a velocity–time graph is deceleration'] },

      { id: 'b-h', type: 'h', text: 'Velocity–time graphs' },
      { id: 'b-fig', type: 'fig', plot: {
        x: [0, 32], y: [0, 14], w: 470, h: 360, stepX: 4, gridX: 2, stepY: 2, xLabel: 't (s)', yLabel: 'v (m/s)',
        polylines: [{ pts: [[0, 0], [8, 12], [20, 12], [30, 0]], color: G }],
        rects: [],
        labels: [{ at: [4, 2], text: 'A', color: M, pos: 'c' }, { at: [14, 6], text: 'B', color: M, pos: 'c' }, { at: [23.5, 4], text: 'C', color: M, pos: 'c' }],
      }, callouts: [
        { at: [4, 6], lines: ['Speeding up: gradient $= \\dfrac{12}{8} = 1.5$ m/s²'] },
        { at: [14, 12], lines: ['Constant speed $12$ m/s: gradient $0$'] },
        { at: [25, 6], lines: ['Slowing down: gradient $= -\\dfrac{12}{10} = -1.2$ m/s²'] },
      ], alt: 'A velocity–time graph rising from 0 to 12 m/s over 8 seconds, level at 12 m/s until 20 seconds, then falling to 0 at 30 seconds, split into regions A, B and C.' },
      { id: 'b-1', type: 'p', lines: ['The <b>area under</b> a velocity–time graph is the <b>distance travelled</b>',
        '>because distance $=$ speed $\\times$ time, and area $=$ height $\\times$ width',
        '>>' + '$$\\begin{aligned} A &= \\tfrac{1}{2} \\times 8 \\times 12 = 48 \\\\ B &= 12 \\times 12 = 144 \\\\ C &= \\tfrac{1}{2} \\times 10 \\times 12 = 60 \\end{aligned}$$',
        '>>total distance $= 252$ m'] },

      { id: 'c-h', type: 'h', text: 'Curved graphs' },
      { id: 'c-1', type: 'p', lines: ['On a curve the gradient changes, so estimate it at a point with a <b>tangent</b>',
        '>draw a straight line that just touches the curve there',
        '>>its gradient is the rate of change at that instant',
        'The gradient of a <b>chord</b> between two points gives the <b>average</b> rate of change between them'] },
      { id: 'c-fig', type: 'fig', plot: {
        x: [0, 6], y: [0, 40], w: 440, h: 340, stepY: 10, gridY: 5, xLabel: 't', yLabel: 'd',
        curves: [{ fn: function (x) { return x * x; }, color: G, label: 'd = t²', labelAt: 5.6, labelSide: 'left' }],
        lines: [{ from: [1.5, -1], to: [4.5, 23], color: B, width: 2.2 }, { from: [1, 1], to: [5, 25], color: M, dash: true }],
        dots: [{ at: [3, 9], color: B }, { at: [1, 1], color: M }, { at: [5, 25], color: M }],
      }, callouts: [
        { at: [3, 9], lines: ['Tangent at $t = 3$: gradient $6$', '>the speed at that instant'] },
        { at: [4.2, 19], lines: ['Chord from $t = 1$ to $5$: $\\dfrac{25 - 1}{5 - 1} = 6$', '>the average speed over those $4$ seconds'] },
      ], alt: 'The curve d = t² with a tangent at t = 3 and a dashed chord from t = 1 to t = 5.' },
      { id: 'c-2', type: 'p', lines: ['Area under a curve: split it into <b>trapeziums</b> (equal strips) and add their areas',
        '>trapezium area $= \\tfrac{1}{2}(a + b)h$',
        '>>an estimate: say whether it is an over- or under-estimate by whether the strips sit above or below the curve'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Gradient $=$ rate of change, with units “$y$ per $x$”',
        'Velocity–time: gradient $=$ acceleration, area $=$ distance',
        'Curve: tangent for the rate at a point; chord for an average',
        'Area under a curve: trapeziums, then say over or under'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'A car accelerates uniformly from $4$ m/s to $22$ m/s in $6$ seconds. Find its acceleration.', scheme: 'Answer 3 m/s². M1 for (22 − 4)/6. A1 for 3 m/s².' },
      { id: 'q2', marks: 3, tex: 'A velocity–time graph rises from $0$ to $10$ m/s in $5$ s, stays at $10$ m/s for $15$ s, then falls to $0$ in $4$ s. Find the total distance travelled.', scheme: 'Answer 195 m. M1 for 1/2 × 5 × 10 = 25. M1 for 150 and 1/2 × 4 × 10 = 20. A1 for 195 m.' },
      { id: 'q3', marks: 2, tex: 'On a distance–time graph, a cyclist travels $12$ km in $40$ minutes at a steady speed. Find the gradient of the line, in km/h.', scheme: 'Answer 18 km/h. M1 for 12 ÷ (40/60). A1 for 18.' },
      { id: 'q4', marks: 3, tex: 'Use $3$ strips of equal width to estimate the area under $y = x^2 + 1$ between $x = 0$ and $x = 3$. Is your answer an over- or under-estimate?', scheme: 'Answer 12.5, an overestimate. M1 for y values 1, 2, 5, 10. M1 for 1/2(1 + 2) + 1/2(2 + 5) + 1/2(5 + 10). A1 for 12.5 and overestimate (the curve bends below the chords).' },
      { id: 'q5', marks: 2, tex: 'For $d = t^2$, find the average speed between $t = 2$ and $t = 4$.', scheme: 'Answer 6. M1 for (16 − 4)/(4 − 2). A1 for 6.' },
      { id: 'q6', marks: 2, tex: 'Explain what the area under a speed–time graph represents and why.', scheme: 'B1 for distance travelled. B1 for reason: area = speed × time = distance (for each strip).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
