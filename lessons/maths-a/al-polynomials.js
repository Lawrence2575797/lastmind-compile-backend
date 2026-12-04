/* Lesson: Polynomials, algebraic division and the factor theorem (Edexcel A level 9MA0, P2.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy';
  var LESSON = {
    id: 'al-polynomials',
    subject: 'maths-a',
    title: 'Polynomials, algebraic division and the factor theorem',
    spec: ['P2.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Polynomials' },
      { id: 'a-1', type: 'p', lines: ['A <b>polynomial</b> is a sum of terms $ax^n$ with $n$ a whole number $\\geq 0$',
        '>its <b>degree</b> is the highest power: $2x^3 - x + 5$ is a cubic, degree $3$',
        'Expanding three brackets: multiply two first, then multiply the result by the third',
        '>$(x + 1)(x - 2)(2x + 3) = (x^2 - x - 2)(2x + 3) = 2x^3 + x^2 - 7x - 6$'] },

      { id: 'b-h', type: 'h', text: 'Algebraic division' },
      { id: 'b-1', type: 'p', lines: ['Dividing a polynomial by $(x - a)$ works like long division of numbers',
        '>divide the leading term, multiply back, subtract, bring down, repeat',
        'Or match coefficients: if $f(x) = (x - a)(px^2 + qx + r)$, expand and compare each power of $x$'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Divide x³ + 2x² − 5x − 6 by (x + 1)', lines: ['$x^3 \\div x = x^2$: $x^2(x + 1) = x^3 + x^2$; subtract: $x^2 - 5x$',
        '$x^2 \\div x = x$: $x(x + 1) = x^2 + x$; subtract: $-6x - 6$',
        '$-6x \\div x = -6$: $-6(x + 1) = -6x - 6$; subtract: $0$',
        'So $x^3 + 2x^2 - 5x - 6 = (x + 1)(x^2 + x - 6) = (x + 1)(x + 3)(x - 2)$'] },
      { id: 'b-2', type: 'p', lines: ['If a power is missing, put in a $0$ term to keep the columns lined up: $x^3 - 7x + 6 = x^3 + 0x^2 - 7x + 6$'] },

      { id: 'c-h', type: 'h', text: 'The factor theorem' },
      { id: 'c-1', type: 'p', lines: ['If $f(a) = 0$ then $(x - a)$ is a factor of $f(x)$, and the reverse is true too',
        '>why: dividing $f(x)$ by $(x - a)$ gives $f(x) = (x - a)q(x) + R$ for a number $R$',
        '>put $x = a$: $f(a) = 0 \\times q(a) + R = R$',
        '>so the remainder is $f(a)$, and it is $0$ exactly when $(x - a)$ is a factor',
        'For $(ax - b)$: it is a factor when $f\\left(\\dfrac{b}{a}\\right) = 0$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Factorise f(x) = 2x³ + x² − 13x + 6 fully', lines: ['Try factors of $6$ (and halves, since the leading coefficient is $2$)',
        '>$f(2) = 16 + 4 - 26 + 6 = 0$: so $(x - 2)$ is a factor',
        '>divide: $f(x) = (x - 2)(2x^2 + 5x - 3)$',
        '>$= (x - 2)(2x - 1)(x + 3)$'] },
      { id: 'c-2', type: 'p', lines: ['Finding an unknown coefficient: if $(x - 3)$ is a factor of $x^3 + kx^2 - 4x + 12$, then $f(3) = 0$',
        '>$27 + 9k - 12 + 12 = 0$, so $k = -3$'] },
      { id: 'c-fig', type: 'fig', plot: { x: [-4, 3.5], y: [-12, 24], w: 400, h: 300, stepY: 6, gridY: 6, curves: [{ fn: function (x) { return 2 * x * x * x + x * x - 13 * x + 6; }, color: G }], dots: [{ at: [-3, 0], color: B, label: '−3', pos: 'nw' }, { at: [0.5, 0], color: B, label: '½', pos: 'sw' }, { at: [2, 0], color: B, label: '2', pos: 'se' }, { at: [0, 6], color: B, label: '6', pos: 'ne' }] }, alt: 'The cubic y = 2x³ + x² − 13x + 6 crosses the x-axis at −3, ½ and 2 and the y-axis at 6. It rises from bottom left and ends top right.' },

      { id: 'd-h', type: 'h', text: 'Simplifying algebraic fractions' },
      { id: 'd-1', type: 'p', lines: ['Factorise top and bottom fully, then cancel common <b>factors</b> (whole brackets), never single terms',
        '>$\\dfrac{x^3 - 4x}{x^2 + 3x + 2} = \\dfrac{x(x - 2)(x + 2)}{(x + 1)(x + 2)} = \\dfrac{x(x - 2)}{x + 1}$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Find a root by trying $f(\\pm 1), f(\\pm 2), \\dots$ (factors of the constant)',
        'State the factor: “$f(2) = 0$, so $(x - 2)$ is a factor”',
        'Divide to get the quadratic',
        'Factorise the quadratic'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Use the factor theorem to show that $(x - 3)$ is a factor of $f(x) = x^3 - 4x^2 + x + 6$.', scheme: 'M1 attempt f(3). A1 f(3) = 27 − 36 + 3 + 6 = 0, so (x − 3) is a factor (conclusion).' },
      { id: 'q2', marks: 4, tex: 'Factorise completely $f(x) = x^3 - 4x^2 + x + 6$.', scheme: 'Answer (x − 3)(x − 2)(x + 1). M1 divide by (x − 3). A1 x² − x − 2. M1 factorise the quadratic. A1 (x − 3)(x − 2)(x + 1).' },
      { id: 'q3', marks: 3, tex: 'Given that $(2x + 1)$ is a factor of $g(x) = 2x^3 + ax^2 - 7x - 3$, find the value of $a$.', scheme: 'Answer a = −1. M1 g(−1/2) = 0 used. M1 −1/4 + a/4 + 7/2 − 3 = 0. A1 a = −1.' },
      { id: 'q4', marks: 3, tex: 'Find the remainder when $x^3 + 3x^2 - 2x + 5$ is divided by $(x + 2)$, and explain your method.', scheme: 'Answer 13. M1 evaluate f(−2). A1 −8 + 12 + 4 + 5 = 13. B1 the remainder on dividing by (x − a) is f(a), here a = −2.' },
      { id: 'q5', marks: 3, tex: 'Simplify fully $\\dfrac{2x^2 + 5x - 3}{x^3 + 3x^2}$.', scheme: 'Answer (2x − 1)/x². M1 numerator (2x − 1)(x + 3). M1 denominator x²(x + 3). A1 (2x − 1)/x².' },
      { id: 'q6', marks: 5, tex: '$f(x) = 3x^3 - 5x^2 - 16x + 12$. (a) Show that $(x - 3)$ is a factor. (b) Hence solve $f(x) = 0$.', scheme: 'Answers x = 3, 2/3, −2. (a) M1 f(3) = 81 − 45 − 48 + 12. A1 = 0 so factor. (b) M1 divide: 3x² + 4x − 4. M1 (3x − 2)(x + 2). A1 x = 3, 2/3, −2.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
