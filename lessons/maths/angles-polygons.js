/* Lesson: Angles, parallel lines and polygons (Edexcel GCSE Higher, G3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'angles-polygons',
    subject: 'maths',
    title: 'Angles, parallel lines and polygons',
    spec: ['G3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Basic angle facts' },
      { id: 'a-1', type: 'p', lines: ['Angles on a straight line add up to $180°$',
        'Angles around a point add up to $360°$',
        '<b>Vertically opposite</b> angles are equal',
        '>where two lines cross, the angles facing each other match',
        'Angles in a triangle add up to $180°$; in a quadrilateral, $360°$'] },

      { id: 'b-h', type: 'h', text: 'Parallel lines' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 460, h: 320, view: [0, 10, 0, 7],
        items: [
          { t: 'seg', a: [0.5, 5], b: [9.5, 5], color: M }, { t: 'seg', a: [0.5, 2], b: [9.5, 2], color: M },
          { t: 'par', a: [7.5, 5], b: [9, 5] }, { t: 'par', a: [7.5, 2], b: [9, 2] },
          { t: 'seg', a: [2.5, 0.3], b: [7.2, 6.7], color: G, w: 2.2 },
          { t: 'angle', at: [6.03, 5], a: [9.5, 5], b: [7.2, 6.7], r: 24, label: 'a', color: B },
          { t: 'angle', at: [3.83, 2], a: [9.5, 2], b: [7.2, 6.7], r: 24, label: 'b', color: B },
          { t: 'angle', at: [6.03, 5], a: [0.5, 5], b: [2.5, 0.3], r: 24, label: 'c', color: G },
          { t: 'angle', at: [3.83, 2], a: [0.5, 2], b: [7.2, 6.7], r: 24, label: 'd', color: G },
        ] },
        callouts: [
          { at: [6.6, 5.4], lines: ['$a$ and $b$: <b>corresponding</b> angles, equal', '>the same position at each crossing (an F shape)'] },
          { at: [5.4, 4.6], lines: ['$c$ and $b$: <b>alternate</b> angles, equal', '>on opposite sides, between the lines (a Z shape)'] },
          { at: [3.2, 2.4], lines: ['$b$ and $d$ are on a straight line', '>so $b + d = 180°$; $d$ and $c$ are <b>co-interior</b>: $c + d = 180°$'] },
        ],
        alt: 'Two parallel lines crossed by a transversal. Angle a at the top crossing and angle b at the bottom crossing are corresponding. Angle c at the top crossing, below the line, and b are alternate. d sits beside b on the bottom line.' },
      { id: 'b-1', type: 'p', lines: ['Give the reason with every angle you find',
        '>“$x = 65°$, alternate angles are equal”',
        '>>in exams, the reasons carry marks, and must use the proper words'] },

      { id: 'c-h', type: 'h', text: 'Polygons' },
      { id: 'c-1', type: 'p', lines: ['A polygon with $n$ sides can be split into $n - 2$ triangles from one corner',
        '>so its interior angles add up to',
        '>>$$(n - 2) \\times 180°$$',
        '>>pentagon: $3 \\times 180° = 540°$; hexagon: $720°$'] },
      { id: 'c-fig', type: 'fig', geo: {
        w: 360, h: 300, view: [-3.2, 3.2, -2.8, 3.2],
        items: [
          { t: 'poly', pts: [[0, 2.8], [2.66, 0.87], [1.65, -2.27], [-1.65, -2.27], [-2.66, 0.87]], fill: 'greenSoft', color: G, w: 2.2 },
          { t: 'seg', a: [0, 2.8], b: [1.65, -2.27], color: B, dash: true }, { t: 'seg', a: [0, 2.8], b: [-1.65, -2.27], color: B, dash: true },
        ] },
        callouts: [
          { at: [0.8, 0], lines: ['From one corner: $3$ triangles', '>$3 \\times 180° = 540°$'] },
        ],
        alt: 'A regular pentagon split into 3 triangles by two diagonals from the top vertex.' },
      { id: 'c-2', type: 'p', lines: ['The <b>exterior</b> angles of any polygon add up to $360°$',
        '>walk round the shape: you turn through one full turn',
        'Interior + exterior $= 180°$ at each corner'] },
      { id: 'c-3', type: 'p', lines: ['For a <b>regular</b> polygon (all sides and angles equal)',
        '>each exterior angle $= \\dfrac{360°}{n}$',
        '>each interior angle $= 180° - \\dfrac{360°}{n}$',
        '>>regular hexagon: exterior $60°$, interior $120°$'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Number of sides', lines: ['Each interior angle of a regular polygon is $156°$. How many sides does it have?',
        '>exterior angle $= 180° - 156° = 24°$',
        '>>$n = \\dfrac{360}{24} = 15$ sides'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The facts', ordered: true, lines: ['Straight line $180°$, point $360°$, vertically opposite equal',
        'Parallel lines: corresponding equal, alternate equal, co-interior add to $180°$',
        'Interior angle sum $(n - 2) \\times 180°$',
        'Exterior angles sum to $360°$; regular: $360° \\div n$',
        'Always give reasons'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Two parallel lines are crossed by a transversal. One of the angles formed is $72°$. Find the co-interior angle to it, giving a reason.', scheme: 'Answer 108°. B1 for 108°. B1 for reason: co-interior angles add up to 180°.' },
      { id: 'q2', marks: 2, tex: 'Find the sum of the interior angles of an octagon.', scheme: 'Answer 1080°. M1 for (8 − 2) × 180. A1 for 1080°.' },
      { id: 'q3', marks: 2, tex: 'Find the size of each interior angle of a regular decagon.', scheme: 'Answer 144°. M1 for 360 ÷ 10 = 36. A1 for 180 − 36 = 144°.' },
      { id: 'q4', marks: 3, tex: 'Each exterior angle of a regular polygon is $x°$ and each interior angle is $4x°$. How many sides does it have?', scheme: 'Answer 10. M1 for x + 4x = 180. A1 for x = 36. A1 for 360 ÷ 36 = 10.' },
      { id: 'q5', marks: 3, tex: 'Four angles of a pentagon are $100°$, $95°$, $120°$ and $110°$. Find the fifth angle.', scheme: 'Answer 115°. M1 for 540°. M1 for 540 − 425. A1 for 115°.' },
      { id: 'q6', marks: 4, tex: 'A regular hexagon and a square share a side, sitting next to each other. Find the angle between them at a shared vertex, on the outside.', scheme: 'Answer 150°. B1 for hexagon interior 120°. B1 for square 90°. M1 for 360 − 120 − 90. A1 for 150°, with reasons (angles at a point).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
