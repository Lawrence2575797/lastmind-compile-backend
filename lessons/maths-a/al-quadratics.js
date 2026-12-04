/* Lesson: Quadratics and the discriminant (Edexcel A level 9MA0, P2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-quadratics',
    subject: 'maths-a',
    title: 'Quadratics and the discriminant',
    spec: ['P2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Three ways to solve a quadratic' },
      { id: 'a-1', type: 'p', lines: ['Factorising: if $(x - p)(x - q) = 0$ then one bracket is $0$, so $x = p$ or $x = q$',
        'Completing the square: write $x^2 + bx$ as $\\left(x + \\dfrac{b}{2}\\right)^2 - \\left(\\dfrac{b}{2}\\right)^2$',
        '>because $\\left(x + \\dfrac{b}{2}\\right)^2 = x^2 + bx + \\dfrac{b^2}{4}$, one square too many',
        '>with a coefficient $a$: take $a$ out of the $x^2$ and $x$ terms first',
        'The quadratic formula $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$, which is completing the square done once, in general'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Completing the square with a ≠ 1', lines: ['$2x^2 - 12x + 7 = 2(x^2 - 6x) + 7$',
        '>$= 2[(x - 3)^2 - 9] + 7$',
        '>$= 2(x - 3)^2 - 11$',
        'Minimum value $-11$, when $x = 3$: the turning point is $(3, -11)$, and the line of symmetry is $x = 3$'] },

      { id: 'b-h', type: 'h', text: 'Graphs of quadratics' },
      { id: 'b-1', type: 'p', lines: ['$y = ax^2 + bx + c$: a ∪ shape if $a > 0$, a ∩ shape if $a < 0$',
        'To sketch, find',
        '>the $y$-intercept: $x = 0$ gives $y = c$',
        '>the roots: solve $= 0$',
        '>the turning point: from the completed square $a(x + p)^2 + q$ it is $(-p, q)$'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-1, 7], y: [-12, 10], w: 420, h: 320, stepY: 4, curves: [{ fn: function (x) { return 2 * (x - 3) * (x - 3) - 11; }, color: G }], dots: [{ at: [3, -11], color: B, label: '(3, −11)', pos: 'e' }, { at: [0, 7], color: B, label: '(0, 7)', pos: 'e' }], lines: [{ from: [3, -12], to: [3, 10], color: M, dash: true }] }, alt: 'Graph of y = 2x² − 12x + 7, a U-shaped parabola crossing the y-axis at 7, with its minimum at (3, −11) and a dashed line of symmetry x = 3. It crosses the x-axis twice, near x = 0.65 and x = 5.35.' },

      { id: 'c-h', type: 'h', text: 'The discriminant' },
      { id: 'c-1', type: 'p', lines: ['$b^2 - 4ac$ is under the square root in the formula, so it decides the roots',
        '>$b^2 - 4ac > 0$: two distinct real roots (the graph crosses the $x$-axis twice)',
        '>$b^2 - 4ac = 0$: one repeated root (the graph touches the axis)',
        '>$b^2 - 4ac < 0$: no real roots (the square root of a negative is not real)',
        '“Real roots” (two or one) means $b^2 - 4ac \\geq 0$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Find k so that x² + kx + 2k − 3 = 0 has equal roots', lines: ['Equal roots: $b^2 - 4ac = 0$',
        '>$k^2 - 4(1)(2k - 3) = 0$, so $k^2 - 8k + 12 = 0$',
        '>$(k - 2)(k - 6) = 0$, so $k = 2$ or $k = 6$'] },
      { id: 'c-2', type: 'p', lines: ['If the question asks when there are two distinct roots, the discriminant gives an <b>inequality</b> in $k$, solved like a quadratic inequality (see the inequalities lesson)'] },

      { id: 'd-h', type: 'h', text: 'Quadratics in disguise' },
      { id: 'd-1', type: 'p', lines: ['An equation is a quadratic in some expression if it has that expression squared, that expression, and a constant',
        '>$x^4 - 5x^2 + 4 = 0$ is a quadratic in $x^2$: let $u = x^2$, $u^2 - 5u + 4 = 0$, $u = 1$ or $4$, so $x = \\pm 1, \\pm 2$',
        '>$x - 5\\sqrt{x} + 6 = 0$ is a quadratic in $\\sqrt{x}$: $\\sqrt{x} = 2$ or $3$, so $x = 4$ or $9$',
        '>$2^{2x} - 6 \\times 2^x + 8 = 0$ is a quadratic in $2^x$: $2^x = 2$ or $4$, so $x = 1$ or $2$',
        'Check each value of $u$ is possible: $x^2 = -3$ or $\\sqrt{x} = -2$ gives no solution'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Rearrange to $= 0$ before reading off $a$, $b$, $c$',
        'In the discriminant, $c$ includes everything without an $x$, such as $2k - 3$',
        'Give exact answers (surds) unless told otherwise'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Write $3x^2 + 12x - 5$ in the form $a(x + b)^2 + c$.', scheme: 'Answer 3(x + 2)² − 17. B1 a = 3. M1 3[(x + 2)² − 4] − 5. A1 3(x + 2)² − 17.' },
      { id: 'q2', marks: 3, tex: 'Solve $x^2 - 6x + 2 = 0$, giving your answers in the form $p \\pm \\sqrt{q}$.', scheme: 'Answer 3 ± √7. M1 (x − 3)² − 9 + 2 = 0 or formula with a = 1, b = −6, c = 2. M1 (x − 3)² = 7 or (6 ± √28)/2. A1 3 ± √7.' },
      { id: 'q3', marks: 4, tex: 'The equation $kx^2 + 4x + (5 - k) = 0$, where $k$ is a constant, has two equal roots. Find the possible values of $k$.', scheme: 'Answer k = 1 or k = 4. M1 b² − 4ac = 16 − 4k(5 − k). A1 = 0 used: 4k² − 20k + 16 = 0. M1 k² − 5k + 4 = 0 solved. A1 k = 1, k = 4.' },
      { id: 'q4', marks: 4, tex: 'Solve $x^4 - 7x^2 - 18 = 0$, giving all real solutions in exact form.', scheme: 'Answer x = ±3. M1 quadratic in x²: (x² − 9)(x² + 2) = 0. A1 x² = 9 or x² = −2. M1 rejects x² = −2 (no real solutions). A1 x = 3, x = −3.' },
      { id: 'q5', marks: 4, tex: 'Solve $3^{2x} - 12 \\times 3^x + 27 = 0$.', scheme: 'Answer x = 1 or x = 2. M1 let u = 3^x: u² − 12u + 27 = 0. A1 u = 3 or u = 9. M1 3^x = 3 or 3^x = 9. A1 x = 1, x = 2.' },
      { id: 'q6', marks: 4, tex: 'The curve $y = -x^2 + 4x + 1$. (a) Write the right-hand side in the form $a - (x - b)^2$. (b) Hence write down the coordinates of the maximum point of the curve.', scheme: '(a) Answer 5 − (x − 2)². M1 −(x² − 4x) + 1 = −[(x − 2)² − 4] + 1. A1 5 − (x − 2)². (b) B1 x = 2. B1 y = 5: (2, 5).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
