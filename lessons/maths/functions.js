/* Lesson: Functions: composite and inverse (Edexcel GCSE Higher, A7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'functions',
    subject: 'maths',
    title: 'Functions: composite and inverse',
    spec: ['A7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Function notation' },
      { id: 'a-1', type: 'p', lines: ['A function takes an input and gives an output by a fixed rule',
        '>$f(x) = 3x - 2$ means: the function $f$ takes $x$, multiplies by $3$, subtracts $2$',
        '>>$f(4) = 3(4) - 2 = 10$',
        '>>$f(-1) = -5$',
        '>you can put in an expression too: $f(2a) = 6a - 2$'] },
      { id: 'a-2', type: 'p', lines: ['Solving with a function: if $f(x) = 13$',
        '>$$3x - 2 = 13 \\Rightarrow x = 5$$'] },

      { id: 'b-h', type: 'h', text: 'Composite functions' },
      { id: 'b-1', type: 'p', lines: ['$fg(x)$ means do $g$ first, then put the result into $f$',
        '>it reads right to left: the function next to $x$ acts first',
        '>>$fg(x) = f(g(x))$'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 140, view: [0, 13, 0, 3],
        items: [
          { t: 'text', at: [0.7, 1.5], text: 'x', big: true },
          { t: 'seg', a: [1.2, 1.5], b: [2.6, 1.5], color: M, arrow: true },
          { t: 'rect', x0: 2.7, y0: 0.7, x1: 5.3, y1: 2.3, fill: 'navySoft', color: B, label: 'g', round: 8 },
          { t: 'seg', a: [5.4, 1.5], b: [7.2, 1.5], color: M, arrow: true }, { t: 'text', at: [6.3, 2.2], text: 'g(x)', color: B },
          { t: 'rect', x0: 7.3, y0: 0.7, x1: 9.9, y1: 2.3, fill: 'greenSoft', color: G, label: 'f', round: 8 },
          { t: 'seg', a: [10, 1.5], b: [11.4, 1.5], color: M, arrow: true }, { t: 'text', at: [12.2, 1.5], text: 'fg(x)', color: G },
        ] },
        alt: 'x goes into machine g, giving g(x), which goes into machine f, giving fg(x).' },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'Working it out', lines: ['$f(x) = 3x - 2$ and $g(x) = x^2 + 1$',
        '>$fg(2)$: $g(2) = 5$, then $f(5) = 13$',
        '>$gf(2)$: $f(2) = 4$, then $g(4) = 17$',
        '>>order matters: $fg(x) \\neq gf(x)$ in general',
        '>$fg(x) = f(x^2 + 1) = 3(x^2 + 1) - 2 = 3x^2 + 1$',
        '>$gf(x) = g(3x - 2) = (3x - 2)^2 + 1 = 9x^2 - 12x + 5$'] },

      { id: 'c-h', type: 'h', text: 'Inverse functions' },
      { id: 'c-1', type: 'p', lines: ['The <b>inverse</b> $f^{-1}$ undoes $f$',
        '>if $f(4) = 10$, then $f^{-1}(10) = 4$',
        'To find it: write $y = f(x)$, make $x$ the subject, then swap the letters'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Finding an inverse', lines: ['Find $f^{-1}(x)$ when $f(x) = \\dfrac{2x + 1}{5}$',
        '>$$\\begin{aligned} y &= \\frac{2x + 1}{5} \\\\ 5y &= 2x + 1 \\\\ x &= \\frac{5y - 1}{2} \\end{aligned}$$',
        '>>$f^{-1}(x) = \\dfrac{5x - 1}{2}$',
        'Check: $f(2) = 1$ and $f^{-1}(1) = 2$ ✓'] },
      { id: 'c-2', type: 'p', lines: ['$f^{-1}(x)$ is <b>not</b> $\\dfrac{1}{f(x)}$',
        '>the $-1$ here means “the inverse function”, not a reciprocal',
        '>$ff^{-1}(x) = x$: doing a function then its inverse gets you back where you started'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['$f(a)$: replace every $x$ with $a$',
        '$fg(x)$: $g$ first, then $f$',
        'Inverse: $y = f(x)$, make $x$ the subject, swap $x$ and $y$',
        'Check an inverse by putting a number through both'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: '$f(x) = 5 - 2x$. Find $f(-3)$, and solve $f(x) = 11$.', scheme: 'Answer f(−3) = 11; x = −3. B1 for 11. B1 for x = −3.' },
      { id: 'q2', marks: 2, tex: '$f(x) = x^2 - 4$ and $g(x) = 2x + 1$. Find $fg(3)$.', scheme: 'Answer 45. M1 for g(3) = 7. A1 for f(7) = 45.' },
      { id: 'q3', marks: 2, tex: 'With the same functions, find $gf(x)$ in its simplest form.', scheme: 'Answer 2x² − 7. M1 for 2(x² − 4) + 1. A1 for 2x² − 7.' },
      { id: 'q4', marks: 2, tex: '$h(x) = \\dfrac{x - 3}{4}$. Find $h^{-1}(x)$.', scheme: 'Answer 4x + 3. M1 for y = (x − 3)/4 and 4y = x − 3. A1 for h⁻¹(x) = 4x + 3.' },
      { id: 'q5', marks: 3, tex: '$f(x) = \\dfrac{3}{x + 2}$. Find $f^{-1}(x)$.', scheme: 'Answer (3 − 2x)/x or 3/x − 2. M1 for y(x + 2) = 3. M1 for x = 3/y − 2. A1 for f⁻¹(x) = 3/x − 2.' },
      { id: 'q6', marks: 4, tex: '$f(x) = 2x - 5$ and $g(x) = x^2$. Solve $fg(x) = gf(x)$.', scheme: 'Answer x = 5 ± √10 (8.16 or 1.84). M1 for fg(x) = 2x² − 5 and gf(x) = (2x − 5)² = 4x² − 20x + 25. M1 for 2x² − 20x + 30 = 0, i.e. x² − 10x + 15 = 0. M1 for the formula or completing the square. A1 for 5 ± √10.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
