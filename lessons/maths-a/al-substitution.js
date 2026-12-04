/* Lesson: Integration by substitution (Edexcel A level 9MA0, P8.5). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-substitution',
    subject: 'maths-a',
    title: 'Integration by substitution',
    spec: ['P8.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The chain rule in reverse' },
      { id: 'a-1', type: 'p', lines: ['A substitution $u = g(x)$ replaces an awkward integral in $x$ by a simpler one in $u$',
        '>everything must change: the function, the $dx$, and (for definite integrals) the limits',
        '>$\\dfrac{du}{dx} = g\'(x)$ gives $dx = \\dfrac{du}{g\'(x)}$',
        'Good choices: the inside of a bracket or a root, or a function whose derivative also appears'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Indefinite', lines: ['$\\displaystyle\\int x(x^2 + 1)^3\\,dx$ with $u = x^2 + 1$',
        '>$\\dfrac{du}{dx} = 2x$, so $x\\,dx = \\tfrac{1}{2}du$',
        '>$\\displaystyle\\int \\tfrac{1}{2}u^3\\,du = \\tfrac{1}{8}u^4 + c = \\tfrac{1}{8}(x^2 + 1)^4 + c$',
        '>answer back in $x$'] },

      { id: 'b-h', type: 'h', text: 'Definite integrals: change the limits' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'A root in the integrand', lines: ['$\\displaystyle\\int_1^2 x\\sqrt{x - 1}\\,dx$ with $u = x - 1$',
        '>$x = u + 1$, $dx = du$; limits: $x = 1 \\to u = 0$, $x = 2 \\to u = 1$',
        '>$\\displaystyle\\int_0^1 (u + 1)u^{1/2}\\,du = \\int_0^1 \\left(u^{3/2} + u^{1/2}\\right)du$',
        '>$= \\left[\\tfrac{2}{5}u^{5/2} + \\tfrac{2}{3}u^{3/2}\\right]_0^1 = \\tfrac{2}{5} + \\tfrac{2}{3} = \\tfrac{16}{15}$',
        '>no need to go back to $x$: the limits are already in $u$'] },
      { id: 'b-1', type: 'p', lines: ['A root substitution, $u = \\sqrt{x + 3}$',
        '>$x = u^2 - 3$, $dx = 2u\\,du$',
        '>$\\displaystyle\\int_1^6 \\frac{x}{\\sqrt{x + 3}}\\,dx = \\int_2^3 \\frac{u^2 - 3}{u} \\cdot 2u\\,du = 2\\int_2^3 (u^2 - 3)\\,du = \\tfrac{20}{3}$'] },

      { id: 'c-h', type: 'h', text: 'Trig and exponential substitutions' },
      { id: 'c-1', type: 'p', lines: ['$\\displaystyle\\int_0^{\\pi/2} \\sin x\\cos^3 x\\,dx$: let $u = \\cos x$, $du = -\\sin x\\,dx$',
        '>limits $1$ to $0$: $\\displaystyle\\int_1^0 -u^3\\,du = \\int_0^1 u^3\\,du = \\tfrac{1}{4}$',
        '$\\displaystyle\\int_0^{\\ln 3} \\frac{e^x}{1 + e^x}\\,dx$: let $u = 1 + e^x$; limits $2$ to $4$',
        '>$\\displaystyle\\int_2^4 \\frac{1}{u}\\,du = \\ln 4 - \\ln 2 = \\ln 2$',
        'Many of these are also “spot the derivative”: with practice you can write the answer and check by differentiating'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Replace $dx$ properly; it is never just $du$ unless $\\dfrac{du}{dx} = 1$',
        'Change the limits, or change back to $x$, not both',
        'The question usually gives the substitution: use it'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Use the substitution $u = x^2 + 1$ to find $\\displaystyle\\int x(x^2 + 1)^3\\,dx$.', scheme: 'M1 x dx = ½ du. A1 ∫½u³ du = ⅛u⁴. A1 ⅛(x² + 1)⁴ + c.' },
      { id: 'q2', marks: 5, tex: 'Use the substitution $u = x - 1$ to show that $\\displaystyle\\int_1^2 x\\sqrt{x - 1}\\,dx = \\tfrac{16}{15}$.', scheme: 'B1 x = u + 1, dx = du, limits 0 and 1. M1 (u + 1)u^(1/2) = u^(3/2) + u^(1/2). M1 integrates. A1 [⅖u^(5/2) + ⅔u^(3/2)]. A1 16/15.' },
      { id: 'q3', marks: 5, tex: 'Use the substitution $u = \\sqrt{x + 3}$ to find the exact value of $\\displaystyle\\int_1^6 \\frac{x}{\\sqrt{x + 3}}\\,dx$.', scheme: 'B1 x = u² − 3, dx = 2u du. B1 limits 2 and 3. M1 2∫(u² − 3) du. A1 2[u³/3 − 3u]. A1 20/3.' },
      { id: 'q4', marks: 4, tex: 'Use the substitution $u = \\cos x$ to evaluate $\\displaystyle\\int_0^{\\pi/2} \\sin x\\cos^3 x\\,dx$.', scheme: 'M1 du = −sin x dx. B1 limits 1 and 0. M1 ∫u³ du from 0 to 1. A1 1/4.' },
      { id: 'q5', marks: 3, tex: 'Find the exact value of $\\displaystyle\\int_0^{\\ln 3} \\frac{e^x}{1 + e^x}\\,dx$.', scheme: 'M1 ln(1 + eˣ) or u = 1 + eˣ. M1 ln 4 − ln 2. A1 ln 2.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
