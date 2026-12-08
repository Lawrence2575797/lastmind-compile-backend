/* Lesson: Correlation and causation (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-correlation',
    subject: 'warwick-stats',
    title: 'Correlation and causation',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Covariance and correlation of random variables (joint distributions lesson)',
        'The $t$ test (testing lesson); scatter plots (first lesson)'] },

      { id: 'b-h', type: 'h', text: 'Sample covariance and correlation' },
      { id: 'b-1', type: 'p', lines: ['With $n$ pairs $(x_i, y_i)$, write $S_{xy} = \\sum (x_i - \\bar x)(y_i - \\bar y) = \\sum x_iy_i - n\\bar x\\bar y$, and $S_{xx}$, $S_{yy}$ likewise',
        'Sample covariance $S_{xy}/(n - 1)$; the <b>sample correlation coefficient</b>:'] },
      { id: 'b-eq', type: 'eq', tex: 'r = \\dfrac{S_{xy}}{\\sqrt{S_{xx}\\,S_{yy}}}, \\qquad -1 \\leq r \\leq 1' },
      { id: 'b-2', type: 'p', lines: ['Each product $(x_i - \\bar x)(y_i - \\bar y)$ is positive for points in the top-right or bottom-left quarter around $(\\bar x, \\bar y)$, negative in the other two',
        '$r$ has no units and does not change if either variable is rescaled (pounds to dollars, levels to percentages)'] },
      { id: 'b-box', type: 'box', kind: 'example', title: 'Advertising and sales', lines: ['Five months: advertising $x$ (£k) 1, 2, 3, 4, 5; sales $y$ (£10k) 3, 5, 4, 7, 6',
        '$\\bar x = 3$, $\\bar y = 5$; deviations $x$: −2, −1, 0, 1, 2; $y$: −2, 0, −1, 2, 1',
        '$S_{xy} = 4 + 0 + 0 + 2 + 2 = 8$; $S_{xx} = 10$; $S_{yy} = 10$',
        '$r = 8/\\sqrt{100} = 0.8$: a strong positive linear association'] },
      { id: 'b-fig', type: 'fig', plot: { w: 400, h: 280, x: [0, 6], y: [0, 8], stepX: 1, stepY: 1, gridX: 1, gridY: 1, xLabel: 'advertising (£k)', yLabel: 'sales', lines: [{ from: [3, 0], to: [3, 8], color: 'muted', dash: true }, { from: [0, 5], to: [6, 5], color: 'muted', dash: true }], dots: [{ at: [1, 3], color: 'green' }, { at: [2, 5], color: 'green' }, { at: [3, 4], color: 'green' }, { at: [4, 7], color: 'green' }, { at: [5, 6], color: 'green' }], labels: [{ at: [5.5, 7.4], text: '+ × +', color: 'green', pos: 'c' }, { at: [0.6, 1.2], text: '− × −', color: 'green', pos: 'c' }, { at: [0.6, 7.4], text: '− × +', color: 'red', pos: 'c' }, { at: [5.5, 1.2], text: '+ × −', color: 'red', pos: 'c' }] }, alt: 'Scatter of five points: (1,3), (2,5), (3,4), (4,7), (5,6), with dashed lines at the means x = 3 and y = 5. Most points lie in the top-right and bottom-left quarters, where the products of deviations are positive.' },

      { id: 'c-h', type: 'h', text: 'Reading r' },
      { id: 'c-1', type: 'p', lines: ['$r$ measures how close the points are to a straight line, not the slope: a steep and a shallow line can both have $r = 1$',
        'A strong curved relationship can have $r$ near 0 (the Laffer curve, a U-shape)',
        'One outlier can create or destroy a correlation: always look at the scatter plot',
        '>Anscombe’s quartet (1973): four data sets with the same means, variances and $r = 0.82$, and completely different pictures',
        '<b>Spearman’s rank correlation</b>: correlate the ranks instead of the values; robust to outliers and picks up any monotonic relationship'] },

      { id: 'd-h', type: 'h', text: 'Is it more than chance?' },
      { id: 'd-1', type: 'p', lines: ['$H_0: \\rho = 0$. If the data come from a bivariate normal population,'] },
      { id: 'd-eq', type: 'eq', tex: 't = \\dfrac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}} \\sim t_{n-2} \\text{ under } H_0' },
      { id: 'd-2', type: 'p', lines: ['Advertising: $t = \\dfrac{0.8\\sqrt 3}{0.6} = 2.31$; $t_{3,\\,0.025} = 3.18$: not significant at 5%',
        '>with only 5 points even $r = 0.8$ could easily arise by chance',
        'With $n = 1{,}000$, $r = 0.07$ is significant at 5%: significant but explains under 1% of the variation ($r^2$)'] },

      { id: 'e-h', type: 'h', text: 'Why correlation is not causation' },
      { id: 'e-1', type: 'p', lines: ['<b>Confounding</b>: a third variable drives both',
        '>ice cream sales and drownings both rise in summer; countries with more doctors per head have more deaths from cancer (both are richer and older)',
        '<b>Reverse causality</b>: $y$ causes $x$',
        '>firms that advertise more sell more, but firms with booming sales also have more to spend on advertising',
        '>countries with more police have more crime: cities with crime problems hire police',
        '<b>Selection</b>: who is in the sample depends on the outcome',
        '>graduates of selective universities earn more, partly because the universities select able students (Dale and Krueger, 2002, found little extra pay once applications were compared like with like)',
        '<b>Spurious trends</b>: any two variables that grow over time are correlated',
        '>UK GDP and the number of mobile phone users; Yule (1926) showed two unrelated random walks typically have large correlations: “nonsense correlations”',
        '>remedy: correlate growth rates or changes, not levels'] },

      { id: 'f-h', type: 'h', text: 'How economists get at causes' },
      { id: 'f-1', type: 'p', lines: ['<b>Randomised experiments</b>: assign $x$ at random so nothing else differs systematically (two-sample lesson)',
        '<b>Natural experiments</b>: chance or policy creates a near-random split',
        '>Card and Krueger (1994): New Jersey raised its minimum wage, neighbouring Pennsylvania did not; fast-food employment did not fall in New Jersey relative to Pennsylvania',
        '>comparing the <i>change</i> in the treated group with the change in a control group is <b>difference-in-differences</b>; it removes fixed differences between the states and common shocks to both',
        '>Card shared the 2021 Nobel Prize with Angrist and Imbens for these methods',
        '<b>Controlling</b> for confounders in a regression (next lesson, and second-year econometrics)'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$r = S_{xy}/\\sqrt{S_{xx}S_{yy}}$: linear association, unit-free, $|r| \\leq 1$',
        'Test $\\rho = 0$ with $t = r\\sqrt{n-2}/\\sqrt{1-r^2}$, $n - 2$ df',
        'Plot first: outliers and curves mislead $r$',
        'Confounding, reverse causality, selection and common trends break causal readings'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Lay out deviations in a table to compute $S_{xy}$, $S_{xx}$, $S_{yy}$',
        'When asked about causation, name the specific mechanism (which confounder, which direction) for that example'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'For the data $x$: 1, 2, 3, 4, 5 and $y$: 3, 5, 4, 7, 6, find $S_{xy}$, $S_{xx}$, $S_{yy}$ and $r$.', scheme: 'M1 means 3 and 5. A1 S_xy = 8. A1 S_xx = 10, S_yy = 10. A1 r = 0.8.' },
      { id: 'q2', marks: 6, tex: 'Using $r = 0.8$ from 5 observations, test at 5% whether the population correlation is zero. Find the smallest $n$ for which $r = 0.8$ would be significant, given $t_{4,\\,0.025} = 2.776$ and $t_{5,\\,0.025} = 2.571$, and comment.', scheme: 'B1 H₀: ρ = 0, H₁: ρ ≠ 0. M1 t = 0.8√3/0.6. A1 2.31 < 3.18: do not reject. M1 n = 6: t = 0.8 × 2/0.6 = 2.67 < 2.776. A1 n = 7: t = 0.8√5/0.6 = 2.98 > 2.571: significant. B1 small samples need very strong correlations to rule out chance.' },
      { id: 'q3', marks: 8, tex: 'Across UK local authorities, the number of police officers per head is positively correlated with the crime rate. (a) Explain two reasons this does not show that police cause crime. (b) Explain how a natural experiment could identify the effect of police on crime, using a concrete design. (c) Explain why correlating the levels of two time series that both trend upwards can be misleading, and what to do instead.', scheme: 'B1 reverse causality: areas with more crime hire more police. B1 confounding: urban areas have both more crime and more police. M1 need variation in police unrelated to crime. A1 e.g. extra police deployed after a terror alert in some boroughs (London 2005), compare crime there with other boroughs before and after. B1 difference-in-differences logic. B1 common trends create correlation without relation. B1 nonsense correlations (Yule). B1 use growth rates/first differences.' },
      { id: 'q4', marks: 10, tex: '(a) Show that $r$ is unchanged if $x$ is replaced by $a + bx$ with $b > 0$, and say what happens if $b < 0$. (b) Explain, with a sketch description, why a perfect U-shaped relationship can give $r = 0$. (c) Card and Krueger compared fast-food employment in New Jersey and Pennsylvania before and after New Jersey raised its minimum wage. Explain the difference-in-differences estimator and the assumption it relies on. (d) Explain why this design is more convincing than correlating minimum wages and employment across countries.', scheme: 'M1 deviations become b(xᵢ − x̄). M1 S_xy → bS_xy, S_xx → b²S_xx. A1 r unchanged (b/|b| = 1). A1 sign flips if b < 0. B1 symmetric U: positive and negative products cancel, linear measure misses it. B1 (change in NJ) − (change in PA). B1 removes fixed state differences and shocks common to both. B1 parallel trends: without the rise, NJ would have changed like PA. B1 countries differ in many confounding ways; minimum wages may respond to labour markets (reverse causality).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
