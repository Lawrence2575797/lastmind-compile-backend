/* Lesson: Radians, arcs and sectors (Edexcel A level 9MA0, P5.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-radians',
    subject: 'maths-a',
    title: 'Radians, arcs and sectors',
    spec: ['P5.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What a radian is' },
      { id: 'a-1', type: 'p', lines: ['One <b>radian</b> is the angle at the centre of a circle when the arc it cuts off is as long as the radius',
        '>a whole circle has circumference $2\\pi r$, so it holds $2\\pi$ arcs of length $r$: $360° = 2\\pi$ radians',
        '>$180° = \\pi$, $90° = \\dfrac{\\pi}{2}$, $60° = \\dfrac{\\pi}{3}$, $45° = \\dfrac{\\pi}{4}$, $30° = \\dfrac{\\pi}{6}$',
        '>$1$ radian $\\approx 57.3°$',
        'Converting: degrees to radians $\\times \\dfrac{\\pi}{180}$; radians to degrees $\\times \\dfrac{180}{\\pi}$',
        'Why bother: in radians the arc length and the calculus of $\\sin$ and $\\cos$ have no awkward constants'] },
      { id: 'a-fig', type: 'fig', geo: { w: 320, h: 300, view: [-4, 4, -3.2, 4], items: [
        { t: 'circle', c: [0, 0], r: 3, color: M, w: 1.4 },
        { t: 'seg', a: [0, 0], b: [3, 0], color: B, w: 2.2, label: 'r', pos: 's' }, { t: 'seg', a: [0, 0], b: [3 * Math.cos(1), 3 * Math.sin(1)], color: B, w: 2.2, label: 'r', pos: 'nw' },
        { t: 'arc', c: [0, 0], r: 3, from: 0, to: 57.2958, color: G, w: 3.4 }, { t: 'text', at: [3 * Math.cos(0.5), 3 * Math.sin(0.5)], text: 'arc = r', color: G, pos: 'e' },
        { t: 'arc', c: [0, 0], r: 0.7, from: 0, to: 57.2958, color: R, w: 1.6 }, { t: 'text', at: [0.8, 0.45], text: '1 rad', color: R, pos: 'e' }] },
        alt: 'A circle of radius r with a sector whose arc is also length r: the angle at the centre is 1 radian.' },

      { id: 'b-h', type: 'h', text: 'Arc length and sector area' },
      { id: 'b-1', type: 'p', lines: ['A sector with angle $\\theta$ radians is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle',
        '>arc length $= \\dfrac{\\theta}{2\\pi} \\times 2\\pi r = r\\theta$',
        '>sector area $= \\dfrac{\\theta}{2\\pi} \\times \\pi r^2 = \\tfrac{1}{2}r^2\\theta$',
        'These only work with $\\theta$ in radians'] },
      { id: 'b-2', type: 'p', lines: ['A <b>segment</b> is the part between a chord and its arc',
        '>segment area = sector − triangle $= \\tfrac{1}{2}r^2\\theta - \\tfrac{1}{2}r^2\\sin\\theta = \\tfrac{1}{2}r^2(\\theta - \\sin\\theta)$',
        '>chord length from the isosceles triangle: $2r\\sin\\dfrac{\\theta}{2}$ (or the cosine rule)'] },
      { id: 'b-fig', type: 'fig', geo: { w: 320, h: 260, view: [-1, 7, -1, 5.5], items: [
        { t: 'poly', pts: (function () { var p = []; for (var i = 0; i <= 30; i++) { var t = 0.2 + 1.2 * i / 30; p.push([6 * Math.cos(t), 6 * Math.sin(t)]); } return p; })(), fill: 'greenSoft', color: 'none', w: 0 },
        { t: 'seg', a: [0, 0], b: [6 * Math.cos(0.2), 6 * Math.sin(0.2)], color: B }, { t: 'seg', a: [0, 0], b: [6 * Math.cos(1.4), 6 * Math.sin(1.4)], color: B },
        { t: 'seg', a: [6 * Math.cos(0.2), 6 * Math.sin(0.2)], b: [6 * Math.cos(1.4), 6 * Math.sin(1.4)], color: B, dash: true },
        { t: 'arc', c: [0, 0], r: 6, from: 11.459, to: 80.214, color: G, w: 2.6 }, { t: 'arc', c: [0, 0], r: 1, from: 11.459, to: 80.214, color: R, w: 1.6 },
        { t: 'text', at: [1.1, 0.9], text: 'θ', color: R, pos: 'e' }, { t: 'text', at: [4.3, 4.2], text: 'segment', color: G, pos: 'c' }, { t: 'text', at: [3, 0.3], text: 'r', pos: 's' }] },
        alt: 'A sector with centre angle θ; the chord joins the ends of the arc, and the shaded segment lies between the chord and the arc.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'r = 6 cm, θ = π/3', lines: ['Arc $= 6 \\times \\dfrac{\\pi}{3} = 2\\pi$ cm; sector $= \\tfrac{1}{2} \\times 36 \\times \\dfrac{\\pi}{3} = 6\\pi$ cm²',
        '>triangle $= \\tfrac{1}{2} \\times 36 \\times \\sin\\dfrac{\\pi}{3} = 9\\sqrt{3}$',
        '>segment $= 6\\pi - 9\\sqrt{3} \\approx 3.26$ cm²'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Calculator in radian mode for $\\sin\\theta$ when $\\theta$ is in radians',
        'Perimeter of a sector = arc + two radii',
        'Exact answers in terms of $\\pi$ when asked'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Convert (a) $135°$ to radians, in terms of $\\pi$ (b) $2.5$ radians to degrees, to $1$ decimal place.', scheme: '(a) B1 3π/4. (b) B1 143.2°.' },
      { id: 'q2', marks: 4, tex: 'A sector of a circle of radius $5$ cm has area $30$ cm². Find the angle of the sector in radians and the perimeter of the sector.', scheme: 'Answer 2.4 rad, 22 cm. M1 ½ × 25 × θ = 30. A1 θ = 2.4. M1 perimeter 5 × 2.4 + 10. A1 22 cm.' },
      { id: 'q3', marks: 5, tex: 'A chord $AB$ of a circle with centre $O$ and radius $10$ cm subtends an angle of $0.8$ radians at $O$. Find (a) the length of $AB$ (b) the area of the minor segment cut off by $AB$ (c) the perimeter of that segment.', scheme: '(a) M1 2 × 10 sin 0.4 or cosine rule. A1 7.79 cm. (b) M1 ½ × 100(0.8 − sin 0.8). A1 4.13 cm². (c) B1 8 + 7.79 = 15.8 cm.' },
      { id: 'q4', marks: 4, tex: 'A sector has radius $6$ cm and angle $\\dfrac{\\pi}{3}$. Find the exact area of the segment between the chord and the arc.', scheme: 'Answer 6π − 9√3 cm². M1 sector ½ × 36 × π/3 = 6π. M1 triangle ½ × 36 × sin(π/3). A1 9√3. A1 6π − 9√3.' },
      { id: 'q5', marks: 3, tex: 'A sector of radius $r$ cm and angle $\\theta$ radians has perimeter $20$ cm. Show that its area $A$ cm² is $A = 10r - r^2$.', scheme: 'M1 2r + rθ = 20, so rθ = 20 − 2r. M1 A = ½r²θ = ½r(rθ). A1 = ½r(20 − 2r) = 10r − r².' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
