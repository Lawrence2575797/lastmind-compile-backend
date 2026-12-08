/* Lesson: Hypothesis testing (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var phi = function (z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); };
  var tail = function (a, b) { var pts = [[a, 0]]; for (var i = 0; i <= 30; i++) { var z = a + (b - a) * i / 30; pts.push([z, phi(z)]); } pts.push([b, 0]); return pts; };
  var LESSON = {
    id: 'wst-testing',
    subject: 'warwick-stats',
    title: 'Hypothesis testing',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Sampling distributions, standard errors and the $t$ distribution (previous lessons)'] },

      { id: 'b-h', type: 'h', text: 'The logic' },
      { id: 'b-1', type: 'p', lines: ['A claim about a population: “average weekly hours are 37.5”, “the coin is fair”, “the policy had no effect”',
        'Assume the claim is true and ask: how surprising is our sample? If very surprising, reject the claim',
        'Like a court: innocent until proven guilty; failing to convict is not proving innocence',
        '<b>Null hypothesis</b> $H_0$: the default, usually “no effect” or an exact value ($\\mu = 37.5$)',
        '<b>Alternative</b> $H_1$: what we consider if $H_0$ is rejected',
        '>two-sided $\\mu \\neq 37.5$; one-sided $\\mu > 37.5$ only when theory or the question rules out the other direction, decided <b>before</b> seeing the data'] },

      { id: 'c-h', type: 'h', text: 'The steps' },
      { id: 'c-1', type: 'p', lines: ['1. State $H_0$, $H_1$ and the significance level $\\alpha$ (often 5%)',
        '2. Choose the test statistic and its distribution when $H_0$ is true',
        '>known σ: $z = \\dfrac{\\bar x - \\mu_0}{\\sigma/\\sqrt n} \\sim N(0,1)$; unknown σ: $t = \\dfrac{\\bar x - \\mu_0}{s/\\sqrt n} \\sim t_{n-1}$',
        '3. Find the <b>critical region</b>: values so extreme they occur with probability $\\alpha$ under $H_0$',
        '4. Compute the statistic from the data',
        '5. Decide, and state the conclusion in words in the context'] },
      { id: 'c-box', type: 'box', kind: 'example', title: 'Working hours', lines: ['A union claims mean weekly hours exceed the contracted 37.5. Sample $n = 36$: $\\bar x = 38.9$, $s = 3.6$',
        '$H_0: \\mu = 37.5$; $H_1: \\mu \\neq 37.5$ (two-sided); $\\alpha = 0.05$',
        '$t = \\dfrac{38.9 - 37.5}{3.6/6} = \\dfrac{1.4}{0.6} = 2.33$',
        'Critical value $t_{35,\\,0.025} \\approx 2.03$; $|t| = 2.33 > 2.03$: reject $H_0$',
        'Conclusion: evidence at the 5% level that mean hours differ from 37.5; the sample suggests longer'] },

      { id: 'd-h', type: 'h', text: 'p-values' },
      { id: 'd-1', type: 'p', lines: ['The <b>p-value</b> is the probability, if $H_0$ is true, of a statistic at least as extreme as the one observed',
        '>hours example: $P(|t_{35}| \\geq 2.33) \\approx 0.026$',
        'Reject at level $\\alpha$ exactly when $p < \\alpha$; the p-value tells the reader the result at every level at once',
        'It is <b>not</b> the probability that $H_0$ is true, and $1 - p$ is not the probability the effect is real'] },
      { id: 'd-fig', type: 'fig', plot: { w: 460, h: 250, x: [-3.6, 3.6], y: [0, 0.45], noTicks: true, gridX: 1, gridY: 0.1, xLabel: 't', yLabel: 'density under H₀', polylines: [{ pts: tail(-3.6, -2.03), color: 'none', fill: 'redSoft' }, { pts: tail(2.03, 3.6), color: 'none', fill: 'redSoft' }], curves: [{ fn: phi, color: 'green' }], lines: [{ from: [2.33, 0], to: [2.33, 0.3], color: 'navy', width: 2.2 }], labels: [{ at: [2.33, 0.3], text: 't = 2.33', color: 'navy', pos: 'n' }, { at: [-2.03, 0], text: '−2.03', color: 'red', pos: 's' }, { at: [2.03, 0], text: '2.03', color: 'red', pos: 's' }, { at: [-3.1, 0.08], text: '2.5%', color: 'red', pos: 'n' }, { at: [3.1, 0.08], text: '2.5%', color: 'red', pos: 'n' }, { at: [0, 0], text: '0', color: 'ink', pos: 's' }] }, alt: 'The distribution of the test statistic under the null hypothesis, with the two critical regions beyond −2.03 and 2.03 shaded, each holding 2.5%. The observed t of 2.33 lies inside the right-hand critical region.' },

      { id: 'e-h', type: 'h', text: 'Two kinds of error' },
      { id: 'e-tab', type: 'eq', tex: '\\begin{array}{l|cc} & H_0 \\text{ true} & H_0 \\text{ false} \\\\ \\hline \\text{reject } H_0 & \\text{Type I error } (\\alpha) & \\text{correct (power)} \\\\ \\text{do not reject} & \\text{correct} & \\text{Type II error } (\\beta) \\end{array}' },
      { id: 'e-1', type: 'p', lines: ['$\\alpha$ is chosen; $\\beta$ depends on how false $H_0$ is, on $n$ and on $\\sigma$',
        'Lowering $\\alpha$ (stricter) raises $\\beta$ for a given sample; only more data reduces both',
        '<b>Power</b> $= 1 - \\beta$: the chance of detecting an effect that is really there'] },
      { id: 'e-box', type: 'box', kind: 'example', title: 'Power', lines: ['$H_0: \\mu = 600$ vs $H_1: \\mu > 600$; $\\sigma = 300$, $n = 100$, so se $= 30$; $\\alpha = 5\\%$',
        'Reject if $\\bar x > 600 + 1.645 \\times 30 = 649.4$',
        'If in fact $\\mu = 660$: power $= P(\\bar X > 649.4) = 1 - \\Phi\\left(\\dfrac{649.4 - 660}{30}\\right) = 1 - \\Phi(-0.35) \\approx 0.64$',
        'A real £60 difference is missed more than a third of the time: “not significant” in a small study is weak evidence of no effect'] },

      { id: 'f-h', type: 'h', text: 'Testing a proportion' },
      { id: 'f-1', type: 'p', lines: ['$z = \\dfrac{\\hat p - p_0}{\\sqrt{p_0(1 - p_0)/n}}$: use $p_0$ in the standard error, because the test assumes $H_0$',
        '>a supplier claims at most 10% of items are faulty; 52 of 400 are: $\\hat p = 0.13$',
        '>$z = \\dfrac{0.03}{\\sqrt{0.09/400}} = \\dfrac{0.03}{0.015} = 2.0$; one-sided p-value $1 - \\Phi(2) = 0.023$: reject at 5%, not at 1%'] },

      { id: 'g-h', type: 'h', text: 'Tests and confidence intervals' },
      { id: 'g-1', type: 'p', lines: ['A two-sided test at level $\\alpha$ rejects $\\mu = \\mu_0$ exactly when $\\mu_0$ lies outside the $1 - \\alpha$ confidence interval',
        '>hours: 95% CI $38.9 \\pm 2.03 \\times 0.6 = [37.68, 40.12]$; 37.5 is outside, so reject',
        'The interval is usually more informative: it shows the size of the effect as well as whether it is zero'] },

      { id: 'h-h', type: 'h', text: 'Using tests well' },
      { id: 'h-1', type: 'p', lines: ['<b>Statistical</b> significance is not <b>economic</b> significance: with a million observations, a pay gap of 10p an hour is “significant” and irrelevant',
        'Not rejecting $H_0$ is not accepting it: the study may simply lack power',
        '<b>Multiple testing</b>: test 20 true null hypotheses at 5% and you expect one “discovery” by chance',
        '<b>p-hacking</b>: trying many specifications and reporting the one with $p < 0.05$; economics journals show a suspicious bunching of published t statistics just above 1.96',
        'Remedies: pre-registered analysis plans, reporting all tests, replication on new data'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['State $H_0$, $H_1$, $\\alpha$; statistic = (estimate − null value)/se',
        'Reject if in the critical region, or if p-value < α',
        'Type I (α) vs Type II (β); power = 1 − β grows with $n$',
        'Two-sided test ⇔ is the null value inside the CI?'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Write the hypotheses with parameters ($\\mu$, $p$), never with sample values',
        'End with a sentence in context: “there is (not) evidence at the 5% level that…”'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A sample of 36 workers has mean weekly hours 38.9 and $s = 3.6$. Test at the 5% level whether mean hours differ from 37.5.', scheme: 'B1 H₀: μ = 37.5, H₁: μ ≠ 37.5. M1 t = 1.4/0.6. A1 2.33 > 2.03 (or p ≈ 0.026). A1 reject: evidence mean hours differ from 37.5.' },
      { id: 'q2', marks: 6, tex: 'A supplier claims that no more than 10% of its items are faulty. In a sample of 400, 52 are faulty. Carry out a suitable test at the 5% and 1% levels, and explain why $p_0$ rather than $\\hat p$ is used in the standard error.', scheme: 'B1 H₀: p = 0.1, H₁: p > 0.1. M1 se = √(0.09/400) = 0.015. A1 z = 2.0. A1 p-value ≈ 0.023. A1 reject at 5%, not at 1%. B1 test assumes H₀ true, so its sampling distribution uses p₀.' },
      { id: 'q3', marks: 8, tex: 'Explain Type I and Type II errors and power. For $H_0: \\mu = 600$ against $H_1: \\mu > 600$ with $\\sigma = 300$, $n = 100$ and $\\alpha = 0.05$, find the critical value of $\\bar x$ and the power if $\\mu = 660$. How would the power change with $n = 400$?', scheme: 'B1 Type I: rejecting true H₀; probability α. B1 Type II: not rejecting false H₀. B1 power = 1 − β. M1 600 + 1.645 × 30. A1 649.4. M1 z = (649.4 − 660)/30. A1 power ≈ 0.64. A1 n = 400: se 15, critical 624.7, power = 1 − Φ(−2.35) ≈ 0.99.' },
      { id: 'q4', marks: 10, tex: 'A researcher regresses GDP growth on 40 different country characteristics, one at a time, and reports the two with p-values below 0.05 as “drivers of growth”. (a) Explain what a p-value is and what it is not. (b) If none of the 40 characteristics truly matters and the tests are independent, find the expected number of significant results and the probability of at least one. (c) Explain why the reported findings may be spurious and how the researcher could guard against this. (d) Explain the difference between statistical and economic significance with an example.', scheme: 'B1 probability under H₀ of data at least as extreme. B1 not the probability H₀ is true. M1 40 × 0.05. A1 2. M1 1 − 0.95⁴⁰. A1 ≈ 0.871. B1 two significant results are what chance alone predicts: multiple testing. B1 remedy: pre-specify hypotheses, adjust (e.g. Bonferroni 0.05/40), or test on new data. B1 statistical: unlikely to be zero given the noise; economic: large enough to matter. B1 example such as tiny effect in huge sample.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
