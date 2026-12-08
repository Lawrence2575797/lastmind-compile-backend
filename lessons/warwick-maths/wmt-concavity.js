/* Lesson: Concavity, convexity and global optima (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-concavity',
    subject: 'warwick-maths',
    title: 'Concavity, convexity and global optima',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Second derivatives and stationary points (optimisation lesson)',
        'Expected value of a random outcome: probability-weighted average'] },

      { id: 'b-h', type: 'h', text: 'Definitions' },
      { id: 'b-1', type: 'p', lines: ['$f$ is <b>concave</b> on an interval if every chord lies on or below the graph:',
        '>$f(\\lambda a + (1 - \\lambda)b) \\ge \\lambda f(a) + (1 - \\lambda)f(b)$ for all $a, b$ and $0 \\le \\lambda \\le 1$',
        '$f$ is <b>convex</b> if every chord lies on or above the graph (reverse inequality)',
        '<b>Strictly</b> concave/convex: strict inequality for $a \\ne b$, $0 < \\lambda < 1$',
        'A straight line is both concave and convex',
        'Test for twice-differentiable $f$: concave $\\iff f\'\' \\le 0$ throughout; convex $\\iff f\'\' \\ge 0$; $f\'\' < 0$ everywhere is enough for strict concavity',
        '>$\\sqrt{x}$, $\\ln x$: concave; $x^2$, $e^x$: convex; $x^3$: concave for $x < 0$, convex for $x > 0$'] },

      { id: 'c-h', type: 'h', text: 'Why it matters for optimisation' },
      { id: 'c-1', type: 'p', lines: ['If $f$ is concave on an interval, <b>any</b> stationary point is a <b>global</b> maximum there',
        '>no need to compare endpoints or other stationary points',
        'If $f$ is convex, any stationary point is a global minimum',
        'Profit $\\pi = R - C$ is concave when revenue is concave and cost convex: the usual textbook case, so $MR = MC$ finds the global best',
        'With strict concavity the maximiser is unique'] },

      { id: 'd-h', type: 'h', text: 'Economic meaning' },
      { id: 'd-1', type: 'p', lines: ['Concave production $Q = \\sqrt{L}$: <b>diminishing marginal product</b>; each extra worker adds less (micro production lesson)',
        'Convex cost: <b>rising marginal cost</b>; $C\'\' > 0$',
        'Concave utility of wealth: <b>diminishing marginal utility</b>, which gives <b>risk aversion</b>',
        'Convex function in finance: a bond’s price is a convex function of its yield, so price rises from yield falls exceed price falls from equal yield rises'] },

      { id: 'e-h', type: 'h', text: 'Risk aversion and Jensen’s inequality' },
      { id: 'e-1', type: 'p', lines: ['<b>Jensen</b>: for concave $u$, $E[u(W)] \\le u(E[W])$: the average of the utilities is below the utility of the average',
        'Example: $u(w) = \\sqrt{w}$; a gamble pays 0 or 100 with equal chance',
        '>expected wealth 50; expected utility $\\tfrac{1}{2}(0) + \\tfrac{1}{2}(10) = 5$',
        '><b>certainty equivalent</b>: the sure amount with the same utility: $\\sqrt{CE} = 5$, $CE = 25$',
        '><b>risk premium</b> $= 50 - 25 = 25$: what the person would give up to avoid the risk',
        'This is why people buy insurance at more than the expected loss, and why insurers (pooling many independent risks) can profit'] },
      { id: 'e-fig', type: 'fig', plot: { w: 420, h: 300, x: [0, 100], y: [0, 11], stepX: 25, stepY: 2, xLabel: 'wealth w', yLabel: 'utility', curves: [{ fn: function (w) { return Math.sqrt(w); }, color: 'navy' }], polylines: [{ pts: [[0, 0], [100, 10]], color: 'red', dash: true }], dots: [{ at: [50, 5], color: 'red', label: 'E[u] = 5 at E[w] = 50', pos: 'se' }, { at: [50, 7.07], color: 'navy', label: 'u(50) ≈ 7.07', pos: 'nw' }, { at: [25, 5], color: 'green', label: 'CE = 25', pos: 'nw' }], lines: [{ from: [25, 5], to: [50, 5], color: 'green', arrow: true }], labels: [{ at: [56, 3.2], text: 'risk premium 50 − 25 = 25', color: 'green', pos: 'e' }, { at: [88, 9.6], text: 'u = √w', color: 'navy', pos: 'nw' }] }, alt: 'Concave utility u = square root of w. The chord from (0, 0) to (100, 10) lies below the curve. A 50:50 gamble over 0 and 100 has expected utility 5, which is the utility of a certain 25, so the certainty equivalent is 25 and the risk premium is 25.' },

      { id: 'f-h', type: 'h', text: 'Points of inflection and S-shaped costs' },
      { id: 'f-1', type: 'p', lines: ['An <b>inflection point</b> is where concavity changes: $f\'\'$ changes sign',
        'Cost $C(q) = q^3 - 6q^2 + 15q + 10$',
        '>$C\'(q) = 3q^2 - 12q + 15$; $C\'\'(q) = 6q - 12$',
        '>concave for $q < 2$ (specialisation lowers marginal cost), convex for $q > 2$ (congestion raises it)',
        '>inflection at $q = 2$, which is exactly where marginal cost is lowest ($MC = 3$)',
        'This gives the U-shaped marginal cost curve of textbook diagrams'] },

      { id: 'g-h', type: 'h', text: 'Beyond one variable (preview)' },
      { id: 'g-1', type: 'p', lines: ['Concavity extends to functions of several variables: chords between any two points lie below the surface',
        'A weaker idea, <b>quasi-concavity</b> (upper contour sets are convex), is what makes indifference curves convex to the origin: you prefer averages to extremes (micro preferences lesson)'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Concave: chords below; $f\'\' \\le 0$. Convex: chords above; $f\'\' \\ge 0$',
        'Concave $f$: any stationary point is a global maximum',
        'Concave utility ⇒ risk aversion; Jensen: $E[u(W)] \\le u(E[W])$',
        'Certainty equivalent and risk premium',
        'Inflection where $f\'\'$ changes sign; minimum MC at the cost curve’s inflection'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['State the interval when you claim concavity',
        'Use concavity to justify that a stationary point is a global optimum'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find where $f(x) = x^4 - 6x^2$ is concave and where it is convex, and its points of inflection.', scheme: 'M1 f″ = 12x² − 12. A1 convex for |x| > 1. A1 concave for −1 < x < 1. A1 inflections at x = ±1, f = −5.' },
      { id: 'q2', marks: 6, tex: 'A person with $u(w) = \\ln w$ faces a 50:50 chance of wealth £40,000 or £160,000. Find expected wealth, expected utility, the certainty equivalent and the risk premium.', scheme: 'A1 E[w] = £100,000. M1 E[u] = ½ ln 40,000 + ½ ln 160,000. A1 = ln 80,000 (≈ 11.29). M1 CE = e^{E[u]}. A1 £80,000. A1 risk premium £20,000.' },
      { id: 'q3', marks: 8, tex: 'A firm’s cost is $C(q) = q^3 - 6q^2 + 15q + 10$. (a) Find where $C$ is concave and convex and its point of inflection. (b) Find the output that minimises marginal cost. (c) Find the output that minimises average variable cost and show that MC equals AVC there.', scheme: 'M1 C″ = 6q − 12. A1 concave q < 2, convex q > 2; inflection q = 2. M1 MC′ = 6q − 12 = 0. A1 q = 2, MC = 3. M1 AVC = q² − 6q + 15; AVC′ = 2q − 6. A1 q = 3, AVC = 6. A1 MC(3) = 27 − 36 + 15 = 6 = AVC. B1 general reason: AVC′ = (MC − AVC)/q.' },
      { id: 'q4', marks: 10, tex: 'A homeowner has wealth 100 (thousand pounds) and $u(w) = \\sqrt{w}$. With probability 0.25 a flood causes a loss of 64. (a) Find expected wealth and expected utility. (b) Find the certainty equivalent and the most the homeowner would pay for full insurance. (c) Compare with the actuarially fair premium and explain the difference using concavity. (d) Explain why an insurer covering many independent homes can profit from charging between the two.', scheme: 'A1 E[w] = 0.75 × 100 + 0.25 × 36 = 84. A1 E[u] = 0.75 × 10 + 0.25 × 6 = 9. M1 CE = 9² = 81. A1 max premium 100 − 81 = 19. A1 fair premium = expected loss 16. B1 concave u: Jensen, E[u] < u(E[w]). B1 risk premium 3 = 84 − 81: willingness to pay to remove risk. B1 (d) pooling independent risks: average loss per policy close to 16 (law of large numbers). B1 premium between 16 and 19 covers costs and profit while homeowner gains. B1 fails for correlated risks (a regional flood), hence Flood Re in the UK.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
