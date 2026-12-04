/* Lesson: Representing data and outliers (Edexcel A level 9MA0, S2.1, S2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-data-diagrams',
    subject: 'maths-a',
    title: 'Representing data and outliers',
    spec: ['S2.1', 'S2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Histograms' },
      { id: 'a-1', type: 'p', lines: ['For grouped continuous data with unequal class widths, the <b>area</b> of each bar shows the frequency',
        '>frequency density $= \\dfrac{\\text{frequency}}{\\text{class width}}$ on the vertical axis',
        '>leaf lengths: $0$–$10$: $5$ (density $0.5$), $10$–$20$: $12$ ($1.2$), $20$–$30$: $8$ ($0.8$), $30$–$50$: $5$ ($0.25$)',
        'Estimating a count in part of a class: take the matching fraction of its area',
        '>lengths between $15$ and $35$: $\\tfrac{1}{2}(12) + 8 + \\tfrac{5}{20}(5) = 15.25$, about $15$ leaves'] },
      { id: 'a-fig', type: 'fig', plot: { x: [0, 52], y: [0, 1.4], w: 420, h: 260, stepX: 10, gridX: 10, stepY: 0.2, gridY: 0.2, xLabel: 'length (cm)', yLabel: 'frequency density', rects: [{ x0: 0, x1: 10, y0: 0, y1: 0.5 }, { x0: 10, x1: 20, y0: 0, y1: 1.2 }, { x0: 20, x1: 30, y0: 0, y1: 0.8 }, { x0: 30, x1: 50, y0: 0, y1: 0.25 }] }, alt: 'Histogram of leaf lengths with frequency densities 0.5, 1.2, 0.8 and 0.25 for classes 0–10, 10–20, 20–30 and 30–50 cm.' },
      { id: 'a-2', type: 'p', lines: ['When a question gives a scale through one bar, find the area per item first',
        '>a bar of width $2$ cm and height $3$ cm stands for $12$ leaves: $6$ cm² for $12$, so $0.5$ cm² per leaf'] },

      { id: 'b-h', type: 'h', text: 'Outliers and box plots' },
      { id: 'b-1', type: 'p', lines: ['An <b>outlier</b> is a value far from the rest; a common rule',
        '>below $Q_1 - 1.5 \\times \\text{IQR}$ or above $Q_3 + 1.5 \\times \\text{IQR}$',
        '>$3, 5, 6, 7, 8, 9, 10, 12, 25$: $Q_1 = 6$, $Q_3 = 10$, IQR $= 4$; upper fence $16$, so $25$ is an outlier',
        'A box plot shows the quartiles, the median, the whiskers to the furthest non-outliers, and outliers as crosses'] },
      { id: 'b-fig', type: 'fig', geo: { w: 420, h: 150, view: [0, 28, -2.2, 3], items: [
        { t: 'seg', a: [1, -1], b: [27, -1], color: B, w: 1.4 }].concat([0, 5, 10, 15, 20, 25].map(function (v) { return { t: 'text', at: [v + 1, -1], text: String(v), pos: 's', color: M }; })).concat([
        { t: 'rect', x0: 7, x1: 11, y0: 0.4, y1: 2, color: G, fill: 'greenSoft' },
        { t: 'seg', a: [9, 0.4], b: [9, 2], color: G, w: 2.4 },
        { t: 'seg', a: [4, 1.2], b: [7, 1.2], color: G }, { t: 'seg', a: [11, 1.2], b: [13, 1.2], color: G },
        { t: 'seg', a: [4, 0.8], b: [4, 1.6], color: G }, { t: 'seg', a: [13, 0.8], b: [13, 1.6], color: G },
        { t: 'seg', a: [25.6, 0.8], b: [26.4, 1.6], color: R, w: 2.4 }, { t: 'seg', a: [25.6, 1.6], b: [26.4, 0.8], color: R, w: 2.4 }]) },
        alt: 'Box plot from 3 to 12 with box from 6 to 10 and median 8; the value 25 is marked separately as an outlier.' },
      { id: 'b-2', type: 'p', lines: ['<b>Cleaning</b> data means removing values that are errors (e.g. a negative rainfall), not just ones that are unusual',
        '>an extreme but genuine value (a storm day) should usually stay; give a reason either way'] },

      { id: 'c-h', type: 'h', text: 'Comparing distributions' },
      { id: 'c-1', type: 'p', lines: ['Compare a measure of location <b>and</b> a measure of spread, in context',
        '>“The median daily sunshine at Hurn ($7.1$ h) was higher than at Leuchars ($5.4$ h), so Hurn was generally sunnier; the IQR at Hurn was larger, so its sunshine varied more”',
        'Median and IQR suit skewed data or data with outliers; mean and standard deviation suit roughly symmetric data',
        'Cumulative frequency graphs give medians, quartiles and percentiles: plot at the upper class boundary'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Histogram heights are frequency densities, not frequencies',
        'Always compare in the context of the question',
        'State the outlier rule you are using'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Leaf lengths are grouped as $0$–$10$: $5$, $10$–$20$: $12$, $20$–$30$: $8$, $30$–$50$: $5$. Find the frequency densities and estimate how many leaves are between $15$ and $35$ cm long.', scheme: 'B1 0.5, 1.2, 0.8, 0.25. M1 ½ × 12 + 8 + ¼ × 5. A1 15 (15.25).' },
      { id: 'q2', marks: 3, tex: 'On a histogram, the bar for $10$–$20$ cm is $2$ cm wide and $3$ cm tall and represents $12$ leaves. Find the width and height of the bar for the $30$–$50$ cm class, frequency $5$.', scheme: 'B1 width 4 cm. M1 0.5 cm² per leaf, area 2.5 cm². A1 height 0.625 cm.' },
      { id: 'q3', marks: 3, tex: 'For the data $3, 5, 6, 7, 8, 9, 10, 12, 25$, show that $25$ is an outlier, using the rule “more than $1.5 \\times \\text{IQR}$ above $Q_3$”.', scheme: 'B1 Q1 = 6, Q3 = 10, IQR = 4. M1 10 + 1.5 × 4 = 16. A1 25 > 16 so outlier.' },
      { id: 'q4', marks: 2, tex: 'In the large data set, one day at a UK station shows a daily mean temperature of $-35$ °C in July. Explain whether this value should be removed.', scheme: 'B1 impossible for a UK July day, so an error. B1 it should be removed (cleaned) before analysis.' },
      { id: 'q5', marks: 2, tex: 'Two stations have median daily rainfall $0.8$ mm and $2.1$ mm, with IQRs $1.5$ mm and $4.0$ mm. Compare the rainfall at the two stations.', scheme: 'B1 the second station had higher typical (median) rainfall. B1 its rainfall was also more variable (larger IQR).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
