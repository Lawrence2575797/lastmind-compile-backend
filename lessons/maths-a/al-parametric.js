/* Lesson: Parametric equations (Edexcel A level 9MA0, P3.3, P3.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'al-parametric',
    subject: 'maths-a',
    title: 'Parametric equations',
    spec: ['P3.3', 'P3.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'A curve described by a third variable' },
      { id: 'a-1', type: 'p', lines: ['Instead of linking $y$ to $x$ directly, give both in terms of a <b>parameter</b>, usually $t$ or $\\theta$',
        '>$x = t^2$, $y = 2t$: each value of $t$ gives one point $(t^2, 2t)$',
        '>$t = -1, 0, 1, 2$ give $(1, -2), (0, 0), (1, 2), (4, 4)$',
        'Useful when the curve is not a function of $x$ (it can loop or go back on itself) and in motion, where $t$ is time'] },
      { id: 'a-fig', type: 'fig', plot: { x: [-1, 5], y: [-4, 4], w: 360, h: 300, polylines: [{ pts: (function () { var p = []; for (var i = 0; i <= 80; i++) { var t = -2 + 4 * i / 80; p.push([t * t, 2 * t]); } return p; })(), color: G }], dots: [{ at: [1, -2], color: B, label: 't = −1', pos: 'e' }, { at: [0, 0], color: B, label: 't = 0', pos: 'w' }, { at: [1, 2], color: B, label: 't = 1', pos: 'e' }, { at: [4, 4], color: B, label: 't = 2', pos: 'w' }] }, alt: 'The curve x = t², y = 2t: a parabola on its side, opening to the right, with points marked for t = −1, 0, 1 and 2.' },

      { id: 'b-h', type: 'h', text: 'Converting to a Cartesian equation' },
      { id: 'b-1', type: 'p', lines: ['Eliminate the parameter',
        '>make $t$ the subject of the simpler equation and substitute: $y = 2t$ gives $t = \\dfrac{y}{2}$, so $x = \\dfrac{y^2}{4}$, i.e. $y^2 = 4x$',
        '>with trigonometry, use an identity: $x = 3\\cos\\theta$, $y = 3\\sin\\theta$ gives $x^2 + y^2 = 9\\cos^2\\theta + 9\\sin^2\\theta = 9$, a circle',
        '>$x = \\sin\\theta$, $y = \\cos 2\\theta$: $\\cos 2\\theta = 1 - 2\\sin^2\\theta$, so $y = 1 - 2x^2$'] },
      { id: 'b-2', type: 'p', lines: ['The domain and range come from the parameter’s range',
        '>$x = \\sin\\theta$ means $-1 \\leq x \\leq 1$, so $y = 1 - 2x^2$ holds only for $-1 \\leq x \\leq 1$',
        '>$x = t^2$ means $x \\geq 0$'] },

      { id: 'c-h', type: 'h', text: 'Points, axes and intersections' },
      { id: 'c-1', type: 'p', lines: ['Where the curve meets the $y$-axis: solve $x(t) = 0$ for $t$, then find $y$',
        'Where it meets a line $ax + by = c$: substitute $x(t)$ and $y(t)$, solve for $t$, then find the points',
        '>e.g. $x = t^2$, $y = 2t$ and the line $y = x - 3$: $2t = t^2 - 3$, $t^2 - 2t - 3 = 0$, $t = 3$ or $-1$, points $(9, 6)$ and $(1, -2)$'] },

      { id: 'd-h', type: 'h', text: 'Modelling' },
      { id: 'd-1', type: 'p', lines: ['A path in motion: $x$ and $y$ are positions at time $t$',
        '>a ball: $x = 12t$, $y = 15t - 4.9t^2$; it lands when $y = 0$: $t = \\dfrac{15}{4.9} \\approx 3.06$ s, at $x \\approx 36.7$ m',
        'Always state the domain of $t$ that makes sense (here $0 \\leq t \\leq 3.06$)'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Eliminate $t$ using the simpler equation or a trig identity',
        'Give the domain of the Cartesian equation from the range of $t$',
        'Find $t$ first, then the point'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'A curve has parametric equations $x = 2t - 1$, $y = \\dfrac{4}{t}$, $t > 0$. Find a Cartesian equation of the curve in the form $y = f(x)$ and state its domain.', scheme: 'Answer y = 8/(x + 1), x > −1. M1 t = (x + 1)/2. A1 y = 8/(x + 1). B1 x > −1.' },
      { id: 'q2', marks: 4, tex: 'A curve has parametric equations $x = 4\\cos\\theta + 1$, $y = 4\\sin\\theta - 2$, $0 \\leq \\theta < 2\\pi$. Show that the curve is a circle and find its centre and radius.', scheme: 'Answer centre (1, −2), radius 4. M1 cos θ = (x − 1)/4, sin θ = (y + 2)/4. M1 use cos² θ + sin² θ = 1. A1 (x − 1)² + (y + 2)² = 16. A1 centre (1, −2), radius 4.' },
      { id: 'q3', marks: 4, tex: 'A curve is given by $x = \\cos\\theta$, $y = \\cos 2\\theta$, $0 \\leq \\theta \\leq \\pi$. Find a Cartesian equation, stating the domain, and sketch the curve.', scheme: 'Answer y = 2x² − 1, −1 ≤ x ≤ 1. M1 cos 2θ = 2cos²θ − 1. A1 y = 2x² − 1. B1 −1 ≤ x ≤ 1. B1 sketch: U-shaped arc from (−1, 1) down to (0, −1) up to (1, 1).' },
      { id: 'q4', marks: 4, tex: 'The curve $x = t^2 + 1$, $y = 3t$ meets the line $y = 2x - 4$ at two points. Find their coordinates.', scheme: 'Answer (5, 6) and (5/4, −3/2). M1 3t = 2(t² + 1) − 4. A1 2t² − 3t − 2 = 0. M1 (2t + 1)(t − 2) = 0, t = 2 or −1/2. A1 (5, 6) and (5/4, −3/2).' },
      { id: 'q5', marks: 3, tex: 'A ball moves so that its position at time $t$ seconds is $x = 8t$, $y = 20t - 5t^2$ (metres). Find how far it travels horizontally before it returns to $y = 0$, and state the domain of $t$ for the model.', scheme: 'Answer 32 m, 0 ≤ t ≤ 4. M1 20t − 5t² = 0 gives t = 4 (t > 0). A1 x = 32 m. B1 0 ≤ t ≤ 4.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
