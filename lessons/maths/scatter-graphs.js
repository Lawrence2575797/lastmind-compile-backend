/* Lesson: Scatter graphs and correlation (Edexcel GCSE Higher, S6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var data = [[2, 88], [3, 80], [4, 78], [5, 70], [6, 66], [7, 58], [8, 55], [9, 46], [10, 42], [6.5, 92]];
  var LESSON = {
    id: 'scatter-graphs',
    subject: 'maths',
    title: 'Scatter graphs and correlation',
    spec: ['S6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Two measurements at once' },
      { id: 'a-1', type: 'p', lines: ['A scatter graph plots pairs of data, one point per person or item',
        '>here: hours of TV each week ($x$) against a test score ($y$)',
        'The pattern of the points is the <b>correlation</b>'] },
      { id: 'a-fig', type: 'fig', plot: {
        w: 500, h: 360, x: [0, 12], y: [0, 100], stepX: 1, stepY: 10, gridX: 1, gridY: 10, xLabel: 'TV (hours)', yLabel: 'score',
        dots: data.map(function (p, i) { return { at: p, color: i === 9 ? 'red' : G }; }),
        curves: [{ fn: function (x) { return 99.2 - 5.73 * x; }, color: B, dash: true }],
        lines: [{ from: [5.5, 0], to: [5.5, 67.7], color: M, dash: true }, { from: [5.5, 67.7], to: [0, 67.7], color: M, dash: true, arrow: true }] },
        callouts: [
          { at: [9, 47.6], lines: ['Line of best fit: follows the trend, with about as many points above as below'] },
          { at: [6.5, 92], lines: ['An <b>outlier</b>: does not fit the pattern', '>ignore it when drawing the line'] },
          { at: [5.5, 67.7], lines: ['Estimate for $5.5$ hours: up to the line, across: about $68$'] },
        ],
        alt: 'A scatter graph of TV hours against test score, with points falling from about 88 at 2 hours to 42 at 10 hours, a dashed line of best fit, and one outlier at 6.5 hours with a score of 92.' },

      { id: 'b-h', type: 'h', text: 'Types of correlation' },
      { id: 'b-1', type: 'p', lines: ['<b>Positive</b>: as one goes up, so does the other (height and shoe size)',
        '<b>Negative</b>: as one goes up, the other goes down (TV hours and test score)',
        '<b>None</b>: no pattern (shoe size and test score)',
        'Strong correlation: points close to a line; weak: loosely scattered',
        'Describe it in context',
        '>“negative correlation: students who watch more TV tend to score lower”'] },
      { id: 'b-2', type: 'p', lines: ['Correlation does <b>not</b> prove one thing causes the other',
        '>ice-cream sales and drownings both rise in hot weather; neither causes the other'] },

      { id: 'c-h', type: 'h', text: 'Estimating' },
      { id: 'c-1', type: 'p', lines: ['Use the line of best fit to estimate one value from the other',
        '<b>Interpolation</b>: inside the range of the data, reliable',
        '<b>Extrapolation</b>: outside the range, unreliable',
        '>$15$ hours of TV would give $99 - 5.7 \\times 15 = 13$, but there is no data beyond $10$ hours: the pattern may not continue'] },
      { id: 'c-2', type: 'p', lines: ['The line can also be written as an equation, using its gradient and intercept',
        '>here about $y = 99 - 5.7x$',
        '>>the gradient: each extra hour of TV goes with about $5.7$ fewer marks'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Remember', ordered: true, lines: ['Positive, negative or none; strong or weak',
        'Line of best fit: straight, following the trend, ignoring outliers',
        'Estimates inside the data are reliable; outside are not',
        'Correlation is not causation'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What type of correlation would you expect between the temperature outside and the number of hot drinks sold?', scheme: 'Answer negative correlation. B1.' },
      { id: 'q2', marks: 2, tex: 'On a scatter graph of TV hours against test score, one student watched $6.5$ hours and scored $92$. Explain why this point should be ignored when drawing a line of best fit.', scheme: 'B1 for it is an outlier. B1 for it does not fit the pattern / the other students with similar hours scored much lower.' },
      { id: 'q3', marks: 2, tex: 'A line of best fit is $y = 99 - 5.7x$, where $x$ is hours of TV. Estimate the score of a student who watches $5.5$ hours.', scheme: 'Answer about 68 (67.65). M1 for 99 − 5.7 × 5.5. A1 for 67–68.' },
      { id: 'q4', marks: 2, tex: 'The data covers $2$ to $10$ hours of TV. Explain why using the line to estimate the score for $15$ hours may be unreliable.', scheme: 'B1 for 15 is outside the range of the data (extrapolation). B1 for the pattern may not continue (e.g. the score would be very low or negative).' },
      { id: 'q5', marks: 1, tex: 'A study finds strong positive correlation between the number of firefighters at a fire and the damage caused. Does this mean firefighters cause damage? Explain.', scheme: 'B1 for no: correlation does not show causation; bigger fires need more firefighters and cause more damage.' },
      { id: 'q6', marks: 2, tex: 'Interpret the gradient $-5.7$ of the line $y = 99 - 5.7x$ in context.', scheme: 'B2 for each extra hour of TV is linked with about 5.7 fewer marks (B1 for “score decreases as TV increases” without the value).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
