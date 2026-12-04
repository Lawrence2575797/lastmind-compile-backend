/* Lesson: Logarithms and their laws (Edexcel A level 9MA0, P6.3, P6.4, P6.5, P6.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-logarithms',
    subject: 'maths-a',
    title: 'Logarithms and their laws',
    spec: ['P6.3', 'P6.4', 'P6.5', 'P6.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What a logarithm is' },
      { id: 'a-1', type: 'p', lines: ['$\\log_a x$ is the power you raise $a$ to in order to get $x$',
        '>$a^y = x \\iff y = \\log_a x$',
        '>$\\log_2 8 = 3$ because $2^3 = 8$; $\\log_{10} 0.01 = -2$; $\\log_5 1 = 0$; $\\log_a a = 1$',
        'It is the inverse of $a^x$, so its graph is the reflection of $y = a^x$ in $y = x$',
        '>defined only for $x > 0$; passes through $(1, 0)$; the $y$-axis is an asymptote'] },
      { id: 'a-2', type: 'p', lines: ['The <b>natural logarithm</b> $\\ln x = \\log_e x$, the inverse of $e^x$',
        '>$e^{\\ln x} = x$ for $x > 0$ and $\\ln(e^x) = x$ for all $x$'] },
      { id: 'a-fig', type: 'fig', plot: { x: [-3, 6], y: [-3, 6], w: 360, h: 360, stepX: 1, gridX: 1, stepY: 1, gridY: 1, curves: [{ fn: Math.exp, color: G }, { fn: function (x) { return x <= 0.01 ? NaN : Math.log(x); }, color: B }, { fn: function (x) { return x; }, color: M, dash: true }], dots: [{ at: [0, 1], label: '(0, 1)', pos: 'w' }, { at: [1, 0], label: '(1, 0)', pos: 's' }], labels: [{ at: [1.2, 4.8], text: 'eˣ', color: G, pos: 'c' }, { at: [5, 2.1], text: 'ln x', color: B, pos: 'c' }] }, alt: 'y = eˣ and y = ln x are reflections of each other in the dashed line y = x; eˣ passes through (0, 1) and ln x through (1, 0).' },

      { id: 'b-h', type: 'h', text: 'The laws' },
      { id: 'b-1', type: 'p', lines: ['They come straight from the laws of indices: multiplying powers adds the exponents',
        '>$\\log_a(xy) = \\log_a x + \\log_a y$',
        '>$\\log_a\\left(\\dfrac{x}{y}\\right) = \\log_a x - \\log_a y$',
        '>$\\log_a(x^k) = k\\log_a x$, including $\\log_a\\left(\\dfrac{1}{x}\\right) = -\\log_a x$',
        'There is no law for $\\log_a(x + y)$'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Equation using the laws', lines: ['$\\log_2 x + \\log_2(x - 2) = 3$',
        '>$\\log_2[x(x - 2)] = 3$, so $x(x - 2) = 2^3 = 8$',
        '>$x^2 - 2x - 8 = 0$, $(x - 4)(x + 2) = 0$',
        '>$x = -2$ is rejected: $\\log_2(-2)$ does not exist; so $x = 4$'] },

      { id: 'c-h', type: 'h', text: 'Solving aˣ = b' },
      { id: 'c-1', type: 'p', lines: ['Take logs of both sides to bring the power down',
        '>$3^x = 20$: $x\\ln 3 = \\ln 20$, $x = \\dfrac{\\ln 20}{\\ln 3} = 2.73$',
        '>$e^{2x} = 7$: $2x = \\ln 7$, $x = 0.973$',
        '>$2^{x + 1} = 3^x$: $(x + 1)\\ln 2 = x\\ln 3$, so $x = \\dfrac{\\ln 2}{\\ln 3 - \\ln 2} = 1.71$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'A hidden quadratic', lines: ['$e^{2x} - 5e^x + 6 = 0$',
        '>let $u = e^x$, so $e^{2x} = u^2$: $u^2 - 5u + 6 = 0$',
        '>$u = 2$ or $3$, so $x = \\ln 2$ or $x = \\ln 3$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Check every answer is in the domain of the logs used',
        '$\\ln(e^{2x}) = 2x$; $e^{\\ln 5} = 5$',
        '$\\ln a \\times \\ln b$ is not $\\ln(ab)$',
        'Exact answers stay as logs, e.g. $x = \\tfrac{1}{2}\\ln 7$'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Write down the values of (a) $\\log_3 81$ (b) $\\log_4 \\tfrac{1}{16}$ (c) $\\log_8 2$.', scheme: '(a) B1 4. (b) B1 −2. (c) B1 1/3.' },
      { id: 'q2', marks: 4, tex: 'Solve $\\log_2 x + \\log_2(x - 2) = 3$.', scheme: 'Answer x = 4. M1 log₂[x(x − 2)] = 3. M1 x(x − 2) = 8. A1 x = 4 or −2. A1 rejects −2, x = 4.' },
      { id: 'q3', marks: 3, tex: 'Solve $2^{x + 1} = 3^x$, giving your answer to $3$ significant figures.', scheme: 'Answer 1.71. M1 (x + 1) ln 2 = x ln 3. M1 x(ln 3 − ln 2) = ln 2. A1 x = 1.71.' },
      { id: 'q4', marks: 4, tex: 'Solve $e^{2x} - 5e^x + 6 = 0$, giving exact answers.', scheme: 'Answer ln 2, ln 3. M1 u² − 5u + 6 = 0 with u = eˣ. A1 u = 2, 3. M1 takes ln. A1 x = ln 2, ln 3.' },
      { id: 'q5', marks: 3, tex: 'Solve $2\\ln x - \\ln(x + 6) = 0$.', scheme: 'Answer x = 3. M1 ln(x²/(x + 6)) = 0. M1 x² = x + 6, so (x − 3)(x + 2) = 0. A1 x = 3 (x = −2 rejected).' },
      { id: 'q6', marks: 2, tex: 'Find the exact solution of $\\ln(2x + 1) = 3$.', scheme: 'M1 2x + 1 = e³. A1 x = (e³ − 1)/2.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
