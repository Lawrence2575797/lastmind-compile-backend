/* Lesson: Functions, graphs and inverses (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-functions',
    subject: 'warwick-maths',
    title: 'Functions, graphs and inverses',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Algebra, quadratics and completing the square (previous lesson)',
        'Intervals and inequalities (previous lesson)'] },

      { id: 'b-h', type: 'h', text: 'What a function is' },
      { id: 'b-1', type: 'p', lines: ['A <b>function</b> $f: A \\to B$ assigns to each element $x$ of the <b>domain</b> $A$ exactly one value $f(x)$ in $B$',
        '>exactly one: a demand function gives one quantity for each price',
        'The <b>range</b> (image) is the set of values actually taken',
        '>$f(x) = x^2$ on $\\mathbb{R}$: range $[0, \\infty)$',
        'Domain restrictions in economics: prices and quantities $\\ge 0$; $\\sqrt{x}$ needs $x \\ge 0$; $\\dfrac{1}{x}$ needs $x \\ne 0$; $\\ln x$ needs $x > 0$',
        'Functions of several variables: $Q = f(K, L)$, utility $U(x, y)$: domain is a set of pairs'] },

      { id: 'c-h', type: 'h', text: 'Families of functions' },
      { id: 'c-1', type: 'p', lines: ['<b>Linear</b>: $f(x) = mx + c$; slope $m$ = change in $f$ per unit change in $x$; e.g. total cost $C = 500 + 3q$: fixed cost 500, marginal cost 3',
        '<b>Quadratic</b>: $ax^2 + bx + c$; vertex from completing the square; opens up if $a > 0$',
        '<b>Power</b>: $x^n$; for $x > 0$, increasing if $n > 0$; concave if $0 < n < 1$ (diminishing returns, e.g. $\\sqrt{L}$), convex if $n > 1$',
        '<b>Rational</b>: ratio of polynomials, e.g. average cost $AC(q) = \\dfrac{200}{q} + 5 + 0.5q$; watch for <b>asymptotes</b>',
        '<b>Exponential and logarithmic</b>: next lesson',
        '<b>Piecewise</b>: different formulas on different intervals, e.g. tax schedules'] },

      { id: 'd-h', type: 'h', text: 'A piecewise function: UK income tax' },
      { id: 'd-1', type: 'p', lines: ['Income tax for 2024–25 in England (ignoring National Insurance and the allowance taper)',
        '>$T(y) = 0$ for $y \\le 12{,}570$',
        '>$T(y) = 0.2(y - 12{,}570)$ for $12{,}570 < y \\le 50{,}270$, reaching 7,540',
        '>$T(y) = 7{,}540 + 0.4(y - 50{,}270)$ for $50{,}270 < y \\le 125{,}140$, reaching 37,488',
        '>$T(y) = 37{,}488 + 0.45(y - 125{,}140)$ above',
        'The function is <b>continuous</b> (no jumps), but its slope (the marginal rate) jumps at each threshold',
        '<b>Average</b> rate $T(y)/y$ rises smoothly; <b>marginal</b> rate is the slope',
        'The taper: the personal allowance falls by £1 for every £2 of income above £100,000, so between £100,000 and £125,140 each extra pound costs $0.4 + 0.5 \\times 0.4 = 60\\%$ in tax'] },
      { id: 'd-fig', type: 'fig', plot: { w: 440, h: 300, x: [0, 150], y: [0, 50], stepX: 25, stepY: 10, xLabel: 'income (£000)', yLabel: 'tax (£000)', polylines: [{ pts: [[0, 0], [12.57, 0], [50.27, 7.54], [125.14, 37.488], [150, 48.675]], color: 'navy', dots: true }], labels: [{ at: [36, 7], text: 'slope 0.2', color: 'navy', pos: 'nw' }, { at: [88, 22.5], text: 'slope 0.4', color: 'navy', pos: 'nw' }, { at: [138, 43], text: 'slope 0.45', color: 'navy', pos: 'nw' }, { at: [12.57, 0], text: '12.57', color: 'muted', pos: 'n' }, { at: [50.27, 7.54], text: '50.27', color: 'muted', pos: 'se' }, { at: [125.14, 37.488], text: '125.14', color: 'muted', pos: 'se' }] }, alt: 'UK income tax as a piecewise linear function of income, in thousands of pounds: zero up to 12.57, slope 0.2 to 50.27 (tax 7.54), slope 0.4 to 125.14 (tax 37.49), then slope 0.45.' },

      { id: 'e-h', type: 'h', text: 'Composition' },
      { id: 'e-1', type: 'p', lines: ['$(f \\circ g)(x) = f(g(x))$: apply $g$ first, then $f$',
        'Order matters: $f(x) = 3x - 4$, $g(x) = x^2 + 1$: $f(g(x)) = 3x^2 - 1$ but $g(f(x)) = 9x^2 - 24x + 17$',
        'Economics: output depends on labour, $q = \\sqrt{L}$; revenue depends on output, $R = 10q$; so revenue as a function of labour is $R(L) = 10\\sqrt{L}$'] },

      { id: 'f-h', type: 'h', text: 'Inverse functions' },
      { id: 'f-1', type: 'p', lines: ['$f^{-1}$ undoes $f$: $f^{-1}(f(x)) = x$',
        'Exists only if $f$ is <b>one-to-one</b> (injective): different inputs give different outputs; graphically, every horizontal line crosses the graph at most once',
        '>strictly increasing or strictly decreasing functions are one-to-one',
        'To find it: write $y = f(x)$, solve for $x$, swap names if you like',
        '>demand $Q = 100 - 2P$; inverse demand $P = 50 - \\tfrac{1}{2}Q$: the price at which consumers buy $Q$; economists draw this one (price on the vertical axis)',
        'Graph of $f^{-1}$ is the reflection of $f$ in the line $y = x$',
        '$x^2$ on all of $\\mathbb{R}$ has no inverse; restricted to $x \\ge 0$ its inverse is $\\sqrt{x}$'] },

      { id: 'g-h', type: 'h', text: 'Transformations of graphs' },
      { id: 'g-1', type: 'p', lines: ['$f(x) + a$: shift up by $a$ (a rise in fixed cost shifts total cost up)',
        '$f(x - a)$: shift right by $a$',
        '$a f(x)$: vertical stretch; $f(ax)$: horizontal squeeze by factor $a$',
        '$-f(x)$: reflect in the $x$-axis; $f(-x)$: reflect in the $y$-axis',
        'A per-unit tax $t$ on sellers shifts inverse supply up by $t$: $P = S^{-1}(Q) + t$'] },

      { id: 'h-h', type: 'h', text: 'Asymptotes and behaviour at the extremes' },
      { id: 'h-1', type: 'p', lines: ['$AC(q) = \\dfrac{200}{q} + 5 + 0.5q$',
        '>as $q \\to 0^+$, $\\dfrac{200}{q} \\to \\infty$: vertical asymptote at $q = 0$ (fixed cost spread over tiny output)',
        '>as $q \\to \\infty$, $\\dfrac{200}{q} \\to 0$, so $AC$ approaches the line $5 + 0.5q$: an oblique asymptote',
        'Its minimum without calculus: for positive $a, b$, $a + b \\ge 2\\sqrt{ab}$ (since $(\\sqrt a - \\sqrt b)^2 \\ge 0$)',
        '>$\\dfrac{200}{q} + 0.5q \\ge 2\\sqrt{100} = 20$, equality when $\\dfrac{200}{q} = 0.5q$, $q = 20$',
        '>minimum $AC = 25$ at $q = 20$'] },
      { id: 'h-fig', type: 'fig', plot: { w: 420, h: 300, x: [0, 60], y: [0, 60], stepX: 10, stepY: 10, xLabel: 'output q', yLabel: 'cost per unit', curves: [{ fn: function (q) { var v = 200 / q + 5 + 0.5 * q; return (q <= 0 || v > 60) ? NaN : v; }, color: 'navy' }, { fn: function (q) { return 5 + 0.5 * q; }, color: 'muted', dash: true }], dots: [{ at: [20, 25], color: 'green' }], labels: [{ at: [20, 31], text: 'minimum 25 at q = 20', color: 'green', pos: 'n' }, { at: [6, 52], text: 'AC = 200/q + 5 + 0.5q', color: 'navy', pos: 'e' }, { at: [38, 17], text: 'asymptote 5 + 0.5q', color: 'muted', pos: 'e' }] }, alt: 'Average cost 200/q + 5 + 0.5q is very high at small output, falls to a minimum of 25 at q = 20, then rises, approaching the straight line 5 + 0.5q from above.' },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['A function gives exactly one output per input; state the domain',
        'Linear, quadratic, power, rational, piecewise forms; know their shapes',
        'Composition: inner first; order matters',
        'Inverse exists if one-to-one; reflect in $y = x$; inverse demand',
        'Shifts and stretches; asymptotes describe extremes'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['When finding an inverse, state the domain on which it exists',
        'For piecewise functions, check values at the boundaries'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'With $f(x) = 3x - 4$ and $g(x) = x^2 + 1$, find $f(g(2))$, $g(f(2))$ and $f^{-1}(x)$.', scheme: 'A1 g(2) = 5, f(5) = 11. A1 f(2) = 2, g(2) = 5. M1 y = 3x − 4 ⇒ x = (y + 4)/3. A1 f⁻¹(x) = (x + 4)/3.' },
      { id: 'q2', marks: 6, tex: 'Write $h(x) = 2x^2 - 12x + 22$ in completed-square form. State its minimum and range. Explain why $h$ has no inverse on $\\mathbb{R}$, and find an inverse on $x \\ge 3$.', scheme: 'M1 2(x² − 6x) + 22 = 2(x − 3)² − 18 + 22. A1 2(x − 3)² + 4. A1 minimum 4 at x = 3; range [4, ∞). B1 not one-to-one: h(2) = h(4) = 6. M1 y = 2(x − 3)² + 4 ⇒ x = 3 + √((y − 4)/2). A1 h⁻¹(y) = 3 + √((y − 4)/2), y ≥ 4.' },
      { id: 'q3', marks: 8, tex: 'Using the 2024–25 UK income tax schedule in the lesson, find the tax paid, the average tax rate and the marginal tax rate at incomes of £40,000 and £80,000. Then explain why the marginal rate between £100,000 and £125,140 is 60%.', scheme: 'M1 £40,000: 0.2 × (40,000 − 12,570). A1 £5,486; average 13.7%; marginal 20%. M1 £80,000: 7,540 + 0.4 × (80,000 − 50,270). A1 £19,432. A1 average 24.3%; marginal 40%. B1 allowance reduced by £1 per £2 above £100,000. B1 an extra £1 raises taxable income by £1 + £0.50. B1 tax 0.4 × 1.5 = 60p per extra pound.' },
      { id: 'q4', marks: 10, tex: 'A firm has total cost $C(q) = 200 + 5q + 0.5q^2$. (a) Write average cost $AC(q)$ and describe its behaviour as $q \\to 0^+$ and as $q \\to \\infty$. (b) Without calculus, find the minimum of $AC$. (c) Find the range of outputs for which $AC \\le 35$. (d) The fixed cost doubles: how do the minimum and the minimising output change?', scheme: 'A1 (a) AC = 200/q + 5 + 0.5q. B1 → ∞ as q → 0⁺. B1 approaches 5 + 0.5q as q → ∞. M1 (b) 200/q + 0.5q ≥ 2√100. A1 min AC 25 at q = 20. M1 (c) 0.5q² − 30q + 200 ≤ 0 ⇒ q² − 60q + 400 ≤ 0. A1 q = 30 ± √500. A1 7.64 ≤ q ≤ 52.36. M1 (d) 400/q + 0.5q ≥ 2√200 ≈ 28.28, at q = √800 ≈ 28.3. A1 min AC ≈ 33.3: higher, at larger output.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
