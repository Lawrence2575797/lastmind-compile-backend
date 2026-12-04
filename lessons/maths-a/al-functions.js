/* Lesson: Functions: domain, range, composite and inverse (Edexcel A level 9MA0, P2.8, P2.11). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'al-functions',
    subject: 'maths-a',
    title: 'Functions: domain, range, composite and inverse',
    spec: ['P2.8', 'P2.11'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Functions, domain and range' },
      { id: 'a-1', type: 'p', lines: ['A <b>function</b> takes each input to exactly <b>one</b> output',
        '>a mapping that sends one input to two outputs (like $x \\mapsto \\pm\\sqrt{x}$) is not a function',
        'The <b>domain</b> is the set of inputs allowed; the <b>range</b> is the set of outputs it actually gives',
        '>notation: $f(x) = x^2 + 1,\\ x \\in \\mathbb{R}$; range $f(x) \\geq 1$',
        '>the range uses $f(x)$ (or $y$), the domain uses $x$'] },
      { id: 'a-2', type: 'p', lines: ['Inputs to exclude',
        '>division by zero: $\\dfrac{1}{x - 2}$ needs $x \\neq 2$',
        '>square roots of negatives: $\\sqrt{x - 3}$ needs $x \\geq 3$',
        '>logs of non-positive numbers: $\\ln(x + 1)$ needs $x > -1$',
        'To find a range, sketch the graph over the domain and read off the $y$-values it reaches'] },
      { id: 'a-3', type: 'p', lines: ['<b>One-to-one</b>: each output comes from only one input; <b>many-to-one</b>: some outputs come from several inputs',
        '>$x^2$ on $\\mathbb{R}$ is many-to-one ($2$ and $-2$ both give $4$); on $x \\geq 0$ it is one-to-one'] },

      { id: 'b-h', type: 'h', text: 'Composite functions' },
      { id: 'b-1', type: 'p', lines: ['$fg(x)$ means $f(g(x))$: apply $g$ <b>first</b>, then $f$ (the one nearest $x$ acts first)',
        '>$f(x) = x^2$, $g(x) = x + 3$: $fg(x) = (x + 3)^2$ but $gf(x) = x^2 + 3$; order matters',
        '>$fg$ exists only where the outputs of $g$ are in the domain of $f$'] },

      { id: 'c-h', type: 'h', text: 'Inverse functions' },
      { id: 'c-1', type: 'p', lines: ['$f^{-1}$ undoes $f$: $f^{-1}(f(x)) = x$',
        '>only a <b>one-to-one</b> function has an inverse (otherwise an output would have to go back to two inputs)',
        '>domain of $f^{-1}$ = range of $f$; range of $f^{-1}$ = domain of $f$',
        'To find it: write $y = f(x)$, make $x$ the subject, then swap $x$ and $y$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'f(x) = (3x + 1)/(x − 2), x > 2', lines: ['$y(x - 2) = 3x + 1$, so $xy - 2y = 3x + 1$',
        '>$xy - 3x = 2y + 1$, $x(y - 3) = 2y + 1$, $x = \\dfrac{2y + 1}{y - 3}$',
        '>$f^{-1}(x) = \\dfrac{2x + 1}{x - 3}$',
        'Range of $f$ for $x > 2$: $f(x) = 3 + \\dfrac{7}{x - 2} > 3$, so the domain of $f^{-1}$ is $x > 3$'] },
      { id: 'c-2', type: 'p', lines: ['The graph of $y = f^{-1}(x)$ is the reflection of $y = f(x)$ in the line $y = x$',
        '>because swapping $x$ and $y$ swaps the coordinates of every point'] },
      { id: 'c-fig', type: 'fig', plot: { x: [-1, 6], y: [-1, 6], w: 340, h: 320, curves: [{ fn: function (x) { return x; }, color: M, dash: true }, { fn: function (x) { return x < 0 ? NaN : 0.25 * x * x + 1; }, color: G }, { fn: function (x) { return x < 1 ? NaN : 2 * Math.sqrt(x - 1); }, color: 'navy' }], labels: [{ at: [3.2, 5.2], text: 'y = f(x)', color: G, pos: 'w' }, { at: [5.2, 3.6], text: 'y = f⁻¹(x)', color: 'navy', pos: 'e' }, { at: [5.3, 5.6], text: 'y = x', color: M, pos: 'w' }] }, alt: 'y = f(x) = x²/4 + 1 for x ≥ 0 and its inverse y = 2√(x − 1), which is its reflection in the dashed line y = x.' },

      { id: 'd-h', type: 'h', text: 'Functions in modelling' },
      { id: 'd-1', type: 'p', lines: ['A model’s domain must make sense in context: time $t \\geq 0$, a number of items is a whole number',
        '>the range shows what the model predicts; a value outside it (a negative height) shows where the model breaks down'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$fg$: $g$ first',
        'Inverse: domain and range swap',
        'State the range with $f(x)$, the domain with $x$'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: '$f(x) = 2x - 5$ and $g(x) = x^2 + 1$, both for $x \\in \\mathbb{R}$. (a) Find $fg(x)$. (b) Solve $gf(x) = 10$.', scheme: '(a) B1 fg(x) = 2x² − 3. (b) M1 (2x − 5)² + 1 = 10. A1 x = 4 or x = 1 (from 2x − 5 = ±3).' },
      { id: 'q2', marks: 4, tex: '$h(x) = \\dfrac{2x + 3}{x - 1}$, $x > 1$. (a) Find $h^{-1}(x)$. (b) State the domain of $h^{-1}$.', scheme: '(a) M1 y(x − 1) = 2x + 3 rearranged. M1 x(y − 2) = y + 3. A1 h⁻¹(x) = (x + 3)/(x − 2). (b) B1 x > 2 (range of h, since h(x) = 2 + 5/(x − 1) > 2).' },
      { id: 'q3', marks: 3, tex: '$f(x) = x^2 - 6x + 10$, $x \\geq 3$. Find the range of $f$, and explain why $f^{-1}$ exists.', scheme: 'M1 complete the square: (x − 3)² + 1. A1 range f(x) ≥ 1. B1 on x ≥ 3, f is one-to-one (increasing from its vertex), so it has an inverse.' },
      { id: 'q4', marks: 3, tex: 'For $f(x) = x^2 - 6x + 10$, $x \\geq 3$, find $f^{-1}(x)$ and state its domain.', scheme: 'M1 y = (x − 3)² + 1 rearranged: x = 3 ± √(y − 1). A1 f⁻¹(x) = 3 + √(x − 1) (positive root, since x ≥ 3). B1 domain x ≥ 1.' },
      { id: 'q5', marks: 4, tex: '$f(x) = e^x$, $x \\in \\mathbb{R}$, and $g(x) = \\ln(2x - 1)$, $x > \\tfrac{1}{2}$. (a) Find $fg(x)$ in its simplest form. (b) Solve $fg(x) = 7$.', scheme: '(a) M1 e^(ln(2x − 1)). A1 2x − 1. (b) M1 2x − 1 = 7. A1 x = 4.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
