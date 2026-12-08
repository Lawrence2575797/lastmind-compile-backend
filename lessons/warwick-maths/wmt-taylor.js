/* Lesson: Approximation and Taylor's theorem (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-taylor',
    subject: 'warwick-maths',
    title: 'Approximation and Taylor’s theorem',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Derivatives of all orders, $e^x$ and $\\ln x$ (rules lesson)',
        'Concavity and risk aversion (previous lesson)',
        'Factorials: $n! = n(n - 1)\\cdots 2 \\cdot 1$, with $0! = 1$'] },

      { id: 'b-h', type: 'h', text: 'Linear approximation' },
      { id: 'b-1', type: 'p', lines: ['Near $a$, a smooth function looks like its tangent line:',
        '>$f(a + h) \\approx f(a) + f\'(a)h$',
        'Example: $\\sqrt{102}$; take $f = \\sqrt{x}$, $a = 100$: $f\'(100) = \\dfrac{1}{20}$, so $\\sqrt{102} \\approx 10 + \\dfrac{2}{20} = 10.1$ (true: 10.0995)',
        'Economics uses this constantly: $\\ln(1 + x) \\approx x$, $(1 + x)^n \\approx 1 + nx$, $\\Delta y \\approx f\'(x)\\Delta x$'] },

      { id: 'c-h', type: 'h', text: 'Adding curvature: quadratic approximation' },
      { id: 'c-1', type: 'p', lines: ['The tangent ignores curvature; add a term that matches the second derivative:',
        '>$f(a + h) \\approx f(a) + f\'(a)h + \\tfrac{1}{2}f\'\'(a)h^2$',
        'Why $\\tfrac{1}{2}$: the second derivative of $\\tfrac{1}{2}ch^2$ is $c$, so the approximation has the same value, slope and curvature as $f$ at $a$',
        'Example: $\\sqrt{1.1}$ with $a = 1$: $f\' = \\tfrac{1}{2}$, $f\'\' = -\\tfrac{1}{4}$: $1 + 0.05 - \\tfrac{1}{8}(0.01) = 1.04875$ (true: 1.048809)'] },

      { id: 'd-h', type: 'h', text: 'Taylor’s theorem' },
      { id: 'd-eq', type: 'eq', tex: 'f(a + h) = f(a) + f\'(a)h + \\frac{f\'\'(a)}{2!}h^2 + \\cdots + \\frac{f^{(n)}(a)}{n!}h^n + R_n' },
      { id: 'd-1', type: 'p', lines: ['Remainder (Lagrange form): $R_n = \\dfrac{f^{(n+1)}(c)}{(n + 1)!}h^{n+1}$ for some $c$ between $a$ and $a + h$',
        '>so the error shrinks like $h^{n+1}$: halve $h$ and the error of a linear approximation falls about fourfold',
        'Around $a = 0$ (a <b>Maclaurin</b> series):',
        '>$e^x = 1 + x + \\dfrac{x^2}{2!} + \\dfrac{x^3}{3!} + \\cdots$',
        '>$\\ln(1 + x) = x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} - \\cdots$ for $-1 < x \\le 1$',
        '>$(1 + x)^n = 1 + nx + \\dfrac{n(n - 1)}{2}x^2 + \\cdots$'] },
      { id: 'd-fig', type: 'fig', plot: { w: 420, h: 300, x: [-2, 2], y: [-1, 7], stepX: 0.5, stepY: 1, xLabel: 'x', yLabel: 'y', curves: [{ fn: function (x) { var v = Math.exp(x); return v > 7 ? NaN : v; }, color: 'navy' }, { fn: function (x) { var v = 1 + x; return v < -1 ? NaN : v; }, color: 'red', dash: true }, { fn: function (x) { return 1 + x + x * x / 2; }, color: 'green', dash: true }], dots: [{ at: [0, 1], color: 'ink' }], labels: [{ at: [1.9, 6.6], text: 'eˣ', color: 'navy', pos: 'w' }, { at: [1.95, 2.95], text: '1 + x', color: 'red', pos: 'nw' }, { at: [1.5, 4.4], text: '1 + x + x²/2', color: 'green', pos: 'w' }] }, alt: 'Near x = 0 the exponential e to the x is approximated by the line 1 + x and, more closely, by the parabola 1 + x + x²/2. The approximations agree with e to the x at 0 and drift away as x moves further from 0.' },

      { id: 'e-h', type: 'h', text: 'Approximations economists use' },
      { id: 'e-1', type: 'p', lines: ['<b>Growth rates</b>: $\\ln(1 + g) \\approx g$; error about $g^2/2$: tiny at 2%, large at 50%',
        '<b>Rule of 70</b>: doubling time $\\dfrac{\\ln 2}{\\ln(1 + g)} \\approx \\dfrac{0.693}{g}$',
        '<b>Fisher equation</b>: $1 + i = (1 + r)(1 + \\pi)$ gives $i = r + \\pi + r\\pi \\approx r + \\pi$',
        '>nominal 6%, inflation 4%: exact real rate $1.06/1.04 - 1 \\approx 1.92\\%$, approximation 2%',
        '>in high inflation the cross term matters: nominal 50%, inflation 40%: exact real 7.1%, approximation 10%',
        '<b>Compounding</b>: $(1 + r/n)^n \\approx 1 + r + \\dfrac{n - 1}{2n}r^2$: why continuous compounding adds only about $r^2/2$',
        '<b>Bond prices</b>: price change $\\approx -\\text{duration} \\times \\Delta y + \\tfrac{1}{2}\\text{convexity} \\times (\\Delta y)^2$: a second-order Taylor expansion in the yield'] },

      { id: 'f-h', type: 'h', text: 'The risk premium approximation' },
      { id: 'f-1', type: 'p', lines: ['Wealth $w$ plus a small fair gamble $\\varepsilon$ with mean 0 and variance $\\sigma^2$',
        'Expand $u(w + \\varepsilon)$ to second order and take expectations: $E[u] \\approx u(w) + \\tfrac{1}{2}u\'\'(w)\\sigma^2$',
        'Expand $u(w - \\text{RP})$ to first order: $u(w) - u\'(w)\\,\\text{RP}$',
        'Set equal: $\\text{RP} \\approx \\tfrac{1}{2}\\sigma^2 \\cdot \\left(-\\dfrac{u\'\'(w)}{u\'(w)}\\right)$ (Arrow–Pratt)',
        '>$-u\'\'/u\'$ is the coefficient of <b>absolute risk aversion</b>',
        'Example: $u = \\sqrt{w}$, $w = 100$, gamble $\\pm 20$ with equal chance: $\\sigma^2 = 400$, $-u\'\'/u\' = \\dfrac{1}{2w} = 0.005$: RP $\\approx 1.00$; exact 1.01'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Linear: $f(a) + f\'(a)h$; quadratic adds $\\tfrac{1}{2}f\'\'(a)h^2$',
        'Taylor: terms $f^{(k)}(a)h^k/k!$; error of order $h^{n+1}$',
        'Maclaurin series for $e^x$, $\\ln(1 + x)$, $(1 + x)^n$',
        '$\\ln(1 + g) \\approx g$; Fisher $i \\approx r + \\pi$; good only for small rates',
        'Arrow–Pratt: RP $\\approx \\tfrac{1}{2}\\sigma^2(-u\'\'/u\')$'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Write the general Taylor formula, then substitute the derivatives at the point',
        'Say when an approximation is good (small $h$) and estimate the size of the error'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Use a linear approximation to estimate $\\sqrt{102}$. Then use a quadratic approximation and compare both with the true value.', scheme: 'M1 f′(100) = 1/20. A1 10.1. M1 f″(100) = −¼ × 100^{−3/2} = −1/4000; ½ × (−1/4000) × 4 = −0.0005. A1 10.0995: matches true 10.09950 to 4 d.p.' },
      { id: 'q2', marks: 6, tex: 'Find the Maclaurin series of $e^{2x}$ up to the $x^3$ term, and use it to estimate $e^{0.2}$. Bound the error using the next term.', scheme: 'M1 derivatives 2ⁿe^{2x}, at 0: 2ⁿ. A1 1 + 2x + 2x² + (4/3)x³. M1 x = 0.1. A1 1 + 0.2 + 0.02 + 0.001333 = 1.221333. M1 next term (2/3)x⁴ = 0.0000667. A1 true 1.221403: error ≈ 0.00007, as predicted.' },
      { id: 'q3', marks: 8, tex: 'Derive the approximate Fisher equation $i \\approx r + \\pi$ from $1 + i = (1 + r)(1 + \\pi)$ in two ways: by expanding, and by taking logs and using $\\ln(1 + x) \\approx x$. Find the exact and approximate real rate when (a) $i = 6\\%$, $\\pi = 4\\%$; (b) $i = 50\\%$, $\\pi = 40\\%$. Comment.', scheme: 'M1 1 + i = 1 + r + π + rπ. A1 drop rπ (second order). M1 ln(1 + i) = ln(1 + r) + ln(1 + π). A1 first-order terms give i ≈ r + π. A1 (a) exact 1.92%, approx 2%. A1 (b) exact 1.5/1.4 − 1 ≈ 7.1%, approx 10%. B1 error is the second-order term, which grows with the square of the rates. B1 use exact formula in high-inflation economies (Argentina, Turkey).' },
      { id: 'q4', marks: 10, tex: 'A person with $u(w) = \\sqrt{w}$ and wealth 100 faces a fair gamble of $\\pm 20$ with equal probability. (a) Derive the Arrow–Pratt approximation for the risk premium. (b) Compute it. (c) Compute the exact risk premium. (d) How does the approximate premium change if wealth were 400? Interpret.', scheme: 'M1 second-order expansion of E[u(w + ε)]. M1 first-order expansion of u(w − RP). A1 RP ≈ ½σ²(−u″/u′). A1 −u″/u′ = (¼w^{−3/2})/(½w^{−1/2}) = 1/(2w). A1 RP ≈ ½ × 400 × 0.005 = 1. M1 E[u] = ½√120 + ½√80 ≈ 9.9494. A1 CE ≈ 98.99, RP ≈ 1.01. A1 at w = 400: RP ≈ ½ × 400 × 1/800 = 0.25. B1 decreasing absolute risk aversion: richer people care less about a fixed-size gamble. B1 approximation good as the gamble is small relative to wealth.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
