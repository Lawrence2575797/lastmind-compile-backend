/* Lesson: Integration with partial fractions and trigonometric identities (Edexcel A level 9MA0, P8.2, P8.6). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-int-partial-fractions',
    subject: 'maths-a',
    title: 'Integration with partial fractions and trigonometric identities',
    spec: ['P8.2', 'P8.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Splitting a fraction first' },
      { id: 'a-1', type: 'p', lines: ['$\\dfrac{5x + 1}{(x - 1)(x + 2)}$ has no standard integral as it stands',
        '>split into partial fractions (see the partial fractions lesson): $\\dfrac{2}{x - 1} + \\dfrac{3}{x + 2}$',
        '>each piece is a $\\dfrac{1}{ax + b}$ type: a logarithm'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Definite integral as a single log', lines: ['$\\displaystyle\\int_2^4 \\frac{5x + 1}{(x - 1)(x + 2)}\\,dx = \\Big[2\\ln|x - 1| + 3\\ln|x + 2|\\Big]_2^4$',
        '>$= (2\\ln 3 + 3\\ln 6) - (2\\ln 1 + 3\\ln 4)$',
        '>$= 2\\ln 3 + 3\\ln\\tfrac{3}{2} = \\ln 9 + \\ln\\tfrac{27}{8} = \\ln\\tfrac{243}{8}$'] },
      { id: 'a-2', type: 'p', lines: ['Watch the coefficient of $x$: $\\displaystyle\\int \\frac{6}{2x + 1}\\,dx = 3\\ln|2x + 1| + c$',
        'Repeated factor: $\\dfrac{A}{(x - 1)^2}$ integrates as a power, $-\\dfrac{A}{x - 1}$, not a log',
        'Improper fraction (top degree ≥ bottom degree): divide first, then split'] },

      { id: 'b-h', type: 'h', text: 'Using trig identities' },
      { id: 'b-1', type: 'p', lines: ['$\\sin^2 x$ and $\\cos^2 x$ have no direct integral: rewrite with the double angle formula',
        '>$\\cos^2 x = \\tfrac{1}{2}(1 + \\cos 2x)$, $\\sin^2 x = \\tfrac{1}{2}(1 - \\cos 2x)$',
        '>$\\displaystyle\\int_0^{\\pi/2} \\cos^2 x\\,dx = \\tfrac{1}{2}\\Big[x + \\tfrac{1}{2}\\sin 2x\\Big]_0^{\\pi/2} = \\dfrac{\\pi}{4}$',
        '$\\tan^2 x = \\sec^2 x - 1$',
        '>$\\displaystyle\\int_0^{\\pi/4} \\tan^2 x\\,dx = \\Big[\\tan x - x\\Big]_0^{\\pi/4} = 1 - \\dfrac{\\pi}{4}$',
        '$\\sin x\\cos x = \\tfrac{1}{2}\\sin 2x$',
        '>$\\displaystyle\\int_0^{\\pi/4} \\sin x\\cos x\\,dx = \\Big[-\\tfrac{1}{4}\\cos 2x\\Big]_0^{\\pi/4} = \\tfrac{1}{4}$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Combine logs at the end only if asked for a single log',
        'The modulus in $\\ln|x - 1|$ matters when the limits make the bracket negative',
        'Squares of trig functions: use an identity before integrating'] },
    ],
    questions: [
      { id: 'q1', marks: 6, tex: '(a) Express $\\dfrac{5x + 1}{(x - 1)(x + 2)}$ in partial fractions. (b) Hence show that $\\displaystyle\\int_2^4 \\frac{5x + 1}{(x - 1)(x + 2)}\\,dx = \\ln\\frac{243}{8}$.', scheme: '(a) M1 5x + 1 = A(x + 2) + B(x − 1). A1 A = 2, B = 3. (b) M1 2 ln|x − 1| + 3 ln|x + 2|. M1 limits substituted. M1 log laws. A1 ln(243/8).' },
      { id: 'q2', marks: 5, tex: 'Find the exact value of $\\displaystyle\\int_0^1 \\frac{3}{(x + 1)(2x + 1)}\\,dx$, giving your answer in the form $a\\ln b$.', scheme: 'M1 partial fractions 6/(2x + 1) − 3/(x + 1). A1 correct. M1 3 ln(2x + 1) − 3 ln(x + 1). M1 limits. A1 3 ln(3/2).' },
      { id: 'q3', marks: 4, tex: 'Using a suitable identity, find the exact value of $\\displaystyle\\int_0^{\\pi/2} \\cos^2 x\\,dx$.', scheme: 'M1 cos²x = ½(1 + cos 2x). A1 ½(x + ½ sin 2x). M1 limits. A1 π/4.' },
      { id: 'q4', marks: 3, tex: 'Find the exact value of $\\displaystyle\\int_0^{\\pi/4} \\tan^2 x\\,dx$.', scheme: 'M1 tan²x = sec²x − 1. A1 tan x − x. A1 1 − π/4.' },
      { id: 'q5', marks: 2, tex: 'Find $\\displaystyle\\int \\sin^2 x\\,dx$.', scheme: 'M1 ½(1 − cos 2x). A1 ½x − ¼ sin 2x + c.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
