/* Lesson: Volume and surface area (Edexcel GCSE Higher, G16, G17). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // ellipse points for drawing round ends in 2D
  var ell = function (cx, cy, rx, ry, from, to) { var pts = []; for (var a = from; a <= to + 0.01; a += 6) pts.push([cx + rx * Math.cos(a * Math.PI / 180), cy + ry * Math.sin(a * Math.PI / 180)]); return pts; };
  var LESSON = {
    id: 'volume-surface-area',
    subject: 'maths',
    title: 'Volume and surface area',
    spec: ['G16', 'G17'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Areas first' },
      { id: 'a-1', type: 'p', lines: ['Rectangle: base $\\times$ height',
        'Triangle: $\\tfrac{1}{2} \\times$ base $\\times$ <b>perpendicular</b> height',
        'Parallelogram: base $\\times$ perpendicular height',
        'Trapezium: $\\tfrac{1}{2}(a + b)h$, where $a$ and $b$ are the parallel sides',
        'Circle: $\\pi r^2$',
        'Units: lengths in cm, areas in cm², volumes in cm³'] },

      { id: 'b-h', type: 'h', text: 'Prisms and cylinders' },
      { id: 'b-1', type: 'p', lines: ['A <b>prism</b> has the same cross-section all the way through',
        '>$$V = \\text{area of cross-section} \\times \\text{length}$$',
        '>>a cuboid: $l \\times w \\times h$',
        '>>a cylinder is a prism with a circle as its cross-section: $V = \\pi r^2 h$'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 420, h: 300, view: [-3.2, 6, -0.9, 5.4],
        items: [
          { t: 'poly', pts: ell(0, 0, 2, 0.6, 180, 360), open: true, color: G, w: 2.2 },
          { t: 'poly', pts: ell(0, 0, 2, 0.6, 0, 180), open: true, color: G, dash: true },
          { t: 'poly', pts: ell(0, 4, 2, 0.6, 0, 360), fill: 'greenSoft', color: G, w: 2.2 },
          { t: 'seg', a: [-2, 0], b: [-2, 4], color: G, w: 2.2 }, { t: 'seg', a: [2, 0], b: [2, 4], color: G, w: 2.2 },
          { t: 'seg', a: [0, 4], b: [2, 4], color: B }, { t: 'text', at: [1, 4.3], text: 'r', color: B },
          { t: 'vec', a: [2.5, 0], b: [2.5, 4], color: M, arrow: 'both' }, { t: 'text', at: [2.8, 2], text: 'h', color: M },
        ] },
        callouts: [
          { at: [0, 4.3], lines: ['Cross-section: a circle, area $\\pi r^2$'] },
          { at: [2, 1.5], lines: ['Curved surface unrolls to a rectangle', '>$2\\pi r$ wide (the circumference), $h$ tall', '>>area $2\\pi r h$'] },
        ],
        alt: 'A cylinder of radius r and height h. Its top is a circle; its curved side unrolls into a rectangle 2πr wide and h tall.' },
      { id: 'b-2', type: 'p', lines: ['<b>Surface area</b> is the total area of every face',
        '>cylinder: two circles plus the curved side',
        '>>$$SA = 2\\pi r^2 + 2\\pi r h$$',
        '>a prism: sketch the net and add each face'] },

      { id: 'c-h', type: 'h', text: 'Pyramids and cones' },
      { id: 'c-1', type: 'p', lines: ['Anything that comes to a point has a third of the volume of the prism around it',
        '>$$V = \\tfrac{1}{3} \\times \\text{base area} \\times \\text{height}$$',
        '>>cone: $V = \\tfrac{1}{3}\\pi r^2 h$',
        'Cone curved surface: $\\pi r l$, where $l$ is the <b>slant</b> height',
        '>$h$, $r$ and $l$ make a right-angled triangle: $l^2 = r^2 + h^2$'] },
      { id: 'c-fig', type: 'fig', geo: {
        w: 420, h: 300, view: [-3.2, 6, -0.9, 5.4],
        items: [
          { t: 'poly', pts: ell(0, 0, 2, 0.6, 180, 360), open: true, color: G, w: 2.2 },
          { t: 'poly', pts: ell(0, 0, 2, 0.6, 0, 180), open: true, color: G, dash: true },
          { t: 'seg', a: [-2, 0], b: [0, 4.5], color: G, w: 2.2 }, { t: 'seg', a: [2, 0], b: [0, 4.5], color: G, w: 2.2 },
          { t: 'seg', a: [0, 0], b: [0, 4.5], color: B, dash: true }, { t: 'seg', a: [0, 0], b: [2, 0], color: B, dash: true },
          { t: 'angle', at: [0, 0], a: [2, 0], b: [0, 4.5], right: true, color: B },
          { t: 'text', at: [-0.3, 2.2], text: 'h', color: B }, { t: 'text', at: [1, -0.3], text: 'r', color: B }, { t: 'text', at: [1.35, 2.5], text: 'l', color: B },
        ] },
        callouts: [
          { at: [1.1, 2.3], lines: ['Slant height $l$: along the sloping side', '>used for the curved surface $\\pi r l$'] },
          { at: [0, 1.4], lines: ['Vertical height $h$: used for the volume'] },
        ],
        alt: 'A cone with radius r, vertical height h down the middle, and slant height l along the side; r, h and l form a right-angled triangle.' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Cone: r = 3 cm, h = 4 cm', lines: ['$l = \\sqrt{3^2 + 4^2} = 5$',
        '>$V = \\tfrac{1}{3} \\times \\pi \\times 9 \\times 4 = 12\\pi = 37.7$ cm³',
        '>curved surface $= \\pi \\times 3 \\times 5 = 15\\pi = 47.1$ cm²',
        '>>total surface: add the base $9\\pi$, giving $24\\pi$'] },

      { id: 'd-h', type: 'h', text: 'Spheres' },
      { id: 'd-1', type: 'p', lines: ['$$V = \\tfrac{4}{3}\\pi r^3 \\qquad SA = 4\\pi r^2$$',
        '>a hemisphere is half: volume $\\tfrac{2}{3}\\pi r^3$',
        '>>its total surface is the curved half $2\\pi r^2$ plus the flat circle $\\pi r^2$, so $3\\pi r^2$'] },

      { id: 'e-h', type: 'h', text: 'Compound shapes and frustums' },
      { id: 'e-1', type: 'p', lines: ['Split a shape into pieces you know, and add (or subtract) volumes',
        'A <b>frustum</b> is a cone with its top cut off',
        '>volume $=$ big cone $-$ small cone',
        '>>the small cone is similar to the big one, so its radius is in proportion to its height'] },
      { id: 'e-ex1', type: 'box', kind: 'example', title: 'Melting and recasting', lines: ['A metal sphere of radius $3$ cm is melted into a cylinder of radius $2$ cm. How tall is the cylinder?',
        '>the volume stays the same',
        '>$$\\begin{aligned} \\tfrac{4}{3}\\pi \\times 27 &= \\pi \\times 4 \\times h \\\\ 36\\pi &= 4\\pi h \\\\ h &= 9 \\text{ cm} \\end{aligned}$$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Formulae', ordered: true, lines: ['Prism: cross-section $\\times$ length; cylinder $\\pi r^2 h$',
        'Pyramid and cone: $\\tfrac{1}{3} \\times$ base $\\times$ height',
        'Cone curved surface $\\pi r l$, with $l^2 = r^2 + h^2$',
        'Sphere: $\\tfrac{4}{3}\\pi r^3$ and $4\\pi r^2$',
        'Frustum: big cone minus small cone'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'A cylinder has radius $4$ cm and height $10$ cm. Find its volume and total surface area, in terms of $\\pi$.', scheme: 'Answer 160π cm³ and 112π cm². M1 for π × 16 × 10. A1 for 160π. B1 for 2π × 16 + 2π × 4 × 10 = 112π.' },
      { id: 'q2', marks: 4, tex: 'A cone has base radius $6$ cm and vertical height $8$ cm. Find its volume and total surface area, to 3 significant figures.', scheme: 'Answer 302 cm³ and 302 cm² (both 96π). M1 for 1/3 × π × 36 × 8. A1 for 302 (301.6). M1 for slant height √(36 + 64) = 10 and π × 6 × 10 + π × 36. A1 for 302.' },
      { id: 'q3', marks: 3, tex: 'A sphere has volume $288\\pi$ cm³. Find its surface area in terms of $\\pi$.', scheme: 'Answer 144π cm². M1 for 4/3 π r³ = 288π. A1 for r = 6. A1 for 4π × 36 = 144π.' },
      { id: 'q4', marks: 3, tex: 'Find the total surface area of a solid hemisphere of radius $5$ cm.', scheme: 'Answer 75π = 236 cm². M1 for curved 2π × 25. M1 for adding the flat circle π × 25. A1 for 75π or 236 (235.6).' },
      { id: 'q5', marks: 2, tex: 'A triangular prism is $10$ cm long. Its cross-section is a triangle with base $6$ cm and height $4$ cm. Find its volume.', scheme: 'Answer 120 cm³. M1 for 1/2 × 6 × 4 × 10. A1 for 120.' },
      { id: 'q6', marks: 4, tex: 'A cone has radius $6$ cm and height $12$ cm. The top $6$ cm is cut off parallel to the base, leaving a frustum. Find the volume of the frustum in terms of $\\pi$.', scheme: 'Answer 126π cm³. B1 for small cone radius 3 (similar, half the height). M1 for big cone 1/3 π × 36 × 12 = 144π. M1 for small cone 1/3 π × 9 × 6 = 18π, subtracted. A1 for 126π.' },
      { id: 'q7', marks: 3, tex: 'A solid metal sphere of radius $3$ cm is melted down and recast as a cylinder of radius $2$ cm. Find the height of the cylinder.', scheme: 'Answer 9 cm. M1 for 4/3 π × 27 = 36π. M1 for π × 4 × h = 36π. A1 for 9.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
