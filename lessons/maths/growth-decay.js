/* Lesson: Compound growth and decay (Edexcel GCSE Higher, R16). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'growth-decay',
    subject: 'maths',
    title: 'Compound growth and decay',
    spec: ['R16'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Repeated percentage change' },
      { id: 'a-recap', type: 'box', kind: 'recap', title: 'Multipliers', lines: ['Increase by $r\\%$: multiply by $1 + \\dfrac{r}{100}$',
        '>$+5\\%$ is $\\times 1.05$',
        'Decrease by $r\\%$: multiply by $1 - \\dfrac{r}{100}$',
        '>$-12\\%$ is $\\times 0.88$'] },
      { id: 'a-1', type: 'p', lines: ['When the same percentage change happens again and again, multiply by the multiplier each time',
        '>after $n$ periods:',
        '>>$$\\text{amount} = \\text{start} \\times \\text{multiplier}^n$$'] },
      { id: 'a-fig', type: 'fig', plot: {
        x: [0, 10], y: [0, 2000], w: 460, h: 340, stepY: 500, gridY: 250, stepX: 2, xLabel: 'years', yLabel: '£',
        curves: [{ fn: function (t) { return 1000 * Math.pow(1.07, t); }, color: G, label: 'compound 7%', labelAt: 9.6, labelSide: 'left' }, { fn: function (t) { return 1000 + 70 * t; }, color: B, dash: true, label: 'simple 7%', labelAt: 9.6, labelSide: 'left' }],
      }, callouts: [
        { at: [9, 1838], lines: ['Compound: interest is earned on interest', '>the curve gets steeper'] },
        { at: [5, 1350], lines: ['Simple: the same £$70$ each year', '>a straight line'] },
      ], alt: 'Over 10 years, £1000 at 7% compound interest curves up to about £1967, while simple interest rises in a straight line to £1700.' },

      { id: 'b-h', type: 'h', text: 'Growth' },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'Compound interest', lines: ['£$1000$ is invested at $7\\%$ compound interest for $10$ years',
        '>$$1000 \\times 1.07^{10} = £1967.15$$',
        '>the interest earned is £$967.15$'] },
      { id: 'b-1', type: 'p', lines: ['Rates per period: “$3\\%$ per month for $2$ years” is $24$ periods',
        '>$\\times 1.03^{24}$'] },

      { id: 'c-h', type: 'h', text: 'Decay' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Depreciation', lines: ['A car worth £$18\\,000$ loses $15\\%$ of its value each year. Find its value after $3$ years.',
        '>$$18\\,000 \\times 0.85^3 = £11\\,054.25$$'] },
      { id: 'c-1', type: 'p', lines: ['Working backwards: if after $3$ years of $15\\%$ decay it is worth £$11\\,054.25$',
        '>$$\\text{start} = \\frac{11\\,054.25}{0.85^3} = £18\\,000$$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'How long until…?', lines: ['A population of $500$ grows by $8\\%$ a year. After how many years will it first exceed $1000$?',
        '>try values: $500 \\times 1.08^9 = 999.5$, $500 \\times 1.08^{10} = 1079.5$',
        '>>after $10$ years',
        'Show the values either side of the target: that is the method mark'] },
      { id: 'c-2', type: 'p', lines: ['Finding the rate: if £$2000$ becomes £$2205$ after $2$ years',
        '>multiplier $= \\sqrt{\\dfrac{2205}{2000}} = \\sqrt{1.1025} = 1.05$',
        '>>so the rate is $5\\%$ per year'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Write the multiplier for one period',
        'Amount $=$ start $\\times$ multiplier$^n$',
        'Reverse: divide by multiplier$^n$',
        '“How many periods”: trial and improvement, showing both sides',
        'Find the rate: $n$th root of (final ÷ start)'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: '£$2500$ is invested at $3.5\\%$ compound interest per year. Find its value after $6$ years.', scheme: 'Answer £3073.14. M1 for 1.035. M1 for 2500 × 1.035⁶. A1 for £3073.14 (accept 3073.1).' },
      { id: 'q2', marks: 3, tex: 'A machine worth £$40\\,000$ depreciates by $12\\%$ each year. Find its value after $4$ years.', scheme: 'Answer £23 987.81. M1 for 0.88. M1 for 40 000 × 0.88⁴. A1 for £23 987.81 (accept £23 988).' },
      { id: 'q3', marks: 3, tex: 'After $5$ years of $4\\%$ compound interest an investment is worth £$8516.58$. How much was invested?', scheme: 'Answer £7000. M1 for 1.04⁵ = 1.21665… M1 for 8516.58 ÷ 1.04⁵. A1 for £7000.' },
      { id: 'q4', marks: 3, tex: 'The number of bacteria doubles every $20$ minutes. There are $300$ at the start. How many are there after $2$ hours?', scheme: 'Answer 19 200. M1 for 6 doublings. M1 for 300 × 2⁶. A1 for 19 200.' },
      { id: 'q5', marks: 3, tex: 'A house increased in value from £$200\\,000$ to £$242\\,000$ in $2$ years, at the same percentage each year. Find the yearly percentage increase.', scheme: 'Answer 10%. M1 for 242 000 ÷ 200 000 = 1.21. M1 for √1.21 = 1.1. A1 for 10%.' },
      { id: 'q6', marks: 3, tex: 'A substance loses $9\\%$ of its mass each day. After how many whole days will it first be less than half its original mass?', scheme: 'Answer 8 days. M1 for 0.91. M1 for 0.91⁷ = 0.517 and 0.91⁸ = 0.470. A1 for 8.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
