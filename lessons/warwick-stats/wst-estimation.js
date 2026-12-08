/* Lesson: Estimators and their properties (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-estimation',
    subject: 'warwick-stats',
    title: 'Estimators and their properties',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Sampling distributions and the standard error (previous lesson)',
        'Expectation and variance rules; logs and differentiation (Maths B)'] },

      { id: 'b-h', type: 'h', text: 'Estimator and estimate' },
      { id: 'b-1', type: 'p', lines: ['An <b>estimator</b> is a rule for turning a sample into a guess of a parameter, e.g. $\\hat\\mu = \\bar X$',
        'An <b>estimate</b> is the number the rule gives for the sample you actually have, e.g. £612',
        'There are many possible rules for the same parameter (mean, median, trimmed mean, the first observation…); we judge a rule by its sampling distribution, i.e. how it would do over many samples',
        'Write $\\hat\\theta$ for an estimator of a parameter $\\theta$'] },

      { id: 'c-h', type: 'h', text: 'Unbiasedness' },
      { id: 'c-1', type: 'p', lines: ['$\\hat\\theta$ is <b>unbiased</b> if $E(\\hat\\theta) = \\theta$: right on average; <b>bias</b> $= E(\\hat\\theta) - \\theta$',
        '$\\bar X$ is unbiased for $\\mu$; $\\hat p$ is unbiased for $p$',
        'The sample variance with $n - 1$ is unbiased for $\\sigma^2$:'] },
      { id: 'c-box', type: 'box', kind: 'example', title: 'Proof that $E(s^2) = \\sigma^2$', lines: ['$\\sum (X_i - \\bar X)^2 = \\sum X_i^2 - n\\bar X^2$',
        '$E(X_i^2) = \\operatorname{Var}(X_i) + \\mu^2 = \\sigma^2 + \\mu^2$',
        '$E(\\bar X^2) = \\operatorname{Var}(\\bar X) + \\mu^2 = \\sigma^2/n + \\mu^2$',
        'So $E\\left[\\sum (X_i - \\bar X)^2\\right] = n(\\sigma^2 + \\mu^2) - n(\\sigma^2/n + \\mu^2) = (n - 1)\\sigma^2$',
        'Dividing by $n - 1$ gives exactly $\\sigma^2$; dividing by $n$ is biased downwards by the factor $(n-1)/n$'] },
      { id: 'c-2', type: 'p', lines: ['Unbiasedness alone is weak: $X_1$ (just the first observation) is unbiased for $\\mu$ but ignores the rest of the data',
        'Unbiasedness does not survive nonlinear functions: $s$ is a biased estimator of $\\sigma$ even though $s^2$ is unbiased for $\\sigma^2$ ($E\\sqrt{\\cdot} \\neq \\sqrt{E\\,\\cdot}$)'] },

      { id: 'd-h', type: 'h', text: 'Efficiency' },
      { id: 'd-1', type: 'p', lines: ['Among unbiased estimators, prefer the one with the smaller variance: it is more <b>efficient</b>',
        '>$\\operatorname{Var}(\\bar X) = \\sigma^2/n$ against $\\operatorname{Var}(X_1) = \\sigma^2$',
        '>for normal data the sample median has variance about $\\dfrac{\\pi}{2}\\dfrac{\\sigma^2}{n} \\approx 1.57\\,\\sigma^2/n$: the mean needs only 64% as many observations for the same precision',
        '>for fat-tailed data the median can beat the mean: efficiency depends on the population',
        'Relative efficiency of $\\hat\\theta_1$ to $\\hat\\theta_2$: $\\operatorname{Var}(\\hat\\theta_2)/\\operatorname{Var}(\\hat\\theta_1)$',
        'Among <i>linear</i> unbiased estimators of $\\mu$ (weighted sums $\\sum w_i X_i$ with $\\sum w_i = 1$), equal weights give the smallest variance: $\\bar X$ is <b>BLUE</b>, best linear unbiased (the same idea gives the Gauss–Markov theorem for regression)'] },

      { id: 'e-h', type: 'h', text: 'Mean squared error: trading bias for variance' },
      { id: 'e-eq', type: 'eq', tex: '\\operatorname{MSE}(\\hat\\theta) = E\\big[(\\hat\\theta - \\theta)^2\\big] = \\operatorname{Var}(\\hat\\theta) + \\operatorname{bias}(\\hat\\theta)^2' },
      { id: 'e-1', type: 'p', lines: ['Proof: add and subtract $E(\\hat\\theta)$ inside the square; the cross term has expectation 0',
        'A slightly biased estimator with much lower variance can be closer to the truth on average',
        '>for normal data, dividing $\\sum (X_i - \\bar X)^2$ by $n + 1$ gives a smaller MSE for $\\sigma^2$ than dividing by $n - 1$',
        '>forecasters “shrink” noisy estimates towards a sensible central value for the same reason'] },

      { id: 'f-h', type: 'h', text: 'Consistency' },
      { id: 'f-1', type: 'p', lines: ['<b>Consistent</b>: $\\hat\\theta$ gets arbitrarily close to $\\theta$ with probability tending to 1 as $n \\to \\infty$',
        'Sufficient: bias and variance both tend to 0 (so MSE → 0)',
        '>$\\bar X$: unbiased, variance $\\sigma^2/n \\to 0$: consistent (the <b>law of large numbers</b>)',
        '>$X_1$: unbiased but variance stays $\\sigma^2$: not consistent',
        '>$s^2$ with divisor $n$: biased, but bias $-\\sigma^2/n \\to 0$: still consistent',
        'In econometrics consistency is often the minimum requirement: an estimator that does not settle on the truth even with endless data is useless'] },

      { id: 'g-h', type: 'h', text: 'Where estimators come from' },
      { id: 'g-1', type: 'p', lines: ['<b>Method of moments</b>: set sample moments equal to population ones and solve',
        '>Poisson: $E(X) = \\lambda$, so $\\hat\\lambda = \\bar X$',
        '>uniform on $[0, \\theta]$: $E(X) = \\theta/2$, so $\\hat\\theta = 2\\bar X$',
        '<b>Maximum likelihood</b>: choose the parameter that makes the observed sample most probable',
        '>$n$ Bernoulli trials with $k$ successes: likelihood $L(p) = p^k(1-p)^{n-k}$',
        '>log-likelihood $k\\ln p + (n - k)\\ln(1 - p)$; set the derivative $\\dfrac{k}{p} - \\dfrac{n - k}{1 - p} = 0$: $\\hat p = k/n$',
        '>maximum likelihood estimators are consistent and, in large samples, as efficient as possible; they underlie most of applied econometrics'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Unbiased: $E(\\hat\\theta) = \\theta$; $s^2$ with $n - 1$ is unbiased',
        'Efficient: smaller variance among unbiased; $\\bar X$ is BLUE',
        'MSE = variance + bias²',
        'Consistent: bias and variance → 0; method of moments and maximum likelihood give estimators'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['To show unbiasedness, take expectations step by step using linearity',
        'When comparing estimators, compute both bias and variance, then say which you prefer and why'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'From a random sample $X_1, X_2, X_3$ with mean $\\mu$ and variance $\\sigma^2$, compare $\\hat\\mu_1 = \\bar X$ and $\\hat\\mu_2 = \\tfrac12 X_1 + \\tfrac14 X_2 + \\tfrac14 X_3$: show both are unbiased and find which is more efficient.', scheme: 'B1 both weights sum to 1: unbiased. A1 Var(μ̂₁) = σ²/3. A1 Var(μ̂₂) = (1/4 + 1/16 + 1/16)σ² = 3σ²/8. B1 X̄ more efficient (1/3 < 3/8).' },
      { id: 'q2', marks: 6, tex: 'Prove that $s^2 = \\dfrac{1}{n-1}\\sum (X_i - \\bar X)^2$ is an unbiased estimator of $\\sigma^2$, and find the bias of the estimator that divides by $n$.', scheme: 'M1 Σ(Xᵢ − X̄)² = ΣXᵢ² − nX̄². M1 E(Xᵢ²) = σ² + μ². M1 E(X̄²) = σ²/n + μ². A1 expectation (n − 1)σ². A1 unbiased. A1 bias of /n version −σ²/n.' },
      { id: 'q3', marks: 8, tex: 'Explain the terms unbiased, efficient and consistent. For each of $\\bar X$, $X_1$ and $\\tfrac{1}{n}\\sum (X_i - \\bar X)^2$ (as an estimator of $\\sigma^2$), say which properties it has, with reasons.', scheme: 'B1 unbiased definition. B1 efficient definition. B1 consistent definition. B1 X̄ unbiased, variance σ²/n. B1 X̄ consistent (variance → 0). B1 X₁ unbiased, not consistent: variance stays σ². B1 /n estimator biased. B1 but consistent: bias and variance → 0.' },
      { id: 'q4', marks: 10, tex: '(a) Prove that $\\operatorname{MSE}(\\hat\\theta) = \\operatorname{Var}(\\hat\\theta) + \\operatorname{bias}(\\hat\\theta)^2$. (b) In a sample of 200 firms, 46 report hiring difficulties. Write the likelihood for the proportion $p$, and show that the maximum likelihood estimate is $\\hat p = 0.23$. (c) Find its estimated standard error. (d) A colleague suggests using $\\tilde p = (k + 1)/(n + 2)$ instead. Find its bias in terms of $p$ and $n$ and explain when it might be preferred.', scheme: 'M1 θ̂ − θ = (θ̂ − Eθ̂) + (Eθ̂ − θ). M1 expand; cross term expectation 0. A1 result. B1 L(p) = p⁴⁶(1 − p)¹⁵⁴. M1 log and differentiate: 46/p − 154/(1 − p) = 0. A1 p̂ = 0.23. A1 se ≈ √(0.23 × 0.77/200) ≈ 0.0298. M1 E(p̃) = (np + 1)/(n + 2). A1 bias (1 − 2p)/(n + 2). B1 preferred in small samples or when k = 0 or n (avoids estimates of exactly 0 or 1), lower variance can give lower MSE.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
