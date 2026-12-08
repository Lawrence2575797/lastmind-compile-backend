/* Lesson: Sampling distributions and the central limit theorem (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-sampling',
    subject: 'warwick-stats',
    title: 'Sampling distributions and the central limit theorem',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['$E$ and $\\operatorname{Var}$ of sums of independent variables; $\\operatorname{Var}(\\bar X) = \\sigma^2/n$ (discrete random variables lesson)',
        'The normal distribution and standardising (normal lesson)'] },

      { id: 'b-h', type: 'h', text: 'From probability to inference' },
      { id: 'b-1', type: 'p', lines: ['So far: know the population, find the chance of a sample. Now the reverse: see a sample, learn about the population',
        'The bridge: a statistic such as $\\bar{X}$ is itself a random variable, because a different random sample would give a different value',
        'Its distribution over all possible samples is its <b>sampling distribution</b>',
        'Notation: Greek for population parameters ($\\mu$, $\\sigma$, $p$); Latin for statistics ($\\bar X$, $s$, $\\hat p$)'] },

      { id: 'c-h', type: 'h', text: 'How samples are drawn' },
      { id: 'c-1', type: 'p', lines: ['<b>Simple random sample</b>: every set of $n$ units is equally likely; gives independent draws (approximately, when the population is large)',
        '<b>Stratified</b>: sample separately within groups (regions, age bands) in known proportions: more precise when groups differ',
        '<b>Cluster</b>: pick whole areas then units inside them: cheaper for door-to-door surveys, less precise because neighbours are alike',
        '<b>Quota</b>: interviewers fill quotas by type; not random, so the theory below does not strictly apply',
        '<b>Sampling error</b>: chance variation, shrinks as $n$ grows. <b>Bias</b>: systematic, does not shrink',
        '>1936 Literary Digest poll: 2.4 million replies predicted Landon would beat Roosevelt; Roosevelt won 46 of 48 states. The sample came from car and telephone owners, richer than voters, and only a quarter replied',
        '>UK Labour Force Survey response fell from about 50% to under 20% by 2023, so the ONS suspended its headline unemployment figures in late 2023: a huge sample cannot fix who chooses to answer'] },

      { id: 'd-h', type: 'h', text: 'The sampling distribution of the mean' },
      { id: 'd-1', type: 'p', lines: ['Random sample $X_1, \\dots, X_n$, independent, each with mean $\\mu$ and variance $\\sigma^2$:'] },
      { id: 'd-eq', type: 'eq', tex: 'E(\\bar X) = \\mu, \\qquad \\operatorname{Var}(\\bar X) = \\dfrac{\\sigma^2}{n}, \\qquad \\operatorname{se}(\\bar X) = \\dfrac{\\sigma}{\\sqrt n}' },
      { id: 'd-2', type: 'p', lines: ['On average the sample mean is right, and its typical error, the <b>standard error</b>, falls with $\\sqrt{n}$',
        '>to halve the error you need four times the sample: precision gets expensive',
        'If the population is normal, $\\bar X \\sim N(\\mu, \\sigma^2/n)$ exactly',
        'Sampling a large share of a finite population without replacement: multiply the variance by $\\dfrac{N - n}{N - 1}$ (finite population correction); for national surveys this is essentially 1, so the population size barely matters, only $n$'] },

      { id: 'e-h', type: 'h', text: 'The central limit theorem' },
      { id: 'e-1', type: 'p', lines: ['Whatever the population’s shape (with finite variance), for large $n$:'] },
      { id: 'e-eq', type: 'eq', tex: '\\bar X \\overset{\\text{approx}}{\\sim} N\\!\\left(\\mu, \\dfrac{\\sigma^2}{n}\\right), \\quad \\text{equivalently} \\quad \\dfrac{\\bar X - \\mu}{\\sigma / \\sqrt n} \\overset{\\text{approx}}{\\sim} N(0, 1)' },
      { id: 'e-2', type: 'p', lines: ['Why it is plausible: averaging lets high and low draws offset; skew in one direction is diluted as more independent pieces are added',
        'How large is large? $n \\geq 30$ is a rough rule; strong skew (income, insurance claims) needs more',
        'This is why the normal distribution runs through all of inference: we rarely know the population’s shape, but we know the shape of the sample mean'] },
      { id: 'e-fig', type: 'fig', plot: { w: 460, h: 260, x: [0, 1600], y: [0, 7.5], stepX: 200, stepY: 1, gridX: 200, gridY: 1, noTicks: true, xLabel: 'weekly pay (£)', yLabel: 'density', curves: [{ fn: function (x) { return x <= 0 ? 0 : 1000 * Math.pow(x, 3) * Math.exp(-x / 150) / (6 * Math.pow(150, 4)); }, color: 'muted' }, { fn: function (x) { return 1000 * Math.exp(-Math.pow((x - 600) / 60, 2) / 2) / (60 * Math.sqrt(2 * Math.PI)); }, color: 'green' }], lines: [{ from: [600, 0], to: [600, 7.2], color: 'ink', dash: true }], labels: [{ at: [1000, 2.2], text: 'one worker’s pay', color: 'muted', pos: 'e' }, { at: [680, 4.5], text: 'mean of 25 workers', color: 'green', pos: 'e' }, { at: [600, 0], text: 'μ = 600', color: 'ink', pos: 's' }] }, alt: 'A right-skewed population distribution of weekly pay with mean 600 and standard deviation 300, and the much narrower, nearly symmetric bell-shaped distribution of the mean of 25 workers, centred on 600 with standard error 60.' },
      { id: 'e-box', type: 'box', kind: 'example', title: 'Worked example', lines: ['Weekly pay has $\\mu = $ £600, $\\sigma = $ £300 and is right-skewed. Sample $n = 100$',
        'se $= 300/\\sqrt{100} = 30$; by the CLT $\\bar X \\approx N(600, 30^2)$',
        '$P(\\bar X > 650) = 1 - \\Phi(50/30) = 1 - \\Phi(1.67) \\approx 0.048$',
        'A single worker earning over £650 is common; a sample of 100 averaging over £650 is rare'] },

      { id: 'f-h', type: 'h', text: 'Sample proportions' },
      { id: 'f-1', type: 'p', lines: ['$\\hat p = X/n$ where $X \\sim B(n, p)$: a mean of 0/1 variables, so the CLT applies',
        '>$E(\\hat p) = p$, $\\operatorname{se}(\\hat p) = \\sqrt{p(1 - p)/n}$',
        'Poll of 1,000 with true support 40%: se $= \\sqrt{0.24/1000} \\approx 0.0155$',
        '>95% of such polls land within $1.96 \\times 1.55 \\approx 3$ points of 40%: the “margin of error ±3%” quoted for polls of 1,000',
        'The worst case is $p = 0.5$, which is why pollsters quote margins for it'] },

      { id: 'g-h', type: 'h', text: 'Other sampling distributions' },
      { id: 'g-1', type: 'p', lines: ['When $\\sigma$ is unknown and replaced by $s$, $\\dfrac{\\bar X - \\mu}{s/\\sqrt n}$ follows a <b>t distribution</b> with $n - 1$ degrees of freedom (normal population): fatter tails to allow for estimating $\\sigma$ (confidence intervals lesson)',
        'For normal data, $\\dfrac{(n - 1)s^2}{\\sigma^2}$ follows a <b>chi-squared</b> distribution with $n - 1$ degrees of freedom (chi-squared lesson)'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['A statistic varies from sample to sample: its sampling distribution',
        '$E(\\bar X) = \\mu$, $\\operatorname{se}(\\bar X) = \\sigma/\\sqrt n$',
        'CLT: $\\bar X$ approximately normal for large $n$, whatever the population',
        '$\\operatorname{se}(\\hat p) = \\sqrt{p(1-p)/n}$; bias does not shrink with $n$'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Use $\\sigma/\\sqrt n$, not $\\sigma$, when standardising a sample mean',
        'Say “by the central limit theorem” and why $n$ is large enough'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Weekly pay has mean £600 and standard deviation £300. For a random sample of 100 workers, find the standard error of the sample mean and $P(\\bar X > 650)$, stating the result you use.', scheme: 'A1 se = 30. B1 central limit theorem: X̄ approximately normal. M1 z = 50/30 = 1.67. A1 ≈ 0.048.' },
      { id: 'q2', marks: 6, tex: 'A poll of 1,000 voters is taken when true support is 40%. (a) Find the standard error of the sample proportion. (b) Find the probability that the poll shows 43% or more. (c) How large a sample would halve the standard error?', scheme: 'M1 √(0.4 × 0.6/1000). A1 0.0155. M1 z = 0.03/0.0155 = 1.94. A1 ≈ 0.026. M1 se ∝ 1/√n. A1 4,000.' },
      { id: 'q3', marks: 8, tex: 'Explain the difference between sampling error and bias. Using the 1936 Literary Digest poll or the recent fall in Labour Force Survey response rates, explain why a very large sample can still give a misleading estimate, and describe how stratified sampling could improve precision.', scheme: 'B1 sampling error: random, from which units happen to be drawn. B1 shrinks with n (se ∝ 1/√n). B1 bias: systematic difference between sample and population. B1 does not fall with n. B1 example: frame (car/phone owners) or non-response unrepresentative. B1 so the large sample estimates the wrong population precisely. B1 stratified: sample within groups in known proportions. B1 removes variation between strata from the error, more precise when groups differ.' },
      { id: 'q4', marks: 10, tex: 'Let $X_1, \\dots, X_n$ be independent with mean $\\mu$ and variance $\\sigma^2$. (a) Prove $E(\\bar X) = \\mu$ and $\\operatorname{Var}(\\bar X) = \\sigma^2/n$, stating where independence is used. (b) An insurer’s individual claims have mean £2,000 and standard deviation £8,000. Explain why the CLT may be poor for the average of 30 claims, and find the standard error for 10,000 claims. (c) Find the probability that the average of 10,000 claims exceeds £2,200, and explain what this means for the insurer.', scheme: 'M1 E(ΣXᵢ) = nμ. A1 E(X̄) = μ. M1 Var(ΣXᵢ) = nσ² using independence (no covariances). A1 divide by n². B1 claims very skewed (sd 4× mean): 30 is not enough for the CLT. A1 se = 8000/100 = 80. M1 z = 200/80 = 2.5. A1 ≈ 0.0062. B1 with many independent policies the average claim is very predictable. B1 so premiums slightly above £2,000 almost surely cover claims (if claims are independent).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
