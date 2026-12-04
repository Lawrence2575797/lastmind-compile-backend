/* Lesson: a cos x + b sin x as R cos(x ± α) (Edexcel A level 9MA0, P5.6, P5.9). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var d = Math.PI / 180, al = Math.atan(2 / 3) / d, Rr = Math.sqrt(13);
  var LESSON = {
    id: 'al-harmonic-form',
    subject: 'maths-a',
    title: 'Harmonic form: R cos(x − α)',
    spec: ['P5.6', 'P5.9'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Two waves make one wave' },
      { id: 'a-1', type: 'p', lines: ['$3\\cos x + 2\\sin x$ is a single wave: same period, a bigger amplitude, shifted sideways',
        '>so it can be written $R\\cos(x - \\alpha)$ with $R > 0$ and $\\alpha$ acute',
        'This turns an equation with both $\\sin$ and $\\cos$ into one with a single trig function'] },
      { id: 'a-fig', type: 'fig', plot: { x: [-20, 380], y: [-4.2, 4.2], w: 440, h: 260, stepX: 90, gridX: 90, stepY: 1, gridY: 1, xLabel: 'x°', curves: [{ fn: function (x) { return 3 * Math.cos(x * d); }, color: M, dash: true }, { fn: function (x) { return 2 * Math.sin(x * d); }, color: B, dash: true }, { fn: function (x) { return 3 * Math.cos(x * d) + 2 * Math.sin(x * d); }, color: G }], dots: [{ at: [al, Rr], label: '(33.7°, √13)', pos: 'ne' }] }, alt: '3 cos x and 2 sin x (dashed) add to the solid wave √13 cos(x − 33.7°), whose maximum √13 is at x = 33.7°.' },

      { id: 'b-h', type: 'h', text: 'Finding R and α' },
      { id: 'b-1', type: 'p', lines: ['Expand and match coefficients',
        '>$R\\cos(x - \\alpha) = R\\cos x\\cos\\alpha + R\\sin x\\sin\\alpha$',
        '>so $R\\cos\\alpha = 3$ and $R\\sin\\alpha = 2$',
        '>square and add: $R^2(\\cos^2\\alpha + \\sin^2\\alpha) = 9 + 4$, so $R = \\sqrt{13}$',
        '>divide: $\\tan\\alpha = \\dfrac{2}{3}$, so $\\alpha = 33.7°$ (or $0.588$ rad)',
        '$3\\cos x + 2\\sin x = \\sqrt{13}\\cos(x - 33.7°)$'] },
      { id: 'b-2', type: 'p', lines: ['Pick the form whose expansion matches the signs',
        '>$a\\sin x + b\\cos x = R\\sin(x + \\alpha)$; $a\\sin x - b\\cos x = R\\sin(x - \\alpha)$',
        '>$a\\cos x + b\\sin x = R\\cos(x - \\alpha)$; $a\\cos x - b\\sin x = R\\cos(x + \\alpha)$',
        '>in every case $R = \\sqrt{a^2 + b^2}$; get $\\alpha$ from the two matched equations, not by guessing'] },

      { id: 'c-h', type: 'h', text: 'Using the form' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Solving', lines: ['$3\\cos x + 2\\sin x = 2$, $0° \\leq x < 360°$',
        '>$\\sqrt{13}\\cos(x - 33.7°) = 2$, so $\\cos(x - 33.7°) = 0.5547$',
        '>$x - 33.7°$ lies in $-33.7°$ to $326.3°$: $x - 33.7° = 56.3°$ or $-56.3°$',
        '>$x = 90°$ or $x = 337.4°$'] },
      { id: 'c-1', type: 'p', lines: ['Maximum and minimum are immediate, since $\\cos$ runs between $-1$ and $1$',
        '>$3\\cos x + 2\\sin x$ has maximum $\\sqrt{13}$ at $x = 33.7°$ and minimum $-\\sqrt{13}$ at $x = 213.7°$',
        '>$\\dfrac{1}{5 + 3\\cos x + 2\\sin x}$ is largest when the bottom is smallest: $\\dfrac{1}{5 - \\sqrt{13}} = 0.717$, at $x = 213.7°$'] },
      { id: 'c-2', type: 'p', lines: ['Modelling: anything that rises and falls periodically, such as temperature through a day or the depth of water in a harbour',
        '>$T = 15 + 3\\cos 15t° + 4\\sin 15t° = 15 + 5\\cos(15t - 53.1)°$',
        '>greatest temperature $20$, when $15t = 53.1$, so $t = 3.54$ hours'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$R$ is positive; $\\alpha$ is acute (or between $0$ and $\\tfrac{\\pi}{2}$)',
        'Shift the interval for $x - \\alpha$ before solving',
        'Give $\\alpha$ to the accuracy asked, but keep more figures in later working'] },
    ],
    questions: [
      { id: 'q1', marks: 6, tex: '(a) Write $3\\cos x + 2\\sin x$ in the form $R\\cos(x - \\alpha)$, where $R > 0$ and $0 < \\alpha < 90°$, giving $\\alpha$ to $2$ decimal places. (b) Hence solve $3\\cos x + 2\\sin x = 2$ for $0° \\leq x < 360°$, to $1$ decimal place.', scheme: '(a) B1 R = √13. M1 tan α = 2/3. A1 α = 33.69°. (b) M1 cos(x − 33.69°) = 2/√13. A1 x = 90.0°. A1 x = 337.4°.' },
      { id: 'q2', marks: 3, tex: 'Using your answer to the previous question, find the maximum value of $\\dfrac{1}{5 + 3\\cos x + 2\\sin x}$ and the value of $x$, in $0° \\leq x < 360°$, at which it occurs.', scheme: 'M1 denominator least when cos(x − α) = −1. A1 1/(5 − √13) = 0.717. A1 x = 213.7°.' },
      { id: 'q3', marks: 3, tex: 'Express $\\sin x - \\sqrt{3}\\cos x$ in the form $R\\sin(x - \\alpha)$, where $R > 0$ and $0 < \\alpha < \\dfrac{\\pi}{2}$. State its maximum value and the smallest positive $x$ at which it occurs.', scheme: 'B1 R = 2. B1 α = π/3. B1 maximum 2 when x − π/3 = π/2, x = 5π/6.' },
      { id: 'q4', marks: 5, tex: 'Given that $5\\sin x + 12\\cos x = R\\sin(x + \\alpha)$, find $R$ and $\\alpha$, and hence solve $5\\sin x + 12\\cos x = 6.5$ for $0° \\leq x < 360°$.', scheme: 'B1 R = 13. B1 α = 67.38° (tan α = 12/5). M1 sin(x + 67.38°) = 0.5. M1 x + 67.38° = 150° or 390°. A1 x = 82.6°, 322.6°.' },
      { id: 'q5', marks: 4, tex: 'The temperature, $T$ °C, in a greenhouse $t$ hours after midnight is modelled by $T = 15 + 3\\cos(15t)° + 4\\sin(15t)°$. Find the maximum temperature and the time at which it first occurs.', scheme: 'M1 3 cos θ + 4 sin θ = 5 cos(θ − 53.13°). A1 maximum 20 °C. M1 15t = 53.13. A1 t = 3.54 hours (about 3:32 am).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
