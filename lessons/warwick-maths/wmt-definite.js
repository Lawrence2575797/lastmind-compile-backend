/* Lesson: Definite integrals and their uses in economics (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-definite',
    subject: 'warwick-maths',
    title: 'Definite integrals and their uses in economics',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Antiderivatives, substitution and parts (previous lesson)',
        'Continuous discounting $e^{-rt}$ (exponentials and logs lesson)',
        'Consumer and producer surplus (micro market lessons)'] },

      { id: 'b-h', type: 'h', text: 'Area under a curve' },
      { id: 'b-1', type: 'p', lines: ['Split $[a, b]$ into $n$ strips of width $\\Delta x$; the area under $f$ is roughly $\\sum f(x_i)\\Delta x$',
        'As the strips get thinner the sum tends to a limit, the <b>definite integral</b> $\\int_a^b f(x)\\,dx$',
        'In economics, adding up a marginal quantity over a range gives a total: adding marginal cost unit by unit gives the extra cost'] },
      { id: 'b-2', type: 'p', lines: ['<b>Fundamental theorem of calculus</b>: if $F\' = f$,'] },
      { id: 'b-eq', type: 'eq', tex: '\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)' },
      { id: 'b-3', type: 'p', lines: ['Why: the area up to $x$ grows, as $x$ moves, at the rate $f(x)$ (the height of the last strip), so area is an antiderivative; the constant cancels in $F(b) - F(a)$',
        'Example: $\\int_1^3 (3x^2 + 2x)\\,dx = [x^3 + x^2]_1^3 = 36 - 2 = 34$',
        'Area below the axis counts as negative',
        'Properties: $\\int_a^b = \\int_a^c + \\int_c^b$; $\\int_b^a = -\\int_a^b$'] },

      { id: 'c-h', type: 'h', text: 'Totals from marginals over a range' },
      { id: 'c-1', type: 'p', lines: ['$MC = 3q^2 - 12q + 20$: the extra cost of raising output from 2 to 5 is',
        '>$\\int_2^5 MC\\,dq = [q^3 - 6q^2 + 20q]_2^5 = 75 - 24 = 51$',
        '>the same as $TC(5) - TC(2) = 125 - 74$: fixed cost cancels, so it is not needed',
        'Average value of $f$ on $[a, b]$: $\\dfrac{1}{b - a}\\int_a^b f\\,dx$; here $51/3 = 17$ per extra unit'] },

      { id: 'd-h', type: 'h', text: 'Consumer and producer surplus' },
      { id: 'd-1', type: 'p', lines: ['Demand $P = 100 - 2q$, supply $P = 10 + q$: equilibrium $100 - 2q = 10 + q$, so $q = 30$, $P = 40$',
        'The demand curve gives each buyer’s willingness to pay; consumers pay 40 for each unit',
        '>$CS = \\int_0^{30} (100 - 2q)\\,dq - 40 \\times 30 = 2100 - 1200 = 900$',
        '>$PS = 40 \\times 30 - \\int_0^{30} (10 + q)\\,dq = 1200 - 750 = 450$',
        'With straight lines these are triangles ($\\tfrac{1}{2} \\times 30 \\times 60 = 900$); the integral is needed when demand curves',
        '>$P = 90 - q^2/10$ at price 50: $q = 20$; $CS = \\int_0^{20}(90 - q^2/10)\\,dq - 1000 = 1800 - 266.7 - 1000 \\approx 533.3$'] },
      { id: 'd-fig', type: 'fig', plot: { w: 420, h: 300, x: [0, 50], y: [0, 100], stepX: 10, stepY: 20, xLabel: 'quantity q', yLabel: 'price P', polylines: [{ pts: [[0, 100], [50, 0]], color: 'navy' }, { pts: [[0, 10], [50, 60]], color: 'green' }, { pts: [[0, 40], [30, 40]], color: 'muted', dash: true }], dots: [{ at: [30, 40], color: 'ink' }], labels: [{ at: [6, 58], text: 'CS = 900', color: 'navy', pos: 'e' }, { at: [6, 30], text: 'PS = 450', color: 'green', pos: 'e' }, { at: [38, 30], text: 'demand', color: 'navy', pos: 'e' }, { at: [40, 54], text: 'supply', color: 'green', pos: 'w' }] }, alt: 'Demand P = 100 − 2q and supply P = 10 + q cross at q = 30, P = 40. Consumer surplus is the triangle between demand and the price 40, area 900; producer surplus is the triangle between the price and supply, area 450.' },

      { id: 'e-h', type: 'h', text: 'The deadweight loss of a tax' },
      { id: 'e-1', type: 'p', lines: ['A tax of 6 per unit: buyers pay $P_d$, sellers receive $P_d - 6$',
        '>$100 - 2q = 10 + q + 6$: $q = 28$, buyers pay 44, sellers get 38',
        '>tax revenue $6 \\times 28 = 168$; $CS = 784$, $PS = 392$',
        '>total $784 + 392 + 168 = 1344$, against $1350$ before: <b>deadweight loss</b> 6',
        'The loss is the surplus on the 2 units no longer traded: $\\int_{28}^{30}\\big[(100 - 2q) - (10 + q)\\big]\\,dq = [90q - 1.5q^2]_{28}^{30} = 6$',
        'Buyers bear 4 of the 6, sellers 2: the steeper (less elastic) side bears more'] },

      { id: 'f-h', type: 'h', text: 'Present value of a stream' },
      { id: 'f-1', type: 'p', lines: ['Income at rate $R(t)$ per year, discounted continuously at rate $r$:'] },
      { id: 'f-eq', type: 'eq', tex: 'PV = \\int_0^T R(t)\\,e^{-rt}\\,dt' },
      { id: 'f-2', type: 'p', lines: ['Constant $R$: $PV = R\\left[\\dfrac{-e^{-rt}}{r}\\right]_0^T = \\dfrac{R}{r}\\big(1 - e^{-rT}\\big)$',
        '>£1,000 a year for 10 years at 5%: $20{,}000(1 - e^{-0.5}) \\approx$ £7,869',
        '<b>Improper integral</b>: let $T \\to \\infty$; $e^{-rT} \\to 0$, so a perpetuity is worth $R/r = $ £20,000',
        'Growing at rate $g < r$: $\\int_0^\\infty Re^{(g - r)t}\\,dt = \\dfrac{R}{r - g}$; at $g = 2\\%$, £33,333',
        '>this is the Gordon growth model for share prices: small changes in $r - g$ move the value a lot, one reason stock markets are so volatile'] },

      { id: 'g-h', type: 'h', text: 'Inequality: the Gini coefficient' },
      { id: 'g-1', type: 'p', lines: ['The Lorenz curve $L(x)$ gives the share of income held by the poorest fraction $x$ of people; perfect equality is $L(x) = x$',
        'Gini $= \\dfrac{\\text{area between } x \\text{ and } L}{\\text{area under } x} = 1 - 2\\int_0^1 L(x)\\,dx$',
        '>$L(x) = x^2$: $\\int_0^1 x^2\\,dx = \\tfrac{1}{3}$, Gini $= \\tfrac{1}{3}$',
        '>$L(x) = x^3$: Gini $= 1 - \\tfrac{2}{4} = 0.5$',
        'The UK Gini for disposable household income has been around 0.33–0.36 in recent decades, high among western European countries'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$\\int_a^b f = F(b) - F(a)$: area, or the total of a marginal over a range',
        'CS = area under demand above price; PS = area above supply below price',
        'Deadweight loss = lost surplus on units not traded',
        '$PV = \\int R e^{-rt}dt$; perpetuity $R/r$; growing $R/(r - g)$; Gini $= 1 - 2\\int_0^1 L$'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Write the integral with its limits before evaluating',
        'Sketch the diagram for surplus questions and check triangles against the integral'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Evaluate (a) $\\int_1^3 (3x^2 + 2x)\\,dx$ and (b) $\\int_0^2 e^x\\,dx$.', scheme: 'M1 [x³ + x²]. A1 (a) 36 − 2 = 34. M1 [e^x]. A1 (b) e² − 1 ≈ 6.389.' },
      { id: 'q2', marks: 6, tex: 'Demand is $P = 100 - 2q$ and supply $P = 10 + q$. Find the equilibrium, and use integration to find consumer and producer surplus.', scheme: 'A1 q = 30, P = 40. M1 CS = ∫₀³⁰(100 − 2q)dq − 1200. A1 2100 − 1200 = 900. M1 PS = 1200 − ∫₀³⁰(10 + q)dq. A1 1200 − 750 = 450. B1 total surplus 1350.' },
      { id: 'q3', marks: 8, tex: 'In the market of Q2 a tax of 6 per unit is imposed on sellers. Find the new quantity, the prices paid by buyers and received by sellers, tax revenue, and the deadweight loss (by integration). Who bears more of the tax, and why?', scheme: 'M1 100 − 2q = 16 + q. A1 q = 28. A1 buyers pay 44, sellers get 38. A1 revenue 168. M1 DWL = ∫₂₈³⁰(90 − 3q)dq. A1 = 6. B1 buyers bear 4, sellers 2. B1 demand is steeper (less elastic) than supply here.' },
      { id: 'q4', marks: 10, tex: 'A project yields £1,000 a year, received continuously, and the discount rate is 5%. (a) Find its present value over 10 years. (b) Find its value if it lasts for ever. (c) Find the value of a perpetual stream starting at £1,000 and growing at 2% a year. (d) Use integration by parts to show $\\int_0^\\infty te^{-rt}\\,dt = 1/r^2$ and evaluate it at $r = 0.05$. (e) Explain why the value in (c) is very sensitive to $g$.', scheme: 'M1 PV = ∫₀¹⁰ 1000e^{−0.05t}dt. A1 = 20,000(1 − e^{−0.5}) ≈ £7,869. A1 (b) 1000/0.05 = £20,000. M1 (c) ∫₀^∞ 1000e^{−0.03t}dt. A1 £33,333. M1 (d) u = t, dv = e^{−rt}: [−te^{−rt}/r] + (1/r)∫e^{−rt}dt. A1 = 0 + 1/r². A1 = 400. B1 (e) value R/(r − g): a small denominator. B1 g = 3% gives 50,000: a 1-point change in g raises value by half.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
