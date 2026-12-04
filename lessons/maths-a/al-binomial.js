/* Lesson: The binomial expansion (Edexcel A level 9MA0, P4.1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-binomial',
    subject: 'maths-a',
    title: 'The binomial expansion',
    spec: ['P4.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Where the coefficients come from' },
      { id: 'a-1', type: 'p', lines: ['$(a + b)^n$ is $n$ brackets multiplied together; each term in the answer picks $a$ or $b$ from every bracket',
        '>a term $a^{n - r}b^r$ comes from choosing $b$ in $r$ of the $n$ brackets',
        '>the number of ways to choose those $r$ brackets is $^nC_r = \\dbinom{n}{r} = \\dfrac{n!}{r!(n - r)!}$',
        '>so that number is the coefficient',
        '$n! = n \\times (n - 1) \\times \\dots \\times 2 \\times 1$, and $0! = 1$'] },
      { id: 'a-2', type: 'p', lines: ['Pascal’s triangle gives the same numbers: each is the sum of the two above it',
        '>row $n = 4$: $1, 4, 6, 4, 1$; row $n = 5$: $1, 5, 10, 10, 5, 1$',
        '>for larger $n$, use $\\dbinom{n}{r}$ (the $^nC_r$ button)'] },
      { id: 'a-eq', type: 'eq', tex: '(a + b)^n = a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\dots + \\binom{n}{r}a^{n-r}b^r + \\dots + b^n' },
      { id: 'a-3', type: 'p', lines: ['A useful special case: $(1 + x)^n = 1 + nx + \\dfrac{n(n - 1)}{2!}x^2 + \\dfrac{n(n - 1)(n - 2)}{3!}x^3 + \\dots$'] },

      { id: 'b-h', type: 'h', text: 'Expanding' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'The first four terms of (2 + 3x)⁵', lines: ['$2^5 + \\dbinom{5}{1}2^4(3x) + \\dbinom{5}{2}2^3(3x)^2 + \\dbinom{5}{3}2^2(3x)^3$',
        '>$= 32 + 5 \\times 16 \\times 3x + 10 \\times 8 \\times 9x^2 + 10 \\times 4 \\times 27x^3$',
        '>$= 32 + 240x + 720x^2 + 1080x^3$',
        'Brackets round $(3x)^2$ matter: it is $9x^2$, not $3x^2$'] },
      { id: 'b-1', type: 'p', lines: ['A single term: the term in $x^r$ uses $b^r$',
        '>coefficient of $x^3$ in $(1 - 2x)^8$: $\\dbinom{8}{3}(-2)^3 = 56 \\times (-8) = -448$',
        'Negative $b$: keep the minus sign inside the bracket and the signs alternate'] },

      { id: 'c-h', type: 'h', text: 'Approximations' },
      { id: 'c-1', type: 'p', lines: ['If $x$ is small, high powers of $x$ are tiny, so the first few terms give a good approximation',
        '>$(1 + \\tfrac{x}{4})^8 \\approx 1 + 2x + \\tfrac{7}{4}x^2 + \\tfrac{7}{8}x^3$',
        '>with $x = 0.1$: $1.025^8 \\approx 1.218375$ (calculator: $1.218403$)',
        'Pick $x$ so the bracket matches the number you want, and say why the approximation is good (the powers of $x$ shrink fast)'] },

      { id: 'd-h', type: 'h', text: 'Products and unknowns' },
      { id: 'd-1', type: 'p', lines: ['$(1 + x)(1 - \\tfrac{x}{2})^{10}$ up to $x^2$: expand the power to $x^2$ only, then multiply, keeping terms up to $x^2$',
        '>$(1 + x)(1 - 5x + \\tfrac{45}{4}x^2) = 1 - 4x + \\tfrac{25}{4}x^2 + \\dots$',
        'Unknown constants: write the coefficient in terms of the unknown and set it equal to what you are given'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Raise the whole term to the power, coefficient and sign included',
        'The term in $x^r$ has $\\dbinom{n}{r}$, not $\\dbinom{n}{r + 1}$',
        'Simplify each coefficient fully'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find the first four terms, in ascending powers of $x$, of the binomial expansion of $(2 - \\tfrac{x}{2})^6$, simplifying each term.', scheme: 'Answer 64 − 96x + 60x² − 20x³. B1 64. M1 binomial coefficients with correct powers of 2 and (−x/2). A1 −96x + 60x². A1 −20x³.' },
      { id: 'q2', marks: 3, tex: 'Find the coefficient of $x^4$ in the expansion of $(3 + 2x)^7$.', scheme: 'Answer 15120. M1 7C4 × 3³ × 2⁴. M1 35 × 27 × 16. A1 15120.' },
      { id: 'q3', marks: 4, tex: '(a) Find the first three terms, in ascending powers of $x$, of $(1 + kx)^9$, where $k$ is a constant. (b) Given that the coefficient of $x^2$ is $4$ times the coefficient of $x$, find $k$.', scheme: '(a) B1 1 + 9kx. B1 36k²x². (b) M1 36k² = 4 × 9k. A1 k = 1 (k ≠ 0).' },
      { id: 'q4', marks: 4, tex: '(a) Find the first four terms of $(1 + \\tfrac{x}{4})^8$ in ascending powers of $x$. (b) Use your answer, with a suitable value of $x$, to estimate $1.025^8$, giving your answer to $5$ decimal places.', scheme: '(a) B1 1 + 2x. M1 coefficients 8C2/16 and 8C3/64. A1 (7/4)x² + (7/8)x³. (b) B1 x = 0.1 gives 1.21838 (1 + 0.2 + 0.0175 + 0.000875 = 1.218375).' },
      { id: 'q5', marks: 4, tex: 'Find the first three terms, in ascending powers of $x$, of $(1 + x)(1 - \\tfrac{x}{2})^{10}$.', scheme: 'Answer 1 − 4x + (25/4)x². M1 (1 − x/2)^10 = 1 − 5x + (45/4)x² + … A1 correct. M1 multiply by (1 + x), terms to x². A1 1 − 4x + (25/4)x².' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
