/* Lesson: Straight-line graphs (Edexcel GCSE Higher, A9, A10). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'straight-lines',
    subject: 'maths',
    title: 'Straight-line graphs',
    spec: ['A9', 'A10'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'y = mx + c' },
      { id: 'a-1', type: 'p', lines: ['Every straight line (except vertical ones) has an equation $y = mx + c$',
        '>$m$ is the <b>gradient</b>: how much $y$ goes up for each $1$ along',
        '>$c$ is the <b>$y$-intercept</b>: where the line crosses the $y$-axis'] },
      { id: 'a-fig', type: 'fig', plot: {
        x: [-1, 5], y: [-2, 8], w: 460, h: 400,
        curves: [{ fn: function (x) { return 1.5 * x - 1; }, color: G, label: 'y = 1.5x − 1', labelAt: 4.6, labelSide: 'left' }],
        lines: [{ from: [1, 0.5], to: [3, 0.5], color: B, width: 2.2 }, { from: [3, 0.5], to: [3, 3.5], color: B, width: 2.2 }],
        dots: [{ at: [1, 0.5], color: B }, { at: [3, 3.5], color: B }, { at: [0, -1], color: G }],
      }, callouts: [
        { at: [3, 3.5], lines: ['Pick two points on the line:', '>$(1, 0.5)$ and $(3, 3.5)$'] },
        { at: [3, 2], lines: ['Gradient $= \\dfrac{\\text{change in } y}{\\text{change in } x}$', '>$$m = \\frac{3.5 - 0.5}{3 - 1} = \\frac{3}{2} = 1.5$$'] },
        { at: [0, -1], lines: ['It crosses the $y$-axis at $-1$', '>$c = -1$'] },
      ], alt: 'The line y = 1.5x − 1 with a gradient triangle from (1, 0.5) across 2 to (3, 0.5) and up 3 to (3, 3.5); it crosses the y-axis at −1.' },
      { id: 'a-2', type: 'p', lines: ['A negative gradient slopes down to the right',
        'Rearrange to read off $m$ and $c$',
        '>$2y + 3x = 8$ becomes $y = -\\tfrac{3}{2}x + 4$',
        '>>gradient $-\\tfrac{3}{2}$, $y$-intercept $4$'] },

      { id: 'b-h', type: 'h', text: 'Finding the equation of a line' },
      { id: 'b-1', type: 'p', lines: ['Given the gradient and a point: put them into $y = mx + c$ to find $c$',
        '>gradient $4$ through $(2, 5)$: $5 = 4 \\times 2 + c$, so $c = -3$',
        '>>$y = 4x - 3$'] },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'Through two points', lines: ['Find the equation of the line through $(-1, 7)$ and $(3, -1)$',
        '>$$m = \\frac{-1 - 7}{3 - (-1)} = \\frac{-8}{4} = -2$$',
        '>substitute $(3, -1)$: $-1 = -2(3) + c$, so $c = 5$',
        '>>$y = -2x + 5$',
        'Check with the other point: $-2(-1) + 5 = 7$ ✓'] },

      { id: 'c-h', type: 'h', text: 'Parallel and perpendicular lines' },
      { id: 'c-1', type: 'p', lines: ['<b>Parallel</b> lines have the same gradient',
        '<b>Perpendicular</b> lines have gradients that multiply to $-1$',
        '>if one gradient is $m$, the perpendicular gradient is $-\\dfrac{1}{m}$',
        '>>$2$ and $-\\tfrac{1}{2}$; $-\\tfrac{3}{4}$ and $\\tfrac{4}{3}$'] },
      { id: 'c-fig', type: 'fig', plot: {
        x: [-1, 6], y: [-1, 6], w: 420, h: 420,
        curves: [{ fn: function (x) { return 2 * x - 3; }, color: G, label: 'gradient 2', labelAt: 4.2, labelSide: 'left' }, { fn: function (x) { return -0.5 * x + 4.5; }, color: B, label: 'gradient −½', labelAt: 5.6, labelSide: 'left' }],
        dots: [{ at: [3, 3], color: M }],
      }, callouts: [
        { at: [3, 3], lines: ['They meet at a right angle', '>$2 \\times -\\tfrac{1}{2} = -1$'] },
      ], alt: 'Two lines crossing at (3, 3) at right angles: one with gradient 2, the other with gradient −1/2.' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'A perpendicular line', lines: ['Find the line perpendicular to $y = 3x + 1$ that passes through $(6, 2)$',
        '>perpendicular gradient: $-\\tfrac{1}{3}$',
        '>>$2 = -\\tfrac{1}{3}(6) + c$, so $c = 4$',
        '>>$y = -\\tfrac{1}{3}x + 4$'] },
      { id: 'c-2', type: 'p', lines: ['Midpoint of $(x_1, y_1)$ and $(x_2, y_2)$: $\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$',
        '>the <b>perpendicular bisector</b> of a line segment passes through its midpoint at right angles'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Gradient $= \\dfrac{y_2 - y_1}{x_2 - x_1}$',
        'Rearrange to $y = mx + c$ to read off $m$ and $c$',
        'Find $c$ by substituting a point',
        'Parallel: same $m$. Perpendicular: $-\\dfrac{1}{m}$'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Find the gradient and $y$-intercept of the line $3y - 6x = 9$.', scheme: 'Answer gradient 2, intercept 3. M1 for y = 2x + 3. A1 for both.' },
      { id: 'q2', marks: 3, tex: 'Find the equation of the line through $(2, 9)$ and $(5, 3)$.', scheme: 'Answer y = −2x + 13. M1 for gradient (3 − 9)/(5 − 2) = −2. M1 for substituting a point to find c. A1 for y = −2x + 13.' },
      { id: 'q3', marks: 3, tex: 'Find the equation of the line parallel to $y = 5 - 2x$ that passes through $(4, 1)$.', scheme: 'Answer y = −2x + 9. B1 for gradient −2. M1 for 1 = −2(4) + c. A1 for y = −2x + 9.' },
      { id: 'q4', marks: 3, tex: 'Find the equation of the line perpendicular to $y = \\tfrac{2}{3}x - 4$ that passes through $(-2, 5)$.', scheme: 'Answer y = −(3/2)x + 2. B1 for gradient −3/2. M1 for 5 = −3/2 × (−2) + c. A1 for y = −1.5x + 2.' },
      { id: 'q5', marks: 4, tex: '$A$ is $(1, 2)$ and $B$ is $(7, 6)$. Find the equation of the perpendicular bisector of $AB$.', scheme: 'Answer y = −1.5x + 10. B1 for midpoint (4, 4). B1 for gradient AB = 4/6 = 2/3. M1 for perpendicular gradient −3/2 and substituting (4, 4). A1 for y = −1.5x + 10 (or 2y + 3x = 20).' },
      { id: 'q6', marks: 2, tex: 'Show that the lines $2y = x + 6$ and $y = -2x + 1$ are perpendicular.', scheme: 'M1 for gradients 1/2 and −2. A1 for 1/2 × −2 = −1, so perpendicular.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
