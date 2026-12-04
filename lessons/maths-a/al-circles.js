/* Lesson: Circles (Edexcel A level 9MA0, P3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-circles',
    subject: 'maths-a',
    title: 'Circles',
    spec: ['P3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The equation of a circle' },
      { id: 'a-1', type: 'p', lines: ['A circle is every point at distance $r$ from its centre $(a, b)$',
        '>by Pythagoras, the distance from $(a, b)$ to $(x, y)$ is $\\sqrt{(x - a)^2 + (y - b)^2}$',
        '>setting it equal to $r$ and squaring: $(x - a)^2 + (y - b)^2 = r^2$',
        'Read the centre with the signs <b>changed</b>: $(x + 3)^2 + (y - 1)^2 = 16$ has centre $(-3, 1)$, radius $4$'] },
      { id: 'a-2', type: 'p', lines: ['Expanded form $x^2 + y^2 + 2fx + 2gy + c = 0$: complete the square in $x$ and in $y$ to find the centre and radius'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Find the centre and radius of x² + y² − 6x + 4y − 12 = 0', lines: ['$(x^2 - 6x) + (y^2 + 4y) = 12$',
        '>$(x - 3)^2 - 9 + (y + 2)^2 - 4 = 12$',
        '>$(x - 3)^2 + (y + 2)^2 = 25$',
        'Centre $(3, -2)$, radius $5$'] },

      { id: 'b-h', type: 'h', text: 'Circle facts that turn into coordinate methods' },
      { id: 'b-1', type: 'p', lines: ['A <b>tangent</b> is perpendicular to the radius at the point of contact',
        '>so its gradient is the negative reciprocal of the radius’s gradient',
        'The perpendicular from the centre to a chord <b>bisects</b> the chord',
        '>so the perpendicular bisector of any chord passes through the centre: two chords’ bisectors meet at the centre',
        'The angle in a semicircle is a right angle',
        '>if $AB$ is a diameter and $C$ is on the circle, then $AC \\perp BC$; and if angle $ACB = 90°$, $AB$ is a diameter'] },
      { id: 'b-fig', type: 'fig', geo: { w: 360, h: 340, view: [-3, 9, -8, 4], axes: true, ticks: false, items: [
        { t: 'circle', c: [3, -2], r: 5, color: G, w: 2.4 }, { t: 'dot', at: [3, -2], color: B }, { t: 'text', at: [3, -2], text: 'C(3, −2)', pos: 'sw', color: B },
        { t: 'seg', a: [3, -2], b: [6, 2], color: B }, { t: 'dot', at: [6, 2], color: B }, { t: 'text', at: [6, 2], text: 'P(6, 2)', pos: 'ne', color: B },
        { t: 'seg', a: [2, 5], b: [9.5, -0.625], color: R, w: 2.2 }, { t: 'angle', at: [6, 2], a: [3, -2], b: [9.5, -0.625], right: true }, { t: 'text', at: [8.4, 0.2], text: 'tangent', color: R, pos: 'e' }] },
        alt: 'The circle with centre C(3, −2) and radius 5. The radius CP goes to P(6, 2), and the tangent at P is drawn at right angles to it.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'The tangent at P(6, 2)', lines: ['Gradient $CP = \\dfrac{2 - (-2)}{6 - 3} = \\dfrac{4}{3}$, so the tangent gradient is $-\\dfrac{3}{4}$',
        '>$y - 2 = -\\dfrac{3}{4}(x - 6)$, so $4y - 8 = -3x + 18$: $3x + 4y - 26 = 0$'] },

      { id: 'c-h', type: 'h', text: 'Lines and circles' },
      { id: 'c-1', type: 'p', lines: ['Substitute the line into the circle to get a quadratic; its discriminant counts the meeting points',
        '>two: the line cuts the circle (a chord); one: a tangent; none: it misses',
        'A point is inside, on or outside the circle as its distance from the centre is less than, equal to or more than $r$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'A circle through three points', lines: ['Find the perpendicular bisectors of two of the chords',
        '>where they meet is the centre',
        '>the radius is the distance from the centre to any of the three points',
        'If the triangle has a right angle, the hypotenuse is a diameter: its midpoint is the centre'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Centre: change the signs; radius: square root of the right-hand side',
        'If completing the square gives a negative right-hand side, it is not a circle',
        'Tangent ⟂ radius; perpendicular bisector of a chord goes through the centre'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'The circle $C$ has equation $x^2 + y^2 + 8x - 10y + 5 = 0$. Find the coordinates of its centre and its radius.', scheme: 'Answer centre (−4, 5), radius 6. M1 (x + 4)² + (y − 5)² = 16 + 25 − 5. A1 centre (−4, 5). A1 radius √36 = 6.' },
      { id: 'q2', marks: 4, tex: 'The point $P(1, 1)$ lies on the circle with centre $(-4, 5)$. Find the equation of the tangent to the circle at $P$, in the form $ax + by + c = 0$.', scheme: 'Answer 5x − 4y − 1 = 0. M1 gradient of radius (1 − 5)/(1 + 4) = −4/5. M1 tangent gradient 5/4. M1 y − 1 = (5/4)(x − 1). A1 5x − 4y − 1 = 0.' },
      { id: 'q3', marks: 5, tex: 'Find the values of $k$ for which the line $y = x + k$ is a tangent to the circle $x^2 + y^2 = 8$.', scheme: 'Answer k = ±4. M1 x² + (x + k)² = 8. A1 2x² + 2kx + k² − 8 = 0. M1 discriminant 4k² − 8(k² − 8) = 0. M1 −4k² + 64 = 0. A1 k = 4 or −4.' },
      { id: 'q4', marks: 5, tex: 'The points $A(-2, 2)$, $B(8, 2)$ and $C(6, 6)$ lie on a circle. (a) Show that angle $ACB = 90°$. (b) Hence find the equation of the circle.', scheme: 'Answer (x − 3)² + (y − 2)² = 25. (a) M1 gradients AC = 4/8 = 1/2 and BC = 4/(−2) = −2. A1 product −1, so AC ⟂ BC and angle ACB = 90°. (b) M1 AB is a diameter (angle in a semicircle): centre is its midpoint (3, 2). M1 radius 5 (half of AB = 10). A1 (x − 3)² + (y − 2)² = 25.' },
      { id: 'q5', marks: 3, tex: 'Determine whether the point $(5, -1)$ lies inside, on or outside the circle $(x - 2)^2 + (y + 3)^2 = 12$.', scheme: 'Answer outside. M1 distance² from centre (2, −3): 3² + 2² = 13. M1 compare with 12. A1 13 > 12 so outside.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
