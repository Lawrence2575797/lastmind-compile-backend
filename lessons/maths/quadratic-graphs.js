/* Lesson: Quadratic graphs (Edexcel GCSE Higher, A11, A12). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'quadratic-graphs',
    subject: 'maths',
    title: 'Quadratic graphs',
    spec: ['A11', 'A12'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Plotting a quadratic' },
      { id: 'a-1', type: 'p', lines: ['A quadratic graph is $y = ax^2 + bx + c$ with $a \\neq 0$',
        '>make a table of values, plot the points, and join them with a <b>smooth curve</b>',
        '>>not straight lines between points, and no flat bottom'] },
      { id: 'a-recap', type: 'box', kind: 'recap', title: 'Substituting carefully', lines: ['For $y = x^2 - 2x - 3$ at $x = -2$:',
        '>$(-2)^2 = 4$ (a square is never negative)',
        '>>$y = 4 - 2(-2) - 3 = 4 + 4 - 3 = 5$'] },
      { id: 'a-fig', type: 'fig', plot: {
        x: [-2.5, 4.5], y: [-5, 6], w: 470, h: 420,
        curves: [{ fn: function (x) { return x * x - 2 * x - 3; }, color: G, label: 'y = x² − 2x − 3', labelAt: 4.1, labelSide: 'left' }],
        lines: [{ from: [1, -5], to: [1, 6], color: M, dash: true }],
        dots: [{ at: [-1, 0], color: B }, { at: [3, 0], color: B }, { at: [0, -3], color: G }, { at: [1, -4], color: G }],
      }, callouts: [
        { at: [1, 5], lines: ['Line of symmetry: halfway between the roots', '>$x = \\dfrac{-1 + 3}{2} = 1$'] },
        { at: [3, 0], lines: ['<b>Roots</b>: where $y = 0$', '>$x = -1$ and $x = 3$'] },
        { at: [0, -3], lines: ['$y$-intercept: put $x = 0$', '>$y = c = -3$'] },
        { at: [1, -4], lines: ['<b>Turning point</b> $(1, -4)$, on the line of symmetry', '>a minimum, since $a > 0$'] },
      ], alt: 'The U-shaped graph of y = x² − 2x − 3, crossing the x-axis at −1 and 3, the y-axis at −3, with a minimum at (1, −4) on the dashed line x = 1.' },

      { id: 'b-h', type: 'h', text: 'Reading the key features' },
      { id: 'b-1', type: 'p', lines: ['Shape: $a > 0$ gives a U (minimum); $a < 0$ gives an ∩ (maximum)',
        'Roots: solve $ax^2 + bx + c = 0$ (factorise, formula, or completing the square)',
        '$y$-intercept: $(0, c)$',
        'Turning point: on the line of symmetry, halfway between the roots',
        '>or exactly, from completing the square: $y = (x + p)^2 + q$ has turning point $(-p, q)$'] },
      { id: 'b-2', type: 'p', lines: ['Not every quadratic crosses the $x$-axis',
        '>$y = x^2 + 2$ never reaches $y = 0$: it has <b>no real roots</b>',
        '>a quadratic touching the axis once has one repeated root, like $y = (x - 2)^2$'] },

      { id: 'c-h', type: 'h', text: 'Solving equations from graphs' },
      { id: 'c-1', type: 'p', lines: ['The solutions of $x^2 - 2x - 3 = k$ are where the curve meets the horizontal line $y = k$',
        '>$x^2 - 2x - 3 = 2$: read off where the curve crosses $y = 2$, about $x = -1.4$ and $x = 3.4$',
        '>>graph answers are estimates: give them to $1$ decimal place'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Rearranging to match the graph', lines: ['Use the graph of $y = x^2 - 2x - 3$ to solve $x^2 - 3x - 1 = 0$',
        '>make the left side match the graph: add $x - 2$ to both sides',
        '>>$x^2 - 2x - 3 = x - 2$',
        '>>so draw the line $y = x - 2$ and read off where it crosses the curve'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Table of values, then a smooth curve',
        'Roots: $y = 0$. $y$-intercept: $x = 0$',
        'Turning point: on the line of symmetry (or from completing the square)',
        'Solve $f(x) = k$: where the curve meets $y = k$'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'For $y = x^2 - 4x + 1$, complete a table of values for $x = -1, 0, 1, 2, 3, 4, 5$.', scheme: 'Answer y = 6, 1, −2, −3, −2, 1, 6. B2 for all correct; B1 for at least 4 correct.' },
      { id: 'q2', marks: 3, tex: 'For $y = x^2 - 4x + 1$, write down the equation of the line of symmetry and the coordinates of the turning point.', scheme: 'Answer x = 2; (2, −3). B1 for x = 2. B1 for (2, −3). B1 for stating it is a minimum (or symmetric table seen). Alternative: completing the square (x − 2)² − 3.' },
      { id: 'q3', marks: 3, tex: 'Find the coordinates of the points where $y = x^2 + x - 6$ crosses the axes.', scheme: 'Answer (−3, 0), (2, 0), (0, −6). M1 for (x + 3)(x − 2) = 0. A1 for (−3, 0) and (2, 0). B1 for (0, −6).' },
      { id: 'q4', marks: 2, tex: 'Explain why the graph of $y = x^2 + 4x + 7$ does not cross the $x$-axis.', scheme: 'M1 for (x + 2)² + 3, or discriminant 16 − 28 < 0. A1 for: minimum value 3 > 0 so the curve is always above the axis (or no real roots).' },
      { id: 'q5', marks: 3, tex: 'The graph of $y = x^2 - 3x$ is drawn. What line must be drawn on it to solve $x^2 - 5x + 2 = 0$?', scheme: 'Answer y = 2x − 2. M1 for x² − 3x = 2x − 2 (adding 2x − 2 to both sides). A1 for y = 2x − 2. B1 for explaining that the x-coordinates of the intersections are the solutions.' },
      { id: 'q6', marks: 2, tex: 'A quadratic graph has roots $x = 2$ and $x = 8$ and passes through $(0, 16)$. Find its equation.', scheme: 'Answer y = x² − 10x + 16. M1 for y = k(x − 2)(x − 8). A1 for k = 1, y = x² − 10x + 16.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
