/* Lesson: Linear and quadratic simultaneous equations (Edexcel GCSE Higher, A19). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'simultaneous-quadratic',
    subject: 'maths',
    title: 'Linear and quadratic simultaneous equations',
    spec: ['A19'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'A line and a curve' },
      { id: 'a-1', type: 'p', lines: ['When one equation is linear and the other is quadratic, there can be <b>two</b> solution pairs',
        '>a straight line can cross a curve twice'] },
      { id: 'a-fig', type: 'fig', plot: { x: [-4, 4], y: [-2, 12], w: 440, h: 440, stepY: 2, curves: [{ fn: function (x) { return x * x; }, color: 'green', label: 'y = x²', labelAt: -3.3, labelSide: 'right' }, { fn: function (x) { return x + 6; }, color: 'navy', label: 'y = x + 6', labelAt: 3.6, labelSide: 'left' }], dots: [{ at: [3, 9], color: 'muted' }, { at: [-2, 4], color: 'muted' }] }, callouts: [{ at: [3, 9], lines: ['One crossing: $(3, 9)$'] }, { at: [-2, 4], lines: ['The other: $(-2, 4)$', '>each $x$ goes with its own $y$'] }], alt: 'The parabola y = x² and the line y = x + 6, crossing at (−2, 4) and (3, 9).' },

      { id: 'b-h', type: 'h', text: 'Substitute the linear one into the other' },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'A line and a parabola', lines: ['Solve $y = x^2$ and $y = x + 6$',
        '>both equal $y$, so set them equal',
        '>>$$\\begin{aligned} x^2 &= x + 6 \\\\ x^2 - x - 6 &= 0 \\\\ (x - 3)(x + 2) &= 0 \\end{aligned}$$',
        '>>$x = 3$ or $x = -2$',
        '>find each $y$ from the <b>linear</b> equation',
        '>>$x = 3$: $y = 9$; $x = -2$: $y = 4$'] },
      { id: 'b-1', type: 'p', lines: ['Give the answers as pairs: $x = 3, y = 9$ and $x = -2, y = 4$',
        '>mixing them up is a common way to lose the final mark'] },

      { id: 'c-h', type: 'h', text: 'When y is squared as well' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Both letters squared', lines: ['Solve $x^2 + y^2 = 25$ and $y = x + 1$',
        '>put $x + 1$ in place of $y$, in brackets, so that all of it is squared',
        '>>$$\\begin{aligned} x^2 + (x + 1)^2 &= 25 \\\\ x^2 + x^2 + 2x + 1 &= 25 \\\\ 2x^2 + 2x - 24 &= 0 \\\\ x^2 + x - 12 &= 0 \\\\ (x + 4)(x - 3) &= 0 \\end{aligned}$$',
        '>$x = 3$ gives $y = 4$; $x = -4$ gives $y = -3$',
        'Both letters are squared, so check each pair in both equations',
        '>$3^2 + 4^2 = 25$ ✓ and $(-4)^2 + (-3)^2 = 25$ ✓'] },
      { id: 'c-1', type: 'p', lines: ['If the linear equation is not already $y = \\dots$, rearrange it first',
        '>$2x + y = 5$ becomes $y = 5 - 2x$'] },
      { id: 'c-2', type: 'p', lines: ['How many solutions there are depends on how the line meets the curve',
        '>two solutions: it crosses twice',
        '>one repeated solution: it just touches the curve, and is called a <b>tangent</b>',
        '>no real solutions: it misses'] },

      { id: 'n3b-h', type: 'h', text: 'Using a graph you already have' },
      { id: 'n3b-p1', type: 'p', lines: ['The same idea solves a new quadratic from the graph of another one'] },
      { id: 'n3b-ex1', type: 'box', kind: 'example', title: 'Choosing the line to draw', lines: ['Use the graph of $y = x^2 - 2x - 3$ to solve $x^2 - 3x - 1 = 0$',
        '>change the equation until one side matches the graph: add $x - 2$ to both sides',
        '>>$$\\begin{aligned} x^2 - 3x - 1 + (x - 2) &= x - 2 \\\\ x^2 - 2x - 3 &= x - 2 \\end{aligned}$$',
        '>so draw the line $y = x - 2$',
        '>>the solutions are the $x$-values where it crosses the curve: about $-0.3$ and $3.3$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Rearrange the linear equation to make $y$ (or $x$) the subject',
        'Substitute into the quadratic; expand brackets carefully',
        'Rearrange to $= 0$ and solve the quadratic',
        'Find each partner value from the linear equation',
        'State the solutions as pairs'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Solve $y = x^2 - 3$ and $y = 2x$.', scheme: 'Answer x = 3, y = 6 and x = −1, y = −2. M1 for x² − 3 = 2x. M1 for (x − 3)(x + 1) = 0. A1 for x = 3, −1. A1 for correct pairs.' },
      { id: 'q2', marks: 5, tex: 'Solve $x^2 + y^2 = 20$ and $y = x + 2$.', scheme: 'Answer x = 2, y = 4 and x = −4, y = −2. M1 for x² + (x + 2)² = 20. M1 for 2x² + 4x − 16 = 0. M1 for (x + 4)(x − 2) = 0. A1 for x values. A1 for pairs.' },
      { id: 'q3', marks: 5, tex: 'Solve $x^2 + y^2 = 13$ and $x + y = 5$.', scheme: 'Answer x = 2, y = 3 and x = 3, y = 2. M1 for y = 5 − x. M1 for x² + (5 − x)² = 13 → 2x² − 10x + 12 = 0. M1 for (x − 2)(x − 3) = 0. A1 for x values. A1 for pairs.' },
      { id: 'q4', marks: 5, tex: 'Solve $y = 2x^2 - 3x + 1$ and $y = x + 7$. Give your answers to $2$ decimal places where necessary.', scheme: 'Answer x = 3, y = 10 and x = −1, y = 6. M1 for 2x² − 3x + 1 = x + 7. M1 for 2x² − 4x − 6 = 0, i.e. x² − 2x − 3 = 0. M1 for (x − 3)(x + 1). A1 x values. A1 pairs.' },
      { id: 'q5', marks: 3, tex: 'Show that the line $y = 2x + 10$ does not meet the curve $y = x^2 + 2x + 12$.', scheme: 'M1 for x² + 2x + 12 = 2x + 10. M1 for x² + 2 = 0 (or discriminant −8). A1 for x² = −2 has no real solutions, so they do not meet.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
