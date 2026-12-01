/* Lesson: Histograms (Edexcel GCSE Higher, S3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'histograms',
    subject: 'maths',
    title: 'Histograms',
    spec: ['S3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Why not a bar chart?' },
      { id: 'a-1', type: 'p', lines: ['A bar chart uses the <b>height</b> of each bar for frequency',
        '>fine when every group is the same width',
        'When groups have different widths, a wide group looks too important',
        '>a histogram fixes this: the <b>area</b> of each bar is the frequency',
        '>>so the height is frequency per unit of width, the <b>frequency density</b>'] },
      { id: 'a-2', type: 'p', lines: ['$$\\text{frequency density} = \\frac{\\text{frequency}}{\\text{class width}}$$',
        '>and so frequency $=$ frequency density $\\times$ class width'] },

      { id: 'b-h', type: 'h', text: 'Drawing one' },
      { id: 'b-eq', type: 'eq', tex: '\\begin{array}{c|c|c|c} \\text{height } h \\text{ (cm)} & f & \\text{width} & \\text{f.d.} \\\\ \\hline 140 < h \\le 150 & 10 & 10 & 1 \\\\ 150 < h \\le 155 & 15 & 5 & 3 \\\\ 155 < h \\le 160 & 20 & 5 & 4 \\\\ 160 < h \\le 175 & 18 & 15 & 1.2 \\\\ 175 < h \\le 190 & 6 & 15 & 0.4 \\end{array}' },
      { id: 'b-fig', type: 'fig', plot: {
        w: 500, h: 320, x: [135, 192], y: [0, 4.6], stepX: 5, stepY: 1, gridX: 5, gridY: 0.5, xLabel: 'h (cm)', yLabel: 'f.d.',
        rects: [
          { x0: 140, x1: 150, y0: 0, y1: 1 },
          { x0: 150, x1: 155, y0: 0, y1: 3 },
          { x0: 155, x1: 160, y0: 0, y1: 4, fill: 'navySoft', color: B },
          { x0: 160, x1: 175, y0: 0, y1: 1.2 },
          { x0: 175, x1: 190, y0: 0, y1: 0.4 },
        ] },
        callouts: [
          { at: [157.5, 4], lines: ['Height $4$, width $5$', '>area $= 20$: the frequency'] },
          { at: [167.5, 1.2], lines: ['Frequency $18$ spread over $15$ cm', '>height only $1.2$'] },
        ],
        alt: 'A histogram of heights with unequal class widths. Bars: 140 to 150 at density 1, 150 to 155 at 3, 155 to 160 at 4, 160 to 175 at 1.2, 175 to 190 at 0.4.' },
      { id: 'b-1', type: 'p', lines: ['No gaps between bars: the data is continuous',
        'Label the vertical axis “frequency density”, never “frequency”'] },

      { id: 'c-h', type: 'h', text: 'Reading one' },
      { id: 'c-1', type: 'p', lines: ['Frequency of a bar $=$ its area',
        '>bar from $150$ to $155$ at height $3$: $3 \\times 5 = 15$ people',
        'Part of a bar: take that fraction of its frequency',
        '>between $160$ and $165$: $\\dfrac{5}{15}$ of the $18$ in the $160$–$175$ bar $= 6$',
        '>>between $155$ and $165$: $20 + 6 = 26$'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Estimating the median', lines: ['$69$ people, so the median is about the $34.5$th',
        '>running totals: $10$, $25$, $45$: it is in the $155$–$160$ bar',
        '>it is $34.5 - 25 = 9.5$ of the $20$ people in that bar',
        '>>$$155 + \\frac{9.5}{20} \\times 5 = 157.4 \\text{ cm}$$'] },
      { id: 'c-2', type: 'p', lines: ['When the scale is not given, use one bar whose frequency you know to find it',
        '>a bar of $5$ squares wide and $3$ high has frequency $15$: each square is $1$ person'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Remember', ordered: true, lines: ['f.d. $=$ frequency $\\div$ class width',
        'Area of a bar $=$ frequency',
        'Part of a class: the same fraction of its frequency',
        'Axis label: frequency density'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A class $20 < x \\le 30$ has frequency $12$. Find its frequency density.', scheme: 'Answer 1.2. B1.' },
      { id: 'q2', marks: 2, tex: 'A histogram bar covers $40 < x \\le 45$ with frequency density $2.4$. How many items are in this class?', scheme: 'Answer 12. M1 for 2.4 × 5. A1 for 12.' },
      { id: 'q3', marks: 3, tex: 'Heights: $140 < h \\le 150$: $10$; $150 < h \\le 155$: $15$; $155 < h \\le 160$: $20$; $160 < h \\le 175$: $18$; $175 < h \\le 190$: $6$. Find the frequency density of each class.', scheme: 'Answer 1, 3, 4, 1.2, 0.4. B3 for all five (B2 for four, B1 for two or three).' },
      { id: 'q4', marks: 3, tex: 'Using the same data, estimate how many people are between $155$ cm and $165$ cm tall.', scheme: 'Answer 26. B1 for 20 from 155–160. M1 for 5/15 × 18 = 6. A1 for 26.' },
      { id: 'q5', marks: 3, tex: 'Using the same data, estimate the median height.', scheme: 'Answer 157.4 cm (accept 157.4–157.5). M1 for median in the 155–160 class (34.5th or 35th of 69). M1 for 155 + (9.5/20) × 5. A1.' },
      { id: 'q6', marks: 1, tex: 'Explain why a histogram with unequal class widths uses frequency density rather than frequency.', scheme: 'B1 for wider classes would look too big / the area must represent the frequency.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
