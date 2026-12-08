/* Lesson: Marginal analysis and elasticity (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-marginal',
    subject: 'warwick-maths',
    title: 'Marginal analysis and elasticity',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Rules of differentiation, including the quotient and chain rules (previous lesson)',
        'Logs: $\\Delta \\ln x \\approx$ proportional change (exponentials lesson)'] },

      { id: 'b-h', type: 'h', text: 'Marginal functions' },
      { id: 'b-1', type: 'p', lines: ['A <b>marginal</b> quantity is a derivative: the extra $y$ from a small extra $x$',
        '>marginal cost $MC = dC/dq$; marginal revenue $MR = dR/dq$',
        '>marginal product of labour $MP_L = \\partial Q/\\partial L$; marginal utility $MU = dU/dx$',
        '>marginal propensity to consume $c_1 = dC/dY$ (goods market lesson)',
        'Approximation: $\\Delta y \\approx f\'(x)\\,\\Delta x$',
        '>$C(q) = 500 + 3q + 0.01q^2$ at $q = 100$: $MC = 5$, so 10 more units cost about £50 (exactly £51)'] },

      { id: 'c-h', type: 'h', text: 'Average and marginal' },
      { id: 'c-1', type: 'p', lines: ['For any total $T(x)$ with average $A(x) = T(x)/x$:',
        '>$A\'(x) = \\dfrac{1}{x}\\big(M(x) - A(x)\\big)$ (quotient rule)',
        '>the average rises when the marginal is above it, falls when below',
        'A cricket batting average works the same way: a score above your average raises it',
        'Product: $AP_L = Q/L$ is maximised where $MP_L = AP_L$; cost: $AC$ is minimised where $MC = AC$'] },

      { id: 'd-h', type: 'h', text: 'Elasticity' },
      { id: 'd-1', type: 'p', lines: ['Slopes depend on units (pounds or pence, litres or barrels); <b>elasticities</b> do not: they compare percentage changes',
        '<b>Point elasticity</b> of $y$ with respect to $x$:'] },
      { id: 'd-eq', type: 'eq', tex: '\\varepsilon_{y,x} = \\frac{dy}{dx}\\cdot\\frac{x}{y} = \\frac{d\\ln y}{d\\ln x} \\approx \\frac{\\%\\Delta y}{\\%\\Delta x}' },
      { id: 'd-2', type: 'p', lines: ['Price elasticity of demand $\\varepsilon = \\dfrac{dQ}{dP}\\dfrac{P}{Q}$: elastic if $|\\varepsilon| > 1$, inelastic if $|\\varepsilon| < 1$',
        'Income elasticity $\\dfrac{dQ}{dY}\\dfrac{Y}{Q}$: normal good if positive (necessity between 0 and 1, luxury above 1), inferior if negative',
        'Cross-price elasticity $\\dfrac{dQ_A}{dP_B}\\dfrac{P_B}{Q_A}$: substitutes if positive, complements if negative',
        'Supply elasticity, output elasticities of inputs, the interest elasticity of money demand: same formula'] },

      { id: 'e-h', type: 'h', text: 'Linear demand: elasticity changes along the line' },
      { id: 'e-1', type: 'p', lines: ['$Q = 100 - 2P$: $\\varepsilon = -2 \\cdot \\dfrac{P}{100 - 2P}$',
        '>$P = 10$: $-0.25$ (inelastic); $P = 25$: $-1$ (unit elastic, the midpoint); $P = 40$: $-4$ (elastic)',
        'A straight line has a constant slope but not a constant elasticity',
        'Revenue $R = PQ$ is maximised at the unit-elastic point: raising price raises revenue on the inelastic part, lowers it on the elastic part'] },
      { id: 'e-fig', type: 'fig', plot: { w: 420, h: 300, x: [0, 100], y: [0, 55], stepX: 20, stepY: 10, xLabel: 'quantity Q', yLabel: 'price P', polylines: [{ pts: [[0, 50], [100, 0]], color: 'navy' }], dots: [{ at: [50, 25], color: 'ink', label: '|ε| = 1 at P = 25', pos: 'ne' }, { at: [80, 10], color: 'green', label: 'P = 10: |ε| = 0.25', pos: 'ne' }, { at: [20, 40], color: 'red', label: 'P = 40: |ε| = 4', pos: 'ne' }], labels: [{ at: [8, 30], text: 'elastic', color: 'red', pos: 'e' }, { at: [60, 6], text: 'inelastic', color: 'green', pos: 'e' }] }, alt: 'Linear demand Q = 100 − 2P drawn with price on the vertical axis. Demand is elastic on the upper half (|ε| = 4 at P = 40), unit elastic at the midpoint P = 25, and inelastic on the lower half (|ε| = 0.25 at P = 10).' },

      { id: 'f-h', type: 'h', text: 'Arc elasticity' },
      { id: 'f-1', type: 'p', lines: ['With data for two points only, use the <b>midpoint</b> formula: $\\varepsilon \\approx \\dfrac{\\Delta Q / \\bar Q}{\\Delta P / \\bar P}$',
        '>same answer whether price rises or falls, unlike simple percentages',
        'Example: a train operator raises an off-peak fare from £20 to £25 and journeys fall from 120 to 100 thousand',
        '>$\\dfrac{-20/110}{5/22.5} \\approx -0.82$: inelastic, so revenue rises (from £2.4m to £2.5m)'] },

      { id: 'g-h', type: 'h', text: 'Elasticity rules from logs' },
      { id: 'g-1', type: 'p', lines: ['Because $\\varepsilon = d\\ln y / d\\ln x$:',
        '>power function $y = Ax^n$: $\\varepsilon = n$ everywhere',
        '>product $y = uv$: elasticities add',
        '>Cobb–Douglas $Q = AK^{\\alpha}L^{\\beta}$: output elasticity of labour is $\\beta$; and $\\beta = \\dfrac{MP_L}{AP_L}$',
        'Demand $Q = 0.5\\,Y^{0.8}P^{-1.2}$: income elasticity 0.8 (necessity), price elasticity $-1.2$',
        '>income up 5% and price up 10%: $\\%\\Delta Q \\approx 0.8(5) - 1.2(10) = -8\\%$; exactly $1.05^{0.8} \\times 1.1^{-1.2} - 1 \\approx -7.3\\%$'] },

      { id: 'h-h', type: 'h', text: 'Elasticities in real policy' },
      { id: 'h-1', type: 'p', lines: ['Short-run petrol demand is very inelastic (studies often find around $-0.1$ to $-0.3$), long-run more elastic as people change cars and commutes: why fuel duty raises reliable revenue',
        'Cigarette demand around $-0.4$ in many studies: taxes raise revenue and cut smoking, more so among young smokers',
        '<b>Tax incidence</b>: the share of a per-unit tax paid by consumers is $\\dfrac{\\varepsilon_S}{\\varepsilon_S + |\\varepsilon_D|}$: the less elastic side pays more',
        '>with $Q_d = 100 - 2P$ and $Q_s = -20 + 4P$ at $P = 20$, $Q = 60$: $|\\varepsilon_D| = \\tfrac{2}{3}$, $\\varepsilon_S = \\tfrac{4}{3}$; consumers pay $\\tfrac{4/3}{2} = \\tfrac{2}{3}$ of a small tax'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Marginal = derivative; $\\Delta y \\approx f\'\\Delta x$',
        'Average rises when marginal is above it; $A\' = (M - A)/x$',
        '$\\varepsilon = (dy/dx)(x/y) = d\\ln y/d\\ln x$; unit-free',
        'Linear demand: elasticity varies; revenue maximal where $|\\varepsilon| = 1$',
        'Power functions have constant elasticity; incidence falls on the less elastic side'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Give the sign and say elastic/inelastic in words',
        'Use the midpoint formula for two observations; the derivative for a function'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Demand is $Q = 200 - 4P$. Find the point price elasticity at $P = 20$, and the arc elasticity between $P = 20$ and $P = 25$.', scheme: 'M1 Q = 120, ε = −4 × 20/120. A1 −2/3. M1 Q: 120 → 100; (−20/110)/(5/22.5). A1 ≈ −0.82.' },
      { id: 'q2', marks: 6, tex: 'Output is $Q = 10K^{0.3}L^{0.7}$. Find the marginal and average products of labour and show that their ratio is constant. Estimate the percentage change in output if labour rises by 2% with capital fixed.', scheme: 'A1 MP_L = 7K^{0.3}L^{−0.3}. A1 AP_L = 10K^{0.3}L^{−0.3}. M1 ratio MP_L/AP_L. A1 = 0.7, the output elasticity. M1 %ΔQ ≈ 0.7 × 2. A1 ≈ 1.4% (exact 1.02^{0.7} − 1 ≈ 1.40%).' },
      { id: 'q3', marks: 8, tex: 'Demand for a good is $Q = 0.5Y^{0.8}P^{-1.2}$. (a) Find the income and price elasticities and classify the good. (b) Estimate the percentage change in quantity if income rises 5% and price rises 10%, then find it exactly. (c) Would a firm selling this good raise its revenue by raising its price? Explain.', scheme: 'A1 income elasticity 0.8. A1 price elasticity −1.2. B1 normal good, a necessity (0 < 0.8 < 1). M1 0.8 × 5 − 1.2 × 10. A1 ≈ −8%. A1 exact 1.05^{0.8} × 1.1^{−1.2} − 1 ≈ −7.3%. B1 elastic demand (|ε| > 1). B1 R = PQ ∝ P^{−0.2}: revenue falls as price rises.' },
      { id: 'q4', marks: 10, tex: 'Demand is $Q_d = 100 - 2P$ and supply $Q_s = -20 + 4P$. (a) Find the equilibrium and both elasticities there. (b) Use the incidence formula to predict the share of a small per-unit tax paid by consumers. (c) Check by solving for the equilibrium with a tax of 3 on sellers. (d) Explain, with an example, why governments tax goods with inelastic demand.', scheme: 'A1 P = 20, Q = 60. A1 ε_D = −2 × 20/60 = −2/3. A1 ε_S = 4 × 20/60 = 4/3. M1 share = ε_S/(ε_S + |ε_D|). A1 2/3. M1 100 − 2P = −20 + 4(P − 3). A1 P = 22: consumers pay 2 of 3. B1 sellers receive 19, pay 1: one third. B1 (d) inelastic demand: quantity changes little, so revenue large and deadweight loss small. B1 fuel duty, tobacco, alcohol; but burden falls on consumers, often regressive.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
