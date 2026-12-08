/* Lesson: Simple linear regression (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-regression',
    subject: 'warwick-stats',
    title: 'Simple linear regression',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['$S_{xy}$, $S_{xx}$ and correlation (previous lesson)',
        'Conditional expectation $E(Y \\mid X)$ (joint distributions lesson)',
        'Partial derivatives and minimisation (Maths B); estimators, standard errors and $t$ tests'] },

      { id: 'b-h', type: 'h', text: 'The model' },
      { id: 'b-1', type: 'p', lines: ['Correlation says how tightly two variables move together; regression says <b>by how much</b> $y$ changes with $x$, and predicts $y$ from $x$',
        'Population model:'] },
      { id: 'b-eq', type: 'eq', tex: 'Y_i = \\alpha + \\beta X_i + u_i, \\qquad E(u_i \\mid X_i) = 0' },
      { id: 'b-2', type: 'p', lines: ['$\\alpha + \\beta x$ is the regression function $E(Y \\mid X = x)$; $\\beta$ is the change in the expected $Y$ for a one-unit rise in $X$',
        '$u$, the <b>error</b>, collects everything else that affects $Y$',
        '$E(u \\mid X) = 0$ says those other things are unrelated to $X$ on average; if it holds, $\\beta$ has a causal reading; if not (omitted confounders), it does not'] },

      { id: 'c-h', type: 'h', text: 'Ordinary least squares' },
      { id: 'c-1', type: 'p', lines: ['Choose the line $\\hat y = a + bx$ that makes the sum of squared <b>residuals</b> $e_i = y_i - a - bx_i$ as small as possible',
        '>squares: big misses count more, signs cannot cancel, and the calculus is simple',
        'Minimise $S(a, b) = \\sum (y_i - a - bx_i)^2$:',
        '>$\\partial S/\\partial a = -2\\sum (y_i - a - bx_i) = 0$ ⇒ $\\bar y = a + b\\bar x$: the line passes through the means',
        '>$\\partial S/\\partial b = -2\\sum x_i(y_i - a - bx_i) = 0$; substitute $a$ and simplify:'] },
      { id: 'c-eq', type: 'eq', tex: 'b = \\dfrac{S_{xy}}{S_{xx}}, \\qquad a = \\bar y - b\\,\\bar x' },
      { id: 'c-2', type: 'p', lines: ['The two conditions mean the residuals sum to 0 and are uncorrelated with $x$: OLS uses up all the linear information in $x$',
        'Note $b = r\\sqrt{S_{yy}/S_{xx}}$: same sign as $r$, but scaled into the units of $y$ per unit of $x$'] },
      { id: 'c-box', type: 'box', kind: 'example', title: 'Advertising and sales again', lines: ['$S_{xy} = 8$, $S_{xx} = 10$, $\\bar x = 3$, $\\bar y = 5$',
        '$b = 0.8$, $a = 5 - 2.4 = 2.6$: $\\hat y = 2.6 + 0.8x$',
        'Each extra £1k of advertising goes with 0.8 more units of sales (£8k), on average in this sample',
        'Fitted values 3.4, 4.2, 5.0, 5.8, 6.6; residuals −0.4, 0.8, −1.0, 1.2, −0.6 (sum 0)'] },
      { id: 'c-fig', type: 'fig', plot: { w: 420, h: 280, x: [0, 6], y: [0, 8], stepX: 1, stepY: 1, gridX: 1, gridY: 1, xLabel: 'advertising (£k)', yLabel: 'sales', polylines: [{ pts: [[0, 2.6], [6, 7.4]], color: 'navy' }], lines: [{ from: [1, 3], to: [1, 3.4], color: 'red', width: 2 }, { from: [2, 5], to: [2, 4.2], color: 'red', width: 2 }, { from: [3, 4], to: [3, 5], color: 'red', width: 2 }, { from: [4, 7], to: [4, 5.8], color: 'red', width: 2 }, { from: [5, 6], to: [5, 6.6], color: 'red', width: 2 }], dots: [{ at: [1, 3], color: 'green' }, { at: [2, 5], color: 'green' }, { at: [3, 4], color: 'green' }, { at: [4, 7], color: 'green' }, { at: [5, 6], color: 'green' }], labels: [{ at: [5.6, 7.1], text: 'ŷ = 2.6 + 0.8x', color: 'navy', pos: 'nw' }, { at: [3, 4.4], text: 'residual', color: 'red', pos: 'e' }] }, alt: 'The five points with the fitted line ŷ = 2.6 + 0.8x. Short vertical red segments join each point to the line: these residuals are what least squares makes as small as possible in total (squared).' },

      { id: 'd-h', type: 'h', text: 'How well does the line fit?' },
      { id: 'd-1', type: 'p', lines: ['Split the variation in $y$: $\\underbrace{\\sum (y_i - \\bar y)^2}_{\\text{SST}} = \\underbrace{\\sum (\\hat y_i - \\bar y)^2}_{\\text{explained}} + \\underbrace{\\sum e_i^2}_{\\text{SSE}}$',
        '$R^2 = 1 - \\text{SSE}/\\text{SST}$: the share of the variation in $y$ explained by $x$; in simple regression $R^2 = r^2$',
        '>example: SSE $= 0.16 + 0.64 + 1 + 1.44 + 0.36 = 3.6$, SST $= 10$, $R^2 = 0.64 = 0.8^2$',
        'A low $R^2$ does not make $b$ wrong (wages depend on many things, so education alone has $R^2$ around 0.1–0.2 yet a well-measured effect); a high $R^2$ does not make it causal (two trending series)'] },

      { id: 'e-h', type: 'h', text: 'Inference on the slope' },
      { id: 'e-1', type: 'p', lines: ['Further assumptions: errors have constant variance $\\sigma^2$ (<b>homoskedasticity</b>) and are independent; for small samples, normal',
        'Estimate $\\sigma^2$ by $s^2 = \\dfrac{\\text{SSE}}{n - 2}$ (two parameters estimated, so two degrees of freedom lost)',
        '$\\operatorname{se}(b) = \\dfrac{s}{\\sqrt{S_{xx}}}$: more spread in $x$ gives a more precise slope',
        'Test $H_0: \\beta = 0$ with $t = b/\\operatorname{se}(b) \\sim t_{n-2}$',
        '>example: $s^2 = 3.6/3 = 1.2$, se$(b) = \\sqrt{1.2/10} = 0.346$, $t = 2.31$: the same as the correlation test, and not significant with 3 df',
        '>95% CI for $\\beta$: $0.8 \\pm 3.182 \\times 0.346 = 0.8 \\pm 1.10$',
        '<b>Gauss–Markov theorem</b>: under these assumptions OLS is BLUE, the best linear unbiased estimator of $\\alpha$ and $\\beta$'] },

      { id: 'f-h', type: 'h', text: 'Prediction' },
      { id: 'f-1', type: 'p', lines: ['At $x_0 = 4$: $\\hat y = 2.6 + 3.2 = 5.8$',
        'Predictions far outside the observed $x$ range (<b>extrapolation</b>) assume the line keeps going: £50k of advertising would not bring 40 units',
        'Predicting a single new month is less precise than estimating the average at $x_0$: it adds the error $u$ itself'] },

      { id: 'g-h', type: 'h', text: 'Logs and elasticities' },
      { id: 'g-1', type: 'p', lines: ['$\\ln y = \\alpha + \\beta \\ln x$: $\\beta$ is an <b>elasticity</b> (a 1% rise in $x$ goes with a $\\beta$% change in $y$)',
        '>estimating demand elasticities from price and quantity data',
        '$\\ln y = \\alpha + \\beta x$: $100\\beta$ is roughly the % change in $y$ per unit of $x$',
        '>the Mincer wage equation: $\\ln(\\text{wage})$ on years of schooling gives about 0.08–0.10, i.e. 8–10% more pay per year of education',
        'Okun’s law: regress the change in unemployment on GDP growth; for the UK the slope is roughly −0.3 to −0.4, so growth 1 point above trend lowers unemployment by about a third of a point'] },

      { id: 'h-h', type: 'h', text: 'When the slope misleads' },
      { id: 'h-1', type: 'p', lines: ['<b>Omitted variable bias</b>: if something in $u$ affects $y$ and is correlated with $x$, $b$ picks up its effect',
        '>schooling and pay: ability raises both, so $b$ overstates the return to education',
        '>the bias has the sign of (effect of the omitted variable on $y$) × (its correlation with $x$)',
        'Reverse causality and measurement error in $x$ also break $E(u \\mid X) = 0$',
        'Remedies, from second-year econometrics: multiple regression (add the confounders), instrumental variables, panel data and the experimental designs of the last lesson'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$Y = \\alpha + \\beta X + u$; OLS: $b = S_{xy}/S_{xx}$, $a = \\bar y - b\\bar x$',
        'Residuals sum to 0; line passes through the means',
        '$R^2 = 1 - $ SSE/SST $= r^2$; se$(b) = s/\\sqrt{S_{xx}}$, $s^2 = $ SSE$/(n-2)$, $t_{n-2}$',
        'Causal reading needs $E(u \\mid X) = 0$; omitted variables bias $b$'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Interpret the slope in the units of the question (“each extra £1k of advertising…”)',
        'Discuss whether $E(u \\mid X) = 0$ is plausible: name a specific omitted variable and the direction of bias'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'For $x$: 1, 2, 3, 4, 5 and $y$: 3, 5, 4, 7, 6, find the least squares line and interpret the slope.', scheme: 'M1 b = S_xy/S_xx = 8/10. A1 b = 0.8. A1 a = 5 − 2.4 = 2.6. B1 each extra unit of x goes with 0.8 more units of y on average.' },
      { id: 'q2', marks: 6, tex: 'For the regression in Q1, find the residuals, SSE, $R^2$, se$(b)$, and test $H_0: \\beta = 0$ at 5%.', scheme: 'A1 residuals −0.4, 0.8, −1.0, 1.2, −0.6. A1 SSE 3.6. A1 R² = 0.64. M1 s² = 3.6/3 = 1.2, se = √(1.2/10). A1 0.346. A1 t = 2.31 < 3.182: do not reject.' },
      { id: 'q3', marks: 8, tex: 'Derive the OLS estimators $a$ and $b$ by minimising $\\sum (y_i - a - bx_i)^2$, and show that the residuals sum to zero and the fitted line passes through $(\\bar x, \\bar y)$.', scheme: 'M1 differentiate with respect to a. A1 Σ(yᵢ − a − bxᵢ) = 0. A1 residuals sum to 0 and ȳ = a + bx̄. M1 differentiate with respect to b. A1 Σxᵢ(yᵢ − a − bxᵢ) = 0. M1 substitute a = ȳ − bx̄. A1 Σxᵢ(yᵢ − ȳ) = bΣxᵢ(xᵢ − x̄). A1 b = S_xy/S_xx.' },
      { id: 'q4', marks: 10, tex: 'A regression of log hourly wages on years of schooling for 5,000 UK workers gives $\\widehat{\\ln w} = 1.20 + 0.095\\,S$, with se$(b) = 0.004$ and $R^2 = 0.15$. (a) Interpret the slope. (b) Test whether the return to schooling is zero and find a 95% confidence interval. (c) A student argues that $R^2 = 0.15$ shows schooling barely matters. Evaluate this. (d) Explain why ability may bias the estimate, giving the direction. (e) Suggest one way to estimate the causal return to schooling.', scheme: 'B1 one more year of schooling goes with about 9.5% higher hourly pay. M1 t = 0.095/0.004. A1 23.75: reject strongly. A1 CI 0.095 ± 1.96 × 0.004 = [0.087, 0.103]. B1 R² measures share of wage variation explained, not the size of the effect. B1 many other factors affect wages; slope can be large and precise with low R². B1 ability raises wages and is positively correlated with schooling. B1 omitted: upward bias. B1 e.g. a natural experiment such as a change in the school-leaving age (1972 raising to 16) or twins/siblings comparison. B1 explanation of why it removes the ability bias.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
