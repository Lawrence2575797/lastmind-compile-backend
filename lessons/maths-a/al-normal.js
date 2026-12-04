/* Lesson: The normal distribution (Edexcel A level 9MA0, S4.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  function pdf(x) { return Math.exp(-0.5 * Math.pow((x - 50) / 4, 2)) / (4 * Math.sqrt(2 * Math.PI)); }
  var LESSON = {
    id: 'al-normal',
    subject: 'maths-a',
    title: 'The normal distribution',
    spec: ['S4.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Shape' },
      { id: 'a-1', type: 'p', lines: ['A continuous variable such as height or mass is often modelled by $X \\sim N(\\mu, \\sigma^2)$',
        '>symmetric bell shape about the mean $\\mu$; mean = median = mode',
        '>points of inflection at $\\mu \\pm \\sigma$',
        '>about $68\\%$ within $1\\sigma$, $95\\%$ within $2\\sigma$, nearly all ($99.7\\%$) within $3\\sigma$',
        '>total area under the curve is $1$; probability = area, so $P(X = a) = 0$ and $<$ or $\\leq$ give the same answer'] },
      { id: 'a-fig', type: 'fig', plot: { x: [36, 64], y: [0, 0.11], w: 420, h: 250, stepX: 4, gridX: 4, stepY: 0.02, gridY: 0.02, noTicks: false, xLabel: 'x', curves: [{ fn: pdf, color: G }], polylines: [{ pts: (function () { var p = [[46, 0]]; for (var i = 0; i <= 30; i++) { var x = 46 + 12 * i / 30; p.push([x, pdf(x)]); } p.push([58, 0]); return p; })(), color: 'none', fill: 'greenSoft' }], lines: [{ from: [50, 0], to: [50, pdf(50)], color: M, dash: true }], dots: [{ at: [46, pdf(46)], label: 'μ − σ', pos: 'w' }, { at: [54, pdf(54)], label: 'μ + σ', pos: 'e' }] }, alt: 'Normal curve N(50, 4²), symmetric about 50, with points of inflection at 46 and 54 and the area between 46 and 58 shaded.' },

      { id: 'b-h', type: 'h', text: 'Finding probabilities and values' },
      { id: 'b-1', type: 'p', lines: ['Calculators find normal probabilities directly from $\\mu$ and $\\sigma$',
        '>$X \\sim N(50, 4^2)$: $P(X < 56) = 0.9332$; $P(46 < X < 58) = 0.8186$',
        'Inverse normal finds a value from a probability',
        '>$P(X > a) = 0.1$: $a = 55.13$'] },
      { id: 'b-2', type: 'p', lines: ['Standardising: $Z = \\dfrac{X - \\mu}{\\sigma} \\sim N(0, 1)$ counts standard deviations from the mean',
        '>needed when $\\mu$ or $\\sigma$ is unknown',
        '>$P(X < 20) = 0.25$, $\\sigma = 3$: $\\dfrac{20 - \\mu}{3} = -0.6745$, so $\\mu = 22.02$'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Both unknown', lines: ['$P(X < 30) = 0.2$ and $P(X > 45) = 0.1$',
        '>$\\dfrac{30 - \\mu}{\\sigma} = -0.8416$ and $\\dfrac{45 - \\mu}{\\sigma} = 1.2816$',
        '>subtract: $\\dfrac{15}{\\sigma} = 2.1232$, $\\sigma = 7.06$, then $\\mu = 35.9$'] },

      { id: 'c-h', type: 'h', text: 'Approximating a binomial' },
      { id: 'c-1', type: 'p', lines: ['When $n$ is large and $p$ is close to $0.5$, $B(n, p)$ is close to $N(np, np(1 - p))$',
        '>a <b>continuity correction</b> turns the whole number $35$ into the interval $34.5$ to $35.5$',
        '>$X \\sim B(100, 0.4)$: $P(X \\leq 35) \\approx P(Y < 35.5)$ with $Y \\sim N(40, 24)$, giving $0.1792$ (exact $0.1795$)',
        'Choosing a model: binomial for counts of successes; normal for continuous, symmetric data'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$N(\\mu, \\sigma^2)$: the second number is the variance',
        'Sketch the curve and shade the area you want',
        'Negative $z$-values for points below the mean'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Given $X \\sim N(50, 4^2)$, find (a) $P(X < 56)$ (b) $P(46 < X < 58)$.', scheme: '(a) B1 0.9332. (b) M1 correct region. A1 0.8186.' },
      { id: 'q2', marks: 2, tex: 'Given $X \\sim N(50, 4^2)$, find $a$ such that $P(X > a) = 0.1$.', scheme: 'M1 inverse normal or z = 1.2816. A1 55.1.' },
      { id: 'q3', marks: 3, tex: 'The masses of apples are normally distributed with standard deviation $3$ g. $25\\%$ of apples weigh less than $20$ g. Find the mean mass.', scheme: 'M1 (20 − μ)/3 = z. B1 z = −0.6745. A1 μ = 22.0 g.' },
      { id: 'q4', marks: 5, tex: 'A random variable $X$ is normally distributed with $P(X < 30) = 0.2$ and $P(X > 45) = 0.1$. Find the mean and standard deviation of $X$.', scheme: 'B1 z = −0.8416 and 1.2816. M1 forms two equations. M1 solves. A1 σ = 7.06. A1 μ = 35.9.' },
      { id: 'q5', marks: 4, tex: 'Given $X \\sim B(100, 0.4)$, use a suitable normal approximation to estimate $P(X \\leq 35)$.', scheme: 'B1 N(40, 24). B1 continuity correction 35.5. M1 P(Y < 35.5). A1 0.179.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
