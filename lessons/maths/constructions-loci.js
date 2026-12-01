/* Lesson: Constructions, loci and bearings (Edexcel GCSE Higher, G2, G15). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var d = Math.PI / 180;
  var LESSON = {
    id: 'constructions-loci',
    subject: 'maths',
    title: 'Constructions, loci and bearings',
    spec: ['G2', 'G15'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Constructions with compasses' },
      { id: 'a-1', type: 'p', lines: ['Use only a ruler and compasses, and leave the construction arcs showing: they are the evidence',
        'Every construction relies on one fact',
        '>a point the same distance from two others lies on their <b>perpendicular bisector</b>'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 420, h: 320, view: [-1, 7, -3, 3.2],
        items: [
          { t: 'seg', a: [0, 0], b: [6, 0], color: G, w: 2.4 },
          { t: 'arc', c: [0, 0], r: 4, from: 30, to: 60, color: M, w: 1.4 }, { t: 'arc', c: [0, 0], r: 4, from: -60, to: -30, color: M, w: 1.4 },
          { t: 'arc', c: [6, 0], r: 4, from: 120, to: 150, color: M, w: 1.4 }, { t: 'arc', c: [6, 0], r: 4, from: 210, to: 240, color: M, w: 1.4 },
          { t: 'seg', a: [3, 2.9], b: [3, -2.9], color: B, w: 2.2 },
          { t: 'angle', at: [3, 0], a: [6, 0], b: [3, 2], right: true, color: B },
          { t: 'tick', a: [0, 0], b: [3, 0] }, { t: 'tick', a: [3, 0], b: [6, 0] },
          { t: 'dot', at: [0, 0], color: G, label: 'A', pos: 'w' }, { t: 'dot', at: [6, 0], color: G, label: 'B', pos: 'e' },
          { t: 'dot', at: [3, Math.sqrt(7)], color: M, r: 3 }, { t: 'dot', at: [3, -Math.sqrt(7)], color: M, r: 3 },
        ] },
        callouts: [
          { at: [1.8, 3.4], lines: ['Compasses set wider than half of $AB$', '>arc from $A$, then from $B$, with the <b>same</b> setting'] },
          { at: [3, -1.6], lines: ['Join the two crossings', '>this line cuts $AB$ in half at $90°$'] },
        ],
        alt: 'Line segment AB with matching arcs drawn from A and from B above and below. The arcs cross at two points; the line through them is the perpendicular bisector, meeting AB at its midpoint at a right angle.' },
      { id: 'a-2', type: 'p', lines: ['<b>Angle bisector</b> (splits an angle in half)',
        '>arc from the corner, cutting both arms',
        '>from those two points, equal arcs that cross',
        '>>join the corner to the crossing',
        '<b>Perpendicular from a point to a line</b>',
        '>arc from the point, cutting the line twice',
        '>>then bisect between those two points as above'] },

      { id: 'b-h', type: 'h', text: 'Loci' },
      { id: 'b-1', type: 'p', lines: ['A <b>locus</b> is the set of all points obeying a rule',
        '>a fixed distance from a point: a <b>circle</b>',
        '>a fixed distance from a line segment: two parallel lines joined by semicircles',
        '>the same distance from two points: the <b>perpendicular bisector</b>',
        '>the same distance from two lines: the <b>angle bisector</b>'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 420, h: 250, view: [-2.4, 8.4, -2.4, 2.6],
        items: [
          { t: 'circle', c: [0, 0], r: 1.5, fill: 'greenSoft', color: 'none' }, { t: 'circle', c: [6, 0], r: 1.5, fill: 'greenSoft', color: 'none' },
          { t: 'rect', x0: 0, y0: -1.5, x1: 6, y1: 1.5, fill: 'greenSoft', color: 'none' },
          { t: 'arc', c: [0, 0], r: 1.5, from: 90, to: 270, color: G, w: 2.2 }, { t: 'arc', c: [6, 0], r: 1.5, from: -90, to: 90, color: G, w: 2.2 },
          { t: 'seg', a: [0, 1.5], b: [6, 1.5], color: G, w: 2.2 }, { t: 'seg', a: [0, -1.5], b: [6, -1.5], color: G, w: 2.2 },
          { t: 'seg', a: [0, 0], b: [6, 0], color: B, w: 2.6 },
          { t: 'seg', a: [6, 0], b: [6, 1.5], color: M, dash: true }, { t: 'text', at: [6.35, 0.75], text: '1.5', color: M, small: true },
        ] },
        callouts: [
          { at: [7.5, 0], lines: ['Around each end: a semicircle'] },
          { at: [3, 1.5], lines: ['Points within $1.5$ cm of the line: shade inside'] },
        ],
        alt: 'A line segment with its locus at distance 1.5: two parallel lines above and below, joined by semicircles around each end, with the region inside shaded.' },
      { id: 'b-2', type: 'p', lines: ['“Closer to $A$ than to $B$”: shade the side of the perpendicular bisector containing $A$',
        '“Less than $3$ cm from $P$”: shade inside the circle',
        'With several rules, the answer is where all the shaded regions overlap'] },

      { id: 'c-h', type: 'h', text: 'Bearings' },
      { id: 'c-1', type: 'p', lines: ['A bearing gives a direction as an angle',
        '>measured from <b>north</b>',
        '><b>clockwise</b>',
        '>written with three figures: $070°$, not $70°$'] },
      { id: 'c-fig', type: 'fig', geo: {
        w: 420, h: 330, view: [-2, 7, -2, 5.4],
        items: [
          { t: 'vec', a: [0, 0], b: [0, 3.2], color: M, w: 1.8 }, { t: 'text', at: [0, 3.55], text: 'N', color: M },
          { t: 'vec', a: [4.7, 1.71], b: [4.7, 4.9], color: M, w: 1.8 }, { t: 'text', at: [4.7, 5.2], text: 'N', color: M },
          { t: 'seg', a: [0, 0], b: [4.7, 1.71], color: G, w: 2.4 },
          { t: 'angle', at: [0, 0], a: [0, 2], b: [4.7, 1.71], r: 34, label: '070°', color: B },
          { t: 'angle', at: [4.7, 1.71], a: [4.7, 4], b: [0, 0], r: 20, reflex: true, label: '250°', color: G, labelR: 22 },
          { t: 'dot', at: [0, 0], color: B, label: 'A', pos: 'sw' }, { t: 'dot', at: [4.7, 1.71], color: B, label: 'B', pos: 'se' },
        ] },
        callouts: [
          { at: [0.6, 1.1], lines: ['Bearing of $B$ from $A$: stand at $A$, face north, turn clockwise to $B$'] },
          { at: [4.7, 0.9], lines: ['Bearing of $A$ from $B$: the back bearing', '>add $180°$: $070° + 180° = 250°$', '>>(if over $360°$, subtract $180°$ instead)'] },
        ],
        alt: 'Points A and B with north lines at each. The bearing of B from A is 070°, measured clockwise from north at A. The bearing of A from B is 250°, measured clockwise from north at B.' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Bearings with Pythagoras and trigonometry', lines: ['A ship sails $8$ km east (bearing $090°$), then $6$ km south (bearing $180°$). Find its distance and bearing from the start.',
        '>distance $= \\sqrt{8^2 + 6^2} = 10$ km',
        '>angle below east $= \\tan^{-1}\\left(\\dfrac{6}{8}\\right) = 36.9°$',
        '>>bearing $= 090° + 36.9° = 126.9°$',
        'Always sketch the north lines first'] },
      { id: 'c-2', type: 'p', lines: ['<b>Scale drawings</b>: a scale of $1 : 50\\,000$ means $1$ cm on the map is $50\\,000$ cm in real life',
        '>$4$ cm on the map $= 200\\,000$ cm $= 2$ km'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Remember', ordered: true, lines: ['Leave construction arcs visible',
        'Equidistant from two points: perpendicular bisector',
        'Equidistant from two lines: angle bisector',
        'Bearings: from north, clockwise, three figures',
        'Back bearing: $\\pm 180°$'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'The bearing of $B$ from $A$ is $070°$. Find the bearing of $A$ from $B$.', scheme: 'Answer 250°. B1.' },
      { id: 'q2', marks: 1, tex: 'The bearing of $Q$ from $P$ is $300°$. Find the bearing of $P$ from $Q$.', scheme: 'Answer 120°. B1.' },
      { id: 'q3', marks: 4, tex: 'A ship sails $8$ km on a bearing of $090°$, then $6$ km on a bearing of $180°$. Find its distance from its starting point and the bearing of the ship from its starting point.', scheme: 'Answer 10 km, bearing 127° (126.9°). M1 for √(8² + 6²). A1 for 10. M1 for tan⁻¹(6/8) = 36.9 added to 90 (or tan⁻¹(8/6) = 53.1 subtracted from 180). A1 for 127°.' },
      { id: 'q4', marks: 3, tex: 'Describe how to construct the perpendicular bisector of a line $AB$ using a ruler and compasses only.', scheme: 'B1 for compasses set to more than half of AB, arcs drawn from A above and below the line. B1 for arcs from B with the same setting, crossing the first arcs. B1 for joining the two crossing points with a straight line.' },
      { id: 'q5', marks: 2, tex: 'Describe the locus of points that are the same distance from two fixed points $A$ and $B$, and the locus of points exactly $3$ cm from a point $P$.', scheme: 'B1 for the perpendicular bisector of AB. B1 for a circle of radius 3 cm centred at P.' },
      { id: 'q6', marks: 2, tex: 'A garden is a rectangle. A tree is planted closer to side $AB$ than to side $AD$, which meet at corner $A$. Which construction marks the boundary of this region, and which side do you shade?', scheme: 'B1 for the bisector of angle DAB. B1 for shading the side nearer AB.' },
      { id: 'q7', marks: 2, tex: 'A map has scale $1 : 50\\,000$. Two villages are $4$ cm apart on the map. How far apart are they in km?', scheme: 'Answer 2 km. M1 for 4 × 50 000 = 200 000 cm. A1 for 2 km.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
