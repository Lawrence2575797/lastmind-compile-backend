/* Lesson: Optimisation in one variable (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-optim1',
    subject: 'warwick-maths',
    title: 'Optimisation in one variable',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Rules of differentiation and second derivatives (rules lesson)',
        'Marginal revenue and marginal cost (marginal analysis lesson)',
        'Solving quadratics by factorising (algebra lesson)'] },

      { id: 'b-h', type: 'h', text: 'Why economists optimise' },
      { id: 'b-1', type: 'p', lines: ['Firms choose output to maximise profit; consumers choose bundles to maximise utility; governments choose tax rates to raise revenue at least cost',
        'At the top of a smooth hill the ground is flat: at an interior maximum or minimum the derivative is zero',
        'But flat ground is not always a peak: it can be a valley or a ledge; and the best point may be at the edge of what is allowed'] },

      { id: 'c-h', type: 'h', text: 'Stationary points' },
      { id: 'c-1', type: 'p', lines: ['<b>First-order condition</b> (FOC): at an interior maximum or minimum of a differentiable $f$, $f\'(x^*) = 0$',
        'Points where $f\'(x) = 0$ are <b>stationary points</b>: local maxima, local minima or points of inflection',
        '<b>Second-order condition</b>: $f\'\'(x^*) < 0$ ⇒ local maximum; $f\'\'(x^*) > 0$ ⇒ local minimum; $f\'\'(x^*) = 0$ ⇒ test fails, look at the sign of $f\'$ either side',
        '<b>First-derivative test</b>: $f\'$ changes from $+$ to $-$: maximum; $-$ to $+$: minimum; no change: inflection (e.g. $x^3$ at 0)'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'A cubic', lines: ['$f(x) = x^3 - 6x^2 + 9x + 1$: $f\'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$',
        'Stationary at $x = 1$ and $x = 3$; $f\'\'(x) = 6x - 12$',
        '>$f\'\'(1) = -6 < 0$: local maximum, $f(1) = 5$',
        '>$f\'\'(3) = 6 > 0$: local minimum, $f(3) = 1$',
        'On the interval $[0, 5]$: $f(0) = 1$, $f(5) = 21$',
        '>the <b>global</b> maximum on $[0, 5]$ is 21 at the endpoint $x = 5$, not the local maximum 5',
        '>the global minimum is 1, reached at both $x = 0$ and $x = 3$'] },
      { id: 'c-fig', type: 'fig', plot: { w: 420, h: 320, x: [0, 5], y: [0, 22], stepX: 1, stepY: 5, xLabel: 'x', yLabel: 'f(x)', curves: [{ fn: function (x) { return x * x * x - 6 * x * x + 9 * x + 1; }, color: 'navy' }], dots: [{ at: [1, 5], color: 'green', label: 'local max (1, 5)', pos: 'n' }, { at: [3, 1], color: 'red', label: 'local min (3, 1)', pos: 'ne' }, { at: [5, 21], color: 'ink', label: 'global max (5, 21)', pos: 'w' }, { at: [0, 1], color: 'red' }] }, alt: 'The cubic x³ − 6x² + 9x + 1 on [0, 5] rises to a local maximum of 5 at x = 1, falls to a local minimum of 1 at x = 3, then rises steeply to 21 at x = 5, which is the global maximum on the interval.' },

      { id: 'd-h', type: 'h', text: 'Global optima' },
      { id: 'd-1', type: 'p', lines: ['<b>Extreme value theorem</b>: a continuous function on a closed, bounded interval $[a, b]$ has a global maximum and minimum',
        'To find them: compare $f$ at every stationary point inside and at both endpoints',
        'On an open or unbounded domain there may be none: $f(x) = x$ on $(0, 1)$ has no maximum; profit may keep rising if a model is mis-specified',
        'If $f\'\' < 0$ everywhere ($f$ concave), a stationary point is the global maximum (concavity lesson)'] },

      { id: 'e-h', type: 'h', text: 'Profit maximisation' },
      { id: 'e-1', type: 'p', lines: ['Inverse demand $P = 120 - 2Q$, cost $C = 200 + 24Q + Q^2$',
        '>$\\pi(Q) = 120Q - 2Q^2 - 200 - 24Q - Q^2 = 96Q - 3Q^2 - 200$',
        '>FOC: $\\pi\'(Q) = 96 - 6Q = 0 \\Rightarrow Q^* = 16$; equivalently $MR = 120 - 4Q = 56 = 24 + 2Q = MC$',
        '>SOC: $\\pi\'\' = -6 < 0$: maximum; $P = 88$, $\\pi = 568$',
        'General rule: $MR = MC$ with MC cutting MR from below ($MR\' < MC\'$)',
        'Shut-down check: compare with producing nothing ($\\pi = -200$ if fixed costs are sunk): an endpoint comparison'] },

      { id: 'f-h', type: 'h', text: 'The revenue-maximising tax (Laffer curve)' },
      { id: 'f-1', type: 'p', lines: ['Market $Q_d = 100 - 2P$, $Q_s = -20 + 4P$, per-unit tax $t$ on sellers',
        '>with the tax: $100 - 2P = -20 + 4(P - t) \\Rightarrow P = 20 + \\tfrac{2}{3}t$, $Q = 60 - \\tfrac{4}{3}t$',
        '>revenue $T(t) = t\\left(60 - \\tfrac{4}{3}t\\right)$; $T\'(t) = 60 - \\tfrac{8}{3}t = 0 \\Rightarrow t^* = 22.5$, $T = 675$',
        '>$T\'\' = -\\tfrac{8}{3} < 0$: maximum; above 22.5 a higher tax raises <b>less</b>',
        'Revenue falls to zero at $t = 45$, where the market disappears',
        'The same logic underlies debates about top income tax rates: estimates of the UK revenue-maximising top rate vary widely with the assumed elasticity of taxable income'] },

      { id: 'g-h', type: 'h', text: 'Corners' },
      { id: 'g-1', type: 'p', lines: ['Revenue $R(Q) = Qe^{-Q/50}$: $R\'(Q) = e^{-Q/50}\\left(1 - \\dfrac{Q}{50}\\right) = 0 \\Rightarrow Q = 50$, $R = 50/e \\approx 18.39$',
        'If capacity is only 40, the FOC point is not allowed; $R\' > 0$ on $[0, 40]$, so the best choice is the corner $Q = 40$, $R \\approx 17.97$',
        'At a corner the derivative need not be zero: it just must not pay to move inward'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['FOC $f\'(x) = 0$; SOC sign of $f\'\'$; first-derivative test when $f\'\' = 0$',
        'Global optimum: check stationary points and endpoints',
        'Profit: $MR = MC$, MC cutting from below',
        'Revenue-maximising tax from $T\'(t) = 0$',
        'Corner solutions when constraints bind'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Always state and check the second-order condition',
        'On an interval, evaluate the endpoints before naming a global optimum'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find and classify the stationary points of $y = 2x^3 - 3x^2 - 12x + 5$.', scheme: 'M1 y′ = 6x² − 6x − 12 = 6(x − 2)(x + 1). A1 x = −1, x = 2. M1 y″ = 12x − 6: −18 at −1, 18 at 2. A1 max (−1, 12); min (2, −15).' },
      { id: 'q2', marks: 6, tex: 'A firm faces $P = 100 - Q$ and has cost $C = F + 10Q + 0.5Q^2$. (a) Find the profit-maximising output and price, checking the second-order condition. (b) A tax of 6 per unit is imposed. Find the new output and price, and the share of the tax passed on to consumers.', scheme: 'M1 π = 90Q − 1.5Q² − F. A1 Q = 30, P = 70. B1 π″ = −3 < 0. M1 π = 84Q − 1.5Q² − F. A1 Q = 28, P = 72. A1 price up 2: one third of the tax.' },
      { id: 'q3', marks: 8, tex: 'Demand is $Q = 120 - 3P$ and supply $Q = 2P$. A per-unit tax $t$ is placed on sellers. (a) Find price and quantity as functions of $t$. (b) Find the tax that maximises revenue, and the revenue. (c) Compare revenue at $t = 30$, and explain why a higher tax can raise less.', scheme: 'M1 120 − 3P = 2(P − t). A1 P = 24 + 0.4t, Q = 48 − 1.2t. M1 T = 48t − 1.2t². M1 T′ = 48 − 2.4t = 0. A1 t = 20, Q = 24, T = 480. A1 t = 30: Q = 12, T = 360. B1 higher rate shrinks the tax base faster than it raises revenue per unit. B1 T″ = −2.4 < 0 confirms maximum.' },
      { id: 'q4', marks: 10, tex: 'A firm’s revenue is $R(Q) = Qe^{-Q/50}$. (a) Find the revenue-maximising output and check the second-order condition. (b) Find the maximum revenue. (c) If capacity is 40 units, find the best output and revenue, and explain why the FOC does not hold there. (d) Find the price elasticity of demand at $Q = 50$ implied by $P = R/Q$ and comment.', scheme: 'M1 R′ = e^{−Q/50}(1 − Q/50). A1 Q = 50. M1 R″ = e^{−Q/50}(−2/50 + Q/2500). A1 at 50: e^{−1}(−0.02) < 0: max. A1 R = 50/e ≈ 18.39. B1 (c) R′ > 0 on [0, 40]: increasing. A1 Q = 40, R = 40e^{−0.8} ≈ 17.97. B1 corner: constraint binds, moving inward lowers R. M1 (d) P = e^{−Q/50}, dP/dQ = −P/50, ε = (dQ/dP)(P/Q) = −50/Q. A1 at Q = 50, ε = −1: revenue maximised at unit elasticity.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
