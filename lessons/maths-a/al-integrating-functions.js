/* Lesson: Integrating exponentials, 1/x and trigonometric functions (Edexcel A level 9MA0, P8.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-integrating-functions',
    subject: 'maths-a',
    title: 'Integrating exponentials, 1/x and trigonometric functions',
    spec: ['P8.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Reverse the standard derivatives' },
      { id: 'a-1', type: 'p', lines: ['Each comes from reading a derivative backwards',
        '>$\\displaystyle\\int e^{kx}\\,dx = \\tfrac{1}{k}e^{kx} + c$',
        '>$\\displaystyle\\int \\frac{1}{x}\\,dx = \\ln|x| + c$',
        '>$\\displaystyle\\int \\cos kx\\,dx = \\tfrac{1}{k}\\sin kx + c$',
        '>$\\displaystyle\\int \\sin kx\\,dx = -\\tfrac{1}{k}\\cos kx + c$',
        '>$\\displaystyle\\int \\sec^2 kx\\,dx = \\tfrac{1}{k}\\tan kx + c$',
        'Differentiating multiplies by $k$, so integrating divides by $k$'] },
      { id: 'a-2', type: 'p', lines: ['Why $\\ln|x|$: for $x < 0$, $\\dfrac{d}{dx}\\ln(-x) = \\dfrac{-1}{-x} = \\dfrac{1}{x}$ too, so the modulus covers both sides',
        '>$\\displaystyle\\int_{-3}^{-1} \\frac{1}{x}\\,dx = \\ln 1 - \\ln 3 = -\\ln 3$ (negative: the curve is below the axis)'] },

      { id: 'b-h', type: 'h', text: 'Linear inside: (ax + b)' },
      { id: 'b-1', type: 'p', lines: ['Integrate as if the bracket were $x$, then divide by $a$ (check by differentiating with the chain rule)',
        '>$\\displaystyle\\int (2x + 1)^4\\,dx = \\frac{(2x + 1)^5}{5 \\times 2} + c = \\frac{(2x + 1)^5}{10} + c$',
        '>$\\displaystyle\\int \\frac{1}{2x + 1}\\,dx = \\tfrac{1}{2}\\ln|2x + 1| + c$',
        '>$\\displaystyle\\int e^{3 - x}\\,dx = -e^{3 - x} + c$'] },

      { id: 'c-h', type: 'h', text: 'Recognising f′(x)/f(x)' },
      { id: 'c-1', type: 'p', lines: ['$\\dfrac{d}{dx}\\ln f(x) = \\dfrac{f\'(x)}{f(x)}$, so $\\displaystyle\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + c$',
        '>$\\displaystyle\\int \\frac{4x}{x^2 + 1}\\,dx = 2\\int \\frac{2x}{x^2 + 1}\\,dx = 2\\ln(x^2 + 1) + c$',
        '>$\\displaystyle\\int \\tan x\\,dx = \\int \\frac{\\sin x}{\\cos x}\\,dx = -\\ln|\\cos x| + c = \\ln|\\sec x| + c$',
        'Adjust the constant outside if the top is a multiple of the derivative of the bottom'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Definite integrals', lines: ['$\\displaystyle\\int_0^{\\ln 3} e^{2x}\\,dx = \\left[\\tfrac{1}{2}e^{2x}\\right]_0^{\\ln 3} = \\tfrac{9}{2} - \\tfrac{1}{2} = 4$',
        '>$e^{2\\ln 3} = e^{\\ln 9} = 9$',
        '$\\displaystyle\\int_0^{\\pi/3} \\sin 3x\\,dx = \\left[-\\tfrac{1}{3}\\cos 3x\\right]_0^{\\pi/3} = \\tfrac{1}{3} + \\tfrac{1}{3} = \\tfrac{2}{3}$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Divide by $k$ (and watch the sign for $\\sin$)',
        '$\\displaystyle\\int \\frac{1}{x^2}\\,dx$ is a power, $-\\dfrac{1}{x}$, not a log',
        'Radians for all trig integrals'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Find the exact value of $\\displaystyle\\int_0^{\\ln 3} e^{2x}\\,dx$.', scheme: 'M1 ½e^(2x). M1 ½e^(2 ln 3) − ½. A1 4.' },
      { id: 'q2', marks: 3, tex: 'Find the exact value of $\\displaystyle\\int_0^1 \\frac{1}{2x + 1}\\,dx$.', scheme: 'M1 k ln|2x + 1|. A1 ½ ln|2x + 1|. A1 ½ ln 3.' },
      { id: 'q3', marks: 3, tex: 'Evaluate (a) $\\displaystyle\\int_0^{\\pi/3} \\sin 3x\\,dx$ (b) $\\displaystyle\\int_0^{\\pi} \\cos\\tfrac{x}{2}\\,dx$.', scheme: '(a) M1 −⅓ cos 3x. A1 2/3. (b) A1 [2 sin(x/2)] = 2.' },
      { id: 'q4', marks: 2, tex: 'Find $\\displaystyle\\int \\frac{4x}{x^2 + 1}\\,dx$.', scheme: 'M1 k ln(x² + 1). A1 2 ln(x² + 1) + c.' },
      { id: 'q5', marks: 2, tex: 'Find $\\displaystyle\\int (2x + 1)^4\\,dx$.', scheme: 'M1 k(2x + 1)⁵. A1 (2x + 1)⁵/10 + c.' },
      { id: 'q6', marks: 3, tex: 'Show that $\\displaystyle\\int_1^{e^2} \\frac{3}{x}\\,dx = 6$ and $\\displaystyle\\int_0^{\\pi/4} \\sec^2 x\\,dx = 1$.', scheme: 'M1 [3 ln x] from 1 to e². A1 6. B1 [tan x] = 1 − 0 = 1.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
