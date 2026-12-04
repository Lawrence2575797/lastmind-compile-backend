/* Lesson: Algebraic fractions and partial fractions (Edexcel A level 9MA0, P2.6, P2.10). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-partial-fractions',
    subject: 'maths-a',
    title: 'Algebraic fractions and partial fractions',
    spec: ['P2.6', 'P2.10'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Working with algebraic fractions' },
      { id: 'a-1', type: 'p', lines: ['The same rules as number fractions',
        '>multiply: tops times tops, bottoms times bottoms, then cancel factors',
        '>divide: multiply by the reciprocal of the second fraction',
        '>add or subtract: use a common denominator (the lowest one, from the factorised denominators)',
        '>$\\dfrac{2}{x + 1} + \\dfrac{3}{x - 2} = \\dfrac{2(x - 2) + 3(x + 1)}{(x + 1)(x - 2)} = \\dfrac{5x - 1}{(x + 1)(x - 2)}$'] },

      { id: 'b-h', type: 'h', text: 'Partial fractions: splitting a fraction' },
      { id: 'b-1', type: 'p', lines: ['Partial fractions run that addition backwards: one fraction becomes a sum of simpler ones',
        '>needed later to integrate and to expand with the binomial theorem',
        'Each factor in the denominator gets its own fraction',
        '>$\\dfrac{px + q}{(x - a)(x - b)} \\equiv \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$',
        '>a repeated factor needs both powers: $\\dfrac{\\dots}{(x - a)(x - b)^2} \\equiv \\dfrac{A}{x - a} + \\dfrac{B}{x - b} + \\dfrac{C}{(x - b)^2}$'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Express (5x − 1)/((x + 1)(x − 2)) in partial fractions', lines: ['$\\dfrac{5x - 1}{(x + 1)(x - 2)} \\equiv \\dfrac{A}{x + 1} + \\dfrac{B}{x - 2}$',
        '>multiply through: $5x - 1 \\equiv A(x - 2) + B(x + 1)$',
        '>this is an identity, true for every $x$, so choose values that remove a term',
        '>$x = 2$: $9 = 3B$, $B = 3$',
        '>$x = -1$: $-6 = -3A$, $A = 2$',
        'So $\\dfrac{2}{x + 1} + \\dfrac{3}{x - 2}$, which matches the addition above'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'A repeated factor: (x + 5)/((x − 1)(x + 1)²)', lines: ['$x + 5 \\equiv A(x + 1)^2 + B(x - 1)(x + 1) + C(x - 1)$',
        '>$x = 1$: $6 = 4A$, $A = \\tfrac{3}{2}$',
        '>$x = -1$: $4 = -2C$, $C = -2$',
        '>no value removes the other terms, so compare the $x^2$ coefficients: $0 = A + B$, $B = -\\tfrac{3}{2}$',
        'So $\\dfrac{3}{2(x - 1)} - \\dfrac{3}{2(x + 1)} - \\dfrac{2}{(x + 1)^2}$'] },

      { id: 'c-h', type: 'h', text: 'Improper fractions' },
      { id: 'c-1', type: 'p', lines: ['If the degree of the top is at least the degree of the bottom, the fraction is <b>improper</b>',
        '>divide first, so that what is left over is proper, then split the remainder',
        '>e.g. $\\dfrac{x^2 + 3x + 4}{(x + 1)(x + 2)} \\equiv 1 + \\dfrac{2}{(x + 1)(x + 2)} \\equiv 1 + \\dfrac{2}{x + 1} - \\dfrac{2}{x + 2}$',
        'Or write $\\equiv A + \\dfrac{B}{x + 1} + \\dfrac{C}{x + 2}$ directly and find $A$ by comparing $x^2$ coefficients'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Factorise the denominator fully',
        'Check it is proper; divide if not',
        'Write the form with unknowns, one term per factor (two for a squared factor)',
        'Multiply through, then substitute the roots; compare coefficients for anything left'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Express $\\dfrac{x + 11}{(x - 3)(x + 1)}$ in partial fractions.', scheme: 'Answer 7/(2(x − 3)) − 5/(2(x + 1)). M1 x + 11 ≡ A(x + 1) + B(x − 3). A1 x = 3: 4A = 14, A = 7/2. A1 x = −1: −4B = 10, B = −5/2.' },
      { id: 'q2', marks: 4, tex: 'Express $\\dfrac{6x^2 + 5x - 2}{x(x - 1)(2x + 1)}$ in partial fractions.', scheme: 'Answer 2/x + 3/(x − 1) − 4/(2x + 1). M1 6x² + 5x − 2 ≡ A(x − 1)(2x + 1) + Bx(2x + 1) + Cx(x − 1). A1 x = 0: A = 2. A1 x = 1: 3B = 9, B = 3. A1 x = −1/2: C(3/4) = −3, C = −4.' },
      { id: 'q3', marks: 4, tex: 'Express $\\dfrac{2x - 3}{(x - 2)^2}$ in partial fractions.', scheme: 'Answer 2/(x − 2) + 1/(x − 2)². M1 2x − 3 ≡ A(x − 2) + B. A1 x = 2: B = 1. M1 compare x coefficients: A = 2. A1 correct form stated.' },
      { id: 'q4', marks: 4, tex: 'Given $\\dfrac{2x^2 + 3x - 1}{(x + 2)(x - 1)} \\equiv A + \\dfrac{B}{x + 2} + \\dfrac{C}{x - 1}$, find $A$, $B$ and $C$.', scheme: 'Answer A = 2, B = −1/3, C = 4/3. M1 2x² + 3x − 1 ≡ A(x + 2)(x − 1) + B(x − 1) + C(x + 2). B1 A = 2 (x² terms). A1 x = 1: 3C = 4, C = 4/3. A1 x = −2: −3B = 1, B = −1/3.' },
      { id: 'q5', marks: 3, tex: 'Simplify $\\dfrac{x^2 - 9}{2x^2 + 5x - 3} \\div \\dfrac{x - 3}{4x - 2}$.', scheme: 'Answer 2. M1 factorise: (x − 3)(x + 3)/((2x − 1)(x + 3)). M1 multiply by (4x − 2)/(x − 3) = 2(2x − 1)/(x − 3). A1 2.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
