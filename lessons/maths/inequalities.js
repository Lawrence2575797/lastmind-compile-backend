/* Lesson: Linear inequalities (Edexcel GCSE Higher, A22). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'inequalities',
    subject: 'maths',
    title: 'Linear inequalities',
    spec: ['A22'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Reading inequalities' },
      { id: 'a-1', type: 'p', lines: ['$<$ less than, $\\le$ less than or equal to, $>$ greater than, $\\ge$ greater than or equal to',
        '>$x > 3$: every number bigger than $3$, but not $3$ itself',
        '>$-2 \\le x < 4$: from $-2$ (included) up to $4$ (not included)'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 520, h: 130, view: [-4, 6, 0, 2],
        items: [
          { t: 'seg', a: [-3.8, 0.9], b: [5.8, 0.9], color: M },
          ...[-3, -2, -1, 0, 1, 2, 3, 4, 5].map(function (i) { return { t: 'seg', a: [i, 0.78], b: [i, 1.02], color: M }; }),
          { t: 'text', at: [-3, 0.3], text: '−3', color: M }, { t: 'text', at: [-2, 0.3], text: '−2', color: M }, { t: 'text', at: [-1, 0.3], text: '−1', color: M },
          { t: 'text', at: [0, 0.3], text: '0', color: M }, { t: 'text', at: [1, 0.3], text: '1', color: M }, { t: 'text', at: [2, 0.3], text: '2', color: M },
          { t: 'text', at: [3, 0.3], text: '3', color: M }, { t: 'text', at: [4, 0.3], text: '4', color: M }, { t: 'text', at: [5, 0.3], text: '5', color: M },
          { t: 'seg', a: [-2, 1.4], b: [4, 1.4], color: G, w: 4 },
          { t: 'dot', at: [-2, 1.4], color: G, r: 6 },
          { t: 'circle', c: [4, 1.4], r: 0.12, color: G, fill: 'white', w: 2.4 },
        ] },
        callouts: [
          { at: [-2, 1.4], lines: ['Filled circle: $-2$ is included ($\\le$)'] },
          { at: [4.12, 1.4], lines: ['Open circle: $4$ is not included ($<$)'] },
        ],
        alt: 'A number line from −3 to 5 with a thick line from −2, a filled dot, to 4, an open circle.' },
      { id: 'a-2', type: 'p', lines: ['Integers that satisfy $-2 \\le x < 4$: $-2, -1, 0, 1, 2, 3$'] },

      { id: 'b-h', type: 'h', text: 'Solving' },
      { id: 'b-1', type: 'p', lines: ['Solve like an equation: do the same to both sides',
        '>$$\\begin{aligned} 3x - 5 &> 7 \\\\ 3x &> 12 \\\\ x &> 4 \\end{aligned}$$'] },
      { id: 'b-2', type: 'p', lines: ['One exception: multiplying or dividing by a <b>negative</b> number reverses the sign',
        '>$-2 < 5$, but multiplying by $-1$ gives $2 > -5$',
        '>>' + '$$\\begin{aligned} 7 - 2x &\\le 13 \\\\ -2x &\\le 6 \\\\ x &\\ge -3 \\end{aligned}$$',
        '>>or avoid it: add $2x$ to both sides instead'] },
      { id: 'b-3', type: 'p', lines: ['Double inequalities: do the same to all three parts',
        '>$$\\begin{aligned} -1 &< 2x + 3 \\le 9 \\\\ -4 &< 2x \\le 6 \\\\ -2 &< x \\le 3 \\end{aligned}$$'] },

      { id: 'c-h', type: 'h', text: 'Regions on a graph' },
      { id: 'c-1', type: 'p', lines: ['An inequality in $x$ and $y$ describes a region',
        '>draw the boundary line as if it were an equation',
        '>>solid for $\\le$ or $\\ge$ (points on the line count), dashed for $<$ or $>$',
        '>test a point not on the line, such as $(0, 0)$, to see which side is wanted'] },
      { id: 'c-fig', type: 'fig', plot: {
        x: [-1, 6], y: [-1, 7], w: 460, h: 400,
        rects: [],
        curves: [{ fn: function (x) { return x + 1; }, color: G, label: 'y = x + 1', labelAt: 5.3, labelSide: 'left' }, { fn: function (x) { return 6 - x; }, color: B, label: 'x + y = 6', labelAt: 5.6, labelSide: 'left' }],
        lines: [{ from: [1, -1], to: [1, 7], color: M, dash: true }],
        polylines: [{ pts: [[1, 2], [2.5, 3.5], [1, 5], [1, 2]], color: G }],
        labels: [{ at: [1.4, 3.6], text: 'R', color: G, pos: 'c' }, { at: [1, 6.6], text: 'x = 1', color: M, pos: 'e' }],
      }, callouts: [
        { at: [1.6, 3.5], lines: ['The region $R$ satisfies all three:', '>$x > 1$ (to the right of the dashed line)', '>$y \\ge x + 1$ (above the green line)', '>$x + y \\le 6$ (below the navy line)'] },
      ], alt: 'Graph with the lines y = x + 1, x + y = 6 and the dashed line x = 1, enclosing a triangular region R between them.' },
      { id: 'c-2', type: 'p', lines: ['Check a point inside: $(1.5, 3.5)$ gives $1.5 > 1$ ✓, $3.5 \\ge 2.5$ ✓, $5 \\le 6$ ✓'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Solve as an equation, keeping the inequality sign',
        'Multiply or divide by a negative: reverse the sign',
        'Number line: filled circle for $\\le, \\ge$; open for $<, >$',
        'Regions: solid or dashed boundary, then test a point'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Solve $5x + 2 \\ge 3x - 8$.', scheme: 'Answer x ≥ −5. M1 for 2x ≥ −10. A1 for x ≥ −5.' },
      { id: 'q2', marks: 2, tex: 'Solve $4 - 3x < 19$.', scheme: 'Answer x > −5. M1 for −3x < 15 (or 4 − 19 < 3x). A1 for x > −5 (sign reversed).' },
      { id: 'q3', marks: 3, tex: 'Solve $-7 \\le 3x - 1 < 11$ and list the integers that satisfy it.', scheme: 'Answer −2 ≤ x < 4; integers −2, −1, 0, 1, 2, 3. M1 for −6 ≤ 3x < 12. A1 for −2 ≤ x < 4. B1 for the list.' },
      { id: 'q4', marks: 3, tex: 'Find the integer values of $n$ that satisfy both $2n + 5 > 1$ and $3n - 4 \\le 8$.', scheme: 'Answer −1, 0, 1, 2, 3, 4. M1 for n > −2. M1 for n ≤ 4. A1 for the list.' },
      { id: 'q5', marks: 4, tex: 'On a grid, show the region satisfied by $y \\ge 1$, $y < 2x$ and $x + y \\le 5$. State whether the point $(2, 2)$ lies in it.', scheme: 'B1 for y = 1 solid. B1 for y = 2x dashed. B1 for x + y = 5 solid, and correct region (above y = 1, below/right of y = 2x, below x + y = 5). B1 for (2, 2): 2 ≥ 1 ✓, 2 < 4 ✓, 4 ≤ 5 ✓, so yes.' },
      { id: 'q6', marks: 2, tex: 'Solve $\\dfrac{x + 4}{3} > 2x - 1$.', scheme: 'Answer x < 7/5. M1 for x + 4 > 6x − 3. A1 for x < 1.4.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
