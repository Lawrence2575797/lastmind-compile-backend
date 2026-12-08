/* Lesson: Continuous random variables and the normal distribution (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var phi = function (z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); };
  var band = function (a, b) { var pts = [[a, 0]]; for (var i = 0; i <= 40; i++) { var z = a + (b - a) * i / 40; pts.push([z, phi(z)]); } pts.push([b, 0]); return pts; };
  var LESSON = {
    id: 'wst-continuous',
    subject: 'warwick-stats',
    title: 'Continuous random variables and the normal distribution',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Discrete random variables, expectation and variance (previous lessons)',
        'Definite integrals as areas (Maths B)',
        'Histograms where area is frequency (first lesson)'] },

      { id: 'b-h', type: 'h', text: 'Probability as area' },
      { id: 'b-1', type: 'p', lines: ['Income, time and returns can take any value in a range; the chance of any exact value is 0',
        'Instead a <b>probability density function</b> $f(x)$ gives probability as area:'] },
      { id: 'b-eq', type: 'eq', tex: 'P(a \\leq X \\leq b) = \\int_a^b f(x)\\,dx, \\qquad f(x) \\geq 0, \\qquad \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1' },
      { id: 'b-2', type: 'p', lines: ['It is the limit of a relative-frequency histogram as the sample grows and the classes shrink',
        '$f(x)$ is not a probability and can exceed 1; only areas are probabilities',
        '$P(X = a) = 0$, so $<$ and $\\leq$ give the same answers',
        'cdf $F(x) = P(X \\leq x) = \\int_{-\\infty}^x f(t)\\,dt$, and $f = F\'$',
        '$E(X) = \\int x f(x)\\,dx$, $\\operatorname{Var}(X) = \\int (x - \\mu)^2 f(x)\\,dx = E(X^2) - \\mu^2$: sums become integrals, all the rules carry over'] },

      { id: 'c-h', type: 'h', text: 'Uniform and exponential' },
      { id: 'c-1', type: 'p', lines: ['<b>Uniform</b> on $[a, b]$: $f = \\dfrac{1}{b - a}$; mean $\\dfrac{a + b}{2}$, variance $\\dfrac{(b - a)^2}{12}$',
        '>a train every 10 minutes and you arrive at random: wait $U(0, 10)$, mean 5 minutes, sd $10/\\sqrt{12} \\approx 2.9$',
        '<b>Exponential</b> with rate $\\lambda$: $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$; $P(X > x) = e^{-\\lambda x}$; mean $1/\\lambda$',
        '>the time between Poisson events: 3 arrivals per 10 minutes means gaps averaging 3⅓ minutes',
        '>“memoryless”: $P(X > s + t \\mid X > s) = P(X > t)$; used for unemployment spells as a baseline, though in data the chance of finding a job falls the longer someone has been out of work, so real spells are not memoryless'] },

      { id: 'd-h', type: 'h', text: 'The normal distribution' },
      { id: 'd-eq', type: 'eq', tex: 'X \\sim N(\\mu, \\sigma^2): \\quad f(x) = \\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\, e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}' },
      { id: 'd-1', type: 'p', lines: ['Symmetric bell centred on $\\mu$; $\\sigma$ sets the width; points of inflection at $\\mu \\pm \\sigma$',
        'Why it matters: sums and averages of many independent effects are approximately normal (central limit theorem, sampling lesson), so it fits measurement errors, heights, and above all the sampling distributions used in inference',
        'Rules of thumb: about 68% within $1\\sigma$, 95% within $2\\sigma$ (exactly 1.96), 99.7% within $3\\sigma$'] },
      { id: 'd-fig', type: 'fig', plot: { w: 460, h: 250, x: [-3.6, 3.6], y: [0, 0.45], noTicks: true, gridX: 1, gridY: 0.1, xLabel: 'z', yLabel: 'φ(z)', polylines: [{ pts: band(-1.96, 1.96), color: 'none', fill: 'greenSoft' }], curves: [{ fn: phi, color: 'green' }], lines: [{ from: [-1.96, 0], to: [-1.96, 0.058], color: 'green' }, { from: [1.96, 0], to: [1.96, 0.058], color: 'green' }], labels: [{ at: [0, 0.16], text: '95%', color: 'green', pos: 'c' }, { at: [-2.6, 0.06], text: '2.5%', color: 'red', pos: 'n' }, { at: [2.6, 0.06], text: '2.5%', color: 'red', pos: 'n' }, { at: [-1.96, 0], text: '−1.96', color: 'ink', pos: 's' }, { at: [1.96, 0], text: '1.96', color: 'ink', pos: 's' }, { at: [0, 0], text: '0', color: 'ink', pos: 's' }] }, alt: 'The standard normal curve with the area between −1.96 and 1.96 shaded, holding 95% of the probability; each tail beyond holds 2.5%.' },

      { id: 'e-h', type: 'h', text: 'Standardising and using tables' },
      { id: 'e-1', type: 'p', lines: ['If $X \\sim N(\\mu, \\sigma^2)$ then $Z = \\dfrac{X - \\mu}{\\sigma} \\sim N(0, 1)$, the <b>standard normal</b>',
        'Its cdf $\\Phi(z) = P(Z \\leq z)$ has no formula; it is tabulated (or computed)',
        'Symmetry: $\\Phi(-z) = 1 - \\Phi(z)$; $P(a < Z < b) = \\Phi(b) - \\Phi(a)$',
        'Key values: $\\Phi(1.645) = 0.95$, $\\Phi(1.96) = 0.975$, $\\Phi(2.576) = 0.995$'] },
      { id: 'e-box', type: 'box', kind: 'example', title: 'Monthly share returns', lines: ['A fund’s monthly return is $N(0.8\\%, 4\\%^2)$ (an approximation: real returns have fatter tails)',
        'P(a loss): $P(X < 0) = \\Phi\\left(\\dfrac{0 - 0.8}{4}\\right) = \\Phi(-0.2) = 1 - 0.5793 = 0.421$',
        'P(between −4% and +8%): $\\Phi(1.8) - \\Phi(-1.2) = 0.9641 - 0.1151 = 0.849$',
        '<b>Value at risk</b>: the 5% worst-case month is $\\mu - 1.645\\sigma = 0.8 - 6.58 = -5.78\\%$',
        '>on a £10m fund, a loss of more than about £578k is expected in one month in twenty'] },

      { id: 'f-h', type: 'h', text: 'Sums of normals' },
      { id: 'f-1', type: 'p', lines: ['Linear functions of normals are normal: $a + bX \\sim N(a + b\\mu, b^2\\sigma^2)$',
        'Independent normals add: $X + Y \\sim N(\\mu_X + \\mu_Y, \\sigma_X^2 + \\sigma_Y^2)$',
        '>12 independent months of the fund: annual return $\\approx N(9.6\\%, 12 \\times 16) = N(9.6, 13.9^2)$',
        '>standard deviation grows with $\\sqrt{T}$, mean with $T$: risk per unit of expected return falls over longer horizons'] },

      { id: 'g-h', type: 'h', text: 'Normal approximation to the binomial' },
      { id: 'g-1', type: 'p', lines: ['For large $n$ (rule of thumb $np$ and $n(1-p)$ both above 5), $B(n, p) \\approx N(np, np(1 - p))$',
        '<b>Continuity correction</b>: a whole number $k$ becomes the interval $k \\pm 0.5$',
        '>100 fair coin tosses, $P(X \\geq 60)$: $\\mu = 50$, $\\sigma = 5$',
        '>$P(X \\geq 60) \\approx P\\left(Z \\geq \\dfrac{59.5 - 50}{5}\\right) = 1 - \\Phi(1.9) = 0.0287$ (exact 0.0284)'] },

      { id: 'h-h', type: 'h', text: 'When the normal fails' },
      { id: 'h-1', type: 'p', lines: ['Income and wealth are right-skewed: their <b>logarithms</b> are closer to normal (the lognormal distribution)',
        'Daily stock returns have fat tails: on 19 October 1987 the Dow Jones fell about 22%, more than 20 standard deviations, an event a normal model says should essentially never happen',
        'Bounded variables (shares between 0 and 1, counts near 0) are poorly described by a curve stretching to $\\pm\\infty$'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Continuous: probability = area under $f$; $P(X = a) = 0$; $f = F\'$',
        '$Z = (X - \\mu)/\\sigma \\sim N(0,1)$; use $\\Phi$ and symmetry',
        '1.645, 1.96, 2.576 cut off 5%, 2.5%, 0.5% in one tail',
        'Sums of independent normals are normal; binomial ≈ normal with continuity correction'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Sketch the curve and shade the area before reading tables',
        'Write the standardisation step in full: $P(X < x) = P(Z < (x - \\mu)/\\sigma)$'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: '$X \\sim N(0.8, 16)$ (monthly return, %). Find $P(X < 0)$ and $P(-4 < X < 8)$.', scheme: 'M1 standardise (0 − 0.8)/4 = −0.2. A1 0.421. M1 Φ(1.8) − Φ(−1.2). A1 0.849.' },
      { id: 'q2', marks: 6, tex: 'The waiting time $X$ minutes for a train is uniform on $[0, 10]$. (a) Write down $f(x)$ and find $P(X > 7)$. (b) Find $E(X)$ and show that $\\operatorname{Var}(X) = 100/12$ by integration.', scheme: 'B1 f = 1/10 on [0,10]. A1 0.3. A1 E(X) = 5. M1 E(X²) = ∫₀¹⁰ x²/10 dx. A1 = 100/3. A1 Var = 100/3 − 25 = 100/12.' },
      { id: 'q3', marks: 8, tex: 'A £10m fund has monthly returns $N(0.8\\%, 4\\%^2)$, independent across months. (a) Find the 5% value at risk for one month in pounds. (b) Find the distribution of the 12-month return (summing monthly returns) and the probability that it is negative. (c) Give two reasons this model may understate the risk of large losses.', scheme: 'M1 μ − 1.645σ. A1 −5.78%. A1 loss ≈ £578k. M1 mean 9.6, variance 192. A1 sd ≈ 13.86. A1 P(<0) = Φ(−0.69) ≈ 0.245. B1 fat tails: extreme months more common than normal predicts. B1 returns not independent (volatility clusters, crashes spread over months).' },
      { id: 'q4', marks: 10, tex: 'A fair coin is tossed 100 times. (a) State the exact distribution of the number of heads $X$ and its mean and standard deviation. (b) Use a normal approximation with continuity correction to estimate $P(X \\geq 60)$ and $P(45 \\leq X \\leq 55)$. (c) Explain the continuity correction. (d) A fund manager beats the market in 60 of 100 months. Using (b), discuss whether this is evidence of skill, considering that thousands of fund managers exist.', scheme: 'B1 B(100, 0.5). A1 mean 50, sd 5. M1 (59.5 − 50)/5 = 1.9. A1 0.0287. M1 (44.5, 55.5): z = ±1.1. A1 2Φ(1.1) − 1 = 0.729. B1 discrete k represented by the interval k ± 0.5 under the continuous curve. B1 under pure luck, about 3% of managers do this well. B1 with thousands of managers, dozens will by chance. B1 conclusion: one record alone is weak evidence; need persistence or out-of-sample performance.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
