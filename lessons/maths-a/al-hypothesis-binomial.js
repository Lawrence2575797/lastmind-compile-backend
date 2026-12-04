/* Lesson: Hypothesis testing with the binomial distribution (Edexcel A level 9MA0, S5.1, S5.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  function C(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
  var LESSON = {
    id: 'al-hypothesis-binomial',
    subject: 'maths-a',
    title: 'Hypothesis testing with the binomial distribution',
    spec: ['S5.1', 'S5.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The idea' },
      { id: 'a-1', type: 'p', lines: ['A <b>hypothesis test</b> asks whether data give enough evidence to reject a claim about a population parameter',
        '>$H_0$, the <b>null hypothesis</b>: the claim, e.g. $p = 0.3$',
        '>$H_1$, the <b>alternative</b>: what you suspect instead; one-tailed ($p > 0.3$ or $p < 0.3$) or two-tailed ($p \\neq 0.3$)',
        '>the <b>significance level</b> (e.g. $5\\%$) is how unlikely the result must be, if $H_0$ is true, before you reject $H_0$',
        'Assume $H_0$ is true; find how likely a result at least as extreme as the observed one is (the <b>p-value</b>)',
        '>p-value below the significance level: reject $H_0$; otherwise do not reject it (never “accept” or “prove”)'] },

      { id: 'b-h', type: 'h', text: 'A one-tailed test' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Is the success rate higher?', lines: ['A treatment worked for $30\\%$ of patients; a new one works for $9$ out of $20$. Test at $5\\%$ whether it is better',
        '>$H_0$: $p = 0.3$, $H_1$: $p > 0.3$, where $p$ is the probability the new treatment works',
        '>under $H_0$, $X \\sim B(20, 0.3)$',
        '>$P(X \\geq 9) = 1 - P(X \\leq 8) = 0.1133 > 0.05$',
        '>not significant: do not reject $H_0$. There is insufficient evidence that the new treatment is better'] },
      { id: 'b-1', type: 'p', lines: ['The <b>critical region</b> is the set of results that would lead to rejecting $H_0$',
        '>$P(X \\geq 9) = 0.1133$ and $P(X \\geq 10) = 0.0480$: critical region $X \\geq 10$',
        '>the <b>actual significance level</b> is $0.0480$, the probability of wrongly rejecting $H_0$ when it is true',
        '>the <b>critical value</b> is $10$, the first value inside the region'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-0.8, 20.8], y: [0, 0.22], w: 420, h: 230, stepX: 2, gridX: 1, stepY: 0.05, gridY: 0.05, xLabel: 'x', rects: (function () { var r = []; for (var k = 0; k <= 20; k++) r.push({ x0: k - 0.35, x1: k + 0.35, y0: 0, y1: C(20, k) * Math.pow(0.3, k) * Math.pow(0.7, 20 - k), fill: k >= 10 ? 'redSoft' : 'greenSoft', color: k >= 10 ? R : G }); return r; })(), labels: [{ at: [14, 0.06], text: 'critical region X ≥ 10', color: R, pos: 'c' }] }, alt: 'B(20, 0.3) bar chart with the bars for x ≥ 10 marked as the critical region; together they have probability 0.048.' },

      { id: 'c-h', type: 'h', text: 'Two-tailed tests' },
      { id: 'c-1', type: 'p', lines: ['Split the significance level between the two tails',
        '>$H_0$: $p = 0.4$, $H_1$: $p \\neq 0.4$, $n = 25$, $5\\%$ level: $2.5\\%$ in each tail',
        '>lower tail: $P(X \\leq 4) = 0.0095$, $P(X \\leq 5) = 0.0294$, so $X \\leq 4$',
        '>upper tail: $P(X \\geq 16) = 0.0132$, $P(X \\geq 15) = 0.0344$, so $X \\geq 16$',
        '>critical region $X \\leq 4$ or $X \\geq 16$; actual significance level $0.0095 + 0.0132 = 0.0227$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Hypotheses use the parameter $p$, defined in context',
        'Conclusion in context, with non-assertive wording (“evidence to suggest”)',
        'Each tail of a two-tailed test gets half the significance level'] },
    ],
    questions: [
      { id: 'q1', marks: 5, tex: 'In the past, $30\\%$ of patients responded to a treatment. A new treatment is given to $20$ patients and $9$ respond. Test, at the $5\\%$ level, whether the new treatment is more effective.', scheme: 'B1 H₀: p = 0.3, H₁: p > 0.3. M1 X ~ B(20, 0.3). M1 P(X ≥ 9) = 1 − P(X ≤ 8). A1 0.1133 > 0.05. A1 do not reject H₀: insufficient evidence that the new treatment is more effective.' },
      { id: 'q2', marks: 3, tex: 'For the test above, find the critical region and the actual significance level.', scheme: 'M1 P(X ≥ 10) = 0.0480 and P(X ≥ 9) = 0.1133. A1 X ≥ 10. A1 0.0480.' },
      { id: 'q3', marks: 5, tex: 'Find the critical region for a two-tailed test of $H_0$: $p = 0.4$ against $H_1$: $p \\neq 0.4$, using $X \\sim B(25, p)$ at the $5\\%$ level, and state the actual significance level.', scheme: 'M1 2.5% in each tail. A1 X ≤ 4 (0.0095). A1 X ≥ 16 (0.0132). M1 adds. A1 0.0227.' },
      { id: 'q4', marks: 4, tex: 'A seller claims $25\\%$ of customers buy a warranty. In a sample of $40$ customers, $4$ buy one. Test at the $5\\%$ level whether the proportion is lower than claimed.', scheme: 'B1 H₀: p = 0.25, H₁: p < 0.25. M1 P(X ≤ 4) with X ~ B(40, 0.25). A1 0.0160 < 0.05. A1 reject H₀: evidence that fewer than 25% buy a warranty.' },
      { id: 'q5', marks: 2, tex: 'Explain what is meant by the actual significance level of a test.', scheme: 'B1 the probability of the test statistic falling in the critical region when H₀ is true. B1 i.e. the probability of incorrectly rejecting H₀.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
