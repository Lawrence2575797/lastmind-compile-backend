/* Lesson: Surds (Edexcel GCSE Higher, N8). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'surds',
    subject: 'maths',
    title: 'Surds',
    spec: ['N8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What a surd is' },
      { id: 'a-1', type: 'p', lines: ['A <b>surd</b> is a root that cannot be written exactly as a whole number or fraction',
        '>$\\sqrt{2} = 1.414\\,213\\,5\\dots$ never ends and never repeats',
        '>$\\sqrt{9} = 3$ is not a surd',
        'Leaving a surd in your answer keeps it <b>exact</b>',
        '>a rounded decimal is only an approximation'] },

      { id: 'b-h', type: 'h', text: 'The two rules' },
      { id: 'b-1', type: 'p', lines: ['Roots multiply and divide like this',
        '>$$\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}, \\qquad \\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$$',
        '>>check: $\\sqrt{4} \\times \\sqrt{9} = 2 \\times 3 = 6 = \\sqrt{36}$',
        'They do <b>not</b> add like this',
        '>$\\sqrt{9} + \\sqrt{16} = 7$, but $\\sqrt{25} = 5$',
        '>>so $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}$'] },
      { id: 'b-2', type: 'p', lines: ['And $\\sqrt{a} \\times \\sqrt{a} = a$',
        '>that is what a square root means'] },

      { id: 'c-h', type: 'h', text: 'Simplifying' },
      { id: 'c-1', type: 'p', lines: ['Look for the largest <b>square number</b> factor',
        '>$$\\sqrt{72} = \\sqrt{36 \\times 2} = \\sqrt{36} \\times \\sqrt{2} = 6\\sqrt{2}$$',
        '>>$\\sqrt{72} = \\sqrt{4 \\times 18} = 2\\sqrt{18}$ is true but not finished: $18$ still has the square factor $9$'] },
      { id: 'c-2', type: 'p', lines: ['Like surds collect like terms in algebra',
        '>$3\\sqrt{2} + 5\\sqrt{2} = 8\\sqrt{2}$, just as $3x + 5x = 8x$',
        '>$\\sqrt{50} + \\sqrt{18} = 5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$',
        '>>simplify first, so that they become like terms'] },

      { id: 'd-h', type: 'h', text: 'Expanding brackets' },
      { id: 'd-1', type: 'p', lines: ['Expand exactly as in algebra, then simplify each term'] },
      { id: 'd-eq', type: 'eq', tex: '\\begin{aligned} (3 + \\sqrt{5})(2 - \\sqrt{5}) &= 6 - 3\\sqrt{5} + 2\\sqrt{5} - \\sqrt{5}\\sqrt{5} \\\\ &= 6 - \\sqrt{5} - 5 \\\\ &= 1 - \\sqrt{5} \\end{aligned}' },
      { id: 'd-2', type: 'p', lines: ['A squared bracket has three terms, not two',
        '>$$\\begin{aligned} (\\sqrt{3} + 2)^2 &= 3 + 2\\sqrt{3} + 2\\sqrt{3} + 4 \\\\ &= 7 + 4\\sqrt{3} \\end{aligned}$$'] },
      { id: 'd-3', type: 'p', lines: ['Notice what happens with a sum times a difference',
        '>$(4 + \\sqrt{3})(4 - \\sqrt{3}) = 16 - 3 = 13$',
        '>>the surds cancel, leaving a whole number: the <b>difference of two squares</b>'] },

      { id: 'e-h', type: 'h', text: 'Rationalising the denominator' },
      { id: 'e-1', type: 'p', lines: ['An answer is not in simplest form with a surd on the bottom',
        '>to remove it, multiply top and bottom by something that makes the bottom whole',
        '>>multiplying by $\\dfrac{\\sqrt{3}}{\\sqrt{3}}$ is multiplying by $1$, so the value is unchanged'] },
      { id: 'e-ex1', type: 'box', kind: 'example', title: 'A single surd', lines: ['$$\\frac{6}{\\sqrt{3}} = \\frac{6 \\times \\sqrt{3}}{\\sqrt{3} \\times \\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$$'] },
      { id: 'e-ex2', type: 'box', kind: 'example', title: 'A bracket on the bottom', lines: ['Rationalise $\\dfrac{4}{3 - \\sqrt{5}}$',
        '>multiply by the bracket with the sign changed, $3 + \\sqrt{5}$',
        '>>' + '$$\\begin{aligned} \\frac{4}{3 - \\sqrt{5}} &= \\frac{4(3 + \\sqrt{5})}{(3 - \\sqrt{5})(3 + \\sqrt{5})} \\\\ &= \\frac{12 + 4\\sqrt{5}}{9 - 5} \\\\ &= \\frac{12 + 4\\sqrt{5}}{4} \\\\ &= 3 + \\sqrt{5} \\end{aligned}$$',
        'The difference of two squares makes the bottom whole'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Simplify: take out the largest square factor',
        'Add and subtract only like surds',
        'Expand brackets fully; $\\sqrt{a}\\sqrt{a} = a$',
        'Rationalise: multiply by $\\sqrt{a}$, or by the bracket with its sign changed'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Simplify $\\sqrt{75}$.', scheme: 'Answer 5√3. B1.' },
      { id: 'q2', marks: 2, tex: 'Simplify $\\sqrt{48} + \\sqrt{27}$.', scheme: 'Answer 7√3. M1 for 4√3 or 3√3. A1 for 7√3.' },
      { id: 'q3', marks: 2, tex: 'Expand and simplify $(5 - \\sqrt{2})^2$.', scheme: 'Answer 27 − 10√2. M1 for four terms 25 − 5√2 − 5√2 + 2 (three correct). A1 for 27 − 10√2.' },
      { id: 'q4', marks: 2, tex: 'Rationalise the denominator of $\\dfrac{10}{\\sqrt{5}}$. Give your answer in its simplest form.', scheme: 'Answer 2√5. M1 for multiplying by √5/√5 giving 10√5/5. A1 for 2√5.' },
      { id: 'q5', marks: 3, tex: 'Show that $\\dfrac{6}{2 + \\sqrt{2}}$ can be written as $a + b\\sqrt{2}$, where $a$ and $b$ are integers. Find $a$ and $b$.', scheme: 'Answer 6 − 3√2, so a = 6, b = −3. M1 for multiplying top and bottom by 2 − √2. M1 for denominator 4 − 2 = 2. A1 for 6 − 3√2.' },
      { id: 'q6', marks: 2, tex: 'Expand and simplify $(2 + \\sqrt{3})(5 - 2\\sqrt{3})$.', scheme: 'Answer 4 + √3. M1 for 10 − 4√3 + 5√3 − 2 × 3 (three of the four terms correct). A1 for 4 + √3.' },
      { id: 'q7', marks: 3, tex: 'A rectangle has length $(4 + \\sqrt{3})$ cm and width $(4 - \\sqrt{3})$ cm. Find its area, and the length of its diagonal in the form $\\sqrt{n}$.', scheme: 'Answer area 13 cm², diagonal √38 cm. B1 for 13. M1 for (4 + √3)² + (4 − √3)² = 19 + 8√3 + 19 − 8√3 = 38. A1 for √38.' },
      { id: 'q8', marks: 2, tex: 'Given that $\\sqrt{12} \\times \\sqrt{k} = 6\\sqrt{5}$, find $k$.', scheme: 'Answer 15. M1 for √(12k) = √180 or 12k = 180. A1 for 15.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
