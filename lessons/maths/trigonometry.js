/* Lesson: Right-angled trigonometry (Edexcel GCSE Higher, G20, G21). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'trigonometry',
    subject: 'maths',
    title: 'Right-angled trigonometry',
    spec: ['G20', 'G21'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Naming the sides' },
      { id: 'a-1', type: 'p', lines: ['Trigonometry links an angle in a right-angled triangle to the ratios of its sides',
        '>first label the sides relative to the angle you are using, $\\theta$'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 420, h: 300, view: [-0.5, 7, -0.6, 4.6],
        items: [
          { t: 'poly', pts: [[0, 0], [6, 0], [6, 4]], fill: 'greenSoft', color: G, w: 2.4 },
          { t: 'angle', at: [6, 0], a: [0, 0], b: [6, 4], right: true, color: M },
          { t: 'angle', at: [0, 0], a: [6, 0], b: [6, 4], r: 34, label: 'θ', color: B },
        ] },
        callouts: [
          { at: [3, 2.2], lines: ['<b>Hypotenuse</b>: opposite the right angle, the longest side'] },
          { at: [6, 2], lines: ['<b>Opposite</b>: across from $\\theta$'] },
          { at: [3, 0], lines: ['<b>Adjacent</b>: next to $\\theta$ (not the hypotenuse)'] },
        ],
        alt: 'A right-angled triangle with angle θ at the bottom left. The hypotenuse is the sloping side, the opposite is the vertical side on the right, and the adjacent is the bottom side.' },

      { id: 'b-h', type: 'h', text: 'The three ratios' },
      { id: 'b-1', type: 'p', lines: ['For a given angle, these ratios are always the same, whatever the size of the triangle',
        '>because all right-angled triangles with that angle are similar',
        '>$$\\sin\\theta = \\frac{O}{H}, \\quad \\cos\\theta = \\frac{A}{H}, \\quad \\tan\\theta = \\frac{O}{A}$$',
        '>>SOH CAH TOA'] },
      { id: 'b-2', type: 'p', lines: ['Choose the ratio that uses the side you know and the side you want',
        '>know the hypotenuse, want the opposite: SOH'] },

      { id: 'c-h', type: 'h', text: 'Finding a side' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Unknown on top', lines: ['Hypotenuse $12$ cm, angle $35°$; find the opposite side $x$',
        '>$\\sin 35° = \\dfrac{x}{12}$',
        '>>$x = 12 \\sin 35° = 6.88$ cm'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Unknown on the bottom', lines: ['Adjacent $8$ cm, angle $50°$; find the hypotenuse $h$',
        '>$\\cos 50° = \\dfrac{8}{h}$',
        '>>$h = \\dfrac{8}{\\cos 50°} = 12.4$ cm',
        'When the unknown is on the bottom, it ends up dividing'] },

      { id: 'd-h', type: 'h', text: 'Finding an angle' },
      { id: 'd-1', type: 'p', lines: ['Use the inverse function: $\\sin^{-1}$, $\\cos^{-1}$, $\\tan^{-1}$',
        '>opposite $5$, adjacent $7$: $\\tan\\theta = \\dfrac{5}{7}$',
        '>>$\\theta = \\tan^{-1}\\left(\\dfrac{5}{7}\\right) = 35.5°$'] },

      { id: 'e-h', type: 'h', text: 'Exact values' },
      { id: 'e-1', type: 'p', lines: ['Learn these without a calculator'] },
      { id: 'e-eq', type: 'eq', tex: '\\begin{array}{c|ccccc} & 0° & 30° & 45° & 60° & 90° \\\\ \\hline \\sin & 0 & \\tfrac{1}{2} & \\tfrac{\\sqrt{2}}{2} & \\tfrac{\\sqrt{3}}{2} & 1 \\\\ \\cos & 1 & \\tfrac{\\sqrt{3}}{2} & \\tfrac{\\sqrt{2}}{2} & \\tfrac{1}{2} & 0 \\\\ \\tan & 0 & \\tfrac{\\sqrt{3}}{3} & 1 & \\sqrt{3} & \\text{—} \\end{array}' },
      { id: 'e-2', type: 'p', lines: ['They come from two triangles',
        '>half an equilateral triangle of side $2$: sides $1$, $\\sqrt{3}$, $2$ with angles $30°$, $60°$',
        '>half a square of side $1$: sides $1$, $1$, $\\sqrt{2}$ with angles $45°$'] },
      { id: 'e-3', type: 'p', lines: ['Angles of elevation (looking up from horizontal) and depression (looking down) are measured from the <b>horizontal</b>'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Label O, A, H from the angle',
        'Pick SOH, CAH or TOA from the two sides involved',
        'Side: rearrange; angle: inverse function',
        'Calculator in degree mode; round at the end'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'In a right-angled triangle, the hypotenuse is $15$ cm and one angle is $28°$. Find the side opposite this angle.', scheme: 'Answer 7.04 cm. M1 for 15 sin 28°. A1 for 7.04.' },
      { id: 'q2', marks: 2, tex: 'The side adjacent to an angle of $62°$ is $9$ cm. Find the opposite side.', scheme: 'Answer 16.9 cm. M1 for 9 tan 62°. A1 for 16.9.' },
      { id: 'q3', marks: 3, tex: 'The side opposite an angle of $40°$ is $11$ cm. Find the hypotenuse.', scheme: 'Answer 17.1 cm. M1 for sin 40° = 11/h. M1 for 11 ÷ sin 40°. A1 for 17.1.' },
      { id: 'q4', marks: 2, tex: 'A right-angled triangle has opposite $6$ cm and hypotenuse $10$ cm. Find the angle.', scheme: 'Answer 36.9°. M1 for sin⁻¹(6/10). A1 for 36.9°.' },
      { id: 'q5', marks: 2, tex: 'Without a calculator, find the value of $\\sin 30° + \\cos 60°$.', scheme: 'Answer 1. B1 for both values 1/2. B1 for 1.' },
      { id: 'q6', marks: 3, tex: 'From the top of a $40$ m cliff, the angle of depression of a boat is $25°$. How far is the boat from the foot of the cliff?', scheme: 'Answer 85.8 m. M1 for angle of elevation from boat 25° (alternate angles). M1 for 40 ÷ tan 25°. A1 for 85.8.' },
      { id: 'q7', marks: 3, tex: 'Show that $\\tan 60° \\times \\cos 30° = \\dfrac{3}{2}$.', scheme: 'M1 for tan 60° = √3. M1 for cos 30° = √3/2. A1 for √3 × √3/2 = 3/2.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
