/* Lesson: Integration by parts (Edexcel A level 9MA0, P8.5). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-by-parts',
    subject: 'maths-a',
    title: 'Integration by parts',
    spec: ['P8.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The product rule in reverse' },
      { id: 'a-1', type: 'p', lines: ['From $\\dfrac{d}{dx}(uv) = u\\dfrac{dv}{dx} + v\\dfrac{du}{dx}$, integrate both sides and rearrange'] },
      { id: 'a-eq', type: 'eq', tex: '\\int u\\frac{dv}{dx}\\,dx = uv - \\int v\\frac{du}{dx}\\,dx' },
      { id: 'a-2', type: 'p', lines: ['Use it for a product where one factor gets simpler when differentiated',
        '>let $u$ be the factor that simplifies (usually the power of $x$)',
        '>let $\\dfrac{dv}{dx}$ be the factor you can integrate',
        '>exception: with $\\ln x$, let $u = \\ln x$, since it differentiates to $\\dfrac{1}{x}$ and is hard to integrate'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'x e²ˣ', lines: ['$u = x$, $\\dfrac{dv}{dx} = e^{2x}$, so $\\dfrac{du}{dx} = 1$, $v = \\tfrac{1}{2}e^{2x}$',
        '>$\\displaystyle\\int xe^{2x}\\,dx = \\tfrac{1}{2}xe^{2x} - \\int \\tfrac{1}{2}e^{2x}\\,dx$',
        '>$= \\tfrac{1}{2}xe^{2x} - \\tfrac{1}{4}e^{2x} + c = \\tfrac{1}{4}(2x - 1)e^{2x} + c$'] },

      { id: 'b-h', type: 'h', text: 'Logarithms, definite integrals, repeating' },
      { id: 'b-1', type: 'p', lines: ['$\\displaystyle\\int_1^e \\ln x\\,dx$: write it as $\\displaystyle\\int 1 \\times \\ln x\\,dx$',
        '>$u = \\ln x$, $\\dfrac{dv}{dx} = 1$: $v = x$',
        '>$\\left[x\\ln x\\right]_1^e - \\displaystyle\\int_1^e 1\\,dx = e - (e - 1) = 1$'] },
      { id: 'b-2', type: 'p', lines: ['Definite integrals: $\\displaystyle\\int_a^b u\\frac{dv}{dx}\\,dx = \\Big[uv\\Big]_a^b - \\int_a^b v\\frac{du}{dx}\\,dx$',
        '>$\\displaystyle\\int_0^{\\pi/2} x\\cos x\\,dx = \\Big[x\\sin x\\Big]_0^{\\pi/2} - \\int_0^{\\pi/2}\\sin x\\,dx = \\dfrac{\\pi}{2} - 1$'] },
      { id: 'b-3', type: 'p', lines: ['$x^2$ needs two rounds: each round lowers the power by one',
        '>$\\displaystyle\\int x^2e^x\\,dx = x^2e^x - \\int 2xe^x\\,dx$',
        '>$= x^2e^x - 2(xe^x - e^x) + c = (x^2 - 2x + 2)e^x + c$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Choose $u$ so that $\\displaystyle\\int v\\frac{du}{dx}\\,dx$ is easier than the original',
        'Keep brackets round the second integral: the minus applies to all of it',
        'Check by differentiating your answer'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find $\\displaystyle\\int xe^{2x}\\,dx$.', scheme: 'M1 u = x, v = ½e^(2x). A1 ½xe^(2x) − ∫½e^(2x) dx. M1 integrates second term. A1 ½xe^(2x) − ¼e^(2x) + c.' },
      { id: 'q2', marks: 4, tex: 'Show that $\\displaystyle\\int_0^{\\pi/2} x\\cos x\\,dx = \\dfrac{\\pi}{2} - 1$.', scheme: 'M1 u = x, v = sin x. A1 [x sin x] − ∫sin x dx. M1 [x sin x + cos x] with limits. A1 (π/2 + 0) − (0 + 1) = π/2 − 1.' },
      { id: 'q3', marks: 4, tex: 'Find the exact value of $\\displaystyle\\int_1^2 x\\ln x\\,dx$.', scheme: 'M1 u = ln x, dv/dx = x, v = ½x². A1 ½x² ln x − ∫½x dx. M1 [½x² ln x − ¼x²] from 1 to 2. A1 2 ln 2 − 3/4.' },
      { id: 'q4', marks: 5, tex: 'Find $\\displaystyle\\int x^2e^x\\,dx$.', scheme: 'M1 first application: x²eˣ − ∫2xeˣ dx. M1 second application on ∫xeˣ dx. A1 xeˣ − eˣ. M1 combines with correct signs. A1 (x² − 2x + 2)eˣ + c.' },
      { id: 'q5', marks: 3, tex: 'Find $\\displaystyle\\int x\\sin 3x\\,dx$.', scheme: 'M1 u = x, v = −⅓cos 3x. A1 −⅓x cos 3x + ∫⅓cos 3x dx. A1 −⅓x cos 3x + (1/9) sin 3x + c.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
