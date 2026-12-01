/* Lesson: Quadratic inequalities (Edexcel GCSE Higher, A22). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'quadratic-inequalities',
    subject: 'maths',
    title: 'Quadratic inequalities',
    spec: ['A22'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Use the graph' },
      { id: 'a-1', type: 'p', lines: ['To solve $x^2 - x - 6 < 0$, ask: for which $x$ is the graph of $y = x^2 - x - 6$ <b>below</b> the $x$-axis?',
        '>first find where it crosses: the <b>critical values</b>',
        '>>$x^2 - x - 6 = (x - 3)(x + 2) = 0$, so $x = -2$ or $x = 3$'] },
      { id: 'a-fig', type: 'fig', plot: {
        x: [-4, 5], y: [-7, 8], w: 460, h: 420, stepY: 2,
        curves: [{ fn: function (x) { return x * x - x - 6; }, color: G, label: 'y = x² − x − 6', labelAt: 4.4, labelSide: 'left' }],
        lines: [{ from: [-2, 0], to: [3, 0], color: B, width: 5 }],
        dots: [{ at: [-2, 0], color: B }, { at: [3, 0], color: B }],
      }, callouts: [
        { at: [-3.4, 6], lines: ['Above the axis ($y > 0$) outside the roots:', '>$x < -2$ or $x > 3$'] },
        { at: [0.5, 0], lines: ['Below the axis ($y < 0$) between the roots:', '>$-2 < x < 3$'] },
      ], alt: 'The U-shaped graph of y = x² − x − 6, crossing the x-axis at −2 and 3. Between them, highlighted, the curve is below the axis.' },
      { id: 'a-2', type: 'p', lines: ['So $x^2 - x - 6 < 0$ when $-2 < x < 3$',
        '>and $x^2 - x - 6 > 0$ when $x < -2$ or $x > 3$',
        '>>the “outside” answer is two separate inequalities: it cannot be written as one'] },

      { id: 'b-h', type: 'h', text: 'The method' },
      { id: 'b-1', type: 'p', lines: ['Rearrange so one side is $0$',
        'Find the critical values (factorise or use the formula)',
        'Sketch the graph (U if $a > 0$)',
        'Read off the part wanted: below the axis for $< 0$, above for $> 0$'] },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'Rearranging first', lines: ['Solve $x^2 \\ge 4x + 5$',
        '>$$\\begin{aligned} x^2 - 4x - 5 &\\ge 0 \\\\ (x - 5)(x + 1) &\\ge 0 \\end{aligned}$$',
        '>>critical values $-1$ and $5$; we want above (or on) the axis',
        '>>$x \\le -1$ or $x \\ge 5$'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'A negative coefficient of x²', lines: ['Solve $6 + x - x^2 > 0$',
        '>multiply by $-1$ to make it easier, and reverse the sign',
        '>>' + '$$\\begin{aligned} x^2 - x - 6 &< 0 \\\\ (x - 3)(x + 2) &< 0 \\end{aligned}$$',
        '>>$-2 < x < 3$'] },
      { id: 'b-2', type: 'p', lines: ['A common error: solving $x^2 < 9$ as $x < \\pm 3$',
        '>$x = -5$ gives $25 < 9$, which is false',
        '>>the correct answer is $-3 < x < 3$'] },
      { id: 'b-3', type: 'p', lines: ['Integer solutions: list the whole numbers in the range',
        '>$-2 < x < 3$: $-1, 0, 1, 2$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['One side $= 0$; make the $x^2$ term positive',
        'Find the critical values',
        'Sketch the U',
        '$< 0$: between the roots. $> 0$: outside, written as two inequalities'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Solve $x^2 - 7x + 10 < 0$.', scheme: 'Answer 2 < x < 5. M1 for (x − 2)(x − 5). A1 for critical values 2 and 5. A1 for 2 < x < 5.' },
      { id: 'q2', marks: 3, tex: 'Solve $x^2 + 2x - 15 \\ge 0$.', scheme: 'Answer x ≤ −5 or x ≥ 3. M1 for (x + 5)(x − 3). A1 for critical values. A1 for x ≤ −5 or x ≥ 3.' },
      { id: 'q3', marks: 2, tex: 'Solve $x^2 > 16$.', scheme: 'Answer x < −4 or x > 4. B1 for critical values ±4. B1 for the correct two inequalities.' },
      { id: 'q4', marks: 3, tex: 'Find the integers that satisfy $2x^2 - 5x - 3 < 0$.', scheme: 'Answer 0, 1, 2. M1 for (2x + 1)(x − 3). A1 for −1/2 < x < 3. A1 for 0, 1, 2.' },
      { id: 'q5', marks: 4, tex: 'Solve $x(x + 4) \\le 12$.', scheme: 'Answer −6 ≤ x ≤ 2. M1 for x² + 4x − 12 ≤ 0. M1 for (x + 6)(x − 2). A1 for critical values. A1 for −6 ≤ x ≤ 2.' },
      { id: 'q6', marks: 4, tex: 'Solve $x^2 - 4x - 1 > 0$. Give your critical values in surd form.', scheme: 'Answer x < 2 − √5 or x > 2 + √5. M1 for the formula or completing the square (x − 2)² − 5. A1 for 2 ± √5. M1 for "outside the roots". A1 for the correct inequalities.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
