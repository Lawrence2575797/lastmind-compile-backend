/* Lesson: Cumulative frequency and box plots (Edexcel GCSE Higher, S3, S4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'cumulative-frequency',
    subject: 'maths',
    title: 'Cumulative frequency and box plots',
    spec: ['S3', 'S4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Running totals' },
      { id: 'a-1', type: 'p', lines: ['<b>Cumulative frequency</b> is a running total: how many values are <b>up to</b> each point',
        '>it is plotted at the <b>upper end</b> of each group, because only then has the whole group been counted'] },
      { id: 'a-eq', type: 'eq', tex: '\\begin{array}{c|c|c} \\text{score } s & f & \\text{c.f.} \\\\ \\hline 0 < s \\le 20 & 5 & 5 \\\\ 20 < s \\le 40 & 12 & 17 \\\\ 40 < s \\le 60 & 24 & 41 \\\\ 60 < s \\le 80 & 27 & 68 \\\\ 80 < s \\le 100 & 12 & 80 \\end{array}' },
      { id: 'a-fig', type: 'fig', plot: {
        w: 500, h: 360, x: [0, 104], y: [0, 86], stepX: 20, stepY: 10, gridX: 10, gridY: 5, xLabel: 'score', yLabel: 'c.f.',
        polylines: [{ pts: [[0, 0], [20, 5], [40, 17], [60, 41], [80, 68], [100, 80]], color: G, dots: true }],
        lines: [
          { from: [0, 40], to: [59.2, 40], color: B, dash: true }, { from: [59.2, 40], to: [59.2, 0], color: B, dash: true, arrow: true },
          { from: [0, 20], to: [42.5, 20], color: M, dash: true }, { from: [42.5, 20], to: [42.5, 0], color: M, dash: true, arrow: true },
          { from: [0, 60], to: [74.1, 60], color: M, dash: true }, { from: [74.1, 60], to: [74.1, 0], color: M, dash: true, arrow: true },
        ] },
        callouts: [
          { at: [59.2, 40], lines: ['Median: across from half of $80$, so $40$', '>down to about $59$'] },
          { at: [42.5, 20], lines: ['$Q_1$: across from $20$ (a quarter), down to about $42$'] },
          { at: [74.1, 60], lines: ['$Q_3$: across from $60$, down to about $74$'] },
        ],
        alt: 'A cumulative frequency graph for 80 scores, through (20, 5), (40, 17), (60, 41), (80, 68), (100, 80). Dashed lines across from 20, 40 and 60 meet the curve and drop to about 42, 59 and 74.' },
      { id: 'a-2', type: 'p', lines: ['Join the points with straight lines or a smooth curve: either is accepted',
        'Reading values',
        '>median: across from $\\tfrac{n}{2}$',
        '>quartiles: across from $\\tfrac{n}{4}$ and $\\tfrac{3n}{4}$',
        '>>IQR $\\approx 74 - 42 = 32$',
        '“How many scored more than $70$?”: read up from $70$ (about $55$), then subtract from $80$',
        '>>about $25$'] },

      { id: 'b-h', type: 'h', text: 'Box plots' },
      { id: 'b-1', type: 'p', lines: ['A box plot shows five numbers: minimum, $Q_1$, median, $Q_3$, maximum'] },
      { id: 'b-fig', type: 'fig', plot: {
        w: 500, h: 170, x: [0, 104], y: [0, 3], stepX: 10, stepY: 10, gridX: 10, gridY: 3, xLabel: 'score', yLabel: ' ',
        rects: [{ x0: 42.5, x1: 74.1, y0: 1, y1: 2.2, fill: 'greenSoft', color: G }],
        lines: [
          { from: [8, 1.6], to: [42.5, 1.6], color: G, width: 2 }, { from: [74.1, 1.6], to: [97, 1.6], color: G, width: 2 },
          { from: [8, 1.2], to: [8, 2], color: G, width: 2 }, { from: [97, 1.2], to: [97, 2], color: G, width: 2 },
          { from: [59.2, 1], to: [59.2, 2.2], color: B, width: 3 },
        ] },
        callouts: [
          { at: [59.2, 2.2], lines: ['The box: the middle half of the data', '>its width is the IQR'] },
          { at: [97, 1.6], lines: ['Whiskers reach the lowest ($8$) and highest ($97$)'] },
        ],
        alt: 'A box plot on a scale from 0 to 100. Whiskers from 8 to 97; the box from 42.5 to 74 with the median line at 59.' },
      { id: 'b-2', type: 'p', lines: ['Comparing two box plots: always make two comparisons, in context',
        '>the <b>median</b>: which group did better on average',
        '>the <b>IQR</b> (or range): which group was more consistent',
        '>>“Class A had a higher median, 59 compared to 52, so did better on average. Class B had a smaller IQR, so its scores were more consistent.”'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Remember', ordered: true, lines: ['Plot c.f. at the upper class boundary',
        'Median at $\\tfrac{n}{2}$; quartiles at $\\tfrac{n}{4}$ and $\\tfrac{3n}{4}$',
        'Box plot: min, $Q_1$, median, $Q_3$, max',
        'Compare a median and a spread, in context'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Scores: $0$–$20$: $5$; $20$–$40$: $12$; $40$–$60$: $24$; $60$–$80$: $27$; $80$–$100$: $12$. Write down the cumulative frequencies.', scheme: 'Answer 5, 17, 41, 68, 80. B2 (B1 for three correct).' },
      { id: 'q2', marks: 2, tex: 'Using the cumulative frequency graph of these $80$ scores, estimate the median.', scheme: 'Answer about 59 (accept 57–61). M1 for reading across from 40 (or 40.5). A1.' },
      { id: 'q3', marks: 2, tex: 'Estimate the interquartile range of the scores.', scheme: 'Answer about 32 (accept 29–35). M1 for reading from 20 and 60 (Q1 ≈ 42, Q3 ≈ 74). A1.' },
      { id: 'q4', marks: 2, tex: 'Estimate how many students scored more than $70$.', scheme: 'Answer about 25 (accept 23–28). M1 for reading c.f. at 70 (≈ 55) and subtracting from 80. A1.' },
      { id: 'q5', marks: 2, tex: 'A box plot has minimum $12$, lower quartile $30$, median $41$, upper quartile $50$ and maximum $70$. Find the range and the interquartile range.', scheme: 'Answer range 58, IQR 20. B1 for each.' },
      { id: 'q6', marks: 2, tex: 'Class A: median $59$, IQR $32$. Class B: median $52$, IQR $18$. Compare the scores of the two classes.', scheme: 'B1 for A higher median so better on average. B1 for B smaller IQR so more consistent. Both must be in context.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
