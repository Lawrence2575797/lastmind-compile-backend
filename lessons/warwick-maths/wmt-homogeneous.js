/* Lesson: Homogeneous functions and Euler's theorem (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-homogeneous',
    subject: 'warwick-maths',
    title: 'Homogeneous functions and Euler’s theorem',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Partial derivatives, MRTS and Cobb–Douglas elasticities (partial derivatives lesson)',
        'The multivariable chain rule (total differential lesson)',
        'Returns to scale (micro production lessons)'] },

      { id: 'b-h', type: 'h', text: 'Definition' },
      { id: 'b-1', type: 'p', lines: ['$f(x, y)$ is <b>homogeneous of degree $k$</b> if scaling every input by $t > 0$ scales the output by $t^k$:'] },
      { id: 'b-eq', type: 'eq', tex: 'f(tx, ty) = t^k f(x, y) \\quad \\text{for all } t > 0' },
      { id: 'b-2', type: 'p', lines: ['$3x^2y + 5xy^2 - y^3$: every term has total power 3, so degree 3',
        '$x^{0.4}y^{0.8}$: $(tx)^{0.4}(ty)^{0.8} = t^{1.2}x^{0.4}y^{0.8}$: degree 1.2',
        '$x + y^2$: not homogeneous (terms of different degree)',
        'For production functions the degree is the <b>returns to scale</b>: $k = 1$ constant, $k > 1$ increasing, $k < 1$ decreasing',
        '>Cobb–Douglas $AK^{\\alpha}L^{\\beta}$ has degree $\\alpha + \\beta$'] },

      { id: 'c-h', type: 'h', text: 'Euler’s theorem' },
      { id: 'c-eq', type: 'eq', tex: 'x\\,f_x(x, y) + y\\,f_y(x, y) = k\\,f(x, y)' },
      { id: 'c-1', type: 'p', lines: ['Proof: differentiate $f(tx, ty) = t^kf(x, y)$ with respect to $t$ (chain rule on the left): $xf_x(tx, ty) + yf_y(tx, ty) = kt^{k-1}f(x, y)$; set $t = 1$',
        'Check with $Q = 4K^{1/2}L^{1/2}$ at $(16, 25)$: $K \\cdot MP_K + L \\cdot MP_L = 16(2.5) + 25(1.6) = 40 + 40 = 80 = Q$'] },

      { id: 'd-h', type: 'h', text: 'Product exhaustion: who gets the output' },
      { id: 'd-1', type: 'p', lines: ['In competitive markets each factor is paid its marginal product: $w = MP_L$, $r = MP_K$ (in units of output)',
        'With constant returns ($k = 1$), Euler gives $wL + rK = Q$: paying every factor its marginal product uses up exactly the whole output; no profit is left over',
        'Cobb–Douglas $Q = AK^{\\alpha}L^{1 - \\alpha}$: labour gets $\\dfrac{wL}{Q} = \\dfrac{L \\cdot MP_L}{Q} = 1 - \\alpha$, capital gets $\\alpha$',
        '>so constant factor shares, matching the Kaldor facts (about two-thirds to labour in the UK) with $\\alpha \\approx \\tfrac{1}{3}$',
        'With increasing returns ($k > 1$), paying marginal products would cost more than the output: competitive pricing breaks down, one reason industries with big scale economies end up concentrated'] },

      { id: 'e-h', type: 'h', text: 'Derivatives of homogeneous functions' },
      { id: 'e-1', type: 'p', lines: ['If $f$ is homogeneous of degree $k$, its partial derivatives are homogeneous of degree $k - 1$',
        'Constant returns: marginal products are of degree 0, so they depend only on the <b>ratio</b> $K/L$, not on scale',
        '>$MP_L = A(1 - \\alpha)\\left(\\dfrac{K}{L}\\right)^{\\alpha}$: a small firm and a large firm with the same capital per worker pay the same wage',
        'So the MRTS is the same all along any ray from the origin: isoquants are radial blow-ups of each other (the function is <b>homothetic</b>)'] },
      { id: 'e-fig', type: 'fig', plot: { w: 420, h: 320, x: [0, 60], y: [0, 40], stepX: 10, stepY: 10, xLabel: 'labour L', yLabel: 'capital K', curves: [{ fn: function (L) { var v = 400 / L; return (L <= 0 || v > 40) ? NaN : v; }, color: 'navy' }, { fn: function (L) { var v = 900 / L; return (L <= 0 || v > 40) ? NaN : v; }, color: 'green' }, { fn: function (L) { return 0.64 * L; }, color: 'muted', dash: true }], dots: [{ at: [25, 16], color: 'navy' }, { at: [37.5, 24], color: 'green' }], labels: [{ at: [55, 7.3], text: 'Q = 80', color: 'navy', pos: 'n' }, { at: [55, 16.4], text: 'Q = 120', color: 'green', pos: 'n' }, { at: [36, 37], text: 'ray K/L = 0.64', color: 'muted', pos: 'e' }] }, alt: 'Two isoquants of Q = 4√(KL), for 80 and 120. The ray K = 0.64L cuts them at (25, 16) and (37.5, 24), and the isoquants have the same slope, −0.64, at both points: the isoquants are scaled copies of each other.' },

      { id: 'f-h', type: 'h', text: 'Degree zero: no money illusion' },
      { id: 'f-1', type: 'p', lines: ['A consumer’s demand $x(p_x, p_y, M)$ should be homogeneous of degree 0: doubling every price and income changes nothing real',
        '>Cobb–Douglas demand $x = \\dfrac{0.3M}{p_x}$: $\\dfrac{0.3(tM)}{tp_x} = \\dfrac{0.3M}{p_x}$',
        'So if prices and wages both rise 10%, rational demand is unchanged',
        'Evidence of "money illusion" (Shafir, Diamond and Tversky, 1997): people judge a 2% pay rise with 4% inflation more happily than a 2% pay cut with no inflation, though they are the same in real terms'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$f(tx, ty) = t^kf(x, y)$; degree = returns to scale',
        'Euler: $xf_x + yf_y = kf$',
        'CRS: factor payments at marginal products exhaust output; Cobb–Douglas shares $\\alpha$, $1 - \\alpha$',
        'Partials of degree $k - 1$; CRS marginal products depend only on $K/L$; homothetic isoquants',
        'Demand homogeneous of degree 0 in prices and income'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['To test homogeneity, substitute $tx, ty$ and factor out a power of $t$',
        'Quote Euler’s theorem and say what it implies for factor shares'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'State whether each is homogeneous, and if so its degree: (a) $3x^2y + 5xy^2 - y^3$; (b) $x^{0.4}y^{0.8}$; (c) $x + y^2$; (d) $\\dfrac{x^2 + y^2}{xy}$.', scheme: 'A1 (a) degree 3. A1 (b) degree 1.2. A1 (c) not homogeneous. A1 (d) degree 0.' },
      { id: 'q2', marks: 6, tex: 'Verify Euler’s theorem for $f(x, y) = x^{0.4}y^{0.8}$. Interpret the result for a production function with these exponents.', scheme: 'A1 f_x = 0.4x^{−0.6}y^{0.8}. A1 f_y = 0.8x^{0.4}y^{−0.2}. M1 xf_x + yf_y = 0.4f + 0.8f. A1 = 1.2f. B1 increasing returns to scale (degree 1.2). B1 paying factors their marginal products would cost 1.2Q: more than output.' },
      { id: 'q3', marks: 8, tex: 'Output is $Q = K^{1/3}L^{2/3}$ with $K = 1000$ and $L = 125$. Find $Q$, $MP_L$ and $MP_K$. If factors are paid their marginal products, find total payments to each and check they exhaust output. What are the factor shares?', scheme: 'A1 Q = 10 × 25 = 250. M1 MP_L = (2/3)Q/L. A1 ≈ 1.333. A1 MP_K = (1/3)Q/K ≈ 0.0833. A1 wL ≈ 166.7, rK ≈ 83.3. A1 sum 250 = Q (Euler, k = 1). B1 labour share 2/3, capital 1/3. B1 independent of K and L.' },
      { id: 'q4', marks: 10, tex: '(a) Show that if $f$ is homogeneous of degree 1, then $f_L$ is homogeneous of degree 0. (b) For $Q = AK^{\\alpha}L^{1-\\alpha}$, write $MP_L$ as a function of $k = K/L$ and explain what this implies about wages in large and small economies with the same capital per worker. (c) Demand for good $x$ is $x = 0.3M/p_x$. Show it is homogeneous of degree 0 in $(p_x, p_y, M)$ and explain the economic meaning. Give evidence that people sometimes behave otherwise.', scheme: 'M1 differentiate f(tK, tL) = tf(K, L) w.r.t. L: t f_L(tK, tL) = t f_L(K, L). A1 f_L(tK, tL) = f_L(K, L): degree 0. A1 (b) MP_L = A(1 − α)k^α. B1 depends only on k. B1 same capital per worker ⇒ same competitive wage regardless of size. B1 links to Solow: wages grow with k. M1 (c) substitute tM, tp_x. A1 unchanged. B1 no money illusion: only relative prices and real income matter. B1 Shafir, Diamond and Tversky (1997): nominal framing of pay rises; workers resist nominal cuts (downward wage rigidity).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
