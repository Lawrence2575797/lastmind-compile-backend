/* Lesson: Ratio (Edexcel GCSE Higher, R4, R5, R6, R8). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'ratio',
    subject: 'maths',
    title: 'Ratio',
    spec: ['R4', 'R5', 'R6', 'R8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What a ratio says' },
      { id: 'a-1', type: 'p', lines: ['A ratio compares amounts: $3 : 2$ means for every $3$ of one, there are $2$ of the other',
        '>it does not say how many there are in total, only the <b>proportions</b>',
        '>>out of every $5$ parts, $3$ are the first and $2$ the second',
        '>>so the first is $\\tfrac{3}{5}$ of the total'] },
      { id: 'a-2', type: 'p', lines: ['Simplify by dividing every part by a common factor',
        '>$12 : 18 = 2 : 3$',
        '>units must match first: $40$ cm $: 2$ m $= 40 : 200 = 1 : 5$'] },
      { id: 'a-3', type: 'p', lines: ['Unit ratio $1 : n$: divide both by the first part',
        '>$4 : 10 = 1 : 2.5$'] },

      { id: 'b-h', type: 'h', text: 'Sharing in a ratio' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 500, h: 150, view: [0, 12, 0, 3],
        items: [
          { t: 'rect', x0: 0.5, y0: 1, x1: 2.3, y1: 2.2, fill: 'greenSoft', color: G, label: '£12' },
          { t: 'rect', x0: 2.3, y0: 1, x1: 4.1, y1: 2.2, fill: 'greenSoft', color: G, label: '£12' },
          { t: 'rect', x0: 4.1, y0: 1, x1: 5.9, y1: 2.2, fill: 'greenSoft', color: G, label: '£12' },
          { t: 'rect', x0: 5.9, y0: 1, x1: 7.7, y1: 2.2, fill: 'navySoft', color: B, label: '£12' },
          { t: 'rect', x0: 7.7, y0: 1, x1: 9.5, y1: 2.2, fill: 'navySoft', color: B, label: '£12' },
          { t: 'text', at: [3.2, 0.5], text: 'Amy: 3 parts', color: G }, { t: 'text', at: [7.7, 0.5], text: 'Ben: 2 parts', color: B },
        ] },
        callouts: [
          { at: [9.5, 1.6], lines: ['£$60$ shared $3 : 2$: there are $5$ parts', '>one part $= 60 \\div 5 = £12$', '>>Amy £$36$, Ben £$24$'] },
        ],
        alt: 'A bar of 5 equal parts of £12: 3 green parts for Amy and 2 navy parts for Ben.' },
      { id: 'b-1', type: 'p', lines: ['Always: add the parts, find one part, then multiply',
        'If you know one share rather than the total:',
        '>Amy and Ben share in the ratio $3 : 2$ and Amy gets £$45$',
        '>>$3$ parts $= £45$, so one part $= £15$, and Ben gets $2 \\times 15 = £30$'] },
      { id: 'b-2', type: 'p', lines: ['If you know the difference: “Amy gets £$18$ more than Ben”',
        '>the difference is $3 - 2 = 1$ part, so one part $= £18$'] },

      { id: 'c-h', type: 'h', text: 'Combining and changing ratios' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Three-part ratios', lines: ['$a : b = 2 : 3$ and $b : c = 4 : 5$. Find $a : b : c$',
        '>make $b$ the same in both: LCM of $3$ and $4$ is $12$',
        '>>$a : b = 8 : 12$ and $b : c = 12 : 15$',
        '>>$a : b : c = 8 : 12 : 15$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'A ratio that changes', lines: ['A bag has red and blue counters in the ratio $3 : 5$. After $6$ red counters are added, the ratio is $1 : 1$. How many blue counters are there?',
        '>let there be $3x$ red and $5x$ blue',
        '>>' + '$$\\begin{aligned} 3x + 6 &= 5x \\\\ 6 &= 2x \\\\ x &= 3 \\end{aligned}$$',
        '>>blue: $5 \\times 3 = 15$'] },
      { id: 'c-1', type: 'p', lines: ['Ratio and fractions: if $a : b = 2 : 7$, then $a$ is $\\tfrac{2}{9}$ of the total, and $a = \\tfrac{2}{7}b$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Same units, then simplify',
        'Share: total parts, value of one part, multiply',
        'Know one share or the difference: find one part from that',
        'Combine: make the shared quantity equal using the LCM',
        'Changing ratio: write amounts as $3x$, $5x$ and form an equation'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Share £$420$ in the ratio $2 : 5$.', scheme: 'Answer £120 and £300. M1 for 420 ÷ 7 = 60. A1 for both.' },
      { id: 'q2', marks: 2, tex: 'The ratio of boys to girls in a club is $4 : 7$. There are $35$ girls. How many members are there?', scheme: 'Answer 55. M1 for 35 ÷ 7 = 5. A1 for 11 × 5 = 55.' },
      { id: 'q3', marks: 3, tex: 'Kai and Lea share some sweets in the ratio $5 : 3$. Kai gets $14$ more than Lea. How many sweets are there?', scheme: 'Answer 56. M1 for 2 parts = 14. M1 for one part 7. A1 for 8 × 7 = 56.' },
      { id: 'q4', marks: 2, tex: '$x : y = 3 : 4$ and $y : z = 6 : 5$. Find $x : y : z$ in its simplest form.', scheme: 'Answer 9 : 12 : 10. M1 for making y = 12 in both. A1 for 9 : 12 : 10.' },
      { id: 'q5', marks: 4, tex: 'In a box, the ratio of pens to pencils is $2 : 3$. $10$ pens are added and the ratio becomes $4 : 5$. How many pencils are there?', scheme: 'Answer 75. M1 for 2x and 3x. M1 for (2x + 10)/3x = 4/5. M1 for 10x + 50 = 12x. A1 for x = 25 so pencils = 75.' },
      { id: 'q6', marks: 2, tex: 'Write $350$ g $: 1.4$ kg in the form $1 : n$.', scheme: 'Answer 1 : 4. M1 for 350 : 1400. A1 for 1 : 4.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
