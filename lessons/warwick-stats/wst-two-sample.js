/* Lesson: Comparing two groups (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-two-sample',
    subject: 'warwick-stats',
    title: 'Comparing two groups',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['One-sample tests and confidence intervals (previous lessons)',
        '$\\operatorname{Var}(X - Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)$ for independent $X$, $Y$ (joint distributions lesson)'] },

      { id: 'b-h', type: 'h', text: 'The questions economists ask are comparisons' },
      { id: 'b-1', type: 'p', lines: ['Do men and women in the same job earn the same? Did people on a training scheme find work faster than those not on it? Did productivity rise after a four-day week?',
        'The parameter is a <b>difference</b>: $\\mu_1 - \\mu_2$ or $p_1 - p_2$',
        'Same pattern as before: estimate − null value, divided by its standard error',
        'First decide whether the samples are <b>independent</b> (different people) or <b>paired</b> (the same people measured twice, or matched pairs)'] },

      { id: 'c-h', type: 'h', text: 'Independent samples, large n' },
      { id: 'c-1', type: 'p', lines: ['$\\bar X_1 - \\bar X_2$ has mean $\\mu_1 - \\mu_2$ and, since the samples are independent, variance $\\dfrac{\\sigma_1^2}{n_1} + \\dfrac{\\sigma_2^2}{n_2}$'] },
      { id: 'c-eq', type: 'eq', tex: 'z = \\dfrac{(\\bar x_1 - \\bar x_2) - 0}{\\sqrt{\\dfrac{s_1^2}{n_1} + \\dfrac{s_2^2}{n_2}}} \\overset{\\text{approx}}{\\sim} N(0, 1) \\text{ under } H_0: \\mu_1 = \\mu_2' },
      { id: 'c-box', type: 'box', kind: 'example', title: 'An hourly pay gap', lines: ['Random samples in one occupation: men $n_1 = 120$, $\\bar x_1 = $ £18.40, $s_1 = 6.2$; women $n_2 = 100$, $\\bar x_2 = $ £16.10, $s_2 = 5.4$',
        'se $= \\sqrt{38.44/120 + 29.16/100} = \\sqrt{0.612} = 0.782$',
        '$z = 2.30/0.782 = 2.94$; two-sided p-value ≈ 0.003: reject equal means at 1%',
        '95% CI for the gap: $2.30 \\pm 1.96(0.782) = $ £0.77 to £3.83',
        'What it does not show: why. Differences in hours, experience or seniority within the occupation could explain part of it; regression (last lesson) compares like with like'] },

      { id: 'd-h', type: 'h', text: 'Small samples: the pooled t test' },
      { id: 'd-1', type: 'p', lines: ['If both populations are normal with a <b>common</b> variance, pool the two estimates:',
        '>$s_p^2 = \\dfrac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$',
        '>$t = \\dfrac{\\bar x_1 - \\bar x_2}{s_p\\sqrt{1/n_1 + 1/n_2}} \\sim t_{n_1 + n_2 - 2}$',
        'Example: 10 stores with a new layout average weekly sales 52 (£k), $s = 6$; 12 without average 47, $s = 5$',
        '>$s_p^2 = (9 \\times 36 + 11 \\times 25)/20 = 29.95$, $s_p = 5.47$',
        '>$t = 5/(5.47\\sqrt{0.1 + 0.0833}) = 5/2.343 = 2.13$; $t_{20,\\,0.025} = 2.086$: just significant at 5% (two-sided)',
        'If the variances look very different, use the unpooled standard error with Welch’s adjusted degrees of freedom'] },

      { id: 'e-h', type: 'h', text: 'Paired samples' },
      { id: 'e-1', type: 'p', lines: ['Same units before and after: work with the differences $d_i = x_{\\text{after}} - x_{\\text{before}}$ and run a one-sample test on them',
        '>$t = \\dfrac{\\bar d}{s_d/\\sqrt n} \\sim t_{n-1}$',
        'Output per hour of 8 workers before and after training; differences 3, 1, 4, −1, 2, 5, 0, 2',
        '>$\\bar d = 2$, $s_d = 2$, se $= 2/\\sqrt 8 = 0.707$, $t = 2.83 > t_{7,\\,0.025} = 2.365$: reject “no change”',
        'Pairing removes the large differences <i>between</i> workers (some are just faster), leaving only the change within each: far more power than treating the two columns as independent samples',
        'But a before–after change may come from anything else that changed at the same time (new machines, a seasonal rush): a control group is better still'] },

      { id: 'f-h', type: 'h', text: 'Two proportions' },
      { id: 'f-1', type: 'p', lines: ['Under $H_0: p_1 = p_2$, both samples estimate the same $p$: pool them, $\\hat p = \\dfrac{x_1 + x_2}{n_1 + n_2}$',
        '>$z = \\dfrac{\\hat p_1 - \\hat p_2}{\\sqrt{\\hat p(1 - \\hat p)(1/n_1 + 1/n_2)}}$',
        'Job-search scheme, randomly assigned: 84 of 200 on the scheme found work within six months (42%), 66 of 200 in the control group (33%)',
        '>pooled $\\hat p = 150/400 = 0.375$; se $= \\sqrt{0.375 \\times 0.625 \\times 0.01} = 0.0484$',
        '>$z = 0.09/0.0484 = 1.86$: two-sided p ≈ 0.063; one-sided (scheme can only help) p ≈ 0.031',
        'For a confidence interval use the unpooled se $\\sqrt{\\hat p_1(1 - \\hat p_1)/n_1 + \\hat p_2(1 - \\hat p_2)/n_2} \\approx 0.048$: 9 ± 9.4 points'] },

      { id: 'g-h', type: 'h', text: 'Why random assignment matters' },
      { id: 'g-1', type: 'p', lines: ['With random assignment, the only systematic difference between the groups is the scheme, so a significant difference is evidence the scheme <b>caused</b> it',
        'If people chose to join, the keenest job-seekers may have joined: the difference mixes the scheme’s effect with <b>selection</b>',
        'This is the logic of randomised controlled trials, now used widely in development economics (Banerjee, Duflo and Kremer, Nobel 2019)'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Independent: se $= \\sqrt{s_1^2/n_1 + s_2^2/n_2}$; small normal samples with equal variance: pooled $t$, $n_1 + n_2 - 2$ df',
        'Paired: test the differences, $t_{n-1}$',
        'Proportions: pooled $\\hat p$ for the test, unpooled for the interval',
        'Random assignment turns a difference into a causal effect'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Say whether samples are independent or paired, and why',
        'State the assumptions: normality or large samples, equal variances if pooling'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Men’s hourly pay in a sample of 120 averages £18.40 ($s = 6.2$); women’s in a sample of 100 averages £16.10 ($s = 5.4$). Find a 95% confidence interval for the difference in means.', scheme: 'M1 se = √(6.2²/120 + 5.4²/100). A1 0.782. M1 2.30 ± 1.96 × 0.782. A1 [0.77, 3.83].' },
      { id: 'q2', marks: 6, tex: 'Eight workers’ output per hour changes by 3, 1, 4, −1, 2, 5, 0, 2 after training. Test at 5% whether training changes output, and explain why a paired test is more appropriate than a two-sample test here.', scheme: 'B1 H₀: μ_d = 0. A1 d̄ = 2, s_d = 2. M1 t = 2/(2/√8). A1 2.83 > 2.365: reject. B1 same workers measured twice: samples not independent. B1 pairing removes between-worker variation: more power.' },
      { id: 'q3', marks: 8, tex: 'In a randomised trial, 84 of 200 job-seekers given a new scheme and 66 of 200 in a control group found work within six months. (a) Test at 5% whether the scheme increases the proportion finding work. (b) Find a 95% confidence interval for the difference. (c) Explain why random assignment allows a causal conclusion that a comparison of volunteers and non-volunteers would not.', scheme: 'B1 H₀: p₁ = p₂, H₁: p₁ > p₂. M1 pooled p̂ = 0.375, se = 0.0484. A1 z = 1.86. A1 one-sided p ≈ 0.031 < 0.05: reject. M1 unpooled se ≈ 0.048. A1 0.09 ± 0.094: [−0.004, 0.184]. B1 random assignment makes groups alike on average in everything else. B1 volunteers differ (motivation): selection bias.' },
      { id: 'q4', marks: 10, tex: '10 stores with a new layout have mean weekly sales £52k ($s = 6$); 12 without it have mean £47k ($s = 5$). (a) Carry out a pooled $t$ test at 5% (two-sided), stating the assumptions. (b) Explain why the result might differ if the test were one-sided. (c) The firm chose which stores got the new layout, picking those with the most enthusiastic managers. Explain why the test cannot show that the layout raised sales, and design a better study. (d) Explain how a paired design could be used instead.', scheme: 'B1 normal populations, equal variances, independent random samples. M1 s_p² = 29.95. M1 se = 5.47√(1/10 + 1/12) = 2.343. A1 t = 2.13 > 2.086: reject at 5%. B1 one-sided critical value 1.725: easier to reject, but only if direction decided in advance. B1 selection: enthusiastic managers raise sales anyway. B1 confounded with the layout. B1 randomly assign stores to the new layout. B1 paired: compare each store’s sales before and after (or match similar stores in pairs and randomise within pairs).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
