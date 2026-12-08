/* Lesson: Joint distributions, covariance and correlation (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-joint',
    subject: 'warwick-stats',
    title: 'Joint distributions, covariance and correlation',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Joint, marginal and conditional probability (probability lessons)',
        'Expectation and variance rules (discrete random variables lesson)'] },

      { id: 'b-h', type: 'h', text: 'Two variables at once' },
      { id: 'b-1', type: 'p', lines: ['Economics is mostly about relationships: education and pay, interest rates and investment, two shares in one portfolio',
        'The <b>joint pmf</b> $p(x, y) = P(X = x, Y = y)$ gives every combination; the cells sum to 1',
        'Example: households by earners $X$ and cars $Y$'] },
      { id: 'b-tab', type: 'eq', tex: '\\begin{array}{c|ccc|c} & Y = 0 & Y = 1 & Y = 2 & p_X(x) \\\\ \\hline X = 1 & 0.20 & 0.25 & 0.05 & 0.5 \\\\ X = 2 & 0.05 & 0.25 & 0.20 & 0.5 \\\\ \\hline p_Y(y) & 0.25 & 0.50 & 0.25 & 1 \\end{array}' },
      { id: 'b-2', type: 'p', lines: ['<b>Marginal</b> distributions are the row and column totals: $p_X(x) = \\sum_y p(x, y)$',
        '<b>Conditional</b> distribution: $p(y \\mid x) = p(x, y)/p_X(x)$',
        '>one earner: $Y = 0, 1, 2$ with probabilities 0.4, 0.5, 0.1',
        '>two earners: 0.1, 0.5, 0.4',
        '<b>Independent</b> if $p(x, y) = p_X(x)p_Y(y)$ in every cell; here $0.20 \\neq 0.5 \\times 0.25$, so not independent',
        'For continuous variables the same with a joint density $f(x, y)$ and double integrals'] },

      { id: 'c-h', type: 'h', text: 'Conditional expectation' },
      { id: 'c-1', type: 'p', lines: ['$E(Y \\mid X = x) = \\sum_y y\\,p(y \\mid x)$: the average of $Y$ among units with that $x$',
        '>$E(Y \\mid X = 1) = 0.5 + 0.2 = 0.7$ cars; $E(Y \\mid X = 2) = 0.5 + 0.8 = 1.3$',
        '<b>Law of iterated expectations</b>: $E(Y) = E[E(Y \\mid X)] = 0.5(0.7) + 0.5(1.3) = 1$',
        '$E(Y \\mid X = x)$ as a function of $x$ is the <b>regression function</b>; the last lesson of the course estimates it with a straight line'] },

      { id: 'd-h', type: 'h', text: 'Covariance' },
      { id: 'd-eq', type: 'eq', tex: '\\operatorname{Cov}(X, Y) = E\\big[(X - \\mu_X)(Y - \\mu_Y)\\big] = E(XY) - \\mu_X\\mu_Y' },
      { id: 'd-1', type: 'p', lines: ['Positive when above-average $X$ tends to go with above-average $Y$ (both deviations the same sign); negative when they go opposite ways',
        'Example: $E(X) = 1.5$, $E(Y) = 1$',
        '>$E(XY) = 1(0.25 + 0.10) + 2(0.25 + 0.40) = 0.35 + 1.30 = 1.65$',
        '>$\\operatorname{Cov} = 1.65 - 1.5 = 0.15$: two-earner households tend to have more cars',
        'Its size depends on units (cars and earners, or £ and %), so it is hard to judge on its own',
        'Rules: $\\operatorname{Cov}(X, X) = \\operatorname{Var}(X)$; $\\operatorname{Cov}(a + bX, c + dY) = bd\\,\\operatorname{Cov}(X, Y)$'] },

      { id: 'e-h', type: 'h', text: 'Correlation' },
      { id: 'e-eq', type: 'eq', tex: '\\rho = \\operatorname{Corr}(X, Y) = \\dfrac{\\operatorname{Cov}(X, Y)}{\\sigma_X\\,\\sigma_Y}, \\qquad -1 \\leq \\rho \\leq 1' },
      { id: 'e-1', type: 'p', lines: ['Unit-free: covariance of the standardised variables',
        '>$\\operatorname{Var}(X) = 2.5 - 2.25 = 0.25$; $\\operatorname{Var}(Y) = 1.5 - 1 = 0.5$',
        '>$\\rho = 0.15/\\sqrt{0.25 \\times 0.5} \\approx 0.42$',
        '$\\rho = \\pm 1$ only if $Y = a + bX$ exactly; it measures <b>linear</b> association',
        'Independent ⇒ $\\rho = 0$, but not the other way round',
        '>$X = -1, 0, 1$ equally likely and $Y = X^2$: $E(XY) = E(X^3) = 0$, so $\\rho = 0$, yet $Y$ is fixed by $X$'] },

      { id: 'f-h', type: 'h', text: 'Variance of a sum' },
      { id: 'f-eq', type: 'eq', tex: '\\operatorname{Var}(aX + bY) = a^2\\operatorname{Var}(X) + b^2\\operatorname{Var}(Y) + 2ab\\,\\operatorname{Cov}(X, Y)' },
      { id: 'f-1', type: 'p', lines: ['Expand $[a(X - \\mu_X) + b(Y - \\mu_Y)]^2$ and take expectations',
        'Independence (or zero covariance) gives the earlier rule; positive covariance makes the sum riskier'] },

      { id: 'g-h', type: 'h', text: 'Portfolios and diversification' },
      { id: 'g-1', type: 'p', lines: ['Two shares with return sds 20% and 30%; half in each:',
        '>$\\operatorname{Var} = 0.25(0.04) + 0.25(0.09) + 2(0.25)\\rho(0.2)(0.3) = 0.0325 + 0.03\\rho$',
        '>$\\rho = 1$: sd 25%, just the average: no gain',
        '>$\\rho = 0$: sd 18.0%, below either share’s alone',
        '>$\\rho = -1$: sd 5%',
        'Risk falls whenever $\\rho < 1$; this is the basis of Markowitz portfolio theory (Nobel 1990)',
        'With many shares, variances of the individual parts wash out but covariances remain: the market-wide risk that cannot be diversified away is what investors are paid for (CAPM, finance module)',
        'In a crisis correlations tend to rise towards 1, so diversification fails just when it is needed'] },
      { id: 'g-fig', type: 'fig', plot: { w: 440, h: 260, x: [0, 1], y: [0, 0.32], stepX: 0.2, stepY: 0.1, gridX: 0.1, gridY: 0.05, xLabel: 'share in A', yLabel: 'sd', curves: [{ fn: function (w) { return Math.sqrt(w * w * 0.04 + (1 - w) * (1 - w) * 0.09 + 2 * w * (1 - w) * 0.06); }, color: 'muted' }, { fn: function (w) { return Math.sqrt(w * w * 0.04 + (1 - w) * (1 - w) * 0.09); }, color: 'green' }, { fn: function (w) { return Math.abs(0.2 * w - 0.3 * (1 - w)); }, color: 'navy', dash: true }], dots: [{ at: [0.692, 0.1664], color: 'green' }], labels: [{ at: [0.3, 0.27], text: 'ρ = 1', color: 'muted', pos: 'ne' }, { at: [0.692, 0.1664], text: 'minimum, ρ = 0', color: 'green', pos: 'n' }, { at: [0.15, 0.17], text: 'ρ = −1', color: 'navy', pos: 'w' }] }, alt: 'Portfolio standard deviation against the share invested in A (sd 20%) rather than B (sd 30%). With correlation 1 it is a straight line from 30% to 20%. With correlation 0 it curves down to a minimum of about 16.6% at 69% in A. With correlation −1 it falls to zero at 60% in A.' },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Joint → marginals (sums) → conditionals (divide by marginal)',
        '$E(Y) = E[E(Y \\mid X)]$',
        '$\\operatorname{Cov} = E(XY) - \\mu_X\\mu_Y$; $\\rho = \\operatorname{Cov}/(\\sigma_X\\sigma_Y)$, linear only',
        '$\\operatorname{Var}(aX + bY) = a^2\\sigma_X^2 + b^2\\sigma_Y^2 + 2ab\\,\\sigma_{XY}$: diversification'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Add marginal totals to the table first; every later step uses them',
        'Zero correlation does not mean independence: give a counter-example if asked'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Using the earners–cars table, find the conditional distribution of cars for two-earner households and $E(Y \\mid X = 2)$, and show that $X$ and $Y$ are not independent.', scheme: 'A1 0.1, 0.5, 0.4. A1 E = 1.3. M1 compare a cell with product of marginals. A1 0.20 ≠ 0.125 (or conditional differs from marginal).' },
      { id: 'q2', marks: 6, tex: 'For the same table find $\\operatorname{Cov}(X, Y)$ and $\\operatorname{Corr}(X, Y)$, and check the law of iterated expectations.', scheme: 'M1 E(XY) = 1.65. A1 Cov = 0.15. M1 Var(X) = 0.25, Var(Y) = 0.5. A1 ρ ≈ 0.42. M1 0.5(0.7) + 0.5(1.3). A1 = 1 = E(Y).' },
      { id: 'q3', marks: 8, tex: '$X$ takes the values $-1, 0, 1$ with equal probability and $Y = X^2$. (a) Show that $\\operatorname{Cov}(X, Y) = 0$. (b) Show that $X$ and $Y$ are not independent. (c) Explain what this shows about correlation, with an economic example where a strong relationship might show near-zero correlation.', scheme: 'M1 E(X) = 0. M1 E(XY) = E(X³) = 0. A1 Cov = 0. M1 P(X = 0, Y = 0) = 1/3. A1 ≠ P(X = 0)P(Y = 0) = 1/9. B1 correlation only measures linear association. B1 example: U-shaped relation, e.g. tax rate and revenue (Laffer), or age and income across all ages. B1 explanation of why linear correlation near zero.' },
      { id: 'q4', marks: 10, tex: 'Shares A and B have return standard deviations 20% and 30% and correlation $\\rho$. A fraction $w$ is invested in A. (a) Write the portfolio variance. (b) For $w = 0.5$ find the standard deviation when $\\rho = 1, 0, -1$. (c) For $\\rho = 0$ find the $w$ that minimises the variance and the minimum standard deviation. (d) Explain why diversification gives less protection in financial crises.', scheme: 'B1 w²(0.04) + (1 − w)²(0.09) + 2w(1 − w)ρ(0.06). A1 ρ = 1: 25%. A1 ρ = 0: 18.0%. A1 ρ = −1: 5%. M1 differentiate: 0.08w − 0.18(1 − w) = 0. A1 w = 9/13 ≈ 0.692. A1 sd ≈ 16.6%. B1 correlations between assets rise in crises. B1 so the covariance term grows and the risk reduction shrinks when losses are largest.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
