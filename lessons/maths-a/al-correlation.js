/* Lesson: Correlation and regression (Edexcel A level 9MA0, S2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var pts = [[8, 21], [10, 22], [11, 25], [13, 28], [14, 27], [15, 31], [16, 30], [18, 35], [19, 34], [22, 39]];
  var LESSON = {
    id: 'al-correlation',
    subject: 'maths-a',
    title: 'Correlation and regression',
    spec: ['S2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Bivariate data' },
      { id: 'a-1', type: 'p', lines: ['Two variables measured on each item, shown on a <b>scatter diagram</b>',
        '>the <b>explanatory</b> (independent) variable goes on the $x$-axis: the one set or controlled',
        '>the <b>response</b> (dependent) variable goes on the $y$-axis',
        '<b>Correlation</b> describes how close the points are to a straight line: positive, negative or none',
        '>correlation does not show causation: a third factor may drive both'] },
      { id: 'a-fig', type: 'fig', plot: { x: [5, 25], y: [15, 45], w: 400, h: 280, stepX: 5, gridX: 5, stepY: 5, gridY: 5, xLabel: 'temperature (°C)', yLabel: 'sales', polylines: pts.map(function (p) { return { pts: [p], color: G, dots: true }; }), curves: [{ fn: function (x) { return 9.75 + 1.35 * x; }, color: B }], labels: [{ at: [9, 41], text: 'y = 9.75 + 1.35x', color: B, pos: 'c' }] }, alt: 'Scatter diagram of sales against temperature showing strong positive correlation, with the regression line y = 9.75 + 1.35x.' },

      { id: 'b-h', type: 'h', text: 'The product moment correlation coefficient' },
      { id: 'b-1', type: 'p', lines: ['$r$ measures the strength of <b>linear</b> correlation, $-1 \\leq r \\leq 1$',
        '>$r = 1$: perfect positive line; $r = -1$: perfect negative; $r$ near $0$: no linear correlation',
        '>find it with a calculator’s statistics mode',
        '>a curved pattern can have $r$ near $0$ yet a strong (non-linear) relationship'] },

      { id: 'c-h', type: 'h', text: 'The regression line' },
      { id: 'c-1', type: 'p', lines: ['The least squares regression line of $y$ on $x$: $y = a + bx$, from a calculator',
        '>$b$: the change in $y$ for each extra unit of $x$, in context',
        '>$a$: the value of $y$ when $x = 0$, which may not make sense in context',
        '>$y = 9.75 + 1.35x$: each extra degree goes with about $1.35$ more sales',
        'Predicting',
        '>inside the range of the data (<b>interpolation</b>): reliable if $r$ is strong',
        '>outside it (<b>extrapolation</b>): unreliable, since the pattern may not continue',
        '>use the $y$ on $x$ line only to predict $y$ from $x$'] },

      { id: 'd-h', type: 'h', text: 'Non-linear models' },
      { id: 'd-1', type: 'p', lines: ['If $\\log y$ against $x$ is linear, $\\log y = a + bx$, then $y = 10^a(10^b)^x$: an exponential model $y = kc^x$',
        '>$\\log y = 0.4 + 0.3x$: $y = 10^{0.4} \\times (10^{0.3})^x = 2.51 \\times 2.00^x$',
        'If $\\log y$ against $\\log x$ is linear, the model is $y = kx^n$ (see the logarithmic graphs lesson)'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Interpret gradients in the units of the context',
        'Name extrapolation when a value is outside the data range',
        'Strong correlation is not proof of cause'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'For days with temperatures from $8$ °C to $22$ °C, the regression line of ice-cream sales $y$ on temperature $x$ is $y = 9.75 + 1.35x$. (a) Interpret $1.35$. (b) Estimate the sales when $x = 20$. (c) Explain why the line should not be used for $x = 40$.', scheme: '(a) B1 each 1 °C rise goes with about 1.35 more sales. (b) M1 9.75 + 1.35 × 20. A1 36.75 (about 37). (c) B1 40 °C is outside the data range: extrapolation, unreliable.' },
      { id: 'q2', marks: 2, tex: 'A scientist records the amount of fertiliser given to plants and their final heights. State which is the explanatory variable and which is the response variable.', scheme: 'B1 explanatory: amount of fertiliser. B1 response: height.' },
      { id: 'q3', marks: 3, tex: 'A model gives $\\log_{10} y = 0.4 + 0.3x$. Write the model in the form $y = kb^x$, giving $k$ and $b$ to $3$ significant figures.', scheme: 'M1 y = 10^(0.4 + 0.3x). M1 = 10^0.4 × (10^0.3)ˣ. A1 k = 2.51, b = 2.00.' },
      { id: 'q4', marks: 2, tex: 'The correlation coefficient between daily mean temperature and daily mean humidity at a station is $-0.92$. Describe the correlation, and comment on whether higher temperatures cause lower humidity.', scheme: 'B1 strong negative correlation. B1 correlation does not prove causation; another factor (e.g. sunshine) may affect both.' },
      { id: 'q5', marks: 2, tex: 'A scatter diagram shows points lying close to a U-shaped curve, and $r = 0.05$. Explain why it would be wrong to say there is no relationship.', scheme: 'B1 r measures only linear correlation. B1 the points show a strong non-linear (curved) relationship.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
