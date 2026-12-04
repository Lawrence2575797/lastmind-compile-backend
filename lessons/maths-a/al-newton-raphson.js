/* Lesson: The Newton–Raphson method (Edexcel A level 9MA0, P9.2, P9.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var f = function (x) { return x * x * x - 3 * x - 5; };
  var LESSON = {
    id: 'al-newton-raphson',
    subject: 'maths-a',
    title: 'The Newton–Raphson method',
    spec: ['P9.2', 'P9.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Follow the tangent' },
      { id: 'a-1', type: 'p', lines: ['Start at $x_0$ near a root; draw the tangent at $(x_0, f(x_0))$; where it meets the $x$-axis is usually closer',
        '>tangent: $y - f(x_0) = f\'(x_0)(x - x_0)$',
        '>set $y = 0$: $x = x_0 - \\dfrac{f(x_0)}{f\'(x_0)}$'] },
      { id: 'a-eq', type: 'eq', tex: "x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}" },
      { id: 'a-fig', type: 'fig', plot: { x: [1.8, 3.2], y: [-5, 14], w: 380, h: 280, stepX: 0.5, gridX: 0.25, stepY: 4, gridY: 2, curves: [{ fn: f, color: G }, { fn: function (x) { return 24 * (x - 3) + 13; }, color: B }, { fn: function (x) { return 15.13 * (x - 2.4583) + f(2.4583); }, color: B, dash: true }], lines: [{ from: [3, 0], to: [3, 13], color: M, dash: true }, { from: [2.4583, 0], to: [2.4583, f(2.4583)], color: M, dash: true }], dots: [{ at: [3, 0], label: 'x₀', pos: 's' }, { at: [2.4583, 0], label: 'x₁', pos: 'se' }, { at: [2.279, 0], label: 'root', pos: 'nw', color: R }] }, alt: 'On y = x³ − 3x − 5, the tangent at x₀ = 3 meets the x-axis at x₁ = 2.458; the next tangent (dashed) lands closer still to the root at 2.279.' },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'x³ − 3x − 5 = 0 from x₀ = 2', lines: ['$f\'(x) = 3x^2 - 3$',
        '>$x_1 = 2 - \\dfrac{-3}{9} = 2.3333$',
        '>$x_2 = 2.2806$, $x_3 = 2.2790$',
        '>the number of correct digits roughly doubles each step: much faster than simple iteration'] },

      { id: 'b-h', type: 'h', text: 'When it fails' },
      { id: 'b-1', type: 'p', lines: ['If $f\'(x_n) = 0$ the tangent is horizontal and never meets the axis: division by zero',
        '>$x^3 - 3x - 5$ with $x_0 = 1$: $f\'(1) = 0$',
        'If $f\'(x_n)$ is close to zero, $x_{n+1}$ is thrown far away and may converge to a different root, or not at all',
        'Choose $x_0$ close to the root, e.g. from a change of sign'] },

      { id: 'c-h', type: 'h', text: 'In context' },
      { id: 'c-1', type: 'p', lines: ['A spherical tank of radius $1$ m holds $\\tfrac{\\pi h^2(3 - h)}{3}$ m³ of water at depth $h$ m: find the depth for $1$ m³',
        '>no exact method: solve $f(h) = \\pi h^2(3 - h) - 3 = 0$',
        '>$f\'(h) = \\pi(6h - 3h^2)$; from $h_0 = 0.6$: $h_1 = 0.6361$, $h_2 = 0.6355$',
        '>depth $0.636$ m, about $64$ cm; check the answer is sensible (less than the radius, since $1 < \\tfrac{2\\pi}{3}$, half the tank)'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Differentiate correctly before substituting',
        'Radians for trig functions',
        'Show the substitution for $x_1$, then give later values'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Use the Newton–Raphson method with $x_0 = 2$ to find a root of $x^3 - 3x - 5 = 0$ to $4$ decimal places.', scheme: 'B1 f′(x) = 3x² − 3. M1 x₁ = 2 − (−3)/9. A1 2.3333. A1 2.2790 after further steps.' },
      { id: 'q2', marks: 4, tex: 'Given $f(x) = e^x - 3x$, use the Newton–Raphson method with $x_0 = 0$ to find $x_1$, $x_2$ and $x_3$, giving answers to $4$ decimal places.', scheme: 'B1 f′(x) = eˣ − 3. M1 x₁ = 0 − 1/(−2). A1 x₁ = 0.5. A1 x₂ = 0.6101, x₃ = 0.6190.' },
      { id: 'q3', marks: 2, tex: 'Explain why $x_0 = 1$ is not a suitable starting value for the Newton–Raphson method on $f(x) = x^3 - 3x - 5$.', scheme: 'B1 f′(1) = 0. B1 the tangent is horizontal so it never meets the x-axis (the formula divides by zero).' },
      { id: 'q4', marks: 5, tex: 'The volume of water in a spherical tank of radius $1$ m is $V = \\dfrac{\\pi h^2(3 - h)}{3}$ m³ when the depth is $h$ m. Using the Newton–Raphson method with $h_0 = 0.6$, find the depth when $V = 1$, to $3$ decimal places.', scheme: 'M1 f(h) = πh²(3 − h) − 3. B1 f′(h) = π(6h − 3h²). M1 h₁ = 0.6 − f(0.6)/f′(0.6). A1 h₁ = 0.6361. A1 h = 0.636 m.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
