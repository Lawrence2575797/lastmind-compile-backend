/* Lesson: Differentiation from first principles (Edexcel A level 9MA0, P7.1, P7.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-first-principles',
    subject: 'maths-a',
    title: 'Differentiation from first principles',
    spec: ['P7.1', 'P7.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Gradient of a curve' },
      { id: 'a-1', type: 'p', lines: ['A curve’s gradient changes from point to point; the gradient at a point is the gradient of the <b>tangent</b> there',
        'Approach it with chords: join $P(x, f(x))$ to a nearby point $Q(x + h, f(x + h))$',
        '>chord gradient $= \\dfrac{f(x + h) - f(x)}{h}$',
        '>as $h \\to 0$, $Q$ slides towards $P$ and the chord turns into the tangent'] },
      { id: 'a-fig', type: 'fig', plot: { x: [-0.5, 3], y: [-1, 7], w: 380, h: 300, stepX: 1, gridX: 0.5, stepY: 1, gridY: 1, curves: [{ fn: function (x) { return x * x; }, color: G }, { fn: function (x) { return 2 * x - 1; }, color: B }, { fn: function (x) { return 3.5 * (x - 1) + 1; }, color: R, dash: true }, { fn: function (x) { return 2.8 * (x - 1) + 1; }, color: R, dash: true }], dots: [{ at: [1, 1], label: 'P', pos: 'nw' }, { at: [2.5, 6.25], label: 'Q', pos: 'nw' }, { at: [1.8, 3.24], label: 'Q′', pos: 'nw' }], labels: [{ at: [2.8, 4.2], text: 'tangent', color: B, pos: 'c' }] }, alt: 'On y = x², chords from P(1, 1) to points Q and Q′ (dashed) get closer to the tangent at P (solid, gradient 2) as Q moves towards P.' },
      { id: 'a-eq', type: 'eq', tex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}" },
      { id: 'a-2', type: 'p', lines: ['$f\'(x)$, or $\\dfrac{dy}{dx}$, is the <b>derivative</b>: the gradient function, and the rate of change of $y$ with respect to $x$'] },

      { id: 'b-h', type: 'h', text: 'Powers of x' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'The derivative of x³', lines: ['$f(x + h) = x^3 + 3x^2h + 3xh^2 + h^3$',
        '>$\\dfrac{f(x + h) - f(x)}{h} = \\dfrac{3x^2h + 3xh^2 + h^3}{h} = 3x^2 + 3xh + h^2$',
        '>as $h \\to 0$, this tends to $3x^2$',
        '>so $f\'(x) = 3x^2$'] },
      { id: 'b-1', type: 'p', lines: ['Divide by $h$ <b>before</b> letting $h \\to 0$ (you cannot put $h = 0$ into $\\dfrac{\\dots}{h}$)',
        'The same method for $x^2$ gives $2x$ and for $x^4$ gives $4x^3$: the pattern $nx^{n-1}$ of the next lesson'] },

      { id: 'c-h', type: 'h', text: 'sin x and cos x' },
      { id: 'c-1', type: 'p', lines: ['Uses the addition formula and two limits (from the small angle approximations, $h$ in radians)',
        '>$\\dfrac{\\sin h}{h} \\to 1$ and $\\dfrac{\\cos h - 1}{h} \\to 0$ as $h \\to 0$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'The derivative of sin x', lines: ['$\\dfrac{\\sin(x + h) - \\sin x}{h} = \\dfrac{\\sin x\\cos h + \\cos x\\sin h - \\sin x}{h}$',
        '>$= \\sin x\\left(\\dfrac{\\cos h - 1}{h}\\right) + \\cos x\\left(\\dfrac{\\sin h}{h}\\right)$',
        '>$\\to \\sin x \\times 0 + \\cos x \\times 1 = \\cos x$',
        'Similarly the derivative of $\\cos x$ is $-\\sin x$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Write the limit statement and “as $h \\to 0$” in the final line',
        'Expand fully, cancel the $f(x)$ terms, then divide by $h$',
        'Trig derivatives need $x$ in radians'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Prove, from first principles, that the derivative of $x^3$ is $3x^2$.', scheme: 'B1 ((x + h)³ − x³)/h. M1 expands (x + h)³ = x³ + 3x²h + 3xh² + h³. M1 simplifies to 3x² + 3xh + h². A1 as h → 0, the gradient → 3x².' },
      { id: 'q2', marks: 4, tex: 'Prove, from first principles, that the derivative of $2x^2 - 5x$ is $4x - 5$.', scheme: 'B1 [2(x + h)² − 5(x + h) − (2x² − 5x)]/h. M1 numerator 4xh + 2h² − 5h. M1 divides by h: 4x + 2h − 5. A1 h → 0 gives 4x − 5.' },
      { id: 'q3', marks: 5, tex: 'Given that $\\dfrac{\\sin h}{h} \\to 1$ and $\\dfrac{\\cos h - 1}{h} \\to 0$ as $h \\to 0$, prove from first principles that the derivative of $\\sin x$ is $\\cos x$.', scheme: 'B1 (sin(x + h) − sin x)/h. M1 uses sin(x + h) = sin x cos h + cos x sin h. M1 groups into sin x (cos h − 1)/h + cos x (sin h/h). M1 applies the limits. A1 cos x, with “as h → 0” stated.' },
      { id: 'q4', marks: 3, tex: 'The point $P(2, 4)$ and the point $Q(2 + h, (2 + h)^2)$ lie on $y = x^2$. Show that the gradient of $PQ$ is $4 + h$, and explain what this tells you about the gradient of the curve at $P$.', scheme: 'M1 ((2 + h)² − 4)/h. A1 (4h + h²)/h = 4 + h. B1 as h → 0, the chord becomes the tangent, so the gradient at P is 4.' },
      { id: 'q5', marks: 5, tex: 'Prove, from first principles, that the derivative of $\\cos x$ is $-\\sin x$. You may use the limits given in the sin $x$ question.', scheme: 'B1 (cos(x + h) − cos x)/h. M1 cos(x + h) = cos x cos h − sin x sin h. M1 cos x (cos h − 1)/h − sin x (sin h/h). M1 limits applied. A1 −sin x.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
