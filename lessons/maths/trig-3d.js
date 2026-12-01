/* Lesson: Pythagoras and trigonometry in 3D (Edexcel GCSE Higher, G20). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // a cuboid 8 by 6 by 5 drawn in oblique projection: depth goes back at 30°
  var k = 0.5, dx = Math.cos(Math.PI / 6) * k, dy = Math.sin(Math.PI / 6) * k;
  var P = function (x, y, z) { return [x + y * dx, z + y * dy]; };
  var A = P(0, 0, 0), Bp = P(8, 0, 0), C = P(8, 6, 0), Dp = P(0, 6, 0), E = P(0, 0, 5), F = P(8, 0, 5), Gp = P(8, 6, 5), H = P(0, 6, 5);
  var LESSON = {
    id: 'trig-3d',
    subject: 'maths',
    title: 'Pythagoras and trigonometry in 3D',
    spec: ['G20'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Find a flat triangle' },
      { id: 'a-1', type: 'p', lines: ['In a 3D shape, every length or angle you need sits in some right-angled triangle',
        '>the skill is to find that triangle, draw it flat, and then use Pythagoras or SOH CAH TOA as usual'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 460, h: 330, view: [-1, 11.5, -1, 7.8],
        items: [
          { t: 'seg', a: A, b: Dp, color: M, dash: true }, { t: 'seg', a: Dp, b: C, color: M, dash: true }, { t: 'seg', a: Dp, b: H, color: M, dash: true },
          { t: 'poly', pts: [A, Bp, F, E], color: G }, { t: 'poly', pts: [Bp, C, Gp, F], color: G }, { t: 'poly', pts: [E, F, Gp, H], color: G },
          { t: 'seg', a: A, b: C, color: B, w: 2.2 }, { t: 'seg', a: A, b: Gp, color: B, w: 2.6 }, { t: 'seg', a: C, b: Gp, color: B, w: 2.2 },
          { t: 'angle', at: A, a: C, b: Gp, r: 34, label: 'θ', color: B },
          { t: 'text', at: [4, -0.5], text: '8', color: M }, { t: 'text', at: [8.9, 1.1], text: '6', color: M }, { t: 'text', at: [-0.5, 2.5], text: '5', color: M },
          { t: 'dot', at: A, color: G, label: 'A', pos: 'sw' }, { t: 'dot', at: C, color: G, label: 'C', pos: 'se' }, { t: 'dot', at: Gp, color: G, label: 'G', pos: 'ne' },
        ] },
        callouts: [
          { at: [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], lines: ['Base diagonal $AC$: Pythagoras on the floor', '>$AC = \\sqrt{8^2 + 6^2} = 10$'] },
          { at: [(A[0] + Gp[0]) / 2 + 0.3, (A[1] + Gp[1]) / 2 + 0.3], lines: ['Space diagonal $AG$: triangle $ACG$, right-angled at $C$', '>$AG = \\sqrt{10^2 + 5^2} = \\sqrt{125} = 11.2$'] },
          { at: [A[0] + 1.3, A[1] + 0.45], lines: ['Angle between $AG$ and the base:', '>$\\tan\\theta = \\dfrac{5}{10}$, so $\\theta = 26.6°$'] },
        ],
        alt: 'A cuboid 8 by 6 by 5 with corners A at the front bottom left, C at the back bottom right and G above C. The base diagonal AC and the space diagonal AG are drawn, with the angle θ between them at A.' },
      { id: 'a-2', type: 'p', lines: ['In one step: the longest diagonal of a cuboid is',
        '>$$\\sqrt{a^2 + b^2 + c^2}$$',
        '>>$\\sqrt{64 + 36 + 25} = \\sqrt{125}$, the same answer'] },

      { id: 'b-h', type: 'h', text: 'The angle between a line and a plane' },
      { id: 'b-1', type: 'p', lines: ['To find the angle between a line and a flat surface (a plane)',
        '>drop a perpendicular from the top of the line straight down to the plane',
        '>the angle is between the line and its “shadow” on the plane',
        '>>for $AG$, the shadow on the base is $AC$'] },

      { id: 'c-h', type: 'h', text: 'Pyramids' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'A square-based pyramid', lines: ['Base $6$ cm by $6$ cm, apex $8$ cm vertically above the centre. Find a sloping edge, and the angle it makes with the base.',
        '>from a corner to the centre is half the base diagonal',
        '>>$\\tfrac{1}{2}\\sqrt{6^2 + 6^2} = \\tfrac{1}{2}\\sqrt{72} = 4.24$ cm',
        '>edge $= \\sqrt{8^2 + 4.24^2} = \\sqrt{82} = 9.06$ cm',
        '>angle $= \\tan^{-1}\\left(\\dfrac{8}{4.24}\\right) = 62.1°$'] },
      { id: 'c-1', type: 'p', lines: ['Draw each triangle you use separately, flat, with its right angle marked',
        '>keep exact values (or full calculator values) between steps'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Find a right-angled triangle containing what you want',
        'Find any missing side of it first (often a base diagonal)',
        'Draw it flat; use Pythagoras or trigonometry',
        'Line to plane: the angle with its shadow on the plane'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'A cuboid measures $5$ cm by $4$ cm by $3$ cm. Find the length of its longest diagonal.', scheme: 'Answer 7.07 cm (√50 = 5√2). M1 for √(5² + 4²) = √41 as base diagonal, or √(25 + 16 + 9). M1 for √50. A1 for 7.07.' },
      { id: 'q2', marks: 3, tex: 'For the same cuboid, find the angle between the longest diagonal and the base.', scheme: 'Answer 25.1°. M1 for identifying the triangle with base √41 and height 3. M1 for tan⁻¹(3/√41). A1 for 25.1°.' },
      { id: 'q3', marks: 3, tex: 'A cube has side $4$ cm. Find the exact length of its diagonal, and the angle the diagonal makes with the base.', scheme: 'Answer 4√3 cm and 35.3°. B1 for 4√3. M1 for tan⁻¹(4/(4√2)). A1 for 35.3°.' },
      { id: 'q4', marks: 4, tex: 'A square-based pyramid has base edges $6$ cm and vertical height $8$ cm, with the apex above the centre of the base. Find the angle between a triangular face and the base.', scheme: 'Answer 69.4°. M1 for using the midpoint of a base edge: distance 3 from the centre. M1 for tan θ = 8/3. A1 for 69.4°. (B1 for recognising the face angle uses the perpendicular from apex to the midpoint of a base edge.)' },
      { id: 'q5', marks: 4, tex: 'A cuboid is $10$ cm long, $7$ cm wide and $4$ cm tall. A spider walks in a straight line from one bottom corner to the opposite top corner. How far is this, and at what angle to the floor?', scheme: 'Answer 12.8 cm (12.85) and 18.1°. M1 for √(100 + 49 + 16). A1 for 12.8. M1 for tan⁻¹(4/√149). A1 for 18.1°.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
