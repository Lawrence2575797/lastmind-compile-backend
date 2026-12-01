/* Lesson: Circle theorems (Edexcel GCSE Higher, G10). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var R = 3, d = Math.PI / 180;
  var p = function (deg) { return [R * Math.cos(deg * d), R * Math.sin(deg * d)]; };
  var O = [0, 0];
  var base = function (items) { return { w: 270, h: 270, view: [-4, 4, -4, 4], items: [{ t: 'circle', c: O, r: R, color: G, w: 2.2 }].concat(items) }; };
  var LESSON = {
    id: 'circle-theorems',
    subject: 'maths',
    title: 'Circle theorems',
    spec: ['G10'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The words' },
      { id: 'a-1', type: 'p', lines: ['<b>Chord</b>: a straight line joining two points on the circle',
        '<b>Tangent</b>: a straight line touching the circle at one point',
        '<b>Arc</b>: part of the circumference; <b>segment</b>: the region between a chord and an arc',
        '<b>Cyclic quadrilateral</b>: four corners all on the circle',
        'An angle <b>subtended</b> by an arc is the angle the arc’s two ends make at another point'] },

      { id: 'b-h', type: 'h', text: 'Angles from the same arc' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 420, h: 400, view: [-4.2, 4.2, -4.2, 4.2],
        items: [
          { t: 'circle', c: O, r: R, color: G, w: 2.2 },
          { t: 'seg', a: p(200), b: O, color: B }, { t: 'seg', a: p(340), b: O, color: B },
          { t: 'seg', a: p(200), b: p(95), color: M }, { t: 'seg', a: p(340), b: p(95), color: M },
          { t: 'angle', at: O, a: p(200), b: p(340), r: 22, label: '2x', color: B },
          { t: 'angle', at: p(95), a: p(200), b: p(340), r: 30, label: 'x', color: M },
          { t: 'dot', at: O, color: B, label: 'O', pos: 'n' },
          { t: 'dot', at: p(200), color: G, label: 'A', pos: 'w' }, { t: 'dot', at: p(340), color: G, label: 'B', pos: 'e' }, { t: 'dot', at: p(95), color: G, label: 'P', pos: 'n' },
        ] },
        callouts: [
          { at: [0.35, -0.6], lines: ['The angle at the centre is <b>twice</b> the angle at the circumference', '>when both stand on the same arc $AB$'] },
          { at: p(95), lines: ['Move $P$ anywhere on the major arc: the angle stays $x$', '>angles in the <b>same segment</b> are equal'] },
        ],
        alt: 'A circle with centre O. Chords from A and B meet at P on the circle, making angle x; radii from A and B meet at O, making angle 2x.' },
      { id: 'b-1', type: 'p', lines: ['A special case: when $AB$ is a diameter, the angle at the centre is $180°$',
        '>so the angle at the circumference is $90°$',
        '>>the <b>angle in a semicircle is a right angle</b>'] },
      { id: 'b-fig2', type: 'fig', geos: [
        base([{ t: 'seg', a: p(180), b: p(0), color: B }, { t: 'seg', a: p(180), b: p(60), color: M }, { t: 'seg', a: p(0), b: p(60), color: M }, { t: 'angle', at: p(60), a: p(180), b: p(0), right: true, color: B }, { t: 'dot', at: O, color: B }, { t: 'text', at: [0, -3.6], text: 'angle in a semicircle = 90°', color: B, small: true }]),
        base([{ t: 'poly', pts: [p(160), p(80), p(10), p(250)], color: M }, { t: 'angle', at: p(160), a: p(80), b: p(250), r: 22, label: 'a', color: B }, { t: 'angle', at: p(10), a: p(80), b: p(250), r: 22, label: 'c', color: B }, { t: 'text', at: [0, -3.6], text: 'cyclic quadrilateral: a + c = 180°', color: B, small: true }]),
      ], alt: 'Left: a triangle drawn on a diameter with its third corner on the circle has a right angle there. Right: a cyclic quadrilateral with opposite angles a and c.' },
      { id: 'b-2', type: 'p', lines: ['In a <b>cyclic quadrilateral</b>, opposite angles add up to $180°$',
        '>they stand on arcs that together make the whole circle: angles at the centre $2a + 2c = 360°$'] },

      { id: 'c-h', type: 'h', text: 'Chords and tangents' },
      { id: 'c-1', type: 'p', lines: ['The <b>perpendicular from the centre to a chord bisects the chord</b>',
        '>the two halves are equal, because the triangles made with the radii are congruent',
        'A <b>tangent meets a radius at $90°$</b>',
        'The <b>two tangents</b> from a point outside the circle are <b>equal in length</b>'] },
      { id: 'c-fig', type: 'fig', geos: [
        base([{ t: 'seg', a: p(215), b: p(325), color: M }, { t: 'seg', a: O, b: [0, -R * Math.sin(35 * d)], color: B, dash: true }, { t: 'angle', at: [0, -R * Math.sin(35 * d)], a: p(325), b: O, right: true, color: B }, { t: 'tick', a: p(215), b: [0, -R * Math.sin(35 * d)] }, { t: 'tick', a: [0, -R * Math.sin(35 * d)], b: p(325) }, { t: 'dot', at: O, color: B }, { t: 'text', at: [0, -3.6], text: 'perpendicular bisects the chord', color: B, small: true }]),
        { w: 270, h: 270, view: [-4, 6, -4.5, 4.5], items: [{ t: 'circle', c: O, r: R, color: G, w: 2.2 }, { t: 'seg', a: O, b: p(60), color: B }, { t: 'seg', a: O, b: p(-60), color: B }, { t: 'seg', a: p(60), b: [6, 0], color: M }, { t: 'seg', a: p(-60), b: [6, 0], color: M }, { t: 'angle', at: p(60), a: O, b: [6, 0], right: true, color: B }, { t: 'angle', at: p(-60), a: O, b: [6, 0], right: true, color: B }, { t: 'tick', a: p(60), b: [6, 0], n: 2 }, { t: 'tick', a: p(-60), b: [6, 0], n: 2 }, { t: 'dot', at: O, color: B }, { t: 'text', at: [1, -4.1], text: 'tangent ⟂ radius; equal tangents', color: B, small: true }] },
      ], alt: 'Left: a chord with a perpendicular from the centre meeting it at its midpoint. Right: two tangents from an outside point, each at right angles to a radius, with equal lengths marked.' },

      { id: 'd-h', type: 'h', text: 'The alternate segment theorem' },
      { id: 'd-fig', type: 'fig', geo: {
        w: 420, h: 380, view: [-4.5, 4.5, -4.2, 4],
        items: [
          { t: 'circle', c: O, r: R, color: G, w: 2.2 },
          { t: 'seg', a: [-4.3, -R], b: [4.3, -R], color: M },
          { t: 'poly', pts: [p(270), p(30), p(150)], color: B },
          { t: 'angle', at: p(270), a: [4.3, -R], b: p(30), r: 34, label: 'y', color: B },
          { t: 'angle', at: p(150), a: p(270), b: p(30), r: 26, label: 'y', color: B },
          { t: 'dot', at: p(270), color: G, label: 'T', pos: 's' },
        ] },
        callouts: [
          { at: [2.0, -2.6], lines: ['The angle between a tangent and a chord…'] },
          { at: p(150), lines: ['…equals the angle in the <b>alternate segment</b>', '>the segment on the other side of the chord'] },
        ],
        alt: 'A tangent at T at the bottom of the circle. The chord from T to a point on the right makes angle y with the tangent; the angle at a point on the left of the circle, in the opposite segment, is also y.' },

      { id: 'e-h', type: 'h', text: 'Using them' },
      { id: 'e-1', type: 'p', lines: ['Look for: radii (equal, so isosceles triangles), diameters (right angles), tangents (right angles with radii), cyclic quadrilaterals',
        'Write every reason in full',
        '>“angle at the centre is twice the angle at the circumference”',
        '>“opposite angles in a cyclic quadrilateral add up to $180°$”'] },
      { id: 'e-ex1', type: 'box', kind: 'example', title: 'A chain of reasons', lines: ['$O$ is the centre, $TA$ is a tangent at $A$, and angle $OBA = 25°$ where $B$ is on the circle. Find angle $BAT$.',
        '>$OA = OB$ (radii), so triangle $OAB$ is isosceles: angle $OAB = 25°$',
        '>angle $OAT = 90°$ (tangent meets radius at right angles)',
        '>>angle $BAT = 90° - 25° = 65°$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The theorems', ordered: true, lines: ['Angle at the centre is twice the angle at the circumference',
        'Angle in a semicircle is $90°$',
        'Angles in the same segment are equal',
        'Opposite angles in a cyclic quadrilateral add up to $180°$',
        'Perpendicular from the centre bisects a chord',
        'Tangent meets radius at $90°$; tangents from a point are equal',
        'Alternate segment theorem'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: '$A$, $B$ and $C$ lie on a circle with centre $O$. Angle $AOC = 124°$. Find angle $ABC$, where $B$ is on the major arc. Give a reason.', scheme: 'Answer 62°. B1 for 62°. B1 for "angle at the centre is twice the angle at the circumference".' },
      { id: 'q2', marks: 2, tex: '$AB$ is a diameter of a circle and $C$ is on the circle. Angle $CAB = 38°$. Find angle $ABC$.', scheme: 'Answer 52°. B1 for angle ACB = 90° (angle in a semicircle). B1 for 52°.' },
      { id: 'q3', marks: 2, tex: '$PQRS$ is a cyclic quadrilateral. Angle $P = 3x$ and angle $R = x + 20$. Find $x$.', scheme: 'Answer x = 40. M1 for 3x + x + 20 = 180 (opposite angles of a cyclic quadrilateral). A1 for 40.' },
      { id: 'q4', marks: 3, tex: '$PA$ and $PB$ are tangents to a circle with centre $O$. Angle $APB = 48°$. Find angle $AOB$, giving reasons.', scheme: 'Answer 132°. B1 for angles OAP = OBP = 90° (tangent meets radius). M1 for 360 − 90 − 90 − 48. A1 for 132°.' },
      { id: 'q5', marks: 3, tex: '$TA$ is a tangent at $A$. $B$ and $C$ are on the circle. Angle $TAB = 70°$ and angle $ABC = 50°$. Find angle $ACB$ and angle $BAC$.', scheme: 'Answer ACB = 70°, BAC = 60°. B1 for ACB = 70° (alternate segment theorem). M1 for 180 − 70 − 50. A1 for 60°.' },
      { id: 'q6', marks: 3, tex: 'A chord of length $16$ cm is $6$ cm from the centre of a circle. Find the radius.', scheme: 'Answer 10 cm. B1 for half chord 8 (perpendicular from centre bisects the chord). M1 for √(8² + 6²). A1 for 10.' },
      { id: 'q7', marks: 4, tex: 'Prove that the angle at the centre of a circle is twice the angle at the circumference.', scheme: 'M1 for drawing the diameter through the point on the circumference and splitting into two isosceles triangles (radii equal). M1 for base angles a and b, so exterior angles at O are 2a and 2b. M1 for angle at centre 2a + 2b. A1 for = 2(a + b), twice the angle at the circumference, with reasons.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
