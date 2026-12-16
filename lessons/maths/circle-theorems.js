/* Lesson: Circle theorems (Edexcel GCSE Higher, G10). Built by scripts/build-lessons.js. */
(function (root) {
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
      { id: 'b-fig', type: 'fig', geo: { w: 420, h: 400, view: [-4.2, 4.2, -4.2, 4.2], items: [{ t: 'circle', c: [0, 0], r: 3, color: 'green', w: 2.2 }, { t: 'seg', a: [-2.8190778623577253, -1.026060429977006], b: [0, 0], color: 'navy' }, { t: 'seg', a: [2.8190778623577253, -1.0260604299770058], b: [0, 0], color: 'navy' }, { t: 'seg', a: [-2.8190778623577253, -1.026060429977006], b: [-0.2614672282429747, 2.988584094275237], color: 'muted' }, { t: 'seg', a: [2.8190778623577253, -1.0260604299770058], b: [-0.2614672282429747, 2.988584094275237], color: 'muted' }, { t: 'angle', at: [0, 0], a: [-2.8190778623577253, -1.026060429977006], b: [2.8190778623577253, -1.0260604299770058], r: 22, label: '2x', color: 'navy' }, { t: 'angle', at: [-0.2614672282429747, 2.988584094275237], a: [-2.8190778623577253, -1.026060429977006], b: [2.8190778623577253, -1.0260604299770058], r: 30, label: 'x', color: 'muted' }, { t: 'dot', at: [0, 0], color: 'navy', label: 'O', pos: 'n' }, { t: 'dot', at: [-2.8190778623577253, -1.026060429977006], color: 'green', label: 'A', pos: 'w' }, { t: 'dot', at: [2.8190778623577253, -1.0260604299770058], color: 'green', label: 'B', pos: 'e' }, { t: 'dot', at: [-0.2614672282429747, 2.988584094275237], color: 'green', label: 'P', pos: 'n' }] }, callouts: [{ at: [0.35, -0.6], lines: ['The angle at the centre is <b>twice</b> the angle at the circumference', '>when both stand on the same arc $AB$'] }, { at: [-0.2614672282429747, 2.988584094275237], lines: ['Move $P$ anywhere on the major arc: the angle stays $x$', '>angles in the <b>same segment</b> are equal'] }], alt: 'A circle with centre O. Chords from A and B meet at P on the circle, making angle x; radii from A and B meet at O, making angle 2x.' },
      { id: 'b-1', type: 'p', lines: ['A special case: when $AB$ is a diameter, the angle at the centre is $180°$',
        '>so the angle at the circumference is $90°$',
        '>>the <b>angle in a semicircle is a right angle</b>'] },

      { id: 'n1b-h', type: 'h', text: 'Why the angle at the centre is twice as big' },
      { id: 'n1b-p1', type: 'p', lines: ['Draw the radius from $O$ to $P$ as well',
        '>$OA$, $OB$ and $OP$ are all radii, so there are two isosceles triangles, $OAP$ and $OBP$',
        '>call the equal angles in the first one $p$ and in the second one $q$',
        '>>the angle at $P$ is $p + q$',
        'Now look at the angles at $O$',
        '>in triangle $OAP$ the angle at $O$ is $180° - 2p$; in triangle $OBP$ it is $180° - 2q$',
        '>all three angles at $O$ make $360°$, so angle $AOB$ is',
        '>>$$360° - (180° - 2p) - (180° - 2q) = 2p + 2q$$',
        '>>$$= 2(p + q)$$',
        'So the angle at the centre is twice the angle at $P$'] },

      { id: 'n1c-h', type: 'h', text: 'Right angles and cyclic quadrilaterals' },
      { id: 'b-fig2', type: 'fig', geos: [{ w: 270, h: 270, view: [-4, 4, -4, 4], items: [{ t: 'circle', c: [0, 0], r: 3, color: 'green', w: 2.2 }, { t: 'seg', a: [-3, 3.6739403974420594e-16], b: [3, 0], color: 'navy' }, { t: 'seg', a: [-3, 3.6739403974420594e-16], b: [1.5000000000000004, 2.598076211353316], color: 'muted' }, { t: 'seg', a: [3, 0], b: [1.5000000000000004, 2.598076211353316], color: 'muted' }, { t: 'angle', at: [1.5000000000000004, 2.598076211353316], a: [-3, 3.6739403974420594e-16], b: [3, 0], right: true, color: 'navy' }, { t: 'dot', at: [0, 0], color: 'navy' }, { t: 'text', at: [0, -3.6], text: 'angle in a semicircle = 90°', color: 'navy', small: true }] }, { w: 270, h: 270, view: [-4, 4, -4, 4], items: [{ t: 'circle', c: [0, 0], r: 3, color: 'green', w: 2.2 }, { t: 'poly', pts: [[-2.819077862357725, 1.0260604299770066], [0.5209445330007912, 2.954423259036624], [2.954423259036624, 0.520944533000791], [-1.0260604299770058, -2.8190778623577253]], color: 'muted' }, { t: 'angle', at: [-2.819077862357725, 1.0260604299770066], a: [0.5209445330007912, 2.954423259036624], b: [-1.0260604299770058, -2.8190778623577253], r: 22, label: 'a', color: 'navy' }, { t: 'angle', at: [2.954423259036624, 0.520944533000791], a: [0.5209445330007912, 2.954423259036624], b: [-1.0260604299770058, -2.8190778623577253], r: 22, label: 'c', color: 'navy' }, { t: 'text', at: [0, -3.6], text: 'cyclic quadrilateral: a + c = 180°', color: 'navy', small: true }] }], alt: 'Left: a triangle drawn on a diameter with its third corner on the circle has a right angle there. Right: a cyclic quadrilateral with opposite angles a and c.' },
      { id: 'b-2', type: 'p', lines: ['In a <b>cyclic quadrilateral</b>, opposite angles add up to $180°$',
        '>they stand on arcs that together make the whole circle: angles at the centre $2a + 2c = 360°$'] },

      { id: 'c-h', type: 'h', text: 'Chords and tangents' },
      { id: 'c-1', type: 'p', lines: ['The <b>perpendicular from the centre to a chord bisects the chord</b>',
        '>the radii to its ends are equal, so they make an isosceles triangle, and its line of symmetry cuts the chord in half',
        'A <b>tangent meets a radius at $90°$</b>',
        'The <b>two tangents</b> from a point outside the circle are <b>equal in length</b>'] },
      { id: 'c-fig', type: 'fig', geos: [{ w: 270, h: 270, view: [-4, 4, -4, 4], items: [{ t: 'circle', c: [0, 0], r: 3, color: 'green', w: 2.2 }, { t: 'seg', a: [-2.4574561328669753, -1.7207293090531386], b: [2.457456132866975, -1.7207293090531395], color: 'muted' }, { t: 'seg', a: [0, 0], b: [0, -1.7207293090531381], color: 'navy', dash: true }, { t: 'angle', at: [0, -1.7207293090531381], a: [2.457456132866975, -1.7207293090531395], b: [0, 0], right: true, color: 'navy' }, { t: 'tick', a: [-2.4574561328669753, -1.7207293090531386], b: [0, -1.7207293090531381] }, { t: 'tick', a: [0, -1.7207293090531381], b: [2.457456132866975, -1.7207293090531395] }, { t: 'dot', at: [0, 0], color: 'navy' }, { t: 'text', at: [0, -3.6], text: 'perpendicular bisects the chord', color: 'navy', small: true }] }, { w: 270, h: 270, view: [-4, 6, -4.5, 4.5], items: [{ t: 'circle', c: [0, 0], r: 3, color: 'green', w: 2.2 }, { t: 'seg', a: [0, 0], b: [1.5000000000000004, 2.598076211353316], color: 'navy' }, { t: 'seg', a: [0, 0], b: [1.5000000000000004, -2.598076211353316], color: 'navy' }, { t: 'seg', a: [1.5000000000000004, 2.598076211353316], b: [6, 0], color: 'muted' }, { t: 'seg', a: [1.5000000000000004, -2.598076211353316], b: [6, 0], color: 'muted' }, { t: 'angle', at: [1.5000000000000004, 2.598076211353316], a: [0, 0], b: [6, 0], right: true, color: 'navy' }, { t: 'angle', at: [1.5000000000000004, -2.598076211353316], a: [0, 0], b: [6, 0], right: true, color: 'navy' }, { t: 'tick', a: [1.5000000000000004, 2.598076211353316], b: [6, 0], n: 2 }, { t: 'tick', a: [1.5000000000000004, -2.598076211353316], b: [6, 0], n: 2 }, { t: 'dot', at: [0, 0], color: 'navy' }, { t: 'text', at: [1, -4.1], text: 'tangent ⟂ radius; equal tangents', color: 'navy', small: true }] }], alt: 'Left: a chord with a perpendicular from the centre meeting it at its midpoint. Right: two tangents from an outside point, each at right angles to a radius, with equal lengths marked.' },

      { id: 'd-h', type: 'h', text: 'The alternate segment theorem' },
      { id: 'd-fig', type: 'fig', geo: { w: 420, h: 380, view: [-4.5, 4.5, -4.2, 4], items: [{ t: 'circle', c: [0, 0], r: 3, color: 'green', w: 2.2 }, { t: 'seg', a: [-4.3, -3], b: [4.3, -3], color: 'muted' }, { t: 'poly', pts: [[-5.51091059616309e-16, -3], [2.598076211353316, 1.4999999999999998], [-2.598076211353316, 1.4999999999999998]], color: 'navy' }, { t: 'angle', at: [-5.51091059616309e-16, -3], a: [4.3, -3], b: [2.598076211353316, 1.4999999999999998], r: 34, label: 'y', color: 'navy' }, { t: 'angle', at: [-2.598076211353316, 1.4999999999999998], a: [-5.51091059616309e-16, -3], b: [2.598076211353316, 1.4999999999999998], r: 26, label: 'y', color: 'navy' }, { t: 'dot', at: [-5.51091059616309e-16, -3], color: 'green', label: 'T', pos: 's' }] }, callouts: [{ at: [2, -2.6], lines: ['The angle between a tangent and a chord…'] }, { at: [-2.598076211353316, 1.4999999999999998], lines: ['…equals the angle in the <b>alternate segment</b>', '>the segment on the other side of the chord'] }], alt: 'A tangent at T at the bottom of the circle. The chord from T to a point on the right makes angle y with the tangent; the angle at a point on the left of the circle, in the opposite segment, is also y.' },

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
