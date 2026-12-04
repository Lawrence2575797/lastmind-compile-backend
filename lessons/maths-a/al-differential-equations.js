/* Lesson: Solving differential equations (Edexcel A level 9MA0, P8.7, P8.8). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-differential-equations',
    subject: 'maths-a',
    title: 'Solving differential equations',
    spec: ['P8.7', 'P8.8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Separating the variables' },
      { id: 'a-1', type: 'p', lines: ['A first-order equation $\\dfrac{dy}{dx} = f(x)g(y)$ is <b>separable</b>: the $x$ parts and $y$ parts can be put on opposite sides',
        '>$\\displaystyle\\int \\frac{1}{g(y)}\\,dy = \\int f(x)\\,dx$',
        '>one constant $c$ is enough (put it on the $x$ side)',
        'The <b>general solution</b> contains $c$: a family of curves',
        'A <b>particular solution</b> uses a given condition to fix $c$'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'dy/dx = xy, y = 3 when x = 0', lines: ['$\\displaystyle\\int \\frac{1}{y}\\,dy = \\int x\\,dx$',
        '>$\\ln|y| = \\tfrac{1}{2}x^2 + c$',
        '>$y = Ae^{x^2/2}$, where $A = e^c$ (a neater constant)',
        '>$x = 0$, $y = 3$: $A = 3$, so $y = 3e^{x^2/2}$'] },
      { id: 'a-fig', type: 'fig', plot: { x: [-2.2, 2.2], y: [-6, 8], w: 380, h: 300, stepX: 1, gridX: 1, stepY: 2, gridY: 1, curves: [1, 2, 3, -1, -2].map(function (A) { return { fn: function (x) { return A * Math.exp(x * x / 2); }, color: A === 3 ? G : M, dash: A !== 3 }; }), dots: [{ at: [0, 3], label: '(0, 3)', pos: 'e' }] }, alt: 'The family y = Ae^(x²/2) for several values of A (dashed); the particular solution through (0, 3) is solid.' },

      { id: 'b-h', type: 'h', text: 'More examples' },
      { id: 'b-1', type: 'p', lines: ['$\\dfrac{dy}{dx} = y^2\\sin x$, $y = 1$ at $x = 0$',
        '>$\\displaystyle\\int y^{-2}\\,dy = \\int \\sin x\\,dx$: $-\\dfrac{1}{y} = -\\cos x + c$',
        '>$-1 = -1 + c$, so $c = 0$ and $y = \\dfrac{1}{\\cos x} = \\sec x$',
        'With partial fractions: $\\dfrac{dy}{dx} = \\dfrac{y}{x(x + 1)}$ needs $\\dfrac{1}{x(x + 1)} = \\dfrac{1}{x} - \\dfrac{1}{x + 1}$ before integrating'] },

      { id: 'c-h', type: 'h', text: 'Models in context' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Newton’s law of cooling', lines: ['$\\dfrac{d\\theta}{dt} = -k(\\theta - 20)$; $\\theta = 90$ at $t = 0$ and $55$ at $t = 10$',
        '>$\\displaystyle\\int \\frac{1}{\\theta - 20}\\,d\\theta = \\int -k\\,dt$: $\\ln(\\theta - 20) = -kt + c$',
        '>$\\theta = 20 + Ae^{-kt}$; $t = 0$ gives $A = 70$',
        '>$35 = 70e^{-10k}$, so $k = \\dfrac{\\ln 2}{10}$',
        '>$\\theta = 30$ when $e^{-kt} = \\tfrac{1}{7}$: $t = \\dfrac{10\\ln 7}{\\ln 2} = 28.1$ minutes'] },
      { id: 'c-1', type: 'p', lines: ['Interpret the solution',
        '>long term: $e^{-kt} \\to 0$, so $\\theta \\to 20$, the room temperature',
        '>a tank with $\\dfrac{dV}{dt} = 20 - 0.5V$ and $V = 0$ at the start fills as $V = 40(1 - e^{-0.5t})$, approaching $40$',
        'Limitations: is the room temperature really constant? Is the leak really proportional to $V$?'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Separate before integrating: $y$ terms with $dy$, $x$ terms with $dx$',
        'Add $c$ straight after integrating, before rearranging',
        'Answer the question in context, with units'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Solve $\\dfrac{dy}{dx} = xy$ given that $y = 3$ when $x = 0$, giving $y$ in terms of $x$.', scheme: 'M1 ∫(1/y) dy = ∫x dx. A1 ln y = ½x² + c. M1 uses (0, 3). A1 y = 3e^(x²/2).' },
      { id: 'q2', marks: 4, tex: 'Find the general solution of $\\dfrac{dy}{dx} = 2x(y + 1)$, giving $y$ in terms of $x$.', scheme: 'M1 ∫1/(y + 1) dy = ∫2x dx. A1 ln|y + 1| = x² + c. M1 exponentiates. A1 y = Ae^(x²) − 1.' },
      { id: 'q3', marks: 4, tex: 'Solve $\\dfrac{dy}{dx} = y^2\\sin x$ given that $y = 1$ when $x = 0$.', scheme: 'M1 ∫y^(−2) dy = ∫sin x dx. A1 −1/y = −cos x + c. M1 c = 0. A1 y = sec x.' },
      { id: 'q4', marks: 7, tex: 'A cup of tea cools according to $\\dfrac{d\\theta}{dt} = -k(\\theta - 20)$, where $\\theta$ °C is its temperature after $t$ minutes. Initially $\\theta = 90$, and after $10$ minutes $\\theta = 55$. (a) Show that $\\theta = 20 + 70e^{-kt}$. (b) Find the exact value of $k$. (c) Find the time taken for the tea to cool to $30$ °C.', scheme: '(a) M1 separates. A1 ln(θ − 20) = −kt + c. A1 A = 70 from θ = 90 at t = 0. (b) M1 35 = 70e^(−10k). A1 k = (ln 2)/10. (c) M1 e^(−kt) = 1/7. A1 28.1 minutes.' },
      { id: 'q5', marks: 4, tex: 'A tank contains $V$ litres after $t$ minutes, where $\\dfrac{dV}{dt} = 20 - 0.5V$ and $V = 0$ when $t = 0$. Find $V$ in terms of $t$ and state the long-term volume.', scheme: 'M1 ∫1/(20 − 0.5V) dV = ∫dt. A1 −2 ln|20 − 0.5V| = t + c. A1 V = 40(1 − e^(−0.5t)). B1 approaches 40 litres.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
