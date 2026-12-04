/* Lesson: Sine rule, cosine rule and area (Edexcel A level 9MA0, P5.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-trig-triangles',
    subject: 'maths-a',
    title: 'Sine rule, cosine rule and area',
    spec: ['P5.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Labelling' },
      { id: 'a-1', type: 'p', lines: ['Angles $A$, $B$, $C$ at the vertices; each side gets the small letter of the angle <b>opposite</b> it',
        'For right-angled triangles, SOH CAH TOA and Pythagoras; for any other triangle, the rules below'] },
      { id: 'a-fig', type: 'fig', geo: { w: 340, h: 230, view: [-0.5, 7.5, -0.6, 4.4], items: [
        { t: 'poly', pts: [[0, 0], [7, 0], [2.4, 3.6]], color: G, w: 2.4 },
        { t: 'text', at: [0, 0], text: 'A', pos: 'sw' }, { t: 'text', at: [7, 0], text: 'B', pos: 'se' }, { t: 'text', at: [2.4, 3.6], text: 'C', pos: 'n' },
        { t: 'text', at: [3.5, 0], text: 'c', pos: 's', color: B }, { t: 'text', at: [4.7, 1.8], text: 'a', pos: 'ne', color: B }, { t: 'text', at: [1.2, 1.8], text: 'b', pos: 'nw', color: B },
        { t: 'seg', a: [2.4, 3.6], b: [2.4, 0], color: M, dash: true }, { t: 'text', at: [2.4, 1.6], text: 'h', pos: 'e', color: M }] },
        alt: 'Triangle ABC with side a opposite A, b opposite B, c opposite C, and a dashed height h from C down to AB.' },

      { id: 'b-h', type: 'h', text: 'The sine rule' },
      { id: 'b-1', type: 'p', lines: ['Drop the height $h$ from $C$: in the two right-angled triangles, $h = b\\sin A$ and $h = a\\sin B$',
        '>so $a\\sin B = b\\sin A$, i.e. $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$, and the same for $c$'] },
      { id: 'b-eq', type: 'eq', tex: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}' },
      { id: 'b-2', type: 'p', lines: ['Use it when you know a side and its opposite angle (a matching pair) plus one more side or angle',
        '>finding an angle: flip it, $\\dfrac{\\sin A}{a} = \\dfrac{\\sin B}{b}$'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'The ambiguous case', lines: ['$a = 7$, $b = 9$, $A = 40°$: find $B$',
        '>$\\sin B = \\dfrac{9\\sin 40°}{7} = 0.8264$',
        '>$B = 55.7°$, but also $B = 180° - 55.7° = 124.3°$, because $\\sin(180° - x) = \\sin x$',
        '>both are possible here, since $40° + 124.3° < 180°$: two different triangles fit the data'] },

      { id: 'c-h', type: 'h', text: 'The cosine rule' },
      { id: 'c-1', type: 'p', lines: ['Pythagoras corrected for a non-right angle'] },
      { id: 'c-eq', type: 'eq', tex: 'a^2 = b^2 + c^2 - 2bc\\cos A \\qquad \\cos A = \\frac{b^2 + c^2 - a^2}{2bc}' },
      { id: 'c-2', type: 'p', lines: ['When $A = 90°$, $\\cos A = 0$ and it is Pythagoras',
        'Use it with two sides and the angle between them (to find the third side), or three sides (to find an angle)',
        '>a negative cosine means an obtuse angle: sides $6, 8, 11$ give $\\cos C = \\dfrac{36 + 64 - 121}{96} < 0$, $C = 102.6°$',
        '>the cosine rule never gives the ambiguous case'] },

      { id: 'd-h', type: 'h', text: 'Area' },
      { id: 'd-1', type: 'p', lines: ['Area $= \\tfrac{1}{2} \\times \\text{base} \\times \\text{height}$, and the height is $b\\sin C$ when the base is $a$',
        '>Area $= \\tfrac{1}{2}ab\\sin C$: two sides and the angle between them'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Choosing the rule', lines: ['A side and its opposite angle known: sine rule',
        'Two sides and the included angle, or three sides: cosine rule',
        'Finding an angle with the sine rule: check for a second (obtuse) answer',
        'Bearings: draw north lines and use alternate angles'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'In triangle $PQR$, $PQ = 5$ cm, $PR = 7$ cm and angle $QPR = 60°$. Find the exact length of $QR$.', scheme: 'Answer √39 cm. M1 QR² = 25 + 49 − 2(5)(7)cos 60°. A1 = 39. A1 QR = √39 (6.24).' },
      { id: 'q2', marks: 4, tex: 'In triangle $ABC$, $a = 7$ cm, $b = 9$ cm and angle $A = 40°$. Find the two possible values of angle $B$, to $1$ decimal place.', scheme: 'Answer 55.7° and 124.3°. M1 sin B = 9 sin 40°/7. A1 sin B = 0.826… A1 B = 55.7°. B1 B = 124.3° (180° − 55.7°), valid since 40 + 124.3 < 180.' },
      { id: 'q3', marks: 3, tex: 'A triangle has sides $6$ cm, $8$ cm and $11$ cm. Find the size of its largest angle.', scheme: 'Answer 102.6°. M1 largest angle opposite 11. M1 cos C = (36 + 64 − 121)/96. A1 102.6°.' },
      { id: 'q4', marks: 3, tex: 'Find the area of triangle $XYZ$ where $XY = 8$ cm, $XZ = 11$ cm and angle $YXZ = 35°$.', scheme: 'Answer 25.2 cm². M1 ½ × 8 × 11 × sin 35°. A1 25.237… A1 25.2 cm².' },
      { id: 'q5', marks: 5, tex: 'A ship sails $12$ km from port $P$ on a bearing of $070°$ to $A$, then $9$ km on a bearing of $160°$ to $B$. Find the distance $PB$ and the bearing of $B$ from $P$.', scheme: 'Answer 15 km, bearing 106.9°. B1 angle PAB = 90° (bearing of P from A is 250°, and 250° − 160° = 90°). M1 PB² = 12² + 9². A1 PB = 15 km. M1 angle APB = tan⁻¹(9/12) = 36.9°. A1 bearing 070° + 36.9° = 106.9°.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
