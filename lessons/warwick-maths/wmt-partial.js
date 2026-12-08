/* Lesson: Partial derivatives (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-partial',
    subject: 'warwick-maths',
    title: 'Partial derivatives',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Rules of differentiation (rules lesson)',
        'Elasticity $= (dy/dx)(x/y)$ (marginal analysis lesson)',
        'Functions of several variables, e.g. $Q = f(K, L)$ (functions lesson)'] },

      { id: 'b-h', type: 'h', text: 'Functions of two variables' },
      { id: 'b-1', type: 'p', lines: ['Most economic quantities depend on several things: output on capital and labour, utility on two goods, demand on own price, income and other prices',
        'The graph of $z = f(x, y)$ is a surface over the $(x, y)$ plane',
        'Its <b>level curves</b> (contours) are the sets where $f(x, y) = c$, like height contours on an Ordnance Survey map',
        '>for a production function these are <b>isoquants</b>; for utility, <b>indifference curves</b>'] },

      { id: 'c-h', type: 'h', text: 'Partial derivatives' },
      { id: 'c-1', type: 'p', lines: ['$\\dfrac{\\partial f}{\\partial x}$ (also $f_x$): differentiate with respect to $x$, treating $y$ as a constant',
        '>the slope of the surface walking in the $x$-direction only',
        '"Ceteris paribus" made exact: the effect of $x$ with everything else held fixed',
        'Example: $f(x, y) = x^3y^2 + 3xy - y$',
        '>$f_x = 3x^2y^2 + 3y$; $f_y = 2x^3y + 3x - 1$'] },

      { id: 'd-h', type: 'h', text: 'Marginal products and the isoquant' },
      { id: 'd-1', type: 'p', lines: ['$Q = 4K^{1/2}L^{1/2}$, at $K = 16$, $L = 25$: $Q = 4 \\times 4 \\times 5 = 80$',
        '>$MP_L = \\dfrac{\\partial Q}{\\partial L} = 2K^{1/2}L^{-1/2} = \\dfrac{2 \\times 4}{5} = 1.6$',
        '>$MP_K = \\dfrac{\\partial Q}{\\partial K} = 2K^{-1/2}L^{1/2} = \\dfrac{2 \\times 5}{4} = 2.5$',
        'Marginal rate of technical substitution $MRTS = \\dfrac{MP_L}{MP_K} = \\dfrac{K}{L} = 0.64$: how much capital one more worker can replace while keeping output at 80',
        'The same idea for utility: $MRS = \\dfrac{MU_x}{MU_y}$, the slope (in absolute value) of the indifference curve'] },
      { id: 'd-fig', type: 'fig', plot: { w: 420, h: 320, x: [0, 60], y: [0, 60], stepX: 10, stepY: 10, xLabel: 'labour L', yLabel: 'capital K', curves: [{ fn: function (L) { var v = 400 / L; return (L <= 0 || v > 60) ? NaN : v; }, color: 'navy' }, { fn: function (L) { var v = 900 / L; return (L <= 0 || v > 60) ? NaN : v; }, color: 'green' }], dots: [{ at: [25, 16], color: 'ink', label: '(25, 16): MRTS = 0.64', pos: 'sw' }], labels: [{ at: [56, 7.1], text: 'Q = 80', color: 'navy', pos: 'n' }, { at: [56, 16.1], text: 'Q = 120', color: 'green', pos: 'n' }] }, alt: 'Isoquants of Q = 4 times root K times root L: Q = 80 is the curve KL = 400 and Q = 120 is KL = 900, further from the origin. At L = 25, K = 16 the isoquant’s slope is −0.64.' },

      { id: 'e-h', type: 'h', text: 'Second-order partials' },
      { id: 'e-1', type: 'p', lines: ['$f_{xx} = \\dfrac{\\partial^2 f}{\\partial x^2}$, $f_{yy}$, and the <b>cross-partials</b> $f_{xy} = \\dfrac{\\partial}{\\partial y}\\left(\\dfrac{\\partial f}{\\partial x}\\right)$, $f_{yx}$',
        '<b>Young’s theorem</b>: if they are continuous, $f_{xy} = f_{yx}$; in the example both equal $6x^2y + 3$',
        'In $Q = 4K^{1/2}L^{1/2}$ at $(16, 25)$:',
        '>$Q_{LL} = -K^{1/2}L^{-3/2} = -0.032 < 0$: diminishing marginal product of labour',
        '>$Q_{LK} = K^{-1/2}L^{-1/2} = 0.05 > 0$: more capital raises labour’s marginal product (inputs are complements)',
        'This cross-partial is why investment in machines can raise wages'] },

      { id: 'f-h', type: 'h', text: 'Partial elasticities' },
      { id: 'f-1', type: 'p', lines: ['Demand $Q = 200 - 4P + 0.02Y + 3P_B$ at $P = 20$, $Y = 10{,}000$, $P_B = 10$: $Q = 350$',
        '>own-price elasticity $\\dfrac{\\partial Q}{\\partial P}\\dfrac{P}{Q} = -4 \\times \\dfrac{20}{350} \\approx -0.23$',
        '>income elasticity $0.02 \\times \\dfrac{10{,}000}{350} \\approx 0.57$',
        '>cross-price elasticity $3 \\times \\dfrac{10}{350} \\approx 0.086$: substitutes',
        'Cobb–Douglas $Q = AK^{\\alpha}L^{\\beta}$: $\\dfrac{\\partial Q}{\\partial L}\\dfrac{L}{Q} = \\beta$, $\\dfrac{\\partial Q}{\\partial K}\\dfrac{K}{Q} = \\alpha$: exponents are elasticities',
        '>returns to scale: constant if $\\alpha + \\beta = 1$, increasing if above, decreasing if below'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Partial: differentiate in one variable, others constant',
        'Level curves: isoquants, indifference curves; slope $-f_x/f_y$',
        '$MRTS = MP_L/MP_K$, $MRS = MU_x/MU_y$',
        'Young: $f_{xy} = f_{yx}$; own second partials show diminishing returns, cross-partials complementarity',
        'Partial elasticities; Cobb–Douglas exponents are elasticities'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Write which variables are held constant',
        'Interpret signs: $f_{xx} < 0$ is diminishing marginal returns'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'For $f(x, y) = x^3y^2 + 3xy - y$, find $f_x$, $f_y$, $f_{xy}$ and $f_{yx}$.', scheme: 'A1 f_x = 3x²y² + 3y. A1 f_y = 2x³y + 3x − 1. A1 f_xy = 6x²y + 3. A1 f_yx = 6x²y + 3: equal (Young).' },
      { id: 'q2', marks: 6, tex: 'Utility is $U = x^{0.3}y^{0.7}$. Find the marginal utilities and the marginal rate of substitution. Evaluate the MRS at $(10, 20)$ and interpret it. Show that MRS falls as $x$ rises along an indifference curve.', scheme: 'A1 MU_x = 0.3x^{−0.7}y^{0.7}. A1 MU_y = 0.7x^{0.3}y^{−0.3}. M1 MRS = (0.3/0.7)(y/x). A1 ≈ 0.857 at (10, 20). B1 willing to give up ≈ 0.86 units of y for one more x. B1 along an indifference curve, x up means y down, so y/x falls: diminishing MRS (convex indifference curves).' },
      { id: 'q3', marks: 8, tex: 'Demand for good A is $Q = 200 - 4P + 0.02Y + 3P_B$. At $P = 20$, $Y = 10{,}000$, $P_B = 10$, find quantity and the own-price, income and cross-price elasticities. Classify good A and its relationship with B. Estimate the change in $Q$ if income rises 10% and $P_B$ falls 20%.', scheme: 'A1 Q = 350. A1 own −0.23. A1 income 0.57. A1 cross 0.086. B1 normal necessity; inelastic. B1 substitutes. M1 ΔQ = 0.02 × 1000 + 3 × (−2). A1 = 20 − 6 = +14 (≈ +4%).' },
      { id: 'q4', marks: 10, tex: 'For $Q = AK^{\\alpha}L^{\\beta}$ with $A, \\alpha, \\beta > 0$: (a) find $MP_K$, $MP_L$ and $Q_{LK}$; (b) show the output elasticities are $\\alpha$ and $\\beta$; (c) show $MP_L$ is diminishing if and only if $\\beta < 1$; (d) find the condition for constant returns to scale; (e) evaluate $MP_L$, $MP_K$ and the MRTS for $Q = 4K^{1/2}L^{1/2}$ at $(16, 25)$.', scheme: 'A1 MP_K = αAK^{α−1}L^β. A1 MP_L = βAK^αL^{β−1}. A1 Q_LK = αβAK^{α−1}L^{β−1} > 0. A1 (b) MP_L × L/Q = β; MP_K × K/Q = α. M1 (c) Q_LL = β(β − 1)AK^αL^{β−2}. A1 negative iff β < 1. M1 (d) Q(tK, tL) = t^{α+β}Q. A1 CRS iff α + β = 1. A1 (e) MP_L = 1.6, MP_K = 2.5. A1 MRTS = 0.64 = K/L.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
