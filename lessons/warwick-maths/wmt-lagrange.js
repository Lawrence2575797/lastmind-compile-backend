/* Lesson: Constrained optimisation: Lagrange multipliers (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-lagrange',
    subject: 'warwick-maths',
    title: 'Constrained optimisation: Lagrange multipliers',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Unconstrained optimisation in two variables (previous lesson)',
        'Slopes of level curves $-f_x/f_y$ (total differential lesson)',
        'Budget constraints and indifference curves (micro consumer lessons)'] },

      { id: 'b-h', type: 'h', text: 'The problem' },
      { id: 'b-1', type: 'p', lines: ['Economics is about choice under scarcity: maximise $f(x, y)$ <b>subject to</b> $g(x, y) = c$',
        '>a consumer maximises utility subject to a budget',
        '>a firm minimises cost subject to producing a given output',
        'Setting $f_x = f_y = 0$ is wrong here: the best point need not be a peak of $f$, only the best point <b>on the constraint</b>'] },

      { id: 'c-h', type: 'h', text: 'The tangency idea' },
      { id: 'c-1', type: 'p', lines: ['Walk along the constraint; $f$ stops rising when the level curve of $f$ just touches the constraint',
        'At that point the two curves have the same slope: $\\dfrac{f_x}{f_y} = \\dfrac{g_x}{g_y}$',
        '>consumer: $MRS = \\dfrac{MU_x}{MU_y} = \\dfrac{p_x}{p_y}$',
        '>firm: $MRTS = \\dfrac{MP_L}{MP_K} = \\dfrac{w}{r}$',
        'Rearranged: $\\dfrac{f_x}{g_x} = \\dfrac{f_y}{g_y} = \\lambda$: the extra $f$ per unit of the constraint is equal across uses (the equal-marginal principle: last pound spent on each good gives the same utility)'] },

      { id: 'd-h', type: 'h', text: 'The Lagrangian method' },
      { id: 'd-eq', type: 'eq', tex: '\\mathcal{L}(x, y, \\lambda) = f(x, y) + \\lambda\\big(c - g(x, y)\\big)' },
      { id: 'd-1', type: 'p', lines: ['First-order conditions: $\\mathcal{L}_x = f_x - \\lambda g_x = 0$, $\\mathcal{L}_y = f_y - \\lambda g_y = 0$, $\\mathcal{L}_\\lambda = c - g = 0$',
        'The first two give the tangency; the third is the constraint',
        'Recipe: divide the first two to remove $\\lambda$, solve with the constraint, then recover $\\lambda$'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'A consumer', lines: ['$U = x^{1/2}y^{1/2}$, $p_x = 2$, $p_y = 4$, income 80',
        '$\\mathcal{L} = x^{1/2}y^{1/2} + \\lambda(80 - 2x - 4y)$',
        'FOCs: $\\tfrac{1}{2}x^{-1/2}y^{1/2} = 2\\lambda$, $\\tfrac{1}{2}x^{1/2}y^{-1/2} = 4\\lambda$',
        'Divide: $\\dfrac{y}{x} = \\dfrac{2}{4}$, so $x = 2y$; budget: $4y + 4y = 80$, $y = 10$, $x = 20$',
        'Half of income on each good: Cobb–Douglas with equal exponents',
        '$U = \\sqrt{200} \\approx 14.14$; $\\lambda = \\dfrac{MU_x}{p_x} = \\dfrac{0.5\\sqrt{0.5}}{2} \\approx 0.177$'] },

      { id: 'e-h', type: 'h', text: 'Cost minimisation' },
      { id: 'e-1', type: 'p', lines: ['Produce $Q = 4K^{1/2}L^{1/2} = 80$ at least cost with $w = 16$, $r = 25$',
        '>$\\mathcal{L} = 16L + 25K + \\lambda(80 - 4K^{1/2}L^{1/2})$',
        '>tangency $\\dfrac{MP_L}{MP_K} = \\dfrac{K}{L} = \\dfrac{16}{25}$, so $K = 0.64L$',
        '>constraint: $4\\sqrt{0.64}\\,L = 3.2L = 80$: $L = 25$, $K = 16$, cost $400 + 400 = 800$',
        '>$\\lambda$ from $16 = \\lambda \\cdot MP_L = 1.6\\lambda$: $\\lambda = 10$',
        'Repeating for any $Q$: $L = Q/3.2$, $K = 0.2Q$, $C(Q) = 10Q$: so $\\lambda = 10$ is the <b>marginal cost</b>'] },
      { id: 'e-fig', type: 'fig', plot: { w: 420, h: 320, x: [0, 60], y: [0, 40], stepX: 10, stepY: 10, xLabel: 'labour L', yLabel: 'capital K', curves: [{ fn: function (L) { var v = 400 / L; return (L <= 0 || v > 40) ? NaN : v; }, color: 'navy' }], polylines: [{ pts: [[0, 32], [50, 0]], color: 'red' }, { pts: [[0, 24], [37.5, 0]], color: 'red', dash: true }], dots: [{ at: [25, 16], color: 'ink', label: 'L = 25, K = 16', pos: 'ne' }], labels: [{ at: [52, 7.7], text: 'Q = 80', color: 'navy', pos: 'n' }, { at: [28, 37], text: 'isocost 800 (solid), 600 (dashed)', color: 'red', pos: 'e' }] }, alt: 'The isoquant Q = 80 (KL = 400) is tangent to the isocost line 16L + 25K = 800 at L = 25, K = 16. A lower isocost line of 600 lies entirely below the isoquant, so 80 units cannot be made for 600.' },

      { id: 'f-h', type: 'h', text: 'What λ means' },
      { id: 'f-1', type: 'p', lines: ['$\\lambda$ is the rate at which the optimal value changes as the constraint is relaxed: $\\lambda = \\dfrac{dV}{dc}$ (envelope theorem, next lesson)',
        '>consumer: $\\lambda$ is the <b>marginal utility of income</b>; in the example $U^* = \\dfrac{M}{2\\sqrt{8}}$, so $\\dfrac{dU^*}{dM} \\approx 0.177$; one more pound raises utility from 14.142 to 14.319',
        '>firm: $\\lambda$ is <b>marginal cost</b>',
        'It is a <b>shadow price</b>: what the constraint is worth at the margin; e.g. the price of an EU carbon permit is the shadow price of the emissions cap'] },

      { id: 'g-h', type: 'h', text: 'Second-order condition' },
      { id: 'g-1', type: 'p', lines: ['The <b>bordered Hessian</b> for two variables and one constraint:'] },
      { id: 'g-eq', type: 'eq', tex: '|\\bar H| = \\begin{vmatrix} 0 & g_x & g_y \\\\ g_x & \\mathcal{L}_{xx} & \\mathcal{L}_{xy} \\\\ g_y & \\mathcal{L}_{xy} & \\mathcal{L}_{yy} \\end{vmatrix}' },
      { id: 'g-2', type: 'p', lines: ['$|\\bar H| > 0$: constrained maximum; $|\\bar H| < 0$: constrained minimum',
        'In practice: if $f$ is quasi-concave (convex indifference curves) and the constraint linear, the tangency is a maximum',
        'Watch for corners: if the tangency gives a negative quantity, the answer is at a corner (inequality constraints lesson)'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$\\mathcal{L} = f + \\lambda(c - g)$; three FOCs',
        'Tangency: $f_x/f_y = g_x/g_y$ (MRS = price ratio; MRTS = $w/r$)',
        '$\\lambda$ = value of relaxing the constraint: marginal utility of income, marginal cost',
        'Bordered Hessian $> 0$ for a maximum'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Write the Lagrangian, all FOCs, then solve; interpret $\\lambda$ in words with units',
        'Check that the answer satisfies the constraint'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Maximise $f(x, y) = xy$ subject to $x + 2y = 40$, and find $\\lambda$.', scheme: 'M1 L = xy + λ(40 − x − 2y); y = λ, x = 2λ. M1 x = 2y; 4y = 40. A1 x = 20, y = 10, f = 200. A1 λ = 10.' },
      { id: 'q2', marks: 6, tex: 'A consumer has $U = x^{0.3}y^{0.7}$, $p_x = 3$, $p_y = 7$ and income 100. Use a Lagrangian to find the optimal bundle. Check that MRS equals the price ratio, and find the share of income spent on each good.', scheme: 'M1 Lagrangian and FOCs 0.3U/x = 3λ, 0.7U/y = 7λ. M1 divide: 0.3y/(0.7x) = 3/7, so y = x. A1 3x + 7x = 100: x = 10. A1 y = 10. A1 MRS = (0.3/0.7)(10/10) = 3/7 = p_x/p_y. A1 shares 30% and 70%: the exponents.' },
      { id: 'q3', marks: 8, tex: 'A firm with $Q = 4K^{1/2}L^{1/2}$ pays $w = 16$ and $r = 25$. (a) Find the cost-minimising inputs to produce 80 units and the minimum cost. (b) Find $\\lambda$ and interpret it. (c) Find the cost function $C(Q)$ and check that $\\lambda = C\'(Q)$.', scheme: 'M1 Lagrangian; MRTS = K/L = w/r. A1 K = 0.64L. A1 L = 25, K = 16. A1 cost 800. M1 16 = λ × MP_L = 1.6λ. A1 λ = 10: marginal cost of output. M1 L = Q/3.2, K = 0.2Q. A1 C = 10Q, C′ = 10 = λ.' },
      { id: 'q4', marks: 10, tex: 'A consumer has $U = x^{1/2}y^{1/2}$, faces $p_x = 2$, $p_y = 4$, and has income $M$. (a) Find the demands and the maximum utility $U^*(M)$. (b) Find $\\lambda$ and show that it equals $dU^*/dM$. (c) Estimate the change in utility if income rises from 80 to 81 and compare with the exact value. (d) Show that the bordered Hessian is positive at the optimum when $M = 80$.', scheme: 'A1 x = M/4, y = M/8. A1 U* = M/(4√2) = M/(2√8). M1 λ = MU_x/p_x = ½√(y/x)/2. A1 = 1/(4√2) ≈ 0.177. A1 dU*/dM = 1/(2√8) ≈ 0.177: equal. A1 ΔU ≈ 0.177; exact 14.3189 − 14.1421 = 0.1768. M1 L_xx = −¼x^{−3/2}y^{1/2}, L_yy = −¼x^{1/2}y^{−3/2}, L_xy = ¼x^{−1/2}y^{−1/2}. M1 |H̄| = −g_x²L_yy + 2g_xg_yL_xy − g_y²L_xx. A1 at (20, 10) every term is positive: |H̄| > 0, maximum.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
