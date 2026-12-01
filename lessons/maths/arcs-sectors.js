/* Lesson: Circles, arcs and sectors (Edexcel GCSE Higher, G9, G17, G18). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var d = Math.PI / 180;
  var at = function (c, r, deg) { return [c[0] + r * Math.cos(deg * d), c[1] + r * Math.sin(deg * d)]; };
  var sector = function (c, r, from, to) { var pts = [c]; for (var a = from; a <= to + 0.01; a += 3) pts.push(at(c, r, a)); return pts; };
  var O = [0, 0];
  var LESSON = {
    id: 'arcs-sectors',
    subject: 'maths',
    title: 'Circles, arcs and sectors',
    spec: ['G9', 'G17', 'G18'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The whole circle' },
      { id: 'a-1', type: 'p', lines: ['The <b>radius</b> $r$ goes from the centre to the edge; the <b>diameter</b> $d = 2r$ goes right across',
        'Every circle’s circumference divided by its diameter gives the same number, $\\pi = 3.14159\\dots$',
        '>$$C = \\pi d = 2\\pi r$$',
        'Area',
        '>$$A = \\pi r^2$$',
        '>>square the radius first, then multiply by $\\pi$'] },
      { id: 'a-ex1', type: 'box', kind: 'example', title: 'Diameter given', lines: ['A circle has diameter $10$ cm',
        '>$r = 5$',
        '>$C = \\pi \\times 10 = 31.4$ cm',
        '>$A = \\pi \\times 5^2 = 25\\pi = 78.5$ cm²',
        '“Leave your answer in terms of $\\pi$” means stop at $25\\pi$'] },

      { id: 'b-h', type: 'h', text: 'A fraction of the circle' },
      { id: 'b-1', type: 'p', lines: ['A <b>sector</b> is a slice cut by two radii, with angle $\\theta$ at the centre',
        '>it is $\\dfrac{\\theta}{360}$ of the whole circle',
        '>>so its arc is that fraction of the circumference, and its area that fraction of the area'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 420, h: 330, view: [-4, 4.4, -2.2, 4.2],
        items: [
          { t: 'circle', c: O, r: 3, color: M, dash: true },
          { t: 'poly', pts: sector(O, 3, 20, 140), fill: 'greenSoft', color: 'none' },
          { t: 'seg', a: O, b: at(O, 3, 20), color: B }, { t: 'seg', a: O, b: at(O, 3, 140), color: B },
          { t: 'arc', c: O, r: 3, from: 20, to: 140, color: G, w: 3.4 },
          { t: 'angle', at: O, a: at(O, 3, 20), b: at(O, 3, 140), r: 24, label: 'θ', color: B },
          { t: 'text', at: [1.6, 0.25], text: 'r', color: B },
          { t: 'dot', at: O, color: B },
        ] },
        callouts: [
          { at: at(O, 3, 70), lines: ['Arc length $= \\dfrac{\\theta}{360} \\times 2\\pi r$'] },
          { at: [-0.4, 1.6], lines: ['Sector area $= \\dfrac{\\theta}{360} \\times \\pi r^2$'] },
        ],
        alt: 'A circle with a shaded sector between two radii with angle θ at the centre; the curved edge of the sector, the arc, is drawn thick.' },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'Radius 5 cm, angle 120°', lines: ['$\\dfrac{120}{360} = \\dfrac{1}{3}$ of the circle',
        '>arc $= \\tfrac{1}{3} \\times 2\\pi \\times 5 = \\dfrac{10\\pi}{3} = 10.5$ cm',
        '>area $= \\tfrac{1}{3} \\times \\pi \\times 25 = \\dfrac{25\\pi}{3} = 26.2$ cm²',
        'Perimeter of the sector: the arc plus the two radii',
        '>$10.47\\dots + 5 + 5 = 20.5$ cm'] },
      { id: 'b-2', type: 'p', lines: ['Working backwards: given the area or arc, put it equal to the formula and solve for $\\theta$ or $r$',
        '>sector area $40$, radius $8$: $\\dfrac{\\theta}{360} \\times 64\\pi = 40$',
        '>>$\\theta = \\dfrac{40 \\times 360}{64\\pi} = 71.6°$'] },

      { id: 'c-h', type: 'h', text: 'Segments' },
      { id: 'c-fig', type: 'fig', geo: {
        w: 420, h: 360, view: [-4, 4.4, -3.4, 3.8],
        items: [
          { t: 'circle', c: O, r: 3, color: M, dash: true },
          { t: 'poly', pts: sector(O, 3, 50, 130).slice(1), fill: 'greenSoft', color: 'none' },
          { t: 'poly', pts: [O, at(O, 3, 50), at(O, 3, 130)], fill: 'navySoft', color: B },
          { t: 'arc', c: O, r: 3, from: 50, to: 130, color: G, w: 3 },
          { t: 'angle', at: O, a: at(O, 3, 50), b: at(O, 3, 130), r: 22, label: 'θ', color: B },
          { t: 'dot', at: O, color: B },
        ] },
        callouts: [
          { at: [0, 2.6], lines: ['<b>Segment</b>: between the chord and the arc'] },
          { at: [0.4, 1.1], lines: ['Triangle: area $= \\tfrac{1}{2} r^2 \\sin\\theta$'] },
        ],
        alt: 'A sector split by a chord into a triangle, next to the centre, and a segment, between the chord and the arc.' },
      { id: 'c-1', type: 'p', lines: ['Segment $=$ sector $-$ triangle',
        '>the triangle has two sides $r$ with $\\theta$ between them, so use $\\tfrac{1}{2}ab\\sin C$'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Radius 8 cm, angle 60°', lines: ['$$\\begin{aligned} \\text{sector} &= \\tfrac{60}{360} \\times \\pi \\times 64 = 33.51\\dots \\\\ \\text{triangle} &= \\tfrac{1}{2} \\times 8 \\times 8 \\times \\sin 60° = 27.71\\dots \\\\ \\text{segment} &= 33.51 - 27.71 = 5.80 \\text{ cm}^2 \\end{aligned}$$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The formulae', ordered: true, lines: ['$C = 2\\pi r$, $A = \\pi r^2$',
        'Fraction of the circle: $\\dfrac{\\theta}{360}$',
        'Sector perimeter: arc $+ 2r$',
        'Segment: sector $-$ $\\tfrac{1}{2}r^2\\sin\\theta$',
        'Exact answers stay in terms of $\\pi$'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Find the length of the arc of a sector with radius $8$ cm and angle $135°$. Give your answer in terms of $\\pi$.', scheme: 'Answer 6π cm. M1 for 135/360 × 2 × π × 8. A1 for 6π.' },
      { id: 'q2', marks: 2, tex: 'Find the area of a sector with radius $6$ cm and angle $70°$, to 3 significant figures.', scheme: 'Answer 22.0 cm² (7π). M1 for 70/360 × π × 36. A1 for 22.0.' },
      { id: 'q3', marks: 3, tex: 'A sector has radius $10$ cm and angle $72°$. Find its perimeter.', scheme: 'Answer 32.6 cm. M1 for arc = 72/360 × 2π × 10 (= 4π = 12.57). M1 for adding 20. A1 for 32.6.' },
      { id: 'q4', marks: 3, tex: 'A sector of radius $7$ cm has area $30$ cm². Find its angle.', scheme: 'Answer 70.2°. M1 for θ/360 × π × 49 = 30. M1 for θ = 30 × 360 ÷ (49π). A1 for 70.2.' },
      { id: 'q5', marks: 4, tex: 'A chord cuts off a segment of a circle of radius $8$ cm. The chord makes an angle of $60°$ at the centre. Find the area of the segment.', scheme: 'Answer 5.80 cm². M1 for sector 60/360 × π × 64 (= 33.51). M1 for triangle 1/2 × 8 × 8 × sin 60 (= 27.71). M1 for subtracting. A1 for 5.80 (accept 5.79–5.81).' },
      { id: 'q6', marks: 3, tex: 'A circle has area $50\\pi$ cm². Find its exact circumference.', scheme: 'Answer 10√2 π cm. M1 for r² = 50. A1 for r = √50 = 5√2. A1 for 10√2π.' },
      { id: 'q7', marks: 3, tex: 'A semicircle has diameter $12$ cm. Find its perimeter, to 1 decimal place.', scheme: 'Answer 30.8 cm. M1 for half circumference π × 12 ÷ 2 (= 18.85). M1 for adding the diameter 12. A1 for 30.8.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
