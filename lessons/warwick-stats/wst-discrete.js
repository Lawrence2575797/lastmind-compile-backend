/* Lesson: Discrete random variables: expectation and variance (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-discrete',
    subject: 'warwick-stats',
    title: 'Discrete random variables: expectation and variance',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Probability rules and independence (probability lessons)',
        'Mean and variance of data (averages lesson): this lesson does the same for a probability model'] },

      { id: 'b-h', type: 'h', text: 'Random variables' },
      { id: 'b-1', type: 'p', lines: ['A <b>random variable</b> $X$ attaches a number to each outcome of an experiment',
        '>outcome “firm’s next quarter” → $X$ = profit; outcome “household picked at random” → $X$ = number of cars',
        'Capital $X$ for the variable, small $x$ for a value it might take',
        '<b>Discrete</b>: takes separate values you can list (counts); <b>continuous</b>: any value in a range (next lessons)',
        '<b>Probability mass function</b> $p(x) = P(X = x)$, with $p(x) \\geq 0$ and $\\sum_x p(x) = 1$',
        '<b>Cumulative distribution function</b> $F(x) = P(X \\leq x)$: a step function rising from 0 to 1'] },
      { id: 'b-box', type: 'box', kind: 'example', title: 'Running example', lines: ['$X$ = number of Bank Rate rises next year, with a forecaster’s probabilities',
        '$P(X = 0) = 0.3$, $P(X = 1) = 0.4$, $P(X = 2) = 0.2$, $P(X = 3) = 0.1$',
        '$F(1) = 0.7$: a 70% chance of at most one rise'] },
      { id: 'b-fig', type: 'fig', plot: { w: 420, h: 250, x: [0, 4.8], y: [0, 0.45], gridX: 1, gridY: 0.1, noTicks: true, xLabel: 'x', yLabel: 'P(X = x)', rects: [{ x0: 0.65, x1: 1.35, y0: 0, y1: 0.3 }, { x0: 1.65, x1: 2.35, y0: 0, y1: 0.4 }, { x0: 2.65, x1: 3.35, y0: 0, y1: 0.2 }, { x0: 3.65, x1: 4.35, y0: 0, y1: 0.1 }], lines: [{ from: [2.1, 0], to: [2.1, 0.47], color: 'red', dash: true }], labels: [{ at: [1, 0], text: '0', color: 'muted', pos: 's' }, { at: [2, 0], text: '1', color: 'muted', pos: 's' }, { at: [3, 0], text: '2', color: 'muted', pos: 's' }, { at: [4, 0], text: '3', color: 'muted', pos: 's' }, { at: [0, 0.1], text: '0.1', color: 'muted', pos: 'w' }, { at: [0, 0.2], text: '0.2', color: 'muted', pos: 'w' }, { at: [0, 0.3], text: '0.3', color: 'muted', pos: 'w' }, { at: [0, 0.4], text: '0.4', color: 'muted', pos: 'w' }, { at: [2.1, 0.47], text: 'E(X) = 1.1', color: 'red', pos: 'e' }] }, alt: 'Bar chart of the probability mass function: 0.3 at 0, 0.4 at 1, 0.2 at 2, 0.1 at 3. A dashed line marks the mean at 1.1.' },

      { id: 'c-h', type: 'h', text: 'Expected value' },
      { id: 'c-eq', type: 'eq', tex: 'E(X) = \\mu = \\sum_x x\\,p(x)' },
      { id: 'c-1', type: 'p', lines: ['The probability-weighted average; the long-run average over many repetitions (the balance point of the bar chart)',
        '>$E(X) = 0(0.3) + 1(0.4) + 2(0.2) + 3(0.1) = 1.1$',
        'Need not be a possible value: no one sees 1.1 rate rises',
        'Of a function: $E[g(X)] = \\sum g(x)\\,p(x)$; in general $E[g(X)] \\neq g(E[X])$',
        '>$E(X^2) = 0 + 0.4 + 0.8 + 0.9 = 2.1$, but $(E X)^2 = 1.21$'] },

      { id: 'd-h', type: 'h', text: 'Variance' },
      { id: 'd-eq', type: 'eq', tex: '\\operatorname{Var}(X) = \\sigma^2 = E\\big[(X - \\mu)^2\\big] = E(X^2) - \\mu^2' },
      { id: 'd-1', type: 'p', lines: ['Expected squared distance from the mean; $\\sigma$ is the standard deviation',
        'The shortcut: expand $(X - \\mu)^2 = X^2 - 2\\mu X + \\mu^2$ and take expectations: $E(X^2) - 2\\mu^2 + \\mu^2$',
        '>$\\operatorname{Var}(X) = 2.1 - 1.21 = 0.89$, $\\sigma \\approx 0.94$',
        'In finance, the standard deviation of a return is called its <b>volatility</b>, the basic measure of risk'] },

      { id: 'e-h', type: 'h', text: 'Linear transformations' },
      { id: 'e-1', type: 'p', lines: ['$E(a + bX) = a + bE(X)$, because sums and constants pass through the weighted average',
        '$\\operatorname{Var}(a + bX) = b^2 \\operatorname{Var}(X)$: shifting adds no spread; scaling by $b$ scales deviations by $b$, so squared ones by $b^2$',
        '>each rate rise costs a firm £40k in extra interest on top of a fixed £100k: cost $C = 100 + 40X$ (£k)',
        '>$E(C) = 100 + 44 = $ £144k; $\\operatorname{Var}(C) = 1600 \\times 0.89 = 1424$, sd £37.7k',
        '<b>Standardised</b> variable $Z = (X - \\mu)/\\sigma$ has mean 0 and variance 1'] },

      { id: 'f-h', type: 'h', text: 'Sums of random variables' },
      { id: 'f-1', type: 'p', lines: ['Always: $E(X + Y) = E(X) + E(Y)$, whether or not they are independent',
        'If $X$ and $Y$ are independent: $\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)$ (the general case adds a covariance term: joint distributions lesson)',
        'Also $\\operatorname{Var}(X - Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)$: uncertainty adds even when you subtract',
        'For $n$ independent copies with variance $\\sigma^2$: the mean $\\bar{X} = \\tfrac{1}{n}\\sum X_i$ has $E(\\bar X) = \\mu$ and $\\operatorname{Var}(\\bar{X}) = \\dfrac{n\\sigma^2}{n^2} = \\dfrac{\\sigma^2}{n}$',
        '>this one line is why averages of large samples are reliable, and why diversification reduces risk: an equal split across 25 independent assets cuts the standard deviation to a fifth'] },

      { id: 'g-h', type: 'h', text: 'Expected value and decisions' },
      { id: 'g-1', type: 'p', lines: ['Insurance: a £200k house; a 0.1% chance of total loss and a 1% chance of a £20k loss',
        '>expected loss $= 0.001(200{,}000) + 0.01(20{,}000) = $ £400 a year',
        '>an insurer covering many independent houses expects to pay about £400 each, with little risk in total (variance of the average shrinks with $n$)',
        '>a homeowner may happily pay £600: the expected loss ignores how much worse a £200k loss feels',
        '<b>St Petersburg paradox</b>: a coin is tossed until heads; you win $2^k$ pounds if heads first appears on toss $k$',
        '>$E = \\sum \\tfrac{1}{2^k} 2^k = 1 + 1 + \\dots = \\infty$, yet few would pay £20 to play',
        '>Daniel Bernoulli’s answer (1738): people maximise expected <b>utility</b>, and utility of wealth is concave (risk aversion, as in micro)'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['pmf $p(x)$ sums to 1; cdf $F(x) = P(X \\leq x)$',
        '$E(X) = \\sum x p(x)$; $\\operatorname{Var}(X) = E(X^2) - \\mu^2$',
        '$E(a + bX) = a + b\\mu$; $\\operatorname{Var}(a + bX) = b^2\\sigma^2$',
        'Independent: variances add; $\\operatorname{Var}(\\bar X) = \\sigma^2/n$'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Lay out a table of $x$, $p(x)$, $xp(x)$, $x^2p(x)$ and check the probabilities sum to 1',
        'Never write $\\operatorname{Var}(X - Y) = \\operatorname{Var}(X) - \\operatorname{Var}(Y)$'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: '$X$ takes the values 0, 1, 2, 3 with probabilities 0.3, 0.4, 0.2, 0.1. Find $E(X)$, $E(X^2)$ and $\\operatorname{Var}(X)$.', scheme: 'A1 E(X) = 1.1. A1 E(X²) = 2.1. M1 Var = E(X²) − μ². A1 0.89.' },
      { id: 'q2', marks: 6, tex: 'With $X$ as in Q1, a firm’s interest cost is $C = 100 + 40X$ (£ thousand). Find the mean and standard deviation of $C$, and prove that $\\operatorname{Var}(a + bX) = b^2\\operatorname{Var}(X)$.', scheme: 'A1 E(C) = 144. M1 Var(C) = 1600 × 0.89. A1 sd ≈ 37.7. M1 E(a + bX) = a + bμ, so deviation is b(X − μ). M1 Var = E[b²(X − μ)²]. A1 = b²Var(X).' },
      { id: 'q3', marks: 8, tex: 'A house worth £200,000 suffers a total loss with probability 0.001 and a £20,000 loss with probability 0.01 in a year; otherwise no loss. (a) Find the expected loss and its standard deviation. (b) An insurer covers 10,000 such independent houses. Find the mean and standard deviation of the average claim per house. (c) Explain why the insurer can charge close to the expected loss while the homeowner is willing to pay more.', scheme: 'A1 E = £400. M1 E(L²) = 0.001(4×10¹⁰) + 0.01(4×10⁸) = 4.4 × 10⁷. A1 Var = 4.4×10⁷ − 160,000 = 43,840,000; sd ≈ £6,621. A1 mean of average £400. M1 sd/√10,000. A1 ≈ £66. B1 pooling: insurer’s risk per house is small. B1 homeowner risk averse (concave utility): pays a premium above expected loss to avoid a large loss.' },
      { id: 'q4', marks: 10, tex: 'In the St Petersburg game a fair coin is tossed until the first head; if it comes on toss $k$ you win $2^k$ pounds. (a) Show the expected prize is infinite. (b) If the casino can pay at most £1,048,576 ($2^{20}$), paying that for any longer run, find the expected prize. (c) Find the expected utility of the original game with $u(w) = \\log_2 w$ and the certain amount giving the same utility. (d) Explain what the game shows about expected value as a guide to decisions.', scheme: 'M1 Σ (1/2ᵏ)2ᵏ. A1 each term 1, diverges. M1 (b) 20 terms of 1 plus P(k > 20) × 2²⁰ = 1. A1 £21. M1 (c) Σ k/2ᵏ. A1 = 2. A1 certainty equivalent 2² = £4. B1 expected value ignores risk attitude. B1 people value wealth with diminishing marginal utility. B1 or tiny-probability huge prizes are not believed/cannot be paid: (b) shows the infinite value comes from implausible outcomes.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
