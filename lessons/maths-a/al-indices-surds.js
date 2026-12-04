/* Lesson: Indices and surds (Edexcel A level 9MA0, P2.1, P2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-indices-surds',
    subject: 'maths-a',
    title: 'Indices and surds',
    spec: ['P2.1', 'P2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The laws of indices' },
      { id: 'a-1', type: 'p', lines: ['$a^m$ means $m$ copies of $a$ multiplied together; every law follows from counting the copies',
        '>$a^m \\times a^n = a^{m + n}$ ($m$ copies then $n$ more)',
        '>$a^m \\div a^n = a^{m - n}$ ($n$ copies cancel)',
        '>$(a^m)^n = a^{mn}$ ($n$ lots of $m$ copies)'] },
      { id: 'a-2', type: 'p', lines: ['Extending to other powers keeps the laws working',
        '>$a^0 = 1$: because $a^m \\div a^m = a^0$ and also $= 1$',
        '>$a^{-n} = \\dfrac{1}{a^n}$: because $a^{-n} \\times a^n = a^0 = 1$',
        '>$a^{\\frac{1}{n}} = \\sqrt[n]{a}$: because $(a^{\\frac{1}{n}})^n = a^1$',
        '>$a^{\\frac{m}{n}} = (\\sqrt[n]{a})^m$: take the root first, it keeps the numbers small'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Examples', lines: ['$27^{-\\frac{2}{3}} = \\dfrac{1}{(\\sqrt[3]{27})^2} = \\dfrac{1}{9}$',
        '$\\left(\\dfrac{16}{81}\\right)^{\\frac{3}{4}} = \\left(\\dfrac{2}{3}\\right)^3 = \\dfrac{8}{27}$',
        'Write $\\dfrac{3x^2 - 2\\sqrt{x}}{x}$ as a sum of powers of $x$: $3x - 2x^{-\\frac{1}{2}}$',
        '>this form is needed before differentiating or integrating'] },
      { id: 'a-3', type: 'p', lines: ['Equations with the unknown in the power: write both sides as powers of the same base',
        '>$4^{x + 1} = 8^x$: $2^{2x + 2} = 2^{3x}$, so $2x + 2 = 3x$, $x = 2$'] },

      { id: 'b-h', type: 'h', text: 'Surds' },
      { id: 'b-1', type: 'p', lines: ['A <b>surd</b> is a root that is irrational, such as $\\sqrt{2}$; exact answers keep surds',
        '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ and $\\sqrt{\\dfrac{a}{b}} = \\dfrac{\\sqrt{a}}{\\sqrt{b}}$',
        '>simplify by taking out the largest square factor: $\\sqrt{72} = \\sqrt{36}\\sqrt{2} = 6\\sqrt{2}$',
        '>$\\sqrt{a} + \\sqrt{b}$ is <b>not</b> $\\sqrt{a + b}$: $\\sqrt{9} + \\sqrt{16} = 7$, $\\sqrt{25} = 5$',
        'Like surds collect like terms: $\\sqrt{50} + \\sqrt{18} = 5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$'] },
      { id: 'b-2', type: 'p', lines: ['Expanding brackets with surds works as with letters, using $\\sqrt{a}\\sqrt{a} = a$',
        '>$(3 + \\sqrt{2})(1 - \\sqrt{2}) = 3 - 3\\sqrt{2} + \\sqrt{2} - 2 = 1 - 2\\sqrt{2}$',
        '>$(\\sqrt{a} + \\sqrt{b})(\\sqrt{a} - \\sqrt{b}) = a - b$: the surds cancel (difference of two squares)'] },

      { id: 'c-h', type: 'h', text: 'Rationalising the denominator' },
      { id: 'c-1', type: 'p', lines: ['Removing the surd from a denominator by multiplying top and bottom by the same thing (multiplying by $1$)',
        '>$\\dfrac{1}{\\sqrt{a}}$: multiply by $\\dfrac{\\sqrt{a}}{\\sqrt{a}}$',
        '>$\\dfrac{1}{a + \\sqrt{b}}$: multiply by $\\dfrac{a - \\sqrt{b}}{a - \\sqrt{b}}$, the <b>conjugate</b>, so the bottom becomes $a^2 - b$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Write 5/(3 − √2) in the form a + b√2', lines: ['$\\dfrac{5}{3 - \\sqrt{2}} \\times \\dfrac{3 + \\sqrt{2}}{3 + \\sqrt{2}} = \\dfrac{5(3 + \\sqrt{2})}{9 - 2} = \\dfrac{15 + 5\\sqrt{2}}{7}$',
        '>$= \\dfrac{15}{7} + \\dfrac{5}{7}\\sqrt{2}$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['A negative power gives a reciprocal, not a negative number',
        'Fractional powers: root first, then power',
        'Rationalise with the conjugate (change the sign between the terms)',
        '“Exact” or “in the form $a + b\\sqrt{c}$” means no decimals'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Find the exact value of $32^{-\\frac{3}{5}}$.', scheme: 'Answer 1/8. M1 fifth root of 32 = 2 or reciprocal seen. A1 1/8.' },
      { id: 'q2', marks: 3, tex: 'Write $\\dfrac{2x^3 - 5\\sqrt{x}}{4x^2}$ in the form $px^a + qx^b$, where $p, q, a, b$ are constants.', scheme: 'Answer (1/2)x − (5/4)x^(−3/2). M1 splitting into two fractions. A1 (1/2)x. A1 −(5/4)x^(−3/2).' },
      { id: 'q3', marks: 3, tex: 'Solve $9^{x - 1} = 27^{2x}$.', scheme: 'Answer x = −1/2. M1 both as powers of 3: 3^(2x − 2) = 3^(6x). M1 2x − 2 = 6x. A1 x = −1/2.' },
      { id: 'q4', marks: 2, tex: 'Simplify $\\sqrt{75} - \\sqrt{12} + \\sqrt{27}$, giving your answer in the form $k\\sqrt{3}$.', scheme: 'Answer 6√3. M1 at least two of 5√3, 2√3, 3√3. A1 6√3.' },
      { id: 'q5', marks: 3, tex: 'Write $\\dfrac{4 + \\sqrt{5}}{3 - \\sqrt{5}}$ in the form $a + b\\sqrt{5}$, where $a$ and $b$ are rational.', scheme: 'Answer 17/4 + (7/4)√5. M1 multiply top and bottom by 3 + √5. M1 numerator 12 + 4√5 + 3√5 + 5 = 17 + 7√5 and denominator 4. A1 17/4 + (7/4)√5.' },
      { id: 'q6', marks: 4, tex: 'A rectangle has area $(10 + 4\\sqrt{2})\\text{ cm}^2$ and width $(2 + \\sqrt{2})\\text{ cm}$. Find its length in the form $(a + b\\sqrt{2})\\text{ cm}$, where $a$ and $b$ are integers.', scheme: 'Answer 6 − √2. M1 length = (10 + 4√2)/(2 + √2). M1 multiply by (2 − √2)/(2 − √2). A1 numerator 20 − 10√2 + 8√2 − 8 = 12 − 2√2, denominator 2. A1 6 − √2.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
