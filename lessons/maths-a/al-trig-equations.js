/* Lesson: Trig identities and equations (Edexcel A level 9MA0, P5.5, P5.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var d = Math.PI / 180;
  var LESSON = {
    id: 'al-trig-equations',
    subject: 'maths-a',
    title: 'Trig identities and equations',
    spec: ['P5.5', 'P5.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Two identities' },
      { id: 'a-1', type: 'p', lines: ['From the unit circle, true for every angle (an <b>identity</b>, written $\\equiv$)',
        '>$\\sin^2 x + \\cos^2 x \\equiv 1$',
        '>$\\tan x \\equiv \\dfrac{\\sin x}{\\cos x}$ (where $\\cos x \\neq 0$)',
        'Rearranged: $\\sin^2 x \\equiv 1 - \\cos^2 x$, $\\cos^2 x \\equiv 1 - \\sin^2 x$',
        'To prove an identity: start from one side and turn it into the other; do not treat it as an equation'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Proving an identity', lines: ['Prove $\\tan x + \\dfrac{1}{\\tan x} \\equiv \\dfrac{1}{\\sin x\\cos x}$',
        '>LHS $= \\dfrac{\\sin x}{\\cos x} + \\dfrac{\\cos x}{\\sin x}$',
        '>$= \\dfrac{\\sin^2 x + \\cos^2 x}{\\sin x\\cos x}$',
        '>$= \\dfrac{1}{\\sin x\\cos x}$ = RHS'] },

      { id: 'b-h', type: 'h', text: 'Finding every solution in an interval' },
      { id: 'b-1', type: 'p', lines: ['The calculator gives one value (the <b>principal value</b>); the graph or the symmetries give the rest',
        '>$\\sin x = k$: $x$ and $180° - x$, then add or subtract $360°$',
        '>$\\cos x = k$: $x$ and $360° - x$ (or $-x$), then $\\pm 360°$',
        '>$\\tan x = k$: $x$, then add or subtract $180°$',
        'In radians, replace $180°$ by $\\pi$ and $360°$ by $2\\pi$'] },
      { id: 'b-fig', type: 'fig', plot: { x: [-20, 380], y: [-1.4, 1.4], w: 440, h: 230, stepX: 90, gridX: 90, stepY: 1, gridY: 0.5, xLabel: 'x°', curves: [{ fn: function (x) { return Math.cos(x * d); }, color: G }], lines: [{ from: [-20, 0.4], to: [380, 0.4], color: R, dash: true }], dots: [{ at: [66.4, 0.4], label: '66.4°', pos: 'ne' }, { at: [293.6, 0.4], label: '293.6°', pos: 'nw' }] }, alt: 'The line y = 0.4 crosses y = cos x twice between 0 and 360 degrees: at 66.4° and at 360° − 66.4° = 293.6°.' },

      { id: 'c-h', type: 'h', text: 'Multiple angles' },
      { id: 'c-1', type: 'p', lines: ['For $\\cos 3x = 0.4$ with $0° \\leq x \\leq 180°$, let $u = 3x$',
        '>the interval for $u$ is $0° \\leq u \\leq 540°$ (multiply the ends by $3$)',
        '>$u = 66.4°, 293.6°, 426.4°$ (all in that range)',
        '>divide by $3$ at the end: $x = 22.1°, 97.9°, 142.1°$',
        'For $\\tan(x - 30°) = \\sqrt{3}$, $0° \\leq x \\leq 360°$: $u = x - 30°$ lies in $-30° \\leq u \\leq 330°$, so $u = 60°, 240°$ and $x = 90°, 270°$'] },

      { id: 'd-h', type: 'h', text: 'Quadratics in sin, cos or tan' },
      { id: 'd-1', type: 'p', lines: ['Use $\\sin^2 x + \\cos^2 x \\equiv 1$ to get one function, then factorise',
        '>$2\\cos^2 x + \\sin x - 1 = 0$',
        '>$2(1 - \\sin^2 x) + \\sin x - 1 = 0$, so $2\\sin^2 x - \\sin x - 1 = 0$',
        '>$(2\\sin x + 1)(\\sin x - 1) = 0$: $\\sin x = -\\tfrac{1}{2}$ or $\\sin x = 1$',
        '>in $0° \\leq x \\leq 360°$: $x = 90°, 210°, 330°$',
        'Reject values outside $[-1, 1]$: $\\sin x = 2$ has no solution'] },
      { id: 'd-2', type: 'p', lines: ['Never divide both sides by a trig function: you lose the solutions where it is zero',
        '>$\\sin x\\cos x = \\sin x$: factorise, $\\sin x(\\cos x - 1) = 0$',
        '>$\\sin x = 0$ or $\\cos x = 1$',
        'Dividing by $\\cos x$ is fine to make $\\tan$, as long as $\\cos x = 0$ is not a solution: $3\\sin x = 2\\cos x$ gives $\\tan x = \\tfrac{2}{3}$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Change the interval when the angle is $3x$, $x - 30°$ and so on',
        'Answer in the units of the interval: degrees or radians',
        'Factorise; do not cancel a trig factor',
        'Check each answer lies inside the interval'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Solve $2\\sin 2x = 1$ for $0° \\leq x < 360°$.', scheme: 'Answer 15°, 75°, 195°, 255°. M1 sin 2x = 1/2. M1 2x = 30°, 150°, 390°, 510° (interval for 2x is 0° to 720°). A1 two correct. A1 all four, no extras.' },
      { id: 'q2', marks: 5, tex: '(a) Show that $2\\cos^2 x + \\sin x - 1 = 0$ can be written as $2\\sin^2 x - \\sin x - 1 = 0$. (b) Hence solve $2\\cos^2 x + \\sin x - 1 = 0$ for $0° \\leq x \\leq 360°$.', scheme: '(a) M1 uses cos²x = 1 − sin²x. A1 rearranges to the given form. (b) M1 (2 sin x + 1)(sin x − 1) = 0. A1 x = 90°. A1 x = 210°, 330°.' },
      { id: 'q3', marks: 3, tex: 'Solve $3\\sin x = 2\\cos x$ for $0 \\leq x < 2\\pi$, giving your answers to $2$ decimal places.', scheme: 'Answer 0.59, 3.73. M1 tan x = 2/3. A1 x = 0.59. A1 x = 0.59 + π = 3.73.' },
      { id: 'q4', marks: 3, tex: 'Prove that $\\tan x + \\dfrac{1}{\\tan x} \\equiv \\dfrac{1}{\\sin x\\cos x}$.', scheme: 'M1 writes tan x as sin x/cos x. M1 single fraction (sin²x + cos²x)/(sin x cos x). A1 uses sin²x + cos²x = 1 to reach the RHS.' },
      { id: 'q5', marks: 5, tex: 'Solve $5\\sin^2 x + \\cos x - 1 = 0$ for $-180° < x \\leq 180°$, giving answers to $1$ decimal place.', scheme: 'Answer 0°, ±143.1°. M1 5(1 − cos²x) + cos x − 1 = 0. A1 5cos²x − cos x − 4 = 0. M1 (5 cos x + 4)(cos x − 1) = 0. A1 x = 0°. A1 x = 143.1° and −143.1°.' },
      { id: 'q6', marks: 4, tex: 'Solve $\\cos 3x = 0.4$ for $0° \\leq x \\leq 180°$, giving answers to $1$ decimal place.', scheme: 'Answer 22.1°, 97.9°, 142.1°. M1 3x = 66.4°. M1 3x = 293.6°, 426.4° (range 0° to 540°). A1 two correct. A1 all three, no extras.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
