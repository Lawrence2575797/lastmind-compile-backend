/* Lesson: Rules of differentiation (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-diff-rules',
    subject: 'warwick-maths',
    title: 'Rules of differentiation',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The derivative as a limit, and first principles for $x^2$, $x^3$, $1/x$ (previous lesson)',
        'Index laws: write $\\sqrt{x} = x^{1/2}$, $\\dfrac{1}{x^2} = x^{-2}$ (algebra lesson)',
        'Exponentials and logarithms (exponentials lesson)'] },

      { id: 'b-h', type: 'h', text: 'The basic rules' },
      { id: 'b-eq', type: 'eq', tex: '\\begin{array}{ll} \\dfrac{d}{dx}\\,c = 0 & \\dfrac{d}{dx}\\,x^n = nx^{n-1} \\\\[8pt] \\dfrac{d}{dx}\\,[c\\,f] = c\\,f\' & \\dfrac{d}{dx}\\,[f + g] = f\' + g\' \\\\[8pt] \\dfrac{d}{dx}\\,e^x = e^x & \\dfrac{d}{dx}\\,\\ln x = \\dfrac{1}{x} \\end{array}' },
      { id: 'b-1', type: 'p', lines: ['A constant does not change, so its slope is 0: fixed cost drops out of marginal cost',
        'Power rule works for any real $n$: $\\dfrac{d}{dx}\\sqrt{x} = \\tfrac{1}{2}x^{-1/2}$, $\\dfrac{d}{dx}x^{-2} = -2x^{-3}$',
        '$e^x$ is the function equal to its own slope: why it describes growth at a constant rate',
        '$\\ln x$ has slope $1/x$: each extra unit adds less, as with log utility',
        'Other bases: $\\dfrac{d}{dx}a^x = a^x\\ln a$, since $a^x = e^{x\\ln a}$'] },

      { id: 'c-h', type: 'h', text: 'The product rule' },
      { id: 'c-eq', type: 'eq', tex: '\\frac{d}{dx}\\big[f(x)g(x)\\big] = f\'(x)g(x) + f(x)g\'(x)' },
      { id: 'c-1', type: 'p', lines: ['Why: the area of a rectangle $f \\times g$ grows by a strip $f\'\\,dx \\times g$ along one side and $f \\times g\'\\,dx$ along the other (the corner is negligible)',
        'Revenue $R(Q) = P(Q)\\,Q$ with inverse demand $P(Q)$:',
        '>$MR = P + Q\\dfrac{dP}{dQ}$: selling one more unit brings its price, but lowers the price on all the others',
        '>since $\\dfrac{dP}{dQ} < 0$, $MR < P$ for a firm facing downward-sloping demand (monopoly lesson in micro)',
        'Writing $\\varepsilon = \\dfrac{dQ}{dP}\\dfrac{P}{Q}$: $MR = P\\left(1 + \\dfrac{1}{\\varepsilon}\\right) = P\\left(1 - \\dfrac{1}{|\\varepsilon|}\\right)$'] },

      { id: 'd-h', type: 'h', text: 'The quotient rule' },
      { id: 'd-eq', type: 'eq', tex: '\\frac{d}{dx}\\left[\\frac{f}{g}\\right] = \\frac{f\'g - fg\'}{g^2}' },
      { id: 'd-1', type: 'p', lines: ['From the product rule applied to $f \\cdot g^{-1}$',
        'Average cost $AC(q) = \\dfrac{C(q)}{q}$: $AC\'(q) = \\dfrac{qC\'(q) - C(q)}{q^2} = \\dfrac{1}{q}\\big(MC - AC\\big)$',
        '>so AC falls when $MC < AC$, rises when $MC > AC$, and is flat (its minimum) where $MC = AC$',
        '>this is why the MC curve cuts the AC curve at its lowest point: a fact of algebra, not of any particular firm'] },
      { id: 'd-fig', type: 'fig', plot: { w: 420, h: 300, x: [0, 50], y: [0, 60], stepX: 10, stepY: 10, xLabel: 'output q', yLabel: '£ per unit', curves: [{ fn: function (q) { var v = 200 / q + 5 + 0.5 * q; return (q <= 0 || v > 60) ? NaN : v; }, color: 'navy' }, { fn: function (q) { return 5 + q; }, color: 'red' }], dots: [{ at: [20, 25], color: 'ink' }], labels: [{ at: [20, 21], text: 'MC = AC = 25 at q = 20', color: 'ink', pos: 'e' }, { at: [6, 48], text: 'AC = 200/q + 5 + 0.5q', color: 'navy', pos: 'e' }, { at: [44, 49], text: 'MC = 5 + q', color: 'red', pos: 'nw' }] }, alt: 'For total cost 200 + 5q + 0.5q squared, marginal cost 5 + q is a rising line and average cost is U-shaped. MC crosses AC at q = 20, where AC reaches its minimum of 25.' },

      { id: 'e-h', type: 'h', text: 'The chain rule' },
      { id: 'e-eq', type: 'eq', tex: '\\frac{d}{dx}\\,f\\big(g(x)\\big) = f\'\\big(g(x)\\big)\\cdot g\'(x) \\qquad \\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}' },
      { id: 'e-1', type: 'p', lines: ['Rates multiply along a chain: if output rises 3 units per worker and revenue £10 per unit, revenue rises £30 per worker',
        'Examples',
        '>$(3x^2 + 1)^5$: outer $u^5$, inner $3x^2 + 1$: $5(3x^2 + 1)^4 \\cdot 6x = 30x(3x^2 + 1)^4$',
        '>$e^{rt}$: $re^{rt}$; so $\\dfrac{d}{dt}Y_0e^{gt} = gY$: growth at rate $g$',
        '>$\\ln f(x)$: $\\dfrac{f\'(x)}{f(x)}$: the derivative of a log is the <b>proportional</b> rate of change',
        'Marginal revenue product of labour: $\\dfrac{dR}{dL} = \\dfrac{dR}{dq}\\cdot\\dfrac{dq}{dL} = MR \\times MP_L$ (factor markets lesson)'] },

      { id: 'f-h', type: 'h', text: 'Elasticity with derivatives' },
      { id: 'f-1', type: 'p', lines: ['Point elasticity $\\varepsilon = \\dfrac{dQ}{dP}\\cdot\\dfrac{P}{Q} = \\dfrac{d\\ln Q}{d\\ln P}$',
        'Demand $Q = 100e^{-0.05P}$: $\\dfrac{dQ}{dP} = -0.05Q$, so $\\varepsilon = -0.05P$',
        '>elastic above $P = 20$, inelastic below; revenue $PQ$ is maximised where $|\\varepsilon| = 1$, at $P = 20$',
        'Constant-elasticity demand $Q = AP^{-1.5}$: $\\varepsilon = -1.5$ at every price (exponentials lesson)'] },

      { id: 'g-h', type: 'h', text: 'Higher derivatives' },
      { id: 'g-1', type: 'p', lines: ['$f\'\'(x)$ is the derivative of $f\'$: how fast the slope changes',
        '$C(q) = 500 + 3q + 0.01q^2$: $C\' = 3 + 0.02q$, $C\'\' = 0.02 > 0$: marginal cost rising',
        '$f(L) = \\sqrt{L}$: $f\' = \\tfrac{1}{2}L^{-1/2} > 0$, $f\'\' = -\\tfrac{1}{4}L^{-3/2} < 0$: diminishing marginal product',
        'The sign of $f\'\'$ decides curvature (concavity lesson) and separates maxima from minima (optimisation lesson)'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Power, constant, sum; $e^x \\to e^x$; $\\ln x \\to 1/x$; $a^x \\to a^x\\ln a$',
        'Product: $f\'g + fg\'$; $MR = P + Q\\,dP/dQ = P(1 - 1/|\\varepsilon|)$',
        'Quotient: $(f\'g - fg\')/g^2$; AC is minimised where $MC = AC$',
        'Chain: multiply rates; $(\\ln f)\' = f\'/f$',
        'Elasticity $= d\\ln Q/d\\ln P$'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Rewrite roots and fractions as powers before differentiating',
        'Name the rule you are using and identify the inner and outer functions for the chain rule'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Differentiate (a) $4x^3 - 6\\sqrt{x} + \\dfrac{2}{x^2}$ and (b) $(3x^2 + 1)^5$.', scheme: 'M1 rewrite as 4x³ − 6x^{1/2} + 2x^{−2}. A1 12x² − 3x^{−1/2} − 4x^{−3}. M1 chain rule. A1 30x(3x² + 1)⁴.' },
      { id: 'q2', marks: 6, tex: 'Differentiate (a) $x^2e^{3x}$, (b) $\\dfrac{\\ln x}{x}$, (c) $\\dfrac{2x + 1}{x - 3}$.', scheme: 'M1 product rule. A1 e^{3x}(2x + 3x²). M1 quotient rule. A1 (1 − ln x)/x². M1 [2(x − 3) − (2x + 1)]/(x − 3)². A1 −7/(x − 3)².' },
      { id: 'q3', marks: 8, tex: 'A monopolist faces inverse demand $P = 120 - 2Q$. (a) Find total and marginal revenue. (b) Show, using the product rule, that $MR = P\\left(1 - \\dfrac{1}{|\\varepsilon|}\\right)$. (c) Verify this at $Q = 20$. (d) Explain why a monopolist never produces where demand is inelastic.', scheme: 'A1 R = 120Q − 2Q². A1 MR = 120 − 4Q. M1 MR = P + Q dP/dQ. M1 = P(1 + (Q/P)(dP/dQ)) = P(1 + 1/ε). A1 at Q = 20: P = 80, MR = 40. A1 ε = (dQ/dP)(P/Q) = (−½)(80/20) = −2; 80(1 − ½) = 40. B1 inelastic: |ε| < 1 so MR < 0. B1 cutting output would raise revenue and lower cost, so profit maximum needs MR = MC > 0: elastic range.' },
      { id: 'q4', marks: 10, tex: '(a) Using the quotient rule, show that average cost is at a minimum where marginal cost equals average cost. Verify for $C(q) = 200 + 5q + 0.5q^2$. (b) Demand is $Q = 100e^{-0.05P}$. Find the price elasticity, the price that maximises revenue, and the maximum revenue.', scheme: 'M1 AC′ = (qC′ − C)/q². A1 = (MC − AC)/q. B1 zero when MC = AC; negative before, positive after: minimum. M1 MC = 5 + q, AC = 200/q + 5 + 0.5q. A1 equal when 0.5q = 200/q: q = 20, AC = MC = 25. M1 dQ/dP = −5e^{−0.05P}. A1 ε = −0.05P. M1 R = 100Pe^{−0.05P}; R′ = 100e^{−0.05P}(1 − 0.05P) = 0. A1 P = 20 (where |ε| = 1). A1 R = 2000e^{−1} ≈ 735.8.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
