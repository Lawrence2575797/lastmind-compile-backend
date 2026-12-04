/* Lesson: Locating roots (Edexcel A level 9MA0, P9.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-locating-roots',
    subject: 'maths-a',
    title: 'Locating roots',
    spec: ['P9.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Change of sign' },
      { id: 'a-1', type: 'p', lines: ['Many equations, such as $x^3 - 3x - 5 = 0$, cannot be solved exactly: we trap the root instead',
        'If $f$ is <b>continuous</b> on $[a, b]$ and $f(a)$, $f(b)$ have opposite signs, then $f(x) = 0$ has at least one root between $a$ and $b$',
        '>the graph cannot get from below the axis to above it without crossing'] },
      { id: 'a-fig', type: 'fig', plot: { x: [1, 3.2], y: [-6, 14], w: 380, h: 260, stepX: 0.5, gridX: 0.5, stepY: 4, gridY: 2, curves: [{ fn: function (x) { return x * x * x - 3 * x - 5; }, color: G }], dots: [{ at: [2, -3], label: 'f(2) = −3', pos: 'se' }, { at: [3, 13], label: 'f(3) = 13', pos: 'w' }, { at: [2.279, 0], label: 'root', pos: 'nw', color: R }] }, alt: 'y = x³ − 3x − 5 is negative at x = 2 and positive at x = 3, so it crosses the x-axis between them, at about 2.279.' },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Showing a root to 3 decimal places', lines: ['To show the root of $x^3 - 3x - 5 = 0$ is $2.279$ to $3$ d.p., test the bounds $2.2785$ and $2.2795$',
        '>$f(2.2785) = -0.0065 < 0$ and $f(2.2795) = 0.0061 > 0$',
        '>sign change and $f$ is continuous, so the root lies in $(2.2785, 2.2795)$ and rounds to $2.279$',
        'Always write the conclusion: “sign change, $f$ continuous, so root”'] },

      { id: 'b-h', type: 'h', text: 'When the method fails' },
      { id: 'b-1', type: 'p', lines: ['A change of sign without a root: a discontinuity',
        '>$f(x) = \\dfrac{1}{x - 2}$ changes sign between $1$ and $3$, but has a vertical asymptote at $x = 2$, not a root',
        'A root without a change of sign',
        '>the curve touches the axis (a repeated root): $(x - 1)^2$ is never negative',
        '>two roots close together: $f(a)$ and $f(b)$ have the same sign although the curve crosses twice in between',
        'So use an interval small enough, and check continuity'] },
      { id: 'b-fig', type: 'fig', plots: [
        { x: [0, 4], y: [-4, 4], w: 260, h: 200, stepX: 1, gridX: 1, stepY: 2, gridY: 1, curves: [{ fn: function (x) { return Math.abs(x - 2) < 0.06 ? NaN : 1 / (x - 2); }, color: R }], lines: [{ from: [2, -4], to: [2, 4], color: M, dash: true }] },
        { x: [-0.5, 3], y: [-1, 4], w: 260, h: 200, stepX: 1, gridX: 1, stepY: 1, gridY: 1, curves: [{ fn: function (x) { return (x - 1) * (x - 1); }, color: B }, { fn: function (x) { return 8 * (x - 2.1) * (x - 2.5); }, color: G, dash: true }] }],
        alt: 'Left: y = 1/(x − 2) changes sign across an asymptote with no root. Right: a parabola touching the x-axis at x = 1 (no sign change) and a dashed curve dipping below the axis briefly between two close roots.' },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['State both values with their signs',
        'Mention continuity in your conclusion',
        'To confirm a root to $n$ d.p., use the bounds half a unit either side'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Show that the equation $x^3 - 3x - 5 = 0$ has a root between $x = 2$ and $x = 3$.', scheme: 'M1 evaluates f(2) and f(3). A1 f(2) = −3, f(3) = 13. A1 change of sign and f continuous, so a root lies between 2 and 3.' },
      { id: 'q2', marks: 3, tex: 'Show that the root of $x^3 - 3x - 5 = 0$ in $[2, 3]$ is $2.279$ to $3$ decimal places.', scheme: 'M1 chooses interval [2.2785, 2.2795]. A1 f(2.2785) = −0.0065, f(2.2795) = 0.0061. A1 sign change, continuous, so root is 2.279 (3 d.p.).' },
      { id: 'q3', marks: 2, tex: '$f(x) = \\dfrac{1}{x - 2}$. A student says that $f(1) < 0$ and $f(3) > 0$, so $f(x) = 0$ has a root between $1$ and $3$. Explain the error.', scheme: 'B1 f is not continuous on [1, 3]: there is an asymptote at x = 2. B1 1/(x − 2) is never zero, so there is no root.' },
      { id: 'q4', marks: 2, tex: 'The function $g(x) = (2x - 3)^2$ has a root at $x = 1.5$. Explain why a change of sign method would not find this root.', scheme: 'B1 the graph touches the axis at x = 1.5 (a repeated root). B1 g(x) ≥ 0 either side, so there is no sign change.' },
      { id: 'q5', marks: 3, tex: 'Show that the equation $e^x = 3x$ has a root between $x = 1.5$ and $x = 1.6$.', scheme: 'M1 let h(x) = eˣ − 3x and evaluate. A1 h(1.5) = −0.018, h(1.6) = 0.153. A1 sign change, h continuous, so root.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
