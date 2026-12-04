/* Lesson: Parametric and implicit differentiation (Edexcel A level 9MA0, P7.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-implicit-parametric',
    subject: 'maths-a',
    title: 'Parametric and implicit differentiation',
    spec: ['P7.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Parametric curves' },
      { id: 'a-1', type: 'p', lines: ['With $x$ and $y$ both given in terms of $t$, use the chain rule through $t$'] },
      { id: 'a-eq', type: 'eq', tex: '\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}' },
      { id: 'a-2', type: 'p', lines: ['$x = 3\\cos t$, $y = 2\\sin t$ (an ellipse)',
        '>$\\dfrac{dx}{dt} = -3\\sin t$, $\\dfrac{dy}{dt} = 2\\cos t$',
        '>$\\dfrac{dy}{dx} = -\\dfrac{2\\cos t}{3\\sin t}$; at $t = \\dfrac{\\pi}{4}$ the gradient is $-\\dfrac{2}{3}$',
        'Stationary points: $\\dfrac{dy}{dt} = 0$ (with $\\dfrac{dx}{dt} \\neq 0$)',
        'Vertical tangents: $\\dfrac{dx}{dt} = 0$'] },
      { id: 'a-fig', type: 'fig', plot: { x: [-4, 4], y: [-3, 3], w: 380, h: 290, stepX: 1, gridX: 1, stepY: 1, gridY: 1, polylines: [{ pts: (function () { var p = []; for (var i = 0; i <= 80; i++) { var t = 2 * Math.PI * i / 80; p.push([3 * Math.cos(t), 2 * Math.sin(t)]); } return p; })(), color: G }], curves: [{ fn: function (x) { return -2 / 3 * (x - 3 / Math.SQRT2) + Math.SQRT2; }, color: B }], dots: [{ at: [3 / Math.SQRT2, Math.SQRT2], label: 't = π/4', pos: 'ne' }] }, alt: 'The ellipse x = 3 cos t, y = 2 sin t with its tangent at t = π/4, gradient −2/3.' },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Normal to a parametric curve', lines: ['$x = 2t + 1$, $y = \\dfrac{4}{t}$, at $t = 1$',
        '>point $(3, 4)$; $\\dfrac{dy}{dx} = \\dfrac{-4/t^2}{2} = -\\dfrac{2}{t^2} = -2$',
        '>normal gradient $\\tfrac{1}{2}$: $y - 4 = \\tfrac{1}{2}(x - 3)$, so $y = \\tfrac{1}{2}x + \\tfrac{5}{2}$'] },

      { id: 'b-h', type: 'h', text: 'Implicit curves' },
      { id: 'b-1', type: 'p', lines: ['When $x$ and $y$ are mixed in one equation, differentiate every term with respect to $x$',
        '>terms in $x$: as usual',
        '>terms in $y$: chain rule, so $\\dfrac{d}{dx}(y^2) = 2y\\dfrac{dy}{dx}$',
        '>products like $xy$: product rule, $\\dfrac{d}{dx}(xy) = x\\dfrac{dy}{dx} + y$',
        'Then collect the $\\dfrac{dy}{dx}$ terms and factorise'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Tangent to an implicit curve', lines: ['$x^3 + xy + y^2 = 7$ at $(1, 2)$',
        '>$3x^2 + x\\dfrac{dy}{dx} + y + 2y\\dfrac{dy}{dx} = 0$',
        '>$\\dfrac{dy}{dx}(x + 2y) = -(3x^2 + y)$, so $\\dfrac{dy}{dx} = -\\dfrac{3x^2 + y}{x + 2y}$',
        '>at $(1, 2)$: $-\\dfrac{5}{5} = -1$; tangent $y = -x + 3$'] },
      { id: 'b-2', type: 'p', lines: ['Exponentials with $x$ in the power: take logs, then differentiate implicitly',
        '>$y = 2^x$: $\\ln y = x\\ln 2$, $\\dfrac{1}{y}\\dfrac{dy}{dx} = \\ln 2$, so $\\dfrac{dy}{dx} = 2^x\\ln 2$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Every $y$ term gets a $\\dfrac{dy}{dx}$; constants differentiate to $0$',
        'For parametric curves, find the point from $t$ before writing the line',
        'Use the coordinates given to substitute, not the original equation'] },
    ],
    questions: [
      { id: 'q1', marks: 5, tex: 'A curve has parametric equations $x = 2t + 1$, $y = \\dfrac{4}{t}$, $t > 0$. (a) Find the equation of the normal at $t = 1$. (b) Find a Cartesian equation of the curve.', scheme: '(a) M1 dy/dx = (−4/t²)/2. A1 −2 at t = 1. M1 normal gradient ½ through (3, 4). A1 y = ½x + 5/2. (b) B1 y = 8/(x − 1).' },
      { id: 'q2', marks: 3, tex: 'For the curve $x = 3\\cos t$, $y = 2\\sin t$, find $\\dfrac{dy}{dx}$ in terms of $t$ and its value at $t = \\dfrac{\\pi}{4}$.', scheme: 'M1 dy/dt ÷ dx/dt. A1 −2cos t/(3 sin t). A1 −2/3.' },
      { id: 'q3', marks: 5, tex: 'Find the equation of the tangent to the curve $x^2 + y^2 - 4x + 6y = 12$ at the point $(5, 1)$, in the form $ax + by + c = 0$.', scheme: 'M1 2x + 2y dy/dx − 4 + 6 dy/dx = 0. A1 dy/dx = (4 − 2x)/(2y + 6). A1 −3/4 at (5, 1). M1 y − 1 = −¾(x − 5). A1 3x + 4y − 19 = 0.' },
      { id: 'q4', marks: 5, tex: 'The curve $x^3 + xy + y^2 = 7$ passes through $(1, 2)$. Find the equation of the normal to the curve at this point.', scheme: 'M1 implicit differentiation with product rule on xy. A1 3x² + x dy/dx + y + 2y dy/dx = 0. A1 dy/dx = −1 at (1, 2). M1 normal gradient 1. A1 y = x + 1.' },
      { id: 'q5', marks: 3, tex: 'Given $x = y^2 + 3y$, find $\\dfrac{dy}{dx}$ in terms of $y$, and the gradient of the curve at the point where $y = 1$.', scheme: 'M1 dx/dy = 2y + 3. A1 dy/dx = 1/(2y + 3). A1 1/5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
