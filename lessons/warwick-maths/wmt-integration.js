/* Lesson: Integration: antiderivatives and rules (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-integration',
    subject: 'warwick-maths',
    title: 'Integration: antiderivatives and rules',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Derivatives of powers, $e^x$ and $\\ln x$ (derivative and rules lessons)',
        'The chain rule and product rule (rules lesson)',
        'Marginal and total quantities: $MC = dTC/dq$ (marginal analysis lesson)'] },

      { id: 'b-h', type: 'h', text: 'Going back from marginal to total' },
      { id: 'b-1', type: 'p', lines: ['Differentiation turns a total into a marginal; often economics gives us the marginal and we want the total',
        '>marginal cost, and we want total cost',
        '>a flow (investment per year, emissions per year, a budget deficit), and we want the stock it builds (capital, CO₂ in the air, public debt)',
        '$F$ is an <b>antiderivative</b> of $f$ if $F\'(x) = f(x)$; we write'] },
      { id: 'b-eq', type: 'eq', tex: '\\int f(x)\\,dx = F(x) + C' },
      { id: 'b-2', type: 'p', lines: ['$C$ is the <b>constant of integration</b>: differentiating kills constants, so the marginal alone cannot tell us the level',
        'Always check an answer by differentiating it'] },

      { id: 'c-h', type: 'h', text: 'The basic rules' },
      { id: 'c-1', type: 'p', lines: ['Each is a differentiation rule read backwards:',
        '>$\\displaystyle\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ for $n \\ne -1$ (raise the power, divide by the new power)',
        '>$\\displaystyle\\int \\frac{1}{x}\\,dx = \\ln|x| + C$ (the missing case $n = -1$)',
        '>$\\displaystyle\\int e^{kx}\\,dx = \\frac{e^{kx}}{k} + C$',
        '<b>Linearity</b>: $\\int (af + bg)\\,dx = a\\int f\\,dx + b\\int g\\,dx$',
        'Example: $\\int (6x^2 - 4x + 5)\\,dx = 2x^3 - 2x^2 + 5x + C$',
        'Example: $\\int \\left(\\dfrac{3}{x} + e^{2x}\\right)dx = 3\\ln x + \\tfrac{1}{2}e^{2x} + C$ ($x > 0$)',
        'Example: $\\int \\sqrt{x}\\,dx = \\int x^{1/2}\\,dx = \\tfrac{2}{3}x^{3/2} + C$'] },

      { id: 'd-h', type: 'h', text: 'Total cost from marginal cost' },
      { id: 'd-1', type: 'p', lines: ['$MC = 3q^2 - 12q + 20$ and fixed cost 50',
        '>$TC = \\int MC\\,dq = q^3 - 6q^2 + 20q + C$',
        '>$TC(0) = C$ = fixed cost, so $C = 50$: $TC = q^3 - 6q^2 + 20q + 50$',
        '>check: $TC(5) = 125 - 150 + 100 + 50 = 125$',
        'The constant of integration has a meaning: the cost of producing nothing',
        'Two firms with the same MC but different fixed costs have parallel TC curves: same slope at every $q$, shifted vertically',
        'From marginal revenue: $MR = 100 - 4q$ gives $TR = 100q - 2q^2 + C$, and $TR(0) = 0$ forces $C = 0$; then $P = TR/q = 100 - 2q$ is the demand curve'] },
      { id: 'd-fig', type: 'fig', plot: { w: 420, h: 300, x: [0, 7], y: [0, 300], stepX: 1, stepY: 50, xLabel: 'output q', yLabel: 'total cost', curves: [{ fn: function (q) { return q * q * q - 6 * q * q + 20 * q + 50; }, color: 'navy' }, { fn: function (q) { var v = q * q * q - 6 * q * q + 20 * q + 100; return v > 300 ? NaN : v; }, color: 'green' }], labels: [{ at: [0.2, 38], text: 'fixed cost 50', color: 'navy', pos: 'e' }, { at: [0.2, 145], text: 'fixed cost 100', color: 'green', pos: 'e' }] }, alt: 'Two total cost curves with the same marginal cost 3q² − 12q + 20, one starting at 50 and one at 100. They are vertical shifts of each other: at every output their slopes are equal.' },

      { id: 'e-h', type: 'h', text: 'Integration by substitution' },
      { id: 'e-1', type: 'p', lines: ['The chain rule backwards: if the integrand is $g\'(x) \\times$ (a function of $g(x)$), substitute $u = g(x)$, $du = g\'(x)\\,dx$',
        '$\\int 2x(x^2 + 1)^3\\,dx$: $u = x^2 + 1$, $du = 2x\\,dx$, so $\\int u^3\\,du = \\tfrac{u^4}{4} = \\tfrac{(x^2 + 1)^4}{4} + C$',
        '$\\int x e^{x^2}\\,dx$: $u = x^2$, $du = 2x\\,dx$: $\\tfrac{1}{2}\\int e^u\\,du = \\tfrac{1}{2}e^{x^2} + C$',
        '$\\int \\dfrac{x}{x^2 + 4}\\,dx = \\tfrac{1}{2}\\ln(x^2 + 4) + C$',
        'Useful pattern: $\\int \\dfrac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$'] },

      { id: 'f-h', type: 'h', text: 'Integration by parts' },
      { id: 'f-1', type: 'p', lines: ['The product rule backwards: $(uv)\' = u\'v + uv\'$ integrates to'] },
      { id: 'f-eq', type: 'eq', tex: '\\int u\\,\\frac{dv}{dx}\\,dx = uv - \\int v\\,\\frac{du}{dx}\\,dx' },
      { id: 'f-2', type: 'p', lines: ['Choose $u$ to be the part that gets simpler when differentiated',
        '$\\int x e^x\\,dx$: $u = x$, $dv/dx = e^x$: $xe^x - \\int e^x\\,dx = (x - 1)e^x + C$',
        '$\\int \\ln x\\,dx$: $u = \\ln x$, $dv/dx = 1$: $x\\ln x - \\int x \\cdot \\tfrac{1}{x}\\,dx = x\\ln x - x + C$',
        'Used for discounted streams with growth: present values of $te^{-rt}$ (next lesson)'] },

      { id: 'g-h', type: 'h', text: 'Stocks from flows' },
      { id: 'g-1', type: 'p', lines: ['Net investment is the rate of change of the capital stock: $\\dfrac{dK}{dt} = I(t)$',
        '>$I(t) = 3\\sqrt{t}$, $K(0) = 100$: $K = 2t^{3/2} + 100$; after 4 years $K = 116$',
        'Public debt rises by each year’s deficit: the debt is the accumulated sum of past deficits (less surpluses)',
        'Carbon dioxide concentration depends on accumulated emissions, which is why climate targets are framed as a total carbon budget rather than an annual rate'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$\\int f\\,dx = F + C$ with $F\' = f$; check by differentiating',
        '$\\int x^n = \\dfrac{x^{n+1}}{n+1}$ ($n \\ne -1$); $\\int \\tfrac{1}{x} = \\ln|x|$; $\\int e^{kx} = \\tfrac{1}{k}e^{kx}$',
        'Substitution reverses the chain rule; parts reverses the product rule',
        'Total from marginal: the constant is fixed cost, or set by $TR(0) = 0$'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Never drop $+C$; find it from a stated condition',
        'Show the substitution or the choice of $u$ and $dv/dx$'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find (a) $\\int (6x^2 - 4x + 5)\\,dx$ and (b) $\\int \\left(\\dfrac{3}{x} + e^{2x}\\right)dx$ for $x > 0$.', scheme: 'M1 power rule term by term. A1 (a) 2x³ − 2x² + 5x + C. M1 ∫1/x = ln x, ∫e^{2x} = ½e^{2x}. A1 (b) 3 ln x + ½e^{2x} + C.' },
      { id: 'q2', marks: 6, tex: 'A firm has $MC = 3q^2 - 12q + 20$ and fixed cost 50. Find total cost, average variable cost, and the output at which AVC is minimised. Show that MC = AVC there.', scheme: 'M1 integrate. A1 TC = q³ − 6q² + 20q + 50. A1 AVC = q² − 6q + 20. M1 dAVC/dq = 2q − 6 = 0. A1 q = 3, AVC = 11. A1 MC(3) = 27 − 36 + 20 = 11 = AVC.' },
      { id: 'q3', marks: 8, tex: 'Find (a) $\\int 2x(x^2 + 1)^3\\,dx$; (b) $\\int \\dfrac{x}{x^2 + 4}\\,dx$; (c) $\\int xe^x\\,dx$; (d) $\\int \\ln x\\,dx$. Check (c) by differentiating.', scheme: 'M1 (a) u = x² + 1. A1 (x² + 1)⁴/4 + C. M1 (b) f′/f form. A1 ½ ln(x² + 4) + C. M1 (c) parts, u = x. A1 (x − 1)e^x + C. A1 (d) x ln x − x + C. B1 d/dx[(x − 1)e^x] = e^x + (x − 1)e^x = xe^x.' },
      { id: 'q4', marks: 10, tex: 'A firm has $MR = 100 - 4q$, $MC = 10 + 2q$ and fixed cost 200. (a) Find total revenue and the demand curve. (b) Find total cost. (c) Find the profit-maximising output, price and profit. (d) If fixed cost rises to 300, what happens to output and profit? Explain.', scheme: 'M1 integrate MR. A1 TR = 100q − 2q² (TR(0) = 0). A1 P = 100 − 2q. A1 (b) TC = 200 + 10q + q². M1 (c) MR = MC: 100 − 4q = 10 + 2q. A1 q = 15, P = 70. M1 π = 1050 − 575. A1 π = 475. B1 (d) q = 15 unchanged, π = 375. B1 fixed cost is the constant of integration: it does not change MC, so it does not change the marginal decision (it matters only for whether to stay in business).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
