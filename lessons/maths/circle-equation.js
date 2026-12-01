/* Lesson: The equation of a circle (Edexcel GCSE Higher, A16). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'circle-equation',
    subject: 'maths',
    title: 'The equation of a circle',
    spec: ['A16'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Where the equation comes from' },
      { id: 'a-1', type: 'p', lines: ['A circle with centre $(0, 0)$ and radius $r$ is every point a distance $r$ from the origin'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 400, h: 400, view: [-6, 6, -6, 6], axes: true, ticks: false,
        items: [
          { t: 'circle', c: [0, 0], r: 5, color: G, w: 2.6 },
          { t: 'seg', a: [0, 0], b: [3, 4], color: B, w: 2.2 },
          { t: 'seg', a: [0, 0], b: [3, 0], color: M, dash: true }, { t: 'seg', a: [3, 0], b: [3, 4], color: M, dash: true },
          { t: 'angle', at: [3, 0], a: [0, 0], b: [3, 4], right: true, color: M },
          { t: 'dot', at: [3, 4], color: B, label: '(x, y)', pos: 'ne' },
          { t: 'text', at: [1.5, -0.5], text: 'x', color: M }, { t: 'text', at: [3.5, 2], text: 'y', color: M },
        ] },
        callouts: [
          { at: [1.6, 2.6], lines: ['The radius is the hypotenuse', '>Pythagoras: $x^2 + y^2 = r^2$'] },
          { at: [3.6, 4.4], lines: ['This holds for every point $(x, y)$ on the circle'] },
        ],
        alt: 'A circle of radius 5 centred at the origin, with a radius drawn to the point (x, y) forming a right-angled triangle with sides x and y.' },
      { id: 'a-2', type: 'p', lines: ['So the circle centre $(0, 0)$, radius $r$, is',
        '>$$x^2 + y^2 = r^2$$',
        '>>$x^2 + y^2 = 49$ has radius $7$, not $49$'] },
      { id: 'a-3', type: 'p', lines: ['To check if a point is on the circle, substitute it',
        '>$(3, -4)$ on $x^2 + y^2 = 25$: $9 + 16 = 25$ ✓'] },

      { id: 'b-h', type: 'h', text: 'Tangents' },
      { id: 'b-recap', type: 'box', kind: 'recap', title: 'Two facts you need', lines: ['A tangent meets the radius at a right angle',
        'Perpendicular gradients multiply to $-1$',
        '>so the tangent gradient is $-\\dfrac{1}{\\text{radius gradient}}$'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 400, h: 400, view: [-6, 8, -6, 8], axes: true, ticks: false,
        items: [
          { t: 'circle', c: [0, 0], r: 5, color: G, w: 2.4 },
          { t: 'seg', a: [0, 0], b: [3, 4], color: B, w: 2.2 },
          { t: 'seg', a: [-1, 7], b: [7.67, 0.5], color: G, w: 2.4 },
          { t: 'angle', at: [3, 4], a: [0, 0], b: [7, 1], right: true, color: M },
          { t: 'dot', at: [3, 4], color: B, label: '(3, 4)', pos: 'nw' },
        ] },
        callouts: [
          { at: [1.5, 2], lines: ['Radius gradient $= \\dfrac{4}{3}$'] },
          { at: [6.0, 1.75], lines: ['Tangent gradient $= -\\dfrac{3}{4}$', '>through $(3, 4)$: $4 = -\\tfrac{3}{4}(3) + c$, so $c = \\tfrac{25}{4}$', '>>$y = -\\tfrac{3}{4}x + \\tfrac{25}{4}$'] },
        ],
        alt: 'The circle x² + y² = 25 with the radius to (3, 4) and the tangent at (3, 4), at right angles to the radius.' },
      { id: 'b-1', type: 'p', lines: ['Multiply through by $4$ for a neat form: $4y + 3x = 25$',
        '>check $(3, 4)$: $16 + 9 = 25$ ✓'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Circle centre $(0, 0)$, radius $r$: $x^2 + y^2 = r^2$',
        'Radius $= \\sqrt{\\text{the number on the right}}$',
        'Tangent at $P$: gradient of $OP$, then the negative reciprocal, then $y = mx + c$ through $P$'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Write down the radius of the circle $x^2 + y^2 = 64$.', scheme: 'Answer 8. B1.' },
      { id: 'q2', marks: 1, tex: 'Write down the equation of the circle with centre $(0, 0)$ and radius $\\sqrt{10}$.', scheme: 'Answer x² + y² = 10. B1.' },
      { id: 'q3', marks: 2, tex: 'Show that the point $(-5, 12)$ lies on the circle $x^2 + y^2 = 169$.', scheme: 'M1 for (−5)² + 12² = 25 + 144. A1 for = 169, so it lies on the circle.' },
      { id: 'q4', marks: 4, tex: 'Find the equation of the tangent to $x^2 + y^2 = 20$ at the point $(2, 4)$.', scheme: 'Answer y = −x/2 + 5 (or x + 2y = 10). M1 for radius gradient 4/2 = 2. M1 for tangent gradient −1/2. M1 for 4 = −1/2(2) + c. A1 for y = −0.5x + 5.' },
      { id: 'q5', marks: 3, tex: 'The tangent to $x^2 + y^2 = 25$ at $(-3, 4)$ meets the $x$-axis at $P$. Find the coordinates of $P$.', scheme: 'Answer (−25/3, 0). M1 for radius gradient −4/3 and tangent gradient 3/4. M1 for y = 3/4 x + 25/4. A1 for P = (−25/3, 0).' },
      { id: 'q6', marks: 3, tex: 'Find the points where the line $y = 2x$ meets the circle $x^2 + y^2 = 45$.', scheme: 'Answer (3, 6) and (−3, −6). M1 for x² + 4x² = 45. A1 for x = ±3. A1 for both points.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
