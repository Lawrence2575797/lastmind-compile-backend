/* Lesson: Exponentials, logarithms and growth (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-exp-log',
    subject: 'warwick-maths',
    title: 'Exponentials, logarithms and growth',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Index laws, including fractional and negative powers (algebra lesson)',
        'Functions and inverses: an inverse undoes a function and reflects its graph in $y = x$ (functions lesson)'] },

      { id: 'b-h', type: 'h', text: 'Exponential functions' },
      { id: 'b-1', type: 'p', lines: ['$f(x) = a^x$ with base $a > 0$: the variable is in the <b>power</b>',
        '>compare $x^2$ (power function) with $2^x$ (exponential): the exponential eventually beats every power',
        'Properties for $a > 1$: always positive; increasing; $a^0 = 1$; $a^x \\to 0$ as $x \\to -\\infty$ (horizontal asymptote)',
        'For $0 < a < 1$ it decreases: decay',
        'Growth at a constant rate is exponential: $Y_t = Y_0(1 + g)^t$'] },

      { id: 'c-h', type: 'h', text: 'Where e comes from: compounding' },
      { id: 'c-1', type: 'p', lines: ['£1,000 at 5% a year interest',
        '>paid once a year: $1000 \\times 1.05 = 1050$',
        '>paid monthly at $5/12\\%$: $1000\\left(1 + \\tfrac{0.05}{12}\\right)^{12} \\approx 1051.16$',
        '>paid $n$ times: $1000\\left(1 + \\tfrac{0.05}{n}\\right)^{n}$',
        '>as $n \\to \\infty$ (continuous compounding): $1000e^{0.05} \\approx 1051.27$',
        'The number $e = \\lim_{n \\to \\infty}\\left(1 + \\tfrac{1}{n}\\right)^n \\approx 2.71828$',
        'So $r$ compounded continuously for $t$ years multiplies money by $e^{rt}$',
        'This is why lenders quote an <b>APR</b> or AER: the effective annual rate once compounding is included; a credit card charging 2% a month costs $1.02^{12} - 1 \\approx 26.8\\%$ a year, not 24%'] },

      { id: 'd-h', type: 'h', text: 'Logarithms' },
      { id: 'd-1', type: 'p', lines: ['$\\log_a y$ is the power you raise $a$ to in order to get $y$: $\\log_a y = x \\iff a^x = y$',
        'The <b>natural log</b> $\\ln y = \\log_e y$ is the inverse of $e^x$: $\\ln(e^x) = x$, $e^{\\ln y} = y$',
        'Domain $y > 0$: you cannot take the log of zero or a negative number'] },
      { id: 'd-eq', type: 'eq', tex: '\\begin{array}{l} \\ln(xy) = \\ln x + \\ln y \\\\[4pt] \\ln\\!\\left(\\dfrac{x}{y}\\right) = \\ln x - \\ln y \\\\[4pt] \\ln(x^k) = k\\ln x \\\\[4pt] \\ln 1 = 0, \\quad \\ln e = 1 \\end{array}' },
      { id: 'd-2', type: 'p', lines: ['Each comes from an index law: if $x = e^p$ and $y = e^q$, then $xy = e^{p + q}$, so $\\ln(xy) = p + q$',
        'Logs turn multiplication into addition and powers into multiplication: the reason economists use them so much',
        'Change of base: $\\log_a y = \\dfrac{\\ln y}{\\ln a}$'] },
      { id: 'd-fig', type: 'fig', plot: { w: 380, h: 340, x: [-3, 5], y: [-3, 5], stepX: 1, stepY: 1, xLabel: 'x', yLabel: 'y', curves: [{ fn: function (x) { var v = Math.exp(x); return v > 5 ? NaN : v; }, color: 'navy' }, { fn: function (x) { if (x <= 0) return NaN; var v = Math.log(x); return v < -3 ? NaN : v; }, color: 'green' }, { fn: function (x) { return x; }, color: 'muted', dash: true }], dots: [{ at: [0, 1], color: 'navy', label: '(0, 1)', pos: 'nw' }, { at: [1, 0], color: 'green' }], labels: [{ at: [1.2, -0.95], text: '(1, 0)', color: 'green', pos: 'e' }, { at: [1.4, 4.2], text: 'y = eˣ', color: 'navy', pos: 'w' }, { at: [4.5, 1.5], text: 'y = ln x', color: 'green', pos: 'n' }, { at: [4, 4], text: 'y = x', color: 'muted', pos: 'se' }] }, alt: 'The graphs of e to the x and ln x are reflections of each other in the line y = x. e to the x passes through (0, 1) and approaches zero to the left; ln x passes through (1, 0) and falls steeply as x approaches zero.' },

      { id: 'e-h', type: 'h', text: 'Solving for time and rates' },
      { id: 'e-1', type: 'p', lines: ['How long to double at growth rate $g$? $(1 + g)^t = 2 \\Rightarrow t = \\dfrac{\\ln 2}{\\ln(1 + g)}$',
        '>for small $g$, $\\ln(1 + g) \\approx g$, and $\\ln 2 \\approx 0.693$, so $t \\approx \\dfrac{0.7}{g}$: the <b>rule of 70</b>',
        '>prices at 2% inflation double in about 35 years; at 10% in about 7',
        'Average growth rate from $Y_0$ to $Y_T$: $g = \\left(\\dfrac{Y_T}{Y_0}\\right)^{1/T} - 1$',
        '>UK real GDP was roughly 42% higher in 2024 than in 2000: $g \\approx (1.42)^{1/24} - 1 \\approx 1.5\\%$ a year, despite two deep recessions (2008–09 and 2020)',
        'Half-life of decay at rate $d$: $t = \\dfrac{\\ln 2}{-\\ln(1 - d)}$; a machine losing 15% of its value each year halves in about 4.3 years'] },

      { id: 'f-h', type: 'h', text: 'Logs and growth rates' },
      { id: 'f-1', type: 'p', lines: ['$\\ln Y_t - \\ln Y_{t-1} = \\ln\\dfrac{Y_t}{Y_{t-1}} = \\ln(1 + g) \\approx g$: the change in the log is (approximately) the growth rate',
        'Continuous growth: $Y(t) = Y_0e^{gt} \\Rightarrow \\ln Y(t) = \\ln Y_0 + gt$: a straight line in $t$ with slope $g$',
        '>so on a <b>log scale</b>, constant growth looks like a straight line; this is why long-run GDP and stock market charts use log scales',
        'Growth of a product is the sum of growth rates: $Y = PQ \\Rightarrow g_Y \\approx g_P + g_Q$',
        '>nominal GDP growth ≈ inflation + real growth: 6% nominal with 4% inflation is about 2% real'] },

      { id: 'g-h', type: 'h', text: 'Logs in economic models' },
      { id: 'g-1', type: 'p', lines: ['Constant-elasticity demand $Q = AP^{-\\varepsilon}$',
        '>taking logs: $\\ln Q = \\ln A - \\varepsilon \\ln P$: linear in logs',
        '>a 1% rise in price lowers quantity by about $\\varepsilon\\%$ at every price',
        '>this is why econometricians regress log quantity on log price: the slope is the elasticity',
        'Cobb–Douglas $Q = AK^{\\alpha}L^{\\beta}$: $\\ln Q = \\ln A + \\alpha\\ln K + \\beta\\ln L$',
        'Utility $\\ln c$: each extra 1% of consumption adds the same utility, whether you are rich or poor'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$e = \\lim (1 + 1/n)^n$; continuous compounding gives $e^{rt}$',
        'Log laws follow from index laws; $\\ln$ undoes $e^x$; domain $y > 0$',
        'Doubling time $\\ln 2 / \\ln(1 + g) \\approx 70/g\\%$',
        'Change in log ≈ growth rate; constant growth is a straight line on a log scale',
        'Constant elasticity demand is linear in logs'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Take logs of both sides to bring a variable down from a power',
        'Distinguish the effective annual rate from the nominal rate'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Solve $3e^{2x} = 48$. Simplify $\\ln(e^3x^2) - 2\\ln x$.', scheme: 'M1 e^{2x} = 16. A1 x = ½ ln 16 = ln 4 ≈ 1.386. M1 3 + 2 ln x − 2 ln x. A1 = 3.' },
      { id: 'q2', marks: 6, tex: '£5,000 is invested for 10 years at a nominal 4% a year. Find its final value with (a) annual, (b) quarterly and (c) continuous compounding. Find the effective annual rate in case (b).', scheme: 'M1 5000 × 1.04¹⁰. A1 £7,401.22. M1 5000 × 1.01⁴⁰. A1 £7,444.32. A1 5000e^{0.4} ≈ £7,459.12. A1 effective rate 1.01⁴ − 1 ≈ 4.06%.' },
      { id: 'q3', marks: 8, tex: 'A country’s real GDP rises from 2,000 to 2,600 over 8 years. Find (a) the average annual growth rate, (b) the equivalent continuous growth rate, (c) the doubling time at that rate, and compare it with the rule of 70. (d) If the population grew 0.8% a year, find growth of GDP per person.', scheme: 'M1 (1.3)^{1/8} − 1. A1 ≈ 3.33% a year. M1 ln 1.3 / 8. A1 ≈ 3.28%. M1 ln 2 / 0.0328. A1 ≈ 21.1 years. B1 rule of 70: 70/3.33 ≈ 21.0: close. A1 (d) ≈ 3.33 − 0.8 ≈ 2.5% (exact 1.0333/1.008 − 1 ≈ 2.51%).' },
      { id: 'q4', marks: 10, tex: 'Demand for a product is $Q = 500P^{-1.5}$. (a) Take logs and interpret the slope. (b) Find the exact percentage change in quantity when the price rises by 10%. (c) Show that revenue falls as price rises. (d) A researcher estimates $\\ln Q = 8.2 - 0.6\\ln P$ for another good. Interpret, and say whether a price rise would raise revenue.', scheme: 'M1 ln Q = ln 500 − 1.5 ln P. A1 slope −1.5 is the price elasticity: constant at all prices. M1 Q₁/Q₀ = 1.1^{−1.5}. A1 ≈ 0.867: quantity falls ≈ 13.3%. M1 R = PQ = 500P^{−0.5}. A1 decreasing in P (power negative): elastic demand. B1 (d) elasticity −0.6: 1% price rise lowers quantity ≈ 0.6%. B1 inelastic. B1 R = e^{8.2}P^{0.4} increases with P. B1 so a price rise raises revenue.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
