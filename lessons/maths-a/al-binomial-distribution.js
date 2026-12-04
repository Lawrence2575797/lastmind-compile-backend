/* Lesson: Discrete distributions and the binomial distribution (Edexcel A level 9MA0, S4.1, S4.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  function C(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
  var LESSON = {
    id: 'al-binomial-distribution',
    subject: 'maths-a',
    title: 'Discrete distributions and the binomial distribution',
    spec: ['S4.1', 'S4.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Discrete random variables' },
      { id: 'a-1', type: 'p', lines: ['A <b>random variable</b> $X$ takes values by chance; discrete means separate values (counts)',
        '>its <b>probability distribution</b> lists each value with its probability; they add to $1$',
        '>$P(X = x) = kx$ for $x = 1, 2, 3, 4$: $k(1 + 2 + 3 + 4) = 1$, so $k = \\tfrac{1}{10}$',
        '><b>discrete uniform</b>: every value equally likely, e.g. the score on a fair die, $P(X = x) = \\tfrac{1}{6}$',
        'Capital $X$ is the variable; small $x$ is a value it takes'] },

      { id: 'b-h', type: 'h', text: 'The binomial distribution' },
      { id: 'b-1', type: 'p', lines: ['$X \\sim B(n, p)$ counts successes when',
        '>there is a fixed number of trials, $n$',
        '>each trial has two outcomes, success or failure',
        '>the probability of success, $p$, is the same every trial',
        '>the trials are independent'] },
      { id: 'b-eq', type: 'eq', tex: 'P(X = r) = \\binom{n}{r}p^r(1 - p)^{n - r}' },
      { id: 'b-2', type: 'p', lines: ['$\\binom{n}{r}$ counts the orders in which the $r$ successes can come; each order has probability $p^r(1 - p)^{n - r}$',
        '>$X \\sim B(12, 0.25)$: $P(X = 3) = \\binom{12}{3}(0.25)^3(0.75)^9 = 0.2581$'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-0.8, 20.8], y: [0, 0.22], w: 420, h: 240, stepX: 2, gridX: 1, stepY: 0.05, gridY: 0.05, xLabel: 'x', yLabel: 'P(X = x)', rects: (function () { var r = []; for (var k = 0; k <= 20; k++) r.push({ x0: k - 0.35, x1: k + 0.35, y0: 0, y1: C(20, k) * Math.pow(0.3, k) * Math.pow(0.7, 20 - k) }); return r; })() }, alt: 'Bar chart of B(20, 0.3): the probabilities peak at x = 6 and are close to zero beyond about x = 13.' },

      { id: 'c-h', type: 'h', text: 'Cumulative probabilities' },
      { id: 'c-1', type: 'p', lines: ['Calculators give $P(X \\leq x)$ directly; turn every question into that form',
        '>$X \\sim B(20, 0.3)$',
        '>$P(X \\leq 4) = 0.2375$',
        '>$P(X \\geq 8) = 1 - P(X \\leq 7) = 0.2277$',
        '>$P(3 < X \\leq 7) = P(X \\leq 7) - P(X \\leq 3) = 0.6652$',
        'Read the inequality carefully: “more than $3$” starts at $4$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['State the conditions in context when asked if a binomial model fits',
        '$P(X \\geq k) = 1 - P(X \\leq k - 1)$',
        'Give probabilities to $4$ decimal places or $3$ significant figures'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'The random variable $X$ has $P(X = x) = kx$ for $x = 1, 2, 3, 4$. Find $k$ and $P(X \\geq 3)$.', scheme: 'B1 k = 1/10. B1 0.3 + 0.4 = 0.7.' },
      { id: 'q2', marks: 5, tex: 'Given $X \\sim B(20, 0.3)$, find (a) $P(X = 5)$ (b) $P(X \\leq 4)$ (c) $P(X \\geq 8)$ (d) $P(3 < X \\leq 7)$.', scheme: '(a) B1 0.1789. (b) B1 0.2375. (c) M1 1 − P(X ≤ 7). A1 0.2277. (d) B1 0.6652.' },
      { id: 'q3', marks: 2, tex: 'Seeds are planted in trays of $12$, and $X$ is the number in a tray that germinate. State two conditions needed for $X$ to be modelled by a binomial distribution, in context.', scheme: 'B1 each seed germinates independently of the others. B1 each seed has the same probability of germinating (also: fixed number 12, two outcomes).' },
      { id: 'q4', marks: 2, tex: 'Given $X \\sim B(12, 0.25)$, use the formula to find $P(X = 3)$.', scheme: 'M1 12C3 × 0.25³ × 0.75⁹. A1 0.2581.' },
      { id: 'q5', marks: 2, tex: 'A fair six-sided die is rolled and $X$ is the score. Name the distribution of $X$ and find $P(X > 4)$.', scheme: 'B1 discrete uniform. B1 2/6 = 1/3.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
