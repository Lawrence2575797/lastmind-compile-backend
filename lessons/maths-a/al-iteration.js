/* Lesson: Iteration (Edexcel A level 9MA0, P9.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  function web(g, x0, n) { var p = [[x0, 0]], x = x0; for (var i = 0; i < n; i++) { var y = g(x); p.push([x, y]); p.push([y, y]); x = y; } return p; }
  var g1 = function (x) { return Math.cbrt(3 * x + 5); };
  var LESSON = {
    id: 'al-iteration',
    subject: 'maths-a',
    title: 'Iteration',
    spec: ['P9.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Rearranging to x = g(x)' },
      { id: 'a-1', type: 'p', lines: ['Rewrite $f(x) = 0$ as $x = g(x)$, then feed each answer back in: $x_{n+1} = g(x_n)$',
        '>$x^3 - 3x - 5 = 0 \\Rightarrow x^3 = 3x + 5 \\Rightarrow x = \\sqrt[3]{3x + 5}$',
        '>from $x_0 = 2$: $x_1 = 2.2240$, $x_2 = 2.2684$, $x_3 = 2.2770$, … approaching $2.2790$',
        'If the sequence converges to $\\alpha$, then $\\alpha = g(\\alpha)$, so $\\alpha$ is a root of $f(x) = 0$',
        'On a calculator: type the start value, press =, then type the formula with ANS and press = repeatedly'] },

      { id: 'b-h', type: 'h', text: 'Staircases and cobwebs' },
      { id: 'b-1', type: 'p', lines: ['Draw $y = x$ and $y = g(x)$: the root is where they cross',
        '>from $x_n$ go vertically to the curve (this height is $x_{n+1}$), then horizontally to $y = x$ (to move $x_{n+1}$ onto the $x$-axis scale); repeat',
        '>a <b>staircase</b> when $g$ is increasing near the root: the values approach from one side',
        '>a <b>cobweb</b> when $g$ is decreasing near the root: the values jump either side'] },
      { id: 'b-fig', type: 'fig', plots: [
        { x: [0, 3], y: [0, 3], w: 260, h: 260, stepX: 1, gridX: 0.5, stepY: 1, gridY: 0.5, curves: [{ fn: g1, color: G }, { fn: function (x) { return x; }, color: M, dash: true }], polylines: [{ pts: web(g1, 0, 5), color: R }], labels: [{ at: [1.5, 2.8], text: 'staircase', color: R, pos: 'c' }] },
        { x: [0, 1.2], y: [0, 1.2], w: 260, h: 260, stepX: 0.5, gridX: 0.25, stepY: 0.5, gridY: 0.25, curves: [{ fn: Math.cos, color: G }, { fn: function (x) { return x; }, color: M, dash: true }], polylines: [{ pts: web(Math.cos, 0.15, 6), color: R }], labels: [{ at: [0.35, 1.12], text: 'cobweb', color: R, pos: 'c' }] }],
        alt: 'Left: iterating x = ∛(3x + 5) from 0 gives a staircase climbing to the crossing with y = x. Right: iterating x = cos x gives a cobweb spiralling in to the crossing.' },

      { id: 'c-h', type: 'h', text: 'When it fails' },
      { id: 'c-1', type: 'p', lines: ['The same equation has many rearrangements; some diverge',
        '>$x = \\dfrac{x^3 - 5}{3}$ from $x_0 = 2.3$: $2.389, 2.878, 6.28, 81.0, \\dots$ moving away',
        'It converges when the curve $y = g(x)$ is less steep than $y = x$ near the root: $|g\'(x)| < 1$',
        '>for $\\sqrt[3]{3x + 5}$, $g\'(2.28) = 0.19$: converges quickly',
        '>for $\\dfrac{x^3 - 5}{3}$, $g\'(2.28) = 5.2$: diverges',
        'A starting value far from the root can also lead to a different root or none'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Show the rearrangement step by step when asked to “show that”',
        'Give each iterate to the accuracy asked, but keep full values on the calculator',
        'Confirm a final answer with a change of sign'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: '(a) Show that $x^3 - 3x - 5 = 0$ can be written as $x = \\sqrt[3]{3x + 5}$. (b) Using $x_{n+1} = \\sqrt[3]{3x_n + 5}$ with $x_0 = 2$, find $x_1$, $x_2$ and $x_3$ to $4$ decimal places.', scheme: '(a) B1 x³ = 3x + 5, take cube roots. (b) M1 substitutes x₀ = 2. A1 x₁ = 2.2240. A1 x₂ = 2.2684, x₃ = 2.2770.' },
      { id: 'q2', marks: 3, tex: 'A student uses $x_{n+1} = \\dfrac{x_n^3 - 5}{3}$ with $x_0 = 2.3$ to find the same root. Find $x_1$ and $x_2$ and describe what happens.', scheme: 'M1 substitutes. A1 x₁ = 2.389, x₂ = 2.878. B1 the iterates move away from the root (diverge).' },
      { id: 'q3', marks: 4, tex: 'Using $x_{n+1} = \\cos x_n$ with $x_0 = 1$, find $x_1$, $x_2$, $x_3$ to $4$ decimal places, and state whether a cobweb or staircase diagram would result, with a reason.', scheme: 'M1 radians. A1 0.5403, 0.8576. A1 0.6543. B1 cobweb: the iterates fall either side of the root (g is decreasing).' },
      { id: 'q4', marks: 2, tex: 'Explain why, if the sequence $x_{n+1} = g(x_n)$ converges to $\\alpha$, then $\\alpha$ is a root of the equation $x = g(x)$.', scheme: 'B1 as n → ∞, both xₙ and xₙ₊₁ → α. B1 so α = g(α).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
