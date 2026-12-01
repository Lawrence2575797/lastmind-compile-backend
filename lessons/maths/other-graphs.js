/* Lesson: Cubic, reciprocal, exponential and trig graphs (Edexcel GCSE Higher, A12). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var D = Math.PI / 180;
  var LESSON = {
    id: 'other-graphs',
    subject: 'maths',
    title: 'Cubic, reciprocal, exponential and trig graphs',
    spec: ['A12'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Recognising shapes' },
      { id: 'a-1', type: 'p', lines: ['The highest power of $x$, and where $x$ appears, decide the shape',
        '>you should be able to sketch each of these from its equation, and match an equation to a graph'] },

      { id: 'b-h', type: 'h', text: 'Cubic graphs' },
      { id: 'b-fig', type: 'fig', plot: {
        x: [-3, 3.5], y: [-8, 8], w: 440, h: 400, stepY: 2,
        curves: [{ fn: function (x) { return (x + 2) * x * (x - 2.5); }, color: G, label: 'y = x(x + 2)(x − 2.5)', labelAt: 3.2, labelSide: 'left' }],
        dots: [{ at: [-2, 0], color: B }, { at: [0, 0], color: B }, { at: [2.5, 0], color: B }],
      }, callouts: [
        { at: [-2, 0], lines: ['A cubic, $y = ax^3 + \\dots$, can cross the $x$-axis up to $3$ times', '>here at the roots $-2$, $0$ and $2.5$'] },
        { at: [3.2, 6], lines: ['$a > 0$: it ends going up to the right'] },
      ], alt: 'A cubic curve rising from bottom left, turning down, then up again, crossing the x-axis at −2, 0 and 2.5.' },
      { id: 'b-1', type: 'p', lines: ['$y = x^3$ passes through the origin, flattening there',
        '$a < 0$ flips the shape: it comes down from top left',
        'From factorised form you can read the roots straight off'] },

      { id: 'c-h', type: 'h', text: 'Reciprocal graphs' },
      { id: 'c-fig', type: 'fig', plot: {
        x: [-5, 5], y: [-5, 5], w: 420, h: 420,
        curves: [{ fn: function (x) { return Math.abs(x) < 0.05 ? NaN : 2 / x; }, color: G, label: 'y = 2/x', labelAt: 4.2, labelSide: 'left' }],
      }, callouts: [
        { at: [0.45, 4.4], lines: ['$x$ cannot be $0$ (dividing by zero)', '>the curve gets ever closer to the $y$-axis but never touches it'] },
        { at: [4.4, 0.45], lines: ['As $x$ grows, $y$ shrinks towards $0$', '>the axes are <b>asymptotes</b>'] },
      ], alt: 'The two branches of y = 2/x, in the top-right and bottom-left quadrants, approaching both axes.' },
      { id: 'c-1', type: 'p', lines: ['$y = \\dfrac{k}{x}$ with $k > 0$ has branches in the top-right and bottom-left',
        '>$k < 0$ puts them in the top-left and bottom-right',
        '>it is symmetrical about $y = x$ and $y = -x$'] },

      { id: 'd-h', type: 'h', text: 'Exponential graphs' },
      { id: 'd-fig', type: 'fig', plot: {
        x: [-3, 3.5], y: [-1, 10], w: 420, h: 400, stepY: 2,
        curves: [{ fn: function (x) { return Math.pow(2, x); }, color: G, label: 'y = 2ˣ', labelAt: 3.1, labelSide: 'left' }, { fn: function (x) { return Math.pow(0.5, x); }, color: B, label: 'y = (½)ˣ', labelAt: -3, labelSide: 'right' }],
        dots: [{ at: [0, 1], color: M }],
      }, callouts: [
        { at: [0, 1], lines: ['Every $y = k^x$ passes through $(0, 1)$', '>because $k^0 = 1$'] },
        { at: [-2.6, 0.2], lines: ['$y$ is always positive', '>the $x$-axis is an asymptote'] },
      ], alt: 'The curves y = 2^x, rising steeply to the right, and y = (1/2)^x, its reflection, falling to the right; both pass through (0, 1).' },
      { id: 'd-1', type: 'p', lines: ['$y = k^x$ with $k > 1$: <b>growth</b>, getting steeper',
        '$0 < k < 1$: <b>decay</b>',
        '>$y = 2^{-x}$ is the same as $y = (\\tfrac{1}{2})^x$'] },

      { id: 'e-h', type: 'h', text: 'Trigonometric graphs' },
      { id: 'e-fig', type: 'fig', plot: {
        x: [0, 370], y: [-1.4, 1.4], w: 520, h: 300, stepX: 90, gridX: 45, stepY: 1, gridY: 0.5, xLabel: 'x°',
        curves: [{ fn: function (x) { return Math.sin(x * D); }, color: G, label: 'y = sin x', labelAt: 60, labelSide: 'right' }, { fn: function (x) { return Math.cos(x * D); }, color: B, label: 'y = cos x', labelAt: 330, labelSide: 'left' }],
        dots: [{ at: [90, 1], color: G }, { at: [180, 0], color: G }],
      }, callouts: [
        { at: [90, 1], lines: ['$\\sin x$ starts at $0$ and peaks at $1$ when $x = 90°$'] },
        { at: [180, -0.05], lines: ['Both repeat every $360°$', '>and stay between $-1$ and $1$'] },
      ], alt: 'Graphs of y = sin x (starting at 0, max 1 at 90°, 0 at 180°, min −1 at 270°) and y = cos x (starting at 1, 0 at 90°, −1 at 180°) from 0° to 360°.' },
      { id: 'e-1', type: 'p', lines: ['$\\cos x$ is $\\sin x$ shifted $90°$ to the left: it starts at $1$',
        '$y = \\tan x$ repeats every $180°$, with asymptotes at $x = 90°, 270°, \\dots$',
        'Symmetry gives several solutions to one equation',
        '>$\\sin x = 0.5$: $x = 30°$, and by symmetry about $90°$, $x = 150°$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The shapes', ordered: true, lines: ['Quadratic $x^2$: U or ∩',
        'Cubic $x^3$: an S-shape, up to $3$ roots',
        'Reciprocal $\\dfrac{k}{x}$: two branches, axes as asymptotes',
        'Exponential $k^x$: through $(0, 1)$, always above the $x$-axis',
        'sin, cos: waves between $-1$ and $1$ repeating every $360°$; tan repeats every $180°$'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Sketch $y = (x + 1)(x - 2)(x - 4)$, showing where it crosses the axes.', scheme: 'B1 for a cubic shape rising to the right through x = −1, 2, 4. B1 for y-intercept 8 (from 1 × −2 × −4).' },
      { id: 'q2', marks: 2, tex: 'Write down the equations of the asymptotes of $y = \\dfrac{5}{x}$.', scheme: 'Answer x = 0 and y = 0. B1 each.' },
      { id: 'q3', marks: 2, tex: 'The graph of $y = ab^x$ passes through $(0, 3)$ and $(2, 75)$. Find $a$ and $b$, given $b > 0$.', scheme: 'Answer a = 3, b = 5. B1 for a = 3. B1 for b = 5 (3b² = 75).' },
      { id: 'q4', marks: 2, tex: 'Given that $\\sin 40° = 0.643$, find another angle between $0°$ and $360°$ whose sine is $0.643$.', scheme: 'Answer 140°. B2 for 140° (by symmetry about 90°).' },
      { id: 'q5', marks: 2, tex: 'Solve $\\cos x = -0.5$ for $0° \\le x \\le 360°$.', scheme: 'Answer 120° and 240°. B1 for 120°. B1 for 240°.' },
      { id: 'q6', marks: 3, tex: 'A population of bacteria is modelled by $P = 200 \\times 1.5^t$, where $t$ is in hours. Find the population after $4$ hours, and state what $200$ and $1.5$ represent.', scheme: 'Answer 1012.5 (≈1013). B1 for 1012.5. B1 for 200 = the starting population. B1 for 1.5 = it grows by 50% each hour.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
