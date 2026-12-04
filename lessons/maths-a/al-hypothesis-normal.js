/* Lesson: Testing a normal mean and testing correlation (Edexcel A level 9MA0, S5.2, S5.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  function pdf(x) { return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI); }
  var LESSON = {
    id: 'al-hypothesis-normal',
    subject: 'maths-a',
    title: 'Testing a normal mean and testing correlation',
    spec: ['S5.2', 'S5.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The sample mean' },
      { id: 'a-1', type: 'p', lines: ['If $X \\sim N(\\mu, \\sigma^2)$, the mean of a random sample of size $n$ is also normal',
        '>$\\bar{X} \\sim N\\left(\\mu, \\dfrac{\\sigma^2}{n}\\right)$',
        '>same centre, but less spread: averages vary less than single values',
        '>the standard deviation of $\\bar{X}$ is $\\dfrac{\\sigma}{\\sqrt{n}}$'] },

      { id: 'b-h', type: 'h', text: 'Testing a mean (σ known)' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'One-tailed', lines: ['Bags are $N(50, 4^2)$ g. A sample of $16$ has mean $51.8$ g. Test at $5\\%$ whether the mean has increased',
        '>$H_0$: $\\mu = 50$, $H_1$: $\\mu > 50$',
        '>under $H_0$, $\\bar{X} \\sim N\\left(50, \\dfrac{16}{16}\\right) = N(50, 1)$',
        '>$P(\\bar{X} \\geq 51.8) = 0.0359 < 0.05$',
        '>reject $H_0$: evidence that the mean mass has increased',
        '>critical region: $\\bar{X} > 50 + 1.6449 \\times 1 = 51.64$'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-3.5, 3.5], y: [0, 0.45], w: 420, h: 230, stepX: 1, gridX: 1, stepY: 0.1, gridY: 0.1, xLabel: 'z', curves: [{ fn: pdf, color: G }], polylines: [{ pts: (function () { var p = [[1.6449, 0]]; for (var i = 0; i <= 20; i++) { var x = 1.6449 + 1.9 * i / 20; p.push([x, pdf(x)]); } p.push([3.5, 0]); return p; })(), color: R, fill: 'redSoft' }], lines: [{ from: [1.8, 0], to: [1.8, 0.2], color: B, dash: true }], labels: [{ at: [2.4, 0.12], text: '5%', color: R, pos: 'c' }, { at: [1.8, 0.22], text: 'z = 1.8', color: B, pos: 'c' }] }, alt: 'Standard normal curve with the top 5% shaded beyond z = 1.645; the observed z = 1.8 lies inside the shaded critical region.' },
      { id: 'b-1', type: 'p', lines: ['Two-tailed: compare the tail probability with half the significance level, or double it',
        '>$\\mu = 120$, $\\sigma = 10$, $n = 25$, $\\bar{x} = 116.5$, $1\\%$ level, $H_1$: $\\mu \\neq 120$',
        '>$\\bar{X} \\sim N(120, 4)$; $P(\\bar{X} \\leq 116.5) = 0.0401 > 0.005$: do not reject $H_0$'] },

      { id: 'c-h', type: 'h', text: 'Testing for correlation' },
      { id: 'c-1', type: 'p', lines: ['The population correlation coefficient is $\\rho$; test it with the sample value $r$',
        '>$H_0$: $\\rho = 0$ (no correlation); $H_1$: $\\rho > 0$, $\\rho < 0$ or $\\rho \\neq 0$',
        '>compare $|r|$ with the critical value from the table for the sample size and level',
        '>$n = 10$, $r = 0.62$, $5\\%$ one-tailed: critical value $0.5494$; $0.62 > 0.5494$, so reject $H_0$: evidence of positive correlation',
        'A calculator may give a p-value instead; compare it with the level as usual'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Divide the variance by $n$ (or the standard deviation by $\\sqrt{n}$)',
        'Hypotheses are about $\\mu$ or $\\rho$, never $\\bar{x}$ or $r$',
        'Conclude in context'] },
    ],
    questions: [
      { id: 'q1', marks: 5, tex: 'The masses of bags of flour are $N(50, 4^2)$ grams. After a machine is adjusted, a random sample of $16$ bags has mean $51.8$ g. Test at the $5\\%$ level whether the mean mass has increased.', scheme: 'B1 H₀: μ = 50, H₁: μ > 50. M1 X̄ ~ N(50, 1). M1 P(X̄ ≥ 51.8). A1 0.0359 < 0.05. A1 reject H₀: evidence the mean mass has increased.' },
      { id: 'q2', marks: 3, tex: 'For the test above, find the critical region for $\\bar{X}$.', scheme: 'M1 z = 1.6449. M1 50 + 1.6449 × 1. A1 X̄ > 51.64.' },
      { id: 'q3', marks: 5, tex: 'A variable is $N(\\mu, 10^2)$. A sample of $25$ has mean $116.5$. Test at the $1\\%$ level whether $\\mu \\neq 120$.', scheme: 'B1 H₀: μ = 120, H₁: μ ≠ 120. M1 X̄ ~ N(120, 4). A1 P(X̄ ≤ 116.5) = 0.0401. M1 compares with 0.005. A1 do not reject H₀: insufficient evidence that the mean has changed.' },
      { id: 'q4', marks: 4, tex: 'For $10$ days, the product moment correlation coefficient between daily mean temperature and daily total sunshine at a station is $0.62$. Given that the $5\\%$ one-tailed critical value is $0.5494$, test for positive correlation.', scheme: 'B1 H₀: ρ = 0, H₁: ρ > 0. M1 compares 0.62 with 0.5494. A1 0.62 > 0.5494, reject H₀. A1 evidence of positive correlation between temperature and sunshine.' },
      { id: 'q5', marks: 2, tex: 'State the distribution of the mean of a random sample of size $n$ from $N(\\mu, \\sigma^2)$, and explain why it has less spread than a single observation.', scheme: 'B1 N(μ, σ²/n). B1 averaging cancels out high and low values, so variance is divided by n.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
