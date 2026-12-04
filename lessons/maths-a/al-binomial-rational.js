/* Lesson: The binomial expansion for any rational n (Edexcel A level 9MA0, P4.1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-binomial-rational',
    subject: 'maths-a',
    title: 'The binomial expansion for any rational n',
    spec: ['P4.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'When n is negative or a fraction' },
      { id: 'a-1', type: 'p', lines: ['$\\dbinom{n}{r}$ (choosing brackets) only makes sense for whole $n$, but the form below works for any rational $n$',
        '>for a whole number $n$ the coefficients reach $0$ and the expansion stops',
        '>for other $n$ they never reach $0$: the series is <b>infinite</b>'] },
      { id: 'a-eq', type: 'eq', tex: '(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\dots, \\quad |x| < 1' },
      { id: 'a-2', type: 'p', lines: ['It is only valid for $|x| < 1$',
        '>the terms involve $x^r$; if $|x| \\geq 1$ they do not shrink, so adding more of them does not settle on a value',
        '>e.g. $(1 - x)^{-1} = 1 + x + x^2 + x^3 + \\dots$: with $x = 2$ the left side is $-1$ but the right side grows without limit'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: '√(1 − 4x) up to x³', lines: ['$n = \\tfrac{1}{2}$, and the “$x$” is $-4x$',
        '>$1 + \\tfrac{1}{2}(-4x) + \\dfrac{\\tfrac{1}{2}(-\\tfrac{1}{2})}{2}(-4x)^2 + \\dfrac{\\tfrac{1}{2}(-\\tfrac{1}{2})(-\\tfrac{3}{2})}{6}(-4x)^3$',
        '>$= 1 - 2x - 2x^2 - 4x^3$',
        'Valid for $|-4x| < 1$, i.e. $|x| < \\tfrac{1}{4}$'] },

      { id: 'b-h', type: 'h', text: 'When the bracket does not start with 1' },
      { id: 'b-1', type: 'p', lines: ['Take out the first term as a factor, raised to the power',
        '>$(a + bx)^n = a^n\\left(1 + \\dfrac{b}{a}x\\right)^n$',
        '>valid for $\\left|\\dfrac{bx}{a}\\right| < 1$, i.e. $|x| < \\left|\\dfrac{a}{b}\\right|$'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: '1/√(4 + x) up to x²', lines: ['$(4 + x)^{-\\frac{1}{2}} = 4^{-\\frac{1}{2}}\\left(1 + \\tfrac{x}{4}\\right)^{-\\frac{1}{2}} = \\tfrac{1}{2}\\left(1 + \\tfrac{x}{4}\\right)^{-\\frac{1}{2}}$',
        '>$= \\tfrac{1}{2}\\left(1 - \\tfrac{1}{2}\\cdot\\tfrac{x}{4} + \\dfrac{(-\\tfrac{1}{2})(-\\tfrac{3}{2})}{2}\\cdot\\tfrac{x^2}{16}\\right) = \\tfrac{1}{2} - \\tfrac{x}{16} + \\tfrac{3x^2}{256}$',
        'Valid for $|x| < 4$'] },

      { id: 'c-h', type: 'h', text: 'Using expansions' },
      { id: 'c-1', type: 'p', lines: ['Approximating a root: choose $x$ so the bracket is what you want and $x$ is small',
        '>$\\sqrt{1 - 4x}$ with $x = 0.01$: $\\sqrt{0.96} \\approx 1 - 0.02 - 0.0002 - 0.000004 = 0.979796$',
        '>and $\\sqrt{0.96} = \\dfrac{\\sqrt{96}}{10} = \\dfrac{4\\sqrt{6}}{10}$, so $\\sqrt{6} \\approx 2.5 \\times 0.979796 = 2.44949$',
        'Fractions: split into partial fractions first, expand each, then add (each part has its own range of validity; the overall one is where both hold)',
        '>or write as a product: $\\dfrac{1 + x}{(1 - 2x)^2} = (1 + x)(1 - 2x)^{-2} = 1 + 5x + 16x^2 + \\dots$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Factor out $a^n$, not $a$',
        'Write the validity condition every time',
        'Keep brackets: $(-4x)^2 = 16x^2$, positive'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find the first four terms, in ascending powers of $x$, of the expansion of $(1 + 3x)^{-2}$, and state the values of $x$ for which it is valid.', scheme: 'Answer 1 − 6x + 27x² − 108x³, |x| < 1/3. M1 binomial with n = −2 and 3x. A1 1 − 6x. A1 27x² − 108x³. B1 |x| < 1/3.' },
      { id: 'q2', marks: 5, tex: 'Find the first three terms, in ascending powers of $x$, of $\\sqrt{9 - 2x}$, and state the range of validity.', scheme: 'Answer 3 − x/3 − x²/54, |x| < 9/2. M1 9^(1/2)(1 − 2x/9)^(1/2) = 3(…). M1 expansion of (1 − 2x/9)^(1/2). A1 3 − x/3. A1 −x²/54. B1 |x| < 9/2.' },
      { id: 'q3', marks: 5, tex: '(a) Expand $(1 - 4x)^{\\frac{1}{2}}$ up to the term in $x^3$. (b) By substituting $x = 0.01$, find an approximation for $\\sqrt{6}$ to $5$ decimal places.', scheme: '(a) M1 correct form. A1 1 − 2x − 2x². A1 − 4x³. (b) M1 √0.96 = 0.979796 and √0.96 = (2/5)√6. A1 √6 ≈ 2.44949.' },
      { id: 'q4', marks: 5, tex: 'Find the first three terms, in ascending powers of $x$, of $\\dfrac{1 + x}{(1 - 2x)^2}$, and state the range of validity.', scheme: 'Answer 1 + 5x + 16x², |x| < 1/2. M1 (1 − 2x)^(−2) = 1 + 4x + 12x² + … A1 correct. M1 multiply by (1 + x). A1 1 + 5x + 16x². B1 |x| < 1/2.' },
      { id: 'q5', marks: 2, tex: 'Explain why the expansion of $(1 + x)^{-1}$ cannot be used to estimate $\\dfrac{1}{3}$ by substituting $x = 2$.', scheme: 'B1 the expansion is valid only for |x| < 1. B1 with x = 2 the terms 1 − 2 + 4 − 8 + … grow, so the series does not converge to 1/3.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
