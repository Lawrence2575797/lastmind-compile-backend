/* Lesson: Chi-squared tests (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var chi4 = function (x) { return x <= 0 ? 0 : x * Math.exp(-x / 2) / 4; };
  var tail = function (a, b) { var pts = [[a, 0]]; for (var i = 0; i <= 40; i++) { var x = a + (b - a) * i / 40; pts.push([x, chi4(x)]); } pts.push([b, 0]); return pts; };
  var LESSON = {
    id: 'wst-chi-squared',
    subject: 'warwick-stats',
    title: 'Chi-squared tests',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Hypothesis testing: null, statistic, critical value, p-value (testing lesson)',
        'Independence: $P(A \\cap B) = P(A)P(B)$ (conditional probability lesson)'] },

      { id: 'b-h', type: 'h', text: 'Tests for counts in categories' },
      { id: 'b-1', type: 'p', lines: ['z and t tests compare means or one proportion; many questions are about whole tables of counts',
        '>are firm start-ups spread evenly across the week? is employment status related to education? do survey answers differ by region?',
        'Idea: compute the counts we would <b>expect</b> if $H_0$ were true, and measure how far the <b>observed</b> counts are from them'] },
      { id: 'b-eq', type: 'eq', tex: '\\chi^2 = \\sum_{\\text{cells}} \\dfrac{(O - E)^2}{E}' },
      { id: 'b-2', type: 'p', lines: ['Squaring stops positive and negative gaps cancelling; dividing by $E$ scales each gap by what is normal for that cell (a gap of 10 matters more when 20 are expected than when 2,000 are)',
        'Large $\\chi^2$ is evidence against $H_0$: the test is always one-tailed (upper tail)',
        'Under $H_0$ and with large enough counts, the statistic follows a <b>chi-squared distribution</b> with $k$ degrees of freedom: the distribution of a sum of $k$ squared independent standard normals',
        '>mean $k$, right-skewed, never negative',
        'Rule of thumb: every expected count at least 5; merge categories if not'] },

      { id: 'c-h', type: 'h', text: 'Goodness of fit' },
      { id: 'c-1', type: 'p', lines: ['Does the data fit a stated distribution?',
        'Degrees of freedom: number of categories − 1 (the counts must add to $n$) − number of parameters estimated from the data'] },
      { id: 'c-box', type: 'box', kind: 'example', title: 'Sales by weekday', lines: ['A retailer’s 500 online orders: Mon 95, Tue 82, Wed 88, Thu 104, Fri 131',
        '$H_0$: orders equally likely on each weekday; expected 100 each',
        '$\\chi^2 = \\dfrac{25 + 324 + 144 + 16 + 961}{100} = 14.70$',
        '4 degrees of freedom; 5% critical value 9.488 (1%: 13.28): reject even at 1%',
        'Friday contributes 9.61 of the 14.70: the departure is mostly a Friday peak, which matters for staffing'] },
      { id: 'c-fig', type: 'fig', plot: { w: 460, h: 240, x: [0, 18], y: [0, 0.2], noTicks: true, gridX: 2, gridY: 0.05, xLabel: 'χ²', yLabel: 'density, 4 df', polylines: [{ pts: tail(9.488, 18), color: 'none', fill: 'redSoft' }], curves: [{ fn: chi4, color: 'green' }], lines: [{ from: [14.7, 0], to: [14.7, 0.08], color: 'navy', width: 2.2 }], labels: [{ at: [9.488, 0], text: '9.49', color: 'red', pos: 's' }, { at: [11.2, 0.035], text: '5%', color: 'red', pos: 'n' }, { at: [14.7, 0.08], text: 'χ² = 14.70', color: 'navy', pos: 'n' }, { at: [0, 0], text: '0', color: 'ink', pos: 's' }] }, alt: 'The chi-squared density with 4 degrees of freedom, right-skewed and peaking at 2. The region beyond 9.49 holding 5% is shaded; the observed statistic 14.70 lies well inside it.' },
      { id: 'c-2', type: 'p', lines: ['Other uses: do the first digits of reported accounts follow <b>Benford’s law</b> (about 30% start with 1)? Fraud investigators and researchers checking official statistics use exactly this test',
        'Testing whether counts are Poisson: estimate $\\lambda$ by $\\bar x$, which costs one more degree of freedom'] },

      { id: 'd-h', type: 'h', text: 'Independence in a contingency table' },
      { id: 'd-1', type: 'p', lines: ['$H_0$: the row and column variables are independent',
        'Under independence, $P(\\text{row } i \\cap \\text{col } j) = P(\\text{row } i)P(\\text{col } j)$, so'] },
      { id: 'd-eq', type: 'eq', tex: 'E_{ij} = \\dfrac{\\text{row total}_i \\times \\text{column total}_j}{n}, \\qquad \\text{df} = (r - 1)(c - 1)' },
      { id: 'd-2', type: 'p', lines: ['Degrees of freedom: once the row and column totals are fixed, only $(r-1)(c-1)$ cells can be chosen freely',
        'Survey of 1,000 adults (probability lessons): observed degree & employed 320, degree & not 40, no degree & employed 430, no degree & not 210',
        '>expected: $360 \\times 750/1000 = 270$; then 90, 480, 160',
        '>every $|O - E| = 50$: $\\chi^2 = 2500\\left(\\tfrac{1}{270} + \\tfrac{1}{90} + \\tfrac{1}{480} + \\tfrac{1}{160}\\right) = 57.9$',
        '>1 degree of freedom, critical value 3.84: overwhelming evidence that employment and education are related',
        'For a 2×2 table the chi-squared statistic equals the square of the two-proportion $z$ statistic: the same test',
        'Like all tests here, it shows association, not causation'] },

      { id: 'e-h', type: 'h', text: 'Inference about a variance' },
      { id: 'e-1', type: 'p', lines: ['For a normal population, $\\dfrac{(n - 1)s^2}{\\sigma^2} \\sim \\chi^2_{n-1}$',
        'So a 95% interval for $\\sigma^2$ is $\\left[\\dfrac{(n-1)s^2}{\\chi^2_{0.025}}, \\dfrac{(n-1)s^2}{\\chi^2_{0.975}}\\right]$ using the upper and lower critical values',
        '>20 months of returns with $s = 4\\%$: $\\chi^2_{19}$ values 32.85 and 8.91; interval for $\\sigma^2$ is $[19 \\times 16/32.85,\\; 19 \\times 16/8.91] = [9.25, 34.1]$; for $\\sigma$, 3.0% to 5.8%',
        'Not symmetric about $s$, and very sensitive to non-normality (fat-tailed returns break it)',
        'Comparing two variances uses their ratio, which follows an $F$ distribution'] },

      { id: 'f-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$\\chi^2 = \\sum (O - E)^2/E$, upper tail only; expected counts ≥ 5',
        'Goodness of fit: df = categories − 1 − parameters estimated',
        'Independence: $E = $ row × column / $n$; df $= (r-1)(c-1)$',
        '$(n-1)s^2/\\sigma^2 \\sim \\chi^2_{n-1}$ for intervals on a variance'] },
      { id: 'f-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Show a table of $O$, $E$ and $(O - E)^2/E$',
        'Say which cells contribute most when you interpret the result'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Orders on Monday to Friday are 95, 82, 88, 104 and 131. Test at 5% whether orders are equally likely on each day.', scheme: 'B1 H₀ uniform, E = 100. M1 Σ(O − E)²/E. A1 14.70. A1 > 9.488 (4 df): reject.' },
      { id: 'q2', marks: 6, tex: 'In a survey of 1,000 adults, 320 have a degree and are employed, 40 have a degree and are not employed, 430 have no degree and are employed, and 210 have no degree and are not employed. Test for independence at 5%.', scheme: 'B1 H₀: independent. M1 E = row × column/n. A1 270, 90, 480, 160. M1 statistic. A1 57.9. A1 > 3.84 with 1 df: reject; employment related to education.' },
      { id: 'q3', marks: 8, tex: '(a) Explain why the test of independence in an $r \\times c$ table has $(r - 1)(c - 1)$ degrees of freedom. (b) Explain why expected counts should be at least 5. (c) A 2×3 table of 60 firms (exporter or not, by size small/medium/large) has two expected counts below 5. Explain what you would do. (d) Explain why a significant result does not show that education causes employment.', scheme: 'B1 row and column totals are fixed by the data. B1 last row and last column then determined. B1 leaving (r − 1)(c − 1) free cells. B1 χ² distribution is a large-sample approximation. B1 small E makes (O − E)²/E unstable / overstated. B1 merge categories (e.g. medium and large) and recompute with fewer df. B1 association only. B1 ability or family background may drive both.' },
      { id: 'q4', marks: 10, tex: 'A fund’s 20 monthly returns have $s = 4\\%$. (a) Assuming normality, find a 95% confidence interval for the standard deviation, given $\\chi^2_{19}$ critical values 8.91 (lower 2.5%) and 32.85 (upper 2.5%). (b) Test at 5% whether $\\sigma = 3\\%$. (c) Explain why the interval is not symmetric about 4%. (d) Explain why fat-tailed returns make this interval unreliable, and why that matters for risk management.', scheme: 'M1 (n − 1)s²/σ² ~ χ²₁₉. M1 [19 × 16/32.85, 19 × 16/8.91]. A1 [9.25, 34.1] for σ². A1 σ: [3.04%, 5.84%]. M1 statistic 19 × 16/9 = 33.8. A1 > 32.85: reject σ = 3% (or 3 outside interval, just). B1 χ² distribution is right-skewed. B1 interval uses its unequal tails. B1 result depends heavily on normality; extreme months distort s² and its distribution. B1 understated uncertainty about volatility leads to underestimating risk (e.g. VaR).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
