/* Lesson: The binomial and Poisson distributions (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-binomial-poisson',
    subject: 'warwick-stats',
    title: 'The binomial and Poisson distributions',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Combinations $\\binom{n}{k}$ (counting lesson)',
        'Expectation, variance and sums of independent variables (previous lesson)',
        '$e^x = \\sum x^k/k!$ and $(1 + x/n)^n \\to e^x$ (Maths B exponentials and series)'] },

      { id: 'b-h', type: 'h', text: 'Bernoulli trials' },
      { id: 'b-1', type: 'p', lines: ['One trial, two outcomes: success with probability $p$, failure $1 - p$',
        '$X = 1$ for success, 0 for failure: $E(X) = p$, $E(X^2) = p$, so $\\operatorname{Var}(X) = p - p^2 = p(1 - p)$',
        '>largest when $p = \\tfrac12$: a coin toss is the most uncertain yes/no'] },

      { id: 'c-h', type: 'h', text: 'The binomial distribution' },
      { id: 'c-1', type: 'p', lines: ['$X$ = number of successes in $n$ <b>independent</b> trials, each with the <b>same</b> $p$: $X \\sim B(n, p)$',
        'Any one sequence with $k$ successes has probability $p^k(1-p)^{n-k}$ (independence: multiply); there are $\\binom{n}{k}$ such sequences'] },
      { id: 'c-eq', type: 'eq', tex: 'P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}, \\qquad k = 0, 1, \\dots, n' },
      { id: 'c-2', type: 'p', lines: ['$X$ is a sum of $n$ independent Bernoullis, so means and variances add:',
        '>$E(X) = np$, $\\operatorname{Var}(X) = np(1 - p)$',
        'The share of successes $X/n$ has mean $p$ and variance $p(1-p)/n$: the basis for opinion polls'] },
      { id: 'c-box', type: 'box', kind: 'example', title: 'Job applications', lines: ['A graduate makes 10 applications, each succeeding with probability 0.2 independently',
        '$P(X = 0) = 0.8^{10} \\approx 0.107$',
        '$P(X = 1) = 10(0.2)(0.8^9) \\approx 0.268$',
        '$P(X \\geq 2) = 1 - 0.107 - 0.268 = 0.624$',
        '$E(X) = 2$ offers, $\\operatorname{Var}(X) = 1.6$, sd ≈ 1.26',
        'Is independence plausible? Applications to similar firms share the same CV and interview skills, so outcomes are probably positively related, making 0 offers more likely than 10.7%'] },
      { id: 'c-fig', type: 'fig', plot: { w: 420, h: 250, x: [0, 8.8], y: [0, 0.35], gridX: 1, gridY: 0.1, noTicks: true, xLabel: 'k offers', yLabel: 'P(X = k)', rects: [{ x0: 0.65, x1: 1.35, y0: 0, y1: 0.1074 }, { x0: 1.65, x1: 2.35, y0: 0, y1: 0.2684 }, { x0: 2.65, x1: 3.35, y0: 0, y1: 0.302 }, { x0: 3.65, x1: 4.35, y0: 0, y1: 0.2013 }, { x0: 4.65, x1: 5.35, y0: 0, y1: 0.0881 }, { x0: 5.65, x1: 6.35, y0: 0, y1: 0.0264 }, { x0: 6.65, x1: 7.35, y0: 0, y1: 0.0055 }, { x0: 7.65, x1: 8.35, y0: 0, y1: 0.0008 }], labels: [{ at: [1, 0], text: '0', color: 'muted', pos: 's' }, { at: [2, 0], text: '1', color: 'muted', pos: 's' }, { at: [3, 0], text: '2', color: 'muted', pos: 's' }, { at: [4, 0], text: '3', color: 'muted', pos: 's' }, { at: [5, 0], text: '4', color: 'muted', pos: 's' }, { at: [6, 0], text: '5', color: 'muted', pos: 's' }, { at: [7, 0], text: '6', color: 'muted', pos: 's' }, { at: [8, 0], text: '7', color: 'muted', pos: 's' }, { at: [0, 0.1], text: '0.1', color: 'muted', pos: 'w' }, { at: [0, 0.2], text: '0.2', color: 'muted', pos: 'w' }, { at: [0, 0.3], text: '0.3', color: 'muted', pos: 'w' }] }, alt: 'Binomial distribution with n = 10 and p = 0.2: probabilities 0.107, 0.268, 0.302, 0.201, 0.088, 0.026 and 0.006 for 0 to 6 offers, peaking at 2 and skewed right.' },

      { id: 'd-h', type: 'h', text: 'Shape' },
      { id: 'd-1', type: 'p', lines: ['$p < \\tfrac12$: skewed right; $p = \\tfrac12$: symmetric; $p > \\tfrac12$: skewed left',
        'As $n$ grows the bars look more and more like a bell curve: the normal approximation (normal distribution lesson)',
        'Checklist before using it: fixed $n$; two outcomes; constant $p$; independent trials',
        '>sampling without replacement from a small population breaks constant $p$ (that is the hypergeometric of the faulty-items example); from a large population the binomial is a good approximation'] },

      { id: 'e-h', type: 'h', text: 'The Poisson distribution' },
      { id: 'e-1', type: 'p', lines: ['Counts of events in a fixed interval of time or space, when events happen independently at a steady average rate $\\lambda$',
        '>customers arriving at a bank branch per 10 minutes; large insurance claims per year; strikes per month; typos per page'] },
      { id: 'e-eq', type: 'eq', tex: 'P(X = k) = \\dfrac{e^{-\\lambda}\\lambda^k}{k!}, \\qquad k = 0, 1, 2, \\dots \\qquad E(X) = \\operatorname{Var}(X) = \\lambda' },
      { id: 'e-2', type: 'p', lines: ['The probabilities sum to 1 because $\\sum \\lambda^k/k! = e^{\\lambda}$',
        'Where it comes from: split the interval into $n$ tiny pieces, each with an event with probability $\\lambda/n$; the count is $B(n, \\lambda/n)$',
        '>$\\binom{n}{k}\\left(\\tfrac{\\lambda}{n}\\right)^k\\left(1 - \\tfrac{\\lambda}{n}\\right)^{n-k} \\to \\dfrac{\\lambda^k}{k!}e^{-\\lambda}$ as $n \\to \\infty$, since $\\tfrac{n(n-1)\\cdots}{n^k} \\to 1$ and $(1 - \\lambda/n)^n \\to e^{-\\lambda}$',
        'Rates scale with the interval: 3 arrivals per 10 minutes means $\\lambda = 9$ per half hour',
        'Mean equal to variance is a check: if counts vary much more than their mean (<b>overdispersion</b>), events cluster, e.g. claims after a storm'] },
      { id: 'e-box', type: 'box', kind: 'example', title: 'Large claims', lines: ['An insurer averages 2 claims over £1m a year: $X \\sim \\text{Po}(2)$',
        '$P(0) = e^{-2} \\approx 0.135$; $P(1) = 2e^{-2} \\approx 0.271$; $P(2) = 2e^{-2} \\approx 0.271$',
        '$P(X \\geq 3) = 1 - 0.677 = 0.323$: a bad year happens about one year in three',
        'Over 6 months, $\\lambda = 1$: $P(\\text{no large claim}) = e^{-1} \\approx 0.368$'] },

      { id: 'f-h', type: 'h', text: 'Poisson as an approximation to the binomial' },
      { id: 'f-1', type: 'p', lines: ['When $n$ is large and $p$ small, $B(n, p) \\approx \\text{Po}(np)$ (good roughly for $n \\geq 50$, $np \\leq 5$)',
        '>500 loans each with a 0.4% default chance: $\\lambda = 2$',
        '>$P(\\text{no defaults})$: exact $0.996^{500} \\approx 0.1349$; Poisson $e^{-2} \\approx 0.1353$',
        'Useful before computers, and still useful for intuition: rare events in many trials'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$B(n, p)$: $\\binom{n}{k}p^k(1-p)^{n-k}$, mean $np$, variance $np(1-p)$',
        'Needs fixed $n$, constant $p$, independence',
        '$\\text{Po}(\\lambda)$: $e^{-\\lambda}\\lambda^k/k!$, mean = variance = $\\lambda$; scale $\\lambda$ with the interval',
        'Large $n$, small $p$: $B(n, p) \\approx \\text{Po}(np)$'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['State the distribution and its parameters, and the assumptions, before calculating',
        'For “at least”, use $1 - P(\\text{fewer})$'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: '$X \\sim B(10, 0.2)$. Find $P(X = 0)$, $P(X = 1)$ and $P(X \\geq 2)$.', scheme: 'A1 0.8¹⁰ ≈ 0.107. M1 10 × 0.2 × 0.8⁹. A1 ≈ 0.268. A1 0.624.' },
      { id: 'q2', marks: 6, tex: 'An insurer averages 2 large claims a year, modelled as Poisson. Find the probability of (a) no large claim in a year, (b) at least 3 in a year, (c) no large claim in 6 months. State one reason the Poisson model might fail.', scheme: 'A1 (a) e⁻² ≈ 0.135. M1 1 − [P(0) + P(1) + P(2)]. A1 (b) ≈ 0.323. M1 λ = 1. A1 (c) e⁻¹ ≈ 0.368. B1 claims cluster (storms, floods): not independent / rate not constant.' },
      { id: 'q3', marks: 8, tex: '(a) Show that if $X$ is a Bernoulli variable with success probability $p$ then $\\operatorname{Var}(X) = p(1-p)$. (b) Hence derive the mean and variance of $B(n, p)$, stating where independence is used. (c) A poll of 1,000 voters finds 42% support for a party. Treating the number of supporters as $B(1000, p)$ with $p = 0.42$, find the standard deviation of the sample share and comment.', scheme: 'M1 E(X) = E(X²) = p. A1 p − p². B1 binomial is a sum of n Bernoullis. A1 E = np. B1 independence makes variances add. A1 np(1 − p). M1 sd of share √(p(1 − p)/n). A1 √(0.42 × 0.58/1000) ≈ 0.0156: about 1.6 points, so polls are uncertain by a few points.' },
      { id: 'q4', marks: 10, tex: 'A bank holds 500 independent loans, each defaulting with probability 0.004. (a) Find the exact probability of no defaults and of at least 3 defaults using the binomial. (b) Repeat with the Poisson approximation and compare. (c) Show that $B(n, \\lambda/n)$ probabilities tend to Poisson ones as $n \\to \\infty$. (d) Explain why, in a recession, the binomial model would understate the probability of many defaults.', scheme: 'A1 0.996⁵⁰⁰ ≈ 0.1349. M1 P(1) = 500(0.004)(0.996⁴⁹⁹) ≈ 0.2709, P(2) = C(500,2)(0.004²)(0.996⁴⁹⁸) ≈ 0.2715. A1 P(≥3) ≈ 0.3233. A1 Poisson e⁻² ≈ 0.1353. A1 P(≥3) ≈ 0.3233; agrees to 3–4 decimal places. M1 write binomial with p = λ/n. M1 n(n−1)…(n−k+1)/nᵏ → 1. A1 (1 − λ/n)ⁿ → e^{−λ} and (1 − λ/n)^{−k} → 1. B1 recession raises all default probabilities together: defaults are dependent. B1 variance of the count much larger than np(1 − p): fatter tail.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
