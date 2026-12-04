/* Lesson: Trig graphs, exact values and the unit circle (Edexcel A level 9MA0, P5.1, P5.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var d = Math.PI / 180;
  var LESSON = {
    id: 'al-trig-graphs',
    subject: 'maths-a',
    title: 'Trig graphs, exact values and the unit circle',
    spec: ['P5.1', 'P5.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Sine and cosine for any angle' },
      { id: 'a-1', type: 'p', lines: ['Take a point $P$ on a circle of radius $1$, at angle $\\theta$ measured anticlockwise from the positive $x$-axis',
        '>$\\cos\\theta$ is the $x$-coordinate of $P$; $\\sin\\theta$ is the $y$-coordinate',
        '>$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, the gradient of $OP$',
        'For acute angles this matches SOH CAH TOA (hypotenuse $1$); it also works for any angle, including negative ones (clockwise)'] },
      { id: 'a-fig', type: 'fig', geo: { w: 300, h: 300, view: [-1.5, 1.5, -1.5, 1.5], axes: true, items: [
        { t: 'circle', c: [0, 0], r: 1, color: M, w: 1.4 },
        { t: 'seg', a: [0, 0], b: [Math.cos(130 * d), Math.sin(130 * d)], color: B, w: 2.2 },
        { t: 'seg', a: [Math.cos(130 * d), 0], b: [Math.cos(130 * d), Math.sin(130 * d)], color: G, w: 2, dash: true },
        { t: 'dot', at: [Math.cos(130 * d), Math.sin(130 * d)], color: B, label: 'P(cos θ, sin θ)', pos: 'nw' },
        { t: 'arc', c: [0, 0], r: 0.3, from: 0, to: 130, color: R, w: 1.6 }, { t: 'text', at: [0.2, 0.32], text: 'θ', color: R, pos: 'ne' },
        { t: 'text', at: [-0.4, 0.38], text: '1', color: B, pos: 'ne' }] },
        alt: 'Unit circle with a point P at 130 degrees: its x-coordinate, cos θ, is negative and its y-coordinate, sin θ, is positive.' },
      { id: 'a-2', type: 'p', lines: ['Signs by quadrant (read from the coordinates)',
        '>$0°$ to $90°$: all positive; $90°$ to $180°$: only $\\sin$; $180°$ to $270°$: only $\\tan$; $270°$ to $360°$: only $\\cos$',
        'Since $x^2 + y^2 = 1$ on the circle: $\\sin^2\\theta + \\cos^2\\theta = 1$ for every $\\theta$'] },

      { id: 'b-h', type: 'h', text: 'Exact values' },
      { id: 'b-1', type: 'p', lines: ['From two triangles: half a square (sides $1, 1, \\sqrt{2}$) and half an equilateral triangle (sides $1, \\sqrt{3}, 2$)',
        '>$\\sin 30° = \\tfrac{1}{2}$, $\\cos 30° = \\tfrac{\\sqrt{3}}{2}$, $\\tan 30° = \\tfrac{1}{\\sqrt{3}}$',
        '>$\\sin 45° = \\cos 45° = \\tfrac{\\sqrt{2}}{2}$, $\\tan 45° = 1$',
        '>$\\sin 60° = \\tfrac{\\sqrt{3}}{2}$, $\\cos 60° = \\tfrac{1}{2}$, $\\tan 60° = \\sqrt{3}$',
        '>$\\sin 0° = 0$, $\\cos 0° = 1$; $\\sin 90° = 1$, $\\cos 90° = 0$, $\\tan 90°$ undefined',
        'In radians: $30° = \\tfrac{\\pi}{6}$, $45° = \\tfrac{\\pi}{4}$, $60° = \\tfrac{\\pi}{3}$'] },
      { id: 'b-fig', type: 'fig', geo: { w: 360, h: 200, view: [-0.3, 4.6, -0.4, 1.8], items: [
        { t: 'poly', pts: [[0, 0], [1.4, 0], [1.4, 1.4]], color: G, w: 2.2 }, { t: 'angle', at: [1.4, 0], a: [0, 0], b: [1.4, 1.4], right: true },
        { t: 'text', at: [0.7, 0], text: '1', pos: 's' }, { t: 'text', at: [1.4, 0.7], text: '1', pos: 'e' }, { t: 'text', at: [0.6, 0.8], text: '√2', pos: 'nw', color: B }, { t: 'text', at: [0.3, 0.05], text: '45°', pos: 'ne', color: R },
        { t: 'poly', pts: [[2.4, 0], [4.13, 0], [4.13, 1]], color: G, w: 2.2 }, { t: 'angle', at: [4.13, 0], a: [2.4, 0], b: [4.13, 1], right: true },
        { t: 'text', at: [3.27, 0], text: '√3', pos: 's' }, { t: 'text', at: [4.13, 0.5], text: '1', pos: 'e' }, { t: 'text', at: [3.2, 0.6], text: '2', pos: 'nw', color: B }, { t: 'text', at: [2.75, 0.03], text: '30°', pos: 'ne', color: R }, { t: 'text', at: [4.05, 0.85], text: '60°', pos: 'w', color: R }] },
        alt: 'Left: right-angled isosceles triangle with legs 1 and hypotenuse √2, angles 45°. Right: triangle with sides 1, √3 and 2, angles 30° and 60°.' },

      { id: 'c-h', type: 'h', text: 'The graphs' },
      { id: 'c-1', type: 'p', lines: ['Plot the $y$-coordinate of $P$ as it goes round: $y = \\sin x$',
        '>period $360°$ ($2\\pi$), range $-1 \\leq \\sin x \\leq 1$',
        '>$y = \\cos x$ is the same wave shifted $90°$ left: $\\cos x = \\sin(x + 90°)$'] },
      { id: 'c-fig', type: 'fig', plot: { x: [-30, 390], y: [-1.5, 1.5], w: 440, h: 240, stepX: 90, gridX: 90, stepY: 1, gridY: 0.5, xLabel: 'x°', curves: [{ fn: function (x) { return Math.sin(x * d); }, color: G }, { fn: function (x) { return Math.cos(x * d); }, color: B, dash: true }], labels: [{ at: [90, 1.25], text: 'sin x', color: G, pos: 'c' }, { at: [330, 1.25], text: 'cos x', color: B, pos: 'c' }] }, alt: 'y = sin x (solid) and y = cos x (dashed) from 0 to 360 degrees, both between −1 and 1; cos x is sin x moved 90 degrees left.' },
      { id: 'c-2', type: 'p', lines: ['$y = \\tan x$: period $180°$ ($\\pi$), takes every real value',
        '>vertical asymptotes where $\\cos x = 0$: $x = 90°, 270°, \\dots$'] },
      { id: 'c-fig2', type: 'fig', plot: { x: [-30, 390], y: [-4, 4], w: 440, h: 240, stepX: 90, gridX: 90, stepY: 2, gridY: 1, xLabel: 'x°', curves: [{ fn: function (x) { var c = Math.cos(x * d); return Math.abs(c) < 0.06 ? NaN : Math.tan(x * d); }, color: G }], lines: [{ from: [90, -4], to: [90, 4], color: M, dash: true }, { from: [270, -4], to: [270, 4], color: M, dash: true }] }, alt: 'y = tan x from 0 to 360 degrees, passing through 0, 180 and 360, with dashed vertical asymptotes at 90 and 270 degrees.' },

      { id: 'd-h', type: 'h', text: 'Symmetries you can read off the graphs' },
      { id: 'd-1', type: 'p', lines: ['$\\sin(180° - x) = \\sin x$ (sine graph symmetric about $x = 90°$)',
        '$\\cos(360° - x) = \\cos x$ and $\\cos(-x) = \\cos x$ (cosine symmetric about $x = 0$)',
        '$\\tan(x + 180°) = \\tan x$',
        '$\\sin(90° - x) = \\cos x$',
        '>$\\sin 150° = \\sin 30° = \\tfrac{1}{2}$; $\\cos 300° = \\cos 60° = \\tfrac{1}{2}$; $\\tan 225° = \\tan 45° = 1$'] },

      { id: 'e-h', type: 'h', text: 'Transformed trig graphs' },
      { id: 'e-1', type: 'p', lines: ['$y = a\\sin(bx + c) + d$, using the transformations lesson',
        '>$a$ stretches vertically: amplitude $|a|$',
        '>$b$ stretches horizontally by $\\tfrac{1}{b}$: period $\\dfrac{360°}{b}$',
        '>$+c$ inside: translation left by $c$ (before the stretch is applied to it); $+d$ outside: up by $d$',
        '>$y = 3\\cos 2x + 1$: amplitude $3$, period $180°$, from $-2$ to $4$'] },
      { id: 'e-fig', type: 'fig', plot: { x: [-30, 390], y: [-3, 5], w: 440, h: 260, stepX: 90, gridX: 45, stepY: 1, gridY: 1, xLabel: 'x°', curves: [{ fn: function (x) { return Math.cos(x * d); }, color: M, dash: true }, { fn: function (x) { return 3 * Math.cos(2 * x * d) + 1; }, color: G }], labels: [{ at: [180, 4.5], text: 'y = 3cos 2x + 1', color: G, pos: 'c' }] }, alt: 'y = 3 cos 2x + 1 (solid) oscillates between −2 and 4 with period 180 degrees; y = cos x is dashed for comparison.' },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Exact values come from the two triangles: no calculator',
        'Period of $\\sin bx$ and $\\cos bx$ is $\\dfrac{360°}{b}$; of $\\tan bx$ it is $\\dfrac{180°}{b}$',
        'Label intercepts, maximum and minimum points on a sketch'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Without a calculator, find the exact values of (a) $\\sin 150°$ (b) $\\cos 225°$ (c) $\\tan 300°$.', scheme: '(a) B1 1/2. (b) B1 −√2/2. (c) B1 −√3.' },
      { id: 'q2', marks: 4, tex: 'Sketch $y = 2\\sin(x + 30°)$ for $0° \\leq x \\leq 360°$, giving the coordinates of the maximum point and of the points where the graph meets the axes.', scheme: 'B1 sine shape, amplitude 2, shifted 30° left. B1 y-intercept (0, 1). B1 x-intercepts (150°, 0) and (330°, 0). B1 maximum (60°, 2).' },
      { id: 'q3', marks: 3, tex: 'The curve $y = a\\cos(bx) + c$, where $a, b > 0$, has a maximum value of $5$, a minimum value of $1$ and a period of $120°$. Find $a$, $b$ and $c$.', scheme: 'B1 a = 2 (half of 5 − 1). B1 c = 3 (midline). B1 b = 3 (360/120).' },
      { id: 'q4', marks: 2, tex: 'State the equations of the asymptotes of $y = \\tan(x - 45°)$ for $0° \\leq x \\leq 360°$.', scheme: 'M1 x − 45° = 90° or 270°. A1 x = 135° and x = 315°.' },
      { id: 'q5', marks: 3, tex: 'Given that $\\sin 40° = 0.643$ to $3$ significant figures, write down the values of (a) $\\sin 140°$ (b) $\\sin 220°$ (c) $\\cos 50°$.', scheme: '(a) B1 0.643, from sin(180° − x) = sin x. (b) B1 −0.643. (c) B1 0.643, from cos(90° − x) = sin x.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
