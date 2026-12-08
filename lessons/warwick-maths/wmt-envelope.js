/* Lesson: Shadow prices and the envelope theorem (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-envelope',
    subject: 'warwick-maths',
    title: 'Shadow prices and the envelope theorem',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Lagrange multipliers and their interpretation (previous lesson)',
        'The multivariable chain rule (total differential lesson)',
        'Short-run and long-run costs (micro cost lessons)'] },

      { id: 'b-h', type: 'h', text: 'Value functions' },
      { id: 'b-1', type: 'p', lines: ['Many optimisation problems contain a <b>parameter</b> $a$ (a price, income, a tax rate): $V(a) = \\max_x f(x, a)$',
        '$V$ is the <b>value function</b>: the best achievable value for each $a$',
        '>the profit function $\\pi(p)$, the cost function $C(w, r, Q)$, the indirect utility function $V(p_x, p_y, M)$',
        'Question: how does $V$ change when $a$ changes?'] },

      { id: 'c-h', type: 'h', text: 'The envelope theorem' },
      { id: 'c-1', type: 'p', lines: ['Write $V(a) = f(x^*(a), a)$ and use the chain rule:',
        '>$V\'(a) = f_x(x^*, a)\\dfrac{dx^*}{da} + f_a(x^*, a)$',
        '>at the optimum $f_x = 0$, so the first term vanishes'] },
      { id: 'c-eq', type: 'eq', tex: '\\frac{dV}{da} = \\frac{\\partial f}{\\partial a}\\bigg|_{x = x^*(a)}' },
      { id: 'c-2', type: 'p', lines: ['In words: to find how the optimal value responds to a parameter, you can <b>ignore</b> how the choice re-adjusts; only the direct effect counts, to first order',
        'Why: at an optimum, small changes in the choice have no first-order effect on the value (the top of the hill is flat)',
        'Constrained version: for $V(c) = \\max f$ s.t. $g = c$, $\\dfrac{dV}{dc} = \\lambda$: the multiplier is the shadow price'] },

      { id: 'd-h', type: 'h', text: 'Hotelling’s lemma' },
      { id: 'd-1', type: 'p', lines: ['A competitive firm: $\\pi(p) = \\max_q\\, pq - C(q)$',
        'Envelope: $\\pi\'(p) = \\dfrac{\\partial}{\\partial p}(pq - C(q)) = q^*(p)$: the derivative of the profit function is the supply function',
        'Check with $C = q^2 + 10$: $q^* = p/2$, $\\pi(p) = p^2/4 - 10$, $\\pi\'(p) = p/2 = q^*$',
        'At $p = 20$, a 1p rise in price raises profit by about 10p: just the 10 units already being sold times the price rise'] },

      { id: 'e-h', type: 'h', text: 'Shephard’s lemma' },
      { id: 'e-1', type: 'p', lines: ['The cost function $C(w, r, Q) = \\min\\, wL + rK$ s.t. output $Q$',
        'Envelope: $\\dfrac{\\partial C}{\\partial w} = L^*$, $\\dfrac{\\partial C}{\\partial r} = K^*$: input demands',
        'For $Q = 4K^{1/2}L^{1/2}$: $C(w, r, Q) = \\dfrac{Q\\sqrt{wr}}{2}$ (check: $w = 16$, $r = 25$ gives $10Q$, as in the previous lesson)',
        '>$\\dfrac{\\partial C}{\\partial w} = \\dfrac{Q}{4}\\sqrt{\\dfrac{r}{w}} = \\dfrac{80}{4} \\times \\dfrac{5}{4} = 25 = L^*$',
        'Practical meaning: if the wage rises by £1 an hour, the cost of the current output rises by about £1 × hours currently used, even though the firm will substitute toward capital: substitution is a second-order saving'] },

      { id: 'f-h', type: 'h', text: 'Roy’s identity' },
      { id: 'f-1', type: 'p', lines: ['Indirect utility $V(p_x, p_y, M)$; envelope applied to the Lagrangian:',
        '>$\\dfrac{\\partial V}{\\partial M} = \\lambda$, $\\dfrac{\\partial V}{\\partial p_x} = -\\lambda x^*$',
        'So $x^* = -\\dfrac{\\partial V / \\partial p_x}{\\partial V / \\partial M}$',
        'Example: $U = x^{1/2}y^{1/2}$ gives $V = \\dfrac{M}{2\\sqrt{p_xp_y}}$; $-\\dfrac{\\partial V/\\partial p_x}{\\partial V/\\partial M} = \\dfrac{M}{2p_x}$, the demand found before'] },

      { id: 'g-h', type: 'h', text: 'The original envelope: long-run cost' },
      { id: 'g-1', type: 'p', lines: ['Short run: capital fixed at $K$. With $Q = 4\\sqrt{KL}$, $w = 16$, $r = 25$: $L = \\dfrac{Q^2}{16K}$, so $SRAC = \\dfrac{Q}{K} + \\dfrac{25K}{Q}$',
        'Long run: capital chosen too, $LRAC = 10$ (constant returns)',
        'Each SRAC touches the LRAC at the output for which its $K$ is the best choice ($Q = 5K$), and lies above it elsewhere',
        'The LRAC is the <b>envelope</b> of the SRAC curves: the theorem’s name comes from this picture (Viner, 1931)'] },
      { id: 'g-fig', type: 'fig', plot: { w: 440, h: 300, x: [0, 100], y: [0, 20], stepX: 20, stepY: 5, xLabel: 'output Q', yLabel: 'cost per unit', curves: [{ fn: function (Q) { var v = Q / 6 + 150 / Q; return (Q <= 0 || v > 20) ? NaN : v; }, color: 'navy' }, { fn: function (Q) { var v = Q / 10 + 250 / Q; return (Q <= 0 || v > 20) ? NaN : v; }, color: 'green' }, { fn: function (Q) { var v = Q / 14 + 350 / Q; return (Q <= 0 || v > 20) ? NaN : v; }, color: 'red' }], polylines: [{ pts: [[0, 10], [100, 10]], color: 'ink', dash: true }], dots: [{ at: [30, 10], color: 'navy' }, { at: [50, 10], color: 'green' }, { at: [70, 10], color: 'red' }], labels: [{ at: [30, 9.2], text: 'K = 6', color: 'navy', pos: 's' }, { at: [50, 9.2], text: 'K = 10', color: 'green', pos: 's' }, { at: [70, 9.2], text: 'K = 14', color: 'red', pos: 's' }, { at: [99, 7.4], text: 'LRAC = 10', color: 'ink', pos: 'w' }] }, alt: 'Short-run average cost curves for capital fixed at 6, 10 and 14 are U-shaped and each touches the flat long-run average cost of 10 at outputs 30, 50 and 70 respectively. The long-run curve is their envelope.' },

      { id: 'h-h', type: 'h', text: 'Shadow prices in policy' },
      { id: 'h-1', type: 'p', lines: ['Cap-and-trade: the EU Emissions Trading System caps total emissions; the permit price is the shadow price of the cap, the cost to the economy of one more tonne of reduction (it traded mostly around €60–100 a tonne in 2022–24)',
        'Rationing: if hospital capacity binds, its shadow value is the health gain from one more bed; NICE’s cost-per-QALY threshold (around £20,000–30,000) plays a similar role for drug spending',
        'Envelope logic in welfare: the first-order cost to a household of a small price rise is its current consumption times the rise; substitution matters only at second order'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$V(a) = \\max_x f(x, a)$; $V\'(a) = \\partial f / \\partial a$ at the optimum',
        'Constrained: $dV/dc = \\lambda$',
        'Hotelling: $\\pi\'(p) = q^*$; Shephard: $\\partial C/\\partial w = L^*$; Roy: $x^* = -V_{p_x}/V_M$',
        'LRAC is the envelope of SRAC curves'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['State the envelope theorem, then differentiate only the direct appearance of the parameter',
        'Verify by solving fully if the functions are simple'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A competitive firm has cost $C = q^2 + 10$. Find the profit function $\\pi(p)$ and verify Hotelling’s lemma. Evaluate output and profit at $p = 20$.', scheme: 'M1 q* = p/2. A1 π(p) = p²/4 − 10. A1 π′(p) = p/2 = q*. A1 at p = 20: q = 10, π = 90.' },
      { id: 'q2', marks: 6, tex: 'For $Q = 4K^{1/2}L^{1/2}$ the cost function is $C(w, r, Q) = \\tfrac{1}{2}Q\\sqrt{wr}$. Use Shephard’s lemma to find the input demands, evaluate them at $w = 16$, $r = 25$, $Q = 80$, and check they cost $C$.', scheme: 'M1 L* = ∂C/∂w = (Q/4)√(r/w). M1 K* = (Q/4)√(w/r). A1 L* = 25. A1 K* = 16. A1 C = 40 × 20 = 800. A1 16 × 25 + 25 × 16 = 800: matches.' },
      { id: 'q3', marks: 8, tex: 'With $w = 16$, $r = 25$ and $Q = 4\\sqrt{KL}$, short-run average cost is $SRAC = \\dfrac{Q}{K} + \\dfrac{25K}{Q}$. (a) For $K = 10$, find SRAC at $Q = 30, 50, 70$. (b) Find the output minimising SRAC for general $K$ and its minimum value. (c) Explain why the LRAC is the envelope of the SRAC curves, and why a firm that expects demand to grow might choose more capital than is currently cost-minimising.', scheme: 'A1 11.33, 10, 10.57. M1 dSRAC/dQ = 1/K − 25K/Q² = 0. A1 Q = 5K. A1 min SRAC = 5 + 5 = 10. B1 LRAC = 10 = min over K of SRAC. B1 each SRAC touches LRAC where its K is optimal and lies above elsewhere (fixed K is a constraint). B1 envelope theorem: at tangency slopes equal. B1 capital costly to adjust: building for expected larger output saves later adjustment costs.' },
      { id: 'q4', marks: 10, tex: 'A consumer has $U = x^{1/2}y^{1/2}$ and income $M$. (a) Show the indirect utility function is $V = \\dfrac{M}{2\\sqrt{p_xp_y}}$. (b) Verify Roy’s identity for good $x$. (c) Using the envelope theorem, estimate the loss in utility when $p_x$ rises from 2 to 2.2 with $p_y = 4$, $M = 80$, and convert it to pounds using $\\lambda$. (d) Explain why this first-order estimate overstates the true loss.', scheme: 'M1 x* = M/(2p_x), y* = M/(2p_y). A1 V = √(x*y*) = M/(2√(p_x p_y)). M1 ∂V/∂p_x = −M/(4p_x^{3/2}p_y^{1/2}); ∂V/∂M = 1/(2√(p_x p_y)). A1 ratio gives M/(2p_x) = x*. M1 ΔV ≈ −λx*Δp. A1 λ ≈ 0.177, x* = 20, Δp = 0.2: ΔV ≈ −0.707. A1 in pounds: x*Δp = £4. B1 exact V falls from 14.142 to 13.484 (−0.658). B1 first-order estimate ignores substitution away from x, which softens the loss (second-order).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
