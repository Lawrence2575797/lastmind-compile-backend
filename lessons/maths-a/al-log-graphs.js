/* Lesson: Logarithmic graphs: reducing to a straight line (Edexcel A level 9MA0, P6.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-log-graphs',
    subject: 'maths-a',
    title: 'Logarithmic graphs: reducing to a straight line',
    spec: ['P6.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Why take logs of data' },
      { id: 'a-1', type: 'p', lines: ['A curve is hard to read parameters from; a straight line gives them as a gradient and an intercept',
        'Taking logs turns powers and products into sums, which straightens two common models'] },

      { id: 'b-h', type: 'h', text: 'y = axⁿ: plot log y against log x' },
      { id: 'b-1', type: 'p', lines: ['$\\log y = \\log(ax^n) = \\log a + n\\log x$',
        '>compare with $Y = c + mX$, where $Y = \\log y$ and $X = \\log x$',
        '>gradient $= n$; intercept $= \\log a$, so $a = 10^{\\text{intercept}}$ (base $10$) or $e^{\\text{intercept}}$ (with $\\ln$)'] },
      { id: 'b-fig', type: 'fig', plot: { x: [0, 1.1], y: [0, 2.2], w: 380, h: 300, stepX: 0.2, gridX: 0.1, stepY: 0.5, gridY: 0.25, xLabel: 'log x', yLabel: 'log y', polylines: [{ pts: [[0, 0.477], [0.301, 0.929], [0.602, 1.380], [0.903, 1.832]], color: G, dots: true }], lines: [{ from: [0, 0.477], to: [1.05, 2.052], color: B, dash: true }], labels: [{ at: [0.15, 0.36], text: 'intercept 0.477', color: B, pos: 'e' }, { at: [0.65, 1.75], text: 'gradient 1.5', color: B, pos: 'w' }] }, alt: 'Data from y = 3x^1.5 plotted as log y against log x lie on a straight line with gradient 1.5 and intercept log 3 = 0.477.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Reading the line', lines: ['Points $x = 1, 2, 4, 8$, $y = 3, 8.49, 24, 67.9$',
        '>$\\log x$: $0, 0.301, 0.602, 0.903$; $\\log y$: $0.477, 0.929, 1.380, 1.832$',
        '>gradient $= \\dfrac{1.832 - 0.477}{0.903} = 1.5$, so $n = 1.5$',
        '>intercept $0.477$, so $a = 10^{0.477} = 3$: $y = 3x^{1.5}$'] },

      { id: 'c-h', type: 'h', text: 'y = kbˣ: plot log y against x' },
      { id: 'c-1', type: 'p', lines: ['$\\log y = \\log k + x\\log b$',
        '>now the horizontal axis is plain $x$',
        '>gradient $= \\log b$, so $b = 10^{\\text{gradient}}$; intercept $= \\log k$, so $k = 10^{\\text{intercept}}$',
        'Test which model fits: if $\\log y$ against $\\log x$ is straight, it is a power law; if $\\log y$ against $x$ is straight, it is exponential'] },
      { id: 'c-2', type: 'p', lines: ['Interpreting in context',
        '>$P = ab^t$, line has gradient $0.0414$ and intercept $2.3$',
        '>$b = 10^{0.0414} = 1.10$: the population grows by $10\\%$ each year',
        '>$a = 10^{2.3} \\approx 200$: the population at $t = 0$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Which axis gets the log: $\\log x$ for powers, plain $x$ for exponentials',
        'Undo the log on the intercept; do not quote it as $a$ or $k$',
        'Use the same base throughout ($\\log_{10}$ or $\\ln$)'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Two variables satisfy $y = ax^n$. A graph of $\\log_{10} y$ against $\\log_{10} x$ is a straight line through $(0.2, 1.1)$ and $(1.0, 2.7)$. Find $a$ and $n$.', scheme: 'Answer n = 2, a = 5.01. M1 log y = log a + n log x. A1 n = gradient = 1.6/0.8 = 2. M1 intercept 1.1 − 0.4 = 0.7. A1 a = 10^0.7 = 5.01.' },
      { id: 'q2', marks: 2, tex: 'Show that if $y = kb^x$, then a graph of $\\log_{10} y$ against $x$ is a straight line, and state its gradient and intercept.', scheme: 'M1 log y = log k + x log b. A1 straight line with gradient log b and intercept log k.' },
      { id: 'q3', marks: 4, tex: 'For data modelled by $y = kb^x$, the line of $\\log_{10} y$ against $x$ has intercept $0.48$ and gradient $0.30$. Find $k$ and $b$ to $2$ significant figures.', scheme: 'M1 log k = 0.48. A1 k = 3.0. M1 log b = 0.30. A1 b = 2.0.' },
      { id: 'q4', marks: 3, tex: 'A population is modelled by $P = ab^t$, where $t$ is in years. A graph of $\\log_{10} P$ against $t$ has gradient $0.0414$ and intercept $2.3$. Find $a$ and $b$, and explain what $b$ tells you about the population.', scheme: 'B1 a = 10^2.3 ≈ 200. B1 b = 10^0.0414 = 1.10. B1 the population is multiplied by 1.1 each year, i.e. grows by 10% a year.' },
      { id: 'q5', marks: 3, tex: 'The curve $y = ax^n$ passes through $(2, 12)$ and $(6, 108)$. Find $a$ and $n$.', scheme: 'Answer a = 3, n = 2. M1 divide: 3ⁿ = 9. A1 n = 2. A1 a = 12/4 = 3.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
