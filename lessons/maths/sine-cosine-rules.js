/* Lesson: Sine rule, cosine rule and area of a triangle (Edexcel GCSE Higher, G22, G23). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'sine-cosine-rules',
    subject: 'maths',
    title: 'Sine rule, cosine rule and area of a triangle',
    spec: ['G22', 'G23'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Any triangle, not just right-angled' },
      { id: 'a-1', type: 'p', lines: ['SOH CAH TOA only works with a right angle',
        '>the sine and cosine rules work in <b>every</b> triangle',
        'Label the triangle: angles $A$, $B$, $C$; each side named by the small letter of the angle <b>opposite</b> it'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 420, h: 280, view: [-0.6, 8, -0.6, 4.6],
        items: [
          { t: 'poly', pts: [[0, 0], [7, 0], [2.5, 4]], fill: 'greenSoft', color: G, w: 2.2 },
          { t: 'angle', at: [0, 0], a: [7, 0], b: [2.5, 4], r: 26, label: 'A', color: B },
          { t: 'angle', at: [7, 0], a: [0, 0], b: [2.5, 4], r: 26, label: 'B', color: B },
          { t: 'angle', at: [2.5, 4], a: [0, 0], b: [7, 0], r: 22, label: 'C', color: B },
          { t: 'text', at: [3.5, -0.4], text: 'c', color: G, big: true }, { t: 'text', at: [5.2, 2.3], text: 'a', color: G, big: true }, { t: 'text', at: [0.9, 2.3], text: 'b', color: G, big: true },
        ] },
        callouts: [
          { at: [5.4, 2.1], lines: ['Side $a$ is opposite angle $A$'] },
        ],
        alt: 'A triangle with angles A, B, C at its corners, and sides a, b, c each opposite the angle with the same letter.' },

      { id: 'b-h', type: 'h', text: 'The sine rule' },
      { id: 'b-1', type: 'p', lines: ['$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$$',
        '>use it when you have <b>pairs</b>: a side and its opposite angle, plus one more side or angle',
        '>finding an angle? flip it: $\\dfrac{\\sin A}{a} = \\dfrac{\\sin B}{b}$, so the unknown is on top'] },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'Finding a side', lines: ['$A = 40°$, $B = 65°$, $a = 8$ cm. Find $b$',
        '>$$\\frac{b}{\\sin 65°} = \\frac{8}{\\sin 40°}$$',
        '>>$b = \\dfrac{8 \\sin 65°}{\\sin 40°} = 11.3$ cm'] },

      { id: 'c-h', type: 'h', text: 'The cosine rule' },
      { id: 'c-1', type: 'p', lines: ['$$a^2 = b^2 + c^2 - 2bc\\cos A$$',
        '>use it with <b>two sides and the angle between them</b> (to find the third side)',
        '>or <b>all three sides</b> (to find an angle)',
        '>>it is Pythagoras with a correction: when $A = 90°$, $\\cos A = 0$'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Finding a side', lines: ['$b = 7$, $c = 9$, $A = 52°$. Find $a$',
        '>$$\\begin{aligned} a^2 &= 49 + 81 - 2(7)(9)\\cos 52° \\\\ &= 130 - 77.57\\dots \\\\ &= 52.42\\dots \\end{aligned}$$',
        '>>$a = 7.24$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Finding an angle', lines: ['Sides $5$, $7$, $9$. Find the largest angle',
        '>the largest angle is opposite the longest side, $9$',
        '>>' + '$$\\cos C = \\frac{5^2 + 7^2 - 9^2}{2 \\times 5 \\times 7} = \\frac{-7}{70} = -0.1$$',
        '>>$C = 95.7°$',
        'A negative cosine means an obtuse angle'] },

      { id: 'd-h', type: 'h', text: 'Area of a triangle' },
      { id: 'd-1', type: 'p', lines: ['$$\\text{Area} = \\tfrac{1}{2}ab\\sin C$$',
        '>two sides and the angle <b>between</b> them',
        '>>it is $\\tfrac{1}{2} \\times$ base $\\times$ height, with height $= b \\sin C$'] },
      { id: 'd-ex1', type: 'box', kind: 'example', title: 'Area', lines: ['Sides $8$ cm and $11$ cm with $40°$ between them',
        '>Area $= \\tfrac{1}{2} \\times 8 \\times 11 \\times \\sin 40° = 28.3$ cm²'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Which to use', ordered: true, lines: ['Right angle: SOH CAH TOA or Pythagoras',
        'A side–angle opposite pair: sine rule',
        'Two sides and the included angle, or three sides: cosine rule',
        'Area: $\\tfrac{1}{2}ab\\sin C$ with the included angle',
        'Keep full calculator values until the end'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'In triangle $ABC$, $A = 35°$, $C = 75°$ and $a = 10$ cm. Find $c$.', scheme: 'Answer 16.8 cm. M1 for c/sin 75 = 10/sin 35. M1 for 10 sin 75/sin 35. A1 for 16.8.' },
      { id: 'q2', marks: 3, tex: 'In triangle $PQR$, $PQ = 12$ cm, $PR = 15$ cm and angle $QPR = 48°$. Find $QR$.', scheme: 'Answer 11.3 cm (11.32…). M1 for QR² = 144 + 225 − 2(12)(15)cos 48°. M1 for QR² = 128.1… A1 for 11.3.' },
      { id: 'q3', marks: 3, tex: 'A triangle has sides $6$ cm, $8$ cm and $11$ cm. Find the largest angle.', scheme: 'Answer 102.6°. M1 for using the cosine rule with the longest side opposite: cos θ = (36 + 64 − 121)/(2 × 6 × 8). M1 for cos θ = −21/96. A1 for 102.6°.' },
      { id: 'q4', marks: 2, tex: 'Find the area of a triangle with sides $9$ cm and $14$ cm and an included angle of $120°$.', scheme: 'Answer 54.6 cm². M1 for 1/2 × 9 × 14 × sin 120. A1 for 54.6.' },
      { id: 'q5', marks: 3, tex: 'In triangle $ABC$, $a = 7$, $b = 9$ and $A = 40°$. Find angle $B$ (it is acute).', scheme: 'Answer 55.7°. M1 for sin B/9 = sin 40/7. M1 for sin B = 0.8264… A1 for 55.7°.' },
      { id: 'q6', marks: 4, tex: 'The area of a triangle is $30$ cm². Two sides are $8$ cm and $10$ cm. Find the two possible sizes of the angle between them.', scheme: 'Answer 48.6° or 131.4°. M1 for 1/2 × 8 × 10 × sin C = 30. M1 for sin C = 0.75. A1 for 48.6°. A1 for 131.4°.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
