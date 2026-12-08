/* Lesson: Confidence intervals (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  // twenty intervals of half-width 1.96 standard errors from repeated samples; the true mean is 0; one misses
  var centres = [0.4, -0.9, 1.2, -0.3, 0.7, -1.5, 0.1, 2.4, -0.6, 0.9, -0.2, 1.6, -1.1, 0.3, -0.7, 0.5, -1.8, 1.0, -0.4, 0.2];
  var bars = centres.map(function (c, i) { return { from: [c - 1.96, i + 1], to: [c + 1.96, i + 1], color: c - 1.96 > 0 || c + 1.96 < 0 ? 'red' : 'green', width: 2.2 }; });
  var LESSON = {
    id: 'wst-confidence',
    subject: 'warwick-stats',
    title: 'Confidence intervals',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Sampling distribution of $\\bar X$ and $\\hat p$; the standard error (sampling lesson)',
        'Normal tables: $\\Phi(1.96) = 0.975$ (normal lesson)'] },

      { id: 'b-h', type: 'h', text: 'A range, not a single number' },
      { id: 'b-1', type: 'p', lines: ['A point estimate (£31,200) says nothing about how wrong it might be',
        'A <b>confidence interval</b> gives a range built so that, over repeated samples, it contains the true value a stated share of the time',
        'The Bank of England’s inflation fan chart and the ONS ranges around unemployment are this idea in practice'] },

      { id: 'c-h', type: 'h', text: 'Known σ: the z interval' },
      { id: 'c-1', type: 'p', lines: ['$\\bar X \\sim N(\\mu, \\sigma^2/n)$, so $P\\left(-1.96 \\leq \\dfrac{\\bar X - \\mu}{\\sigma/\\sqrt n} \\leq 1.96\\right) = 0.95$',
        'Rearrange the inequalities to put $\\mu$ in the middle:'] },
      { id: 'c-eq', type: 'eq', tex: 'P\\left(\\bar X - 1.96\\dfrac{\\sigma}{\\sqrt n} \\leq \\mu \\leq \\bar X + 1.96\\dfrac{\\sigma}{\\sqrt n}\\right) = 0.95' },
      { id: 'c-2', type: 'p', lines: ['95% interval: $\\bar x \\pm 1.96\\,\\sigma/\\sqrt n$; in general $\\bar x \\pm z_{\\alpha/2}\\,\\sigma/\\sqrt n$ for confidence $1 - \\alpha$',
        '>90%: 1.645; 95%: 1.96; 99%: 2.576',
        'Width grows with $\\sigma$ and with the confidence level; it shrinks with $\\sqrt n$'] },

      { id: 'd-h', type: 'h', text: 'What “95% confidence” means' },
      { id: 'd-1', type: 'p', lines: ['The random thing is the interval, not $\\mu$: $\\mu$ is fixed but unknown',
        'Before sampling, the interval has a 95% chance of covering $\\mu$; after sampling, a particular interval either does or does not',
        'Correct: “this procedure captures the true mean in 95% of samples”',
        'Not correct: “there is a 95% probability that $\\mu$ lies in [29,342, 33,058]” (that is a Bayesian statement and needs a prior)'] },
      { id: 'd-fig', type: 'fig', plot: { w: 440, h: 320, x: [-4.5, 4.5], y: [0, 21], gridX: 1, gridY: 1, noTicks: true, bare: true, lines: bars.concat([{ from: [0, 0], to: [0, 21], color: 'ink', dash: true }]), labels: [{ at: [0, 0], text: 'true μ', color: 'ink', pos: 's', dy: -4 }, { at: [4.36, 8], text: 'misses', color: 'red', pos: 'e' }] }, alt: 'Twenty 95% confidence intervals from twenty repeated samples drawn as horizontal bars. Nineteen cross the dashed vertical line at the true mean; one, shown in red, lies entirely to its right and misses.' },

      { id: 'e-h', type: 'h', text: 'Unknown σ: the t interval' },
      { id: 'e-1', type: 'p', lines: ['In practice $\\sigma$ is unknown and replaced by $s$; this adds uncertainty',
        'For a normal population, $\\dfrac{\\bar X - \\mu}{s/\\sqrt n} \\sim t_{n-1}$ (W. S. Gosset, publishing as “Student”, 1908, working on small samples at the Guinness brewery)',
        '$t$ is symmetric like $N(0,1)$ but with fatter tails; as $n$ grows it approaches the normal',
        '>2.5% critical values: $t_9 = 2.262$, $t_{24} = 2.064$, $t_{60} = 2.000$, $t_\\infty = 1.96$',
        'Interval: $\\bar x \\pm t_{n-1,\\,\\alpha/2}\\, s/\\sqrt n$',
        'For large samples from non-normal populations, the CLT makes $z$ or $t$ approximately right'] },
      { id: 'e-box', type: 'box', kind: 'example', title: 'Graduate starting pay', lines: ['25 graduates: $\\bar x = $ £31,200, $s = $ £4,500',
        'se $= 4500/\\sqrt{25} = 900$; $t_{24,\\,0.025} = 2.064$',
        '$31{,}200 \\pm 2.064 \\times 900 = 31{,}200 \\pm 1{,}858$: £29,342 to £33,058',
        'With $z$ instead of $t$ it would be ±1,764: slightly too narrow, overstating precision'] },

      { id: 'f-h', type: 'h', text: 'Proportions' },
      { id: 'f-1', type: 'p', lines: ['$\\hat p \\pm z_{\\alpha/2}\\sqrt{\\dfrac{\\hat p(1 - \\hat p)}{n}}$ (large $n$; use $\\hat p$ in the standard error because $p$ is unknown)',
        '>46 of 200 firms report hiring difficulties: $\\hat p = 0.23$, se $\\approx 0.0298$',
        '>95% CI: $0.23 \\pm 0.058$, i.e. 17.2% to 28.8%'] },

      { id: 'g-h', type: 'h', text: 'Choosing the sample size' },
      { id: 'g-1', type: 'p', lines: ['For margin of error $E$ at 95%: need $1.96\\,\\sigma/\\sqrt n \\leq E$, so $n \\geq \\left(\\dfrac{1.96\\,\\sigma}{E}\\right)^2$',
        '>a poll within ±2 points, worst case $p = 0.5$: $n \\geq 1.96^2(0.25)/0.02^2 = 2{,}401$',
        '>within ±1 point needs 9,604: four times the cost for half the error',
        'Estimating mean pay to within £500 when $\\sigma \\approx$ £4,500: $n \\geq (1.96 \\times 9)^2 \\approx 312$'] },

      { id: 'h-h', type: 'h', text: 'Limits' },
      { id: 'h-1', type: 'p', lines: ['The interval covers only sampling error: biased samples, non-response and measurement error are not included',
        'A huge sample gives a very narrow interval around a possibly wrong number',
        'The 2015 UK general election polls had stated margins of about ±3 points, yet nearly all missed the Conservative lead by more: the error came from who was sampled, not from chance'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Estimate ± critical value × standard error',
        'Known σ: $z$; unknown σ: $t_{n-1}$; proportions: $\\sqrt{\\hat p(1-\\hat p)/n}$',
        '95% describes the procedure, not one interval',
        '$n \\geq (z\\sigma/E)^2$: halving the margin quadruples $n$'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['State the distribution used and the degrees of freedom',
        'Interpret the interval in words in the context of the question'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A sample of 100 households has mean weekly spending £612. The population standard deviation is £150. Find a 95% and a 99% confidence interval for the mean.', scheme: 'A1 se = 15. M1 612 ± 1.96 × 15. A1 [582.6, 641.4]. A1 99%: 612 ± 38.6 = [573.4, 650.6].' },
      { id: 'q2', marks: 6, tex: 'For 25 graduates the mean starting salary is £31,200 with $s = $ £4,500. Find a 95% confidence interval for the mean, stating your assumptions, and explain why $t$ rather than $z$ is used.', scheme: 'A1 se = 900. B1 t with 24 df, 2.064. A1 [29,342, 33,058]. B1 assumes random sample from (approximately) normal population. B1 σ unknown and estimated by s. B1 extra uncertainty gives fatter tails, wider interval.' },
      { id: 'q3', marks: 8, tex: 'In a survey, 46 of 200 firms report hiring difficulties. (a) Find a 95% confidence interval for the population proportion. (b) A newspaper writes that “there is a 95% probability that between 17% and 29% of firms have hiring difficulties.” Explain what is wrong with this. (c) How many firms would be needed for a margin of error of 3 percentage points?', scheme: 'A1 p̂ = 0.23, se ≈ 0.0298. A1 [0.172, 0.288]. B1 the population proportion is fixed, not random. B1 95% refers to the share of intervals from repeated samples that cover it. B1 this interval either covers it or not. M1 n ≥ 1.96² × p(1 − p)/0.03². A1 using 0.23: ≈ 756. B1 or worst case 0.5: 1,068, with reason.' },
      { id: 'q4', marks: 10, tex: '(a) Derive the 95% confidence interval for $\\mu$ when $\\sigma$ is known, starting from the sampling distribution of $\\bar X$. (b) Show that to halve its width the sample size must be multiplied by four. (c) A pollster interviews 20,000 people online and reports a margin of error of ±0.7 points. Explain why the true error may be much larger, referring to the 2015 UK election. (d) Explain one way the pollster could reduce this problem.', scheme: 'M1 (X̄ − μ)/(σ/√n) ~ N(0,1). M1 P(−1.96 ≤ Z ≤ 1.96) = 0.95. A1 rearranged to X̄ ± 1.96σ/√n. M1 width 3.92σ/√n. A1 halving needs √n doubled: n × 4. B1 margin covers only random sampling error. B1 online panel is self-selected: bias from who joins/responds. B1 2015: polls missed result by more than the margin because samples over-represented some voters. B1 bias does not fall with n. B1 weighting to known population totals or random (probability) sampling, with explanation.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
