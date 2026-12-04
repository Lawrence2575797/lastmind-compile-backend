/* Lesson: Simultaneous equations (Edexcel A level 9MA0, P2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'al-simultaneous',
    subject: 'maths-a',
    title: 'Simultaneous equations',
    spec: ['P2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What a solution means' },
      { id: 'a-1', type: 'p', lines: ['A solution is a pair of values that makes <b>both</b> equations true at once',
        '>on a graph: a point that lies on both lines or curves, so an <b>intersection</b>',
        'Two straight lines: one solution, or none (parallel), or infinitely many (the same line)'] },
      { id: 'a-2', type: 'p', lines: ['Two linear equations: elimination',
        '>multiply so one variable has the same coefficient in both, then add or subtract to remove it',
        '>$3x + 2y = 12$ and $5x - 2y = 4$: adding gives $8x = 16$, $x = 2$, then $y = 3$'] },

      { id: 'b-h', type: 'h', text: 'One linear, one quadratic: substitution' },
      { id: 'b-1', type: 'p', lines: ['Elimination does not work when one equation has squares; substitute instead',
        '>make $x$ or $y$ the subject of the <b>linear</b> equation',
        '>substitute into the quadratic: you get a quadratic in one variable',
        '>solve it, then put each value back into the <b>linear</b> equation to find its partner',
        'Answers come in pairs: give them as $x = \\dots, y = \\dots$ and $x = \\dots, y = \\dots$'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Solve x + y = 5 and x² + y² = 13', lines: ['From the line: $y = 5 - x$',
        '>$x^2 + (5 - x)^2 = 13$',
        '>$2x^2 - 10x + 25 = 13$, so $2x^2 - 10x + 12 = 0$, $x^2 - 5x + 6 = 0$',
        '>$(x - 2)(x - 3) = 0$: $x = 2$ or $x = 3$',
        'So $x = 2, y = 3$ or $x = 3, y = 2$'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-4, 6], y: [-4, 6], w: 380, h: 360, curves: [{ fn: function (x) { return 5 - x; }, color: B }], polylines: [{ pts: (function () { var p = []; for (var i = 0; i <= 120; i++) { var t = i / 120 * 2 * Math.PI; p.push([Math.sqrt(13) * Math.cos(t), Math.sqrt(13) * Math.sin(t)]); } return p; })(), color: G }], dots: [{ at: [2, 3], color: 'ink', label: '(2, 3)', pos: 'ne' }, { at: [3, 2], color: 'ink', label: '(3, 2)', pos: 'ne' }] }, alt: 'The circle x² + y² = 13 and the line x + y = 5, which cuts the circle at (2, 3) and (3, 2).' },

      { id: 'c-h', type: 'h', text: 'How many intersections? The discriminant again' },
      { id: 'c-1', type: 'p', lines: ['After substituting, the quadratic’s discriminant counts the intersections',
        '>$b^2 - 4ac > 0$: the line cuts the curve at two points',
        '>$b^2 - 4ac = 0$: the line touches the curve once: it is a <b>tangent</b>',
        '>$b^2 - 4ac < 0$: the line misses the curve'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'For which k is y = 2x + k a tangent to y = x² + 4x + 3?', lines: ['$x^2 + 4x + 3 = 2x + k$, so $x^2 + 2x + (3 - k) = 0$',
        '>tangent: $4 - 4(3 - k) = 0$, so $4k - 8 = 0$, $k = 2$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Square the whole bracket: $(5 - x)^2 = 25 - 10x + x^2$',
        'Find each partner from the linear equation, not the quadratic (the quadratic gives extra wrong pairs)',
        'Show the substitution step clearly: it carries the method mark'] },
    ],
    questions: [
      { id: 'q1', marks: 5, tex: 'Solve the simultaneous equations $y = 2x - 1$ and $x^2 + xy = 4$.', scheme: 'Answers x = 4/3, y = 5/3 and x = −1, y = −3. M1 substitute: x² + x(2x − 1) = 4. A1 3x² − x − 4 = 0. M1 solve: (3x − 4)(x + 1) = 0. A1 x = 4/3, x = −1. A1 y = 5/3, y = −3 paired correctly.' },
      { id: 'q2', marks: 5, tex: 'Solve $x - 2y = 1$ and $x^2 + 4y^2 = 25$.', scheme: 'Answers x = 4, y = 3/2 and x = −3, y = −2. M1 x = 1 + 2y substituted: (1 + 2y)² + 4y² = 25. A1 8y² + 4y − 24 = 0, i.e. 2y² + y − 6 = 0. M1 (2y − 3)(y + 2) = 0. A1 y = 3/2, −2. A1 x = 4, −3 paired.' },
      { id: 'q3', marks: 4, tex: 'Show that the line $y = x + 4$ does not meet the curve $y = x^2 - 3x + 9$.', scheme: 'M1 x² − 3x + 9 = x + 4. A1 x² − 4x + 5 = 0. M1 discriminant 16 − 20. A1 = −4 < 0 so no real solutions: the line does not meet the curve.' },
      { id: 'q4', marks: 5, tex: 'The line $y = kx - 1$ is a tangent to the curve $y = x^2 + 3$. Find the possible values of $k$ and the coordinates of the points of contact.', scheme: 'Answers k = 4, point (2, 7); k = −4, point (−2, 7). M1 x² − kx + 4 = 0. M1 k² − 16 = 0. A1 k = ±4. M1 k = 4: x² − 4x + 4 = 0, x = 2. A1 (2, 7) and, for k = −4, (−2, 7).' },
      { id: 'q5', marks: 3, tex: 'Solve $4x + 3y = 7$ and $6x - 5y = 39$.', scheme: 'Answer x = 4, y = −3. M1 eliminate one variable correctly (e.g. ×3 and ×2 then subtract: 19y = −57). A1 y = −3. A1 x = 4.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
