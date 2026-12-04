/* Lesson: Sketching curves and proportion (Edexcel A level 9MA0, P2.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-curve-sketching',
    subject: 'maths-a',
    title: 'Sketching curves and proportion',
    spec: ['P2.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What a sketch must show' },
      { id: 'a-1', type: 'p', lines: ['A sketch is not to scale, but it must have',
        '>the right <b>shape</b> (how the curve behaves for large positive and negative $x$)',
        '>where it meets the axes, labelled with coordinates',
        '>any <b>asymptotes</b>, drawn dashed with their equations',
        '>turning points if the question asks for them'] },

      { id: 'b-h', type: 'h', text: 'Cubics and quartics' },
      { id: 'b-1', type: 'p', lines: ['The shape comes from the highest power, which dominates when $|x|$ is large',
        '>cubic, positive $x^3$ coefficient: starts bottom left, ends top right; negative: top left to bottom right',
        '>quartic, positive $x^4$ coefficient: both ends up (a W-type shape); negative: both ends down',
        'Roots come from the factorised form; a <b>repeated</b> root, such as $(x - 2)^2$, is where the curve <b>touches</b> the axis and turns',
        '>a triple root $(x - a)^3$: the curve flattens and passes through the axis'] },
      { id: 'b-fig', type: 'fig', plots: [
        { x: [-3, 4], y: [-10, 14], w: 300, h: 240, noTicks: true, curves: [{ fn: function (x) { return (x + 2) * (x - 2) * (x - 2); }, color: G }], dots: [{ at: [-2, 0], color: B, label: '−2', pos: 'nw' }, { at: [2, 0], color: B, label: '2', pos: 's' }, { at: [0, 8], color: B, label: '8', pos: 'ne' }], labels: [{ at: [0.5, 12.5], text: 'y = (x + 2)(x − 2)²', color: G, pos: 'c' }] },
        { x: [-3, 3], y: [-6, 10], w: 300, h: 240, noTicks: true, curves: [{ fn: function (x) { return x * x * (x - 2) * (x + 2); }, color: B }], dots: [{ at: [-2, 0], color: G, label: '−2', pos: 'nw' }, { at: [2, 0], color: G, label: '2', pos: 'ne' }, { at: [0, 0], color: G, label: 'O', pos: 'ne' }], labels: [{ at: [0, 8.5], text: 'y = x²(x − 2)(x + 2)', color: B, pos: 'c' }] }],
        alt: 'Left: the cubic y = (x + 2)(x − 2)², crossing the axis at −2, touching it at 2, crossing the y-axis at 8. Right: the quartic y = x²(x − 2)(x + 2), crossing at −2 and 2, touching at the origin, both ends going up.' },

      { id: 'c-h', type: 'h', text: 'Reciprocal graphs' },
      { id: 'c-1', type: 'p', lines: ['$y = \\dfrac{k}{x}$: two branches; as $x \\to 0$ the value blows up, as $|x|$ grows it shrinks towards $0$',
        '>asymptotes $x = 0$ and $y = 0$',
        '>$k > 0$: branches in the first and third quadrants; $k < 0$: second and fourth',
        '$y = \\dfrac{k}{x^2}$: $x^2$ is always positive, so for $k > 0$ both branches are <b>above</b> the $x$-axis',
        '>the same asymptotes'] },
      { id: 'c-fig', type: 'fig', plots: [
        { x: [-4, 4], y: [-4, 4], w: 260, h: 240, noTicks: true, curves: [{ fn: function (x) { return Math.abs(x) < 0.05 ? NaN : 2 / x; }, color: G }], labels: [{ at: [2, 3.3], text: 'y = 2/x', color: G, pos: 'c' }] },
        { x: [-4, 4], y: [-1, 5], w: 260, h: 240, noTicks: true, curves: [{ fn: function (x) { return Math.abs(x) < 0.05 ? NaN : 2 / (x * x); }, color: B }], labels: [{ at: [2.5, 3.8], text: 'y = 2/x²', color: B, pos: 'c' }] }],
        alt: 'Left: y = 2/x, with branches in the first and third quadrants, approaching both axes. Right: y = 2/x², with both branches above the x-axis, approaching both axes.' },

      { id: 'd-h', type: 'h', text: 'Intersections of graphs' },
      { id: 'd-1', type: 'p', lines: ['Where two graphs cross, both equations hold, so the $x$-values solve $f(x) = g(x)$',
        '>the number of intersections on a sketch is the number of real solutions of $f(x) = g(x)$',
        '>e.g. $y = x(x - 3)^2$ and $y = \\dfrac{2}{x}$ cross three times in the first quadrant and once in the third, so $x^2(x - 3)^2 = 2$ has four real solutions'] },

      { id: 'e-h', type: 'h', text: 'Proportion' },
      { id: 'e-1', type: 'p', lines: ['$y \\propto x$: $y = kx$, a straight line through the origin',
        '$y \\propto x^n$: $y = kx^n$',
        '$y$ inversely proportional to $x$: $y = \\dfrac{k}{x}$, a reciprocal graph',
        'Find $k$ from one pair of values, then use the formula'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Checklist for every sketch', lines: ['Shape for large $|x|$ from the leading term',
        'All axis intercepts labelled',
        'Repeated roots touch; single roots cross',
        'Asymptotes dashed with their equations'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Sketch the curve $y = (x - 1)^2(x + 3)$, showing the coordinates of the points where it meets the axes.', scheme: 'B1 positive cubic shape (bottom left to top right). B1 crosses the x-axis at (−3, 0). B1 touches the x-axis at (1, 0) with a turning point there. B1 y-intercept (0, 3).' },
      { id: 'q2', marks: 3, tex: 'Sketch $y = -\\dfrac{3}{x}$, stating the equations of the asymptotes.', scheme: 'B1 two branches in the second and fourth quadrants. B1 asymptote x = 0. B1 asymptote y = 0.' },
      { id: 'q3', marks: 4, tex: 'On the same axes sketch $y = x^2(x - 4)$ and $y = \\dfrac{1}{x}$. Hence state the number of real solutions of $x^3(x - 4) = 1$.', scheme: 'Answer 2. B1 cubic through O (touching) and (4, 0), positive shape. B1 reciprocal branches in quadrants 1 and 3. M1 recognises x³(x − 4) = 1 ⇔ x²(x − 4) = 1/x. A1 2 intersections (one in quadrant 1 with x > 4, one in quadrant 3), so 2 solutions.' },
      { id: 'q4', marks: 3, tex: 'Find the equation of the curve with the shape of the curve $y = x^4$ (a positive quartic) that touches the $x$-axis at $(3, 0)$, crosses it at $(-1, 0)$ and at the origin, and passes through $(1, 16)$.', scheme: 'Answer y = 2x(x + 1)(x − 3)². M1 form y = kx(x + 1)(x − 3)². M1 substitute (1, 16): k × 1 × 2 × 4 = 16. A1 k = 2.' },
      { id: 'q5', marks: 3, tex: 'The force $F$ newtons between two magnets is inversely proportional to the square of the distance $d$ cm between them. When $d = 2$, $F = 45$. Find $F$ when $d = 3$.', scheme: 'Answer 20 N. M1 F = k/d². A1 k = 180. A1 F = 180/9 = 20.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
