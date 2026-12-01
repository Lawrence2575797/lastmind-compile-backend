/* Lesson: The quadratic formula (Edexcel GCSE Higher, A18). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'quadratic-formula',
    subject: 'maths',
    title: 'The quadratic formula',
    spec: ['A18'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The formula' },
      { id: 'a-1', type: 'p', lines: ['Every quadratic equation $ax^2 + bx + c = 0$ can be solved with',
        '>$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$',
        '>>it works even when factorising does not',
        '>>the $\\pm$ gives the two solutions'] },
      { id: 'a-2', type: 'p', lines: ['Where it comes from: completing the square on $ax^2 + bx + c = 0$ in general',
        '>divide by $a$: $x^2 + \\dfrac{b}{a}x + \\dfrac{c}{a} = 0$',
        '>complete the square: $\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2}{4a^2} - \\dfrac{c}{a} = \\dfrac{b^2 - 4ac}{4a^2}$',
        '>square root with $\\pm$, then subtract $\\dfrac{b}{2a}$: that is the formula'] },

      { id: 'b-h', type: 'h', text: 'Using it' },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'Step by step', lines: ['Solve $2x^2 - 3x - 7 = 0$, giving answers to $2$ decimal places',
        '>write down $a = 2$, $b = -3$, $c = -7$ first',
        '>>' + '$$\\begin{aligned} x &= \\frac{-(-3) \\pm \\sqrt{(-3)^2 - 4(2)(-7)}}{2(2)} \\\\ &= \\frac{3 \\pm \\sqrt{9 + 56}}{4} \\\\ &= \\frac{3 \\pm \\sqrt{65}}{4} \\end{aligned}$$',
        '>>$x = 2.77$ or $x = -1.27$',
        'Brackets round negative values stop sign mistakes: $(-3)^2 = 9$, not $-9$'] },
      { id: 'b-1', type: 'p', lines: ['Make sure the equation is $= 0$ first',
        '>$x^2 = 4x + 1$ becomes $x^2 - 4x - 1 = 0$, so $b = -4$, $c = -1$'] },
      { id: 'b-2', type: 'p', lines: ['If the question says “give your answer in surd form”, simplify the surd',
        '>$x^2 - 4x - 1 = 0$: $x = \\dfrac{4 \\pm \\sqrt{20}}{2} = \\dfrac{4 \\pm 2\\sqrt{5}}{2} = 2 \\pm \\sqrt{5}$'] },

      { id: 'c-h', type: 'h', text: 'The discriminant' },
      { id: 'c-1', type: 'p', lines: ['The part under the root, $b^2 - 4ac$, is the <b>discriminant</b>',
        '>it decides how many solutions there are'] },
      { id: 'c-fig', type: 'fig', plots: [
        { x: [-1, 5], y: [-3, 5], w: 210, h: 210, noTicks: true, curves: [{ fn: function (x) { return (x - 2) * (x - 2) - 2; }, color: G }], labels: [{ at: [2, 4.3], text: 'b² − 4ac > 0', color: G, pos: 'c' }] },
        { x: [-1, 5], y: [-3, 5], w: 210, h: 210, noTicks: true, curves: [{ fn: function (x) { return (x - 2) * (x - 2); }, color: B }], labels: [{ at: [2, 4.3], text: 'b² − 4ac = 0', color: B, pos: 'c' }] },
        { x: [-1, 5], y: [-3, 5], w: 210, h: 210, noTicks: true, curves: [{ fn: function (x) { return (x - 2) * (x - 2) + 1.5; }, color: M }], labels: [{ at: [2, 4.3], text: 'b² − 4ac < 0', color: M, pos: 'c' }] },
      ], alt: 'Three parabolas: one crossing the x-axis twice (discriminant positive), one touching it once (discriminant zero), one above it (discriminant negative).' },
      { id: 'c-2', type: 'p', lines: ['$b^2 - 4ac > 0$: two different solutions (the graph crosses the $x$-axis twice)',
        '$b^2 - 4ac = 0$: one repeated solution (it touches the axis)',
        '$b^2 - 4ac < 0$: no real solutions (a negative has no square root)'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Rearrange to $ax^2 + bx + c = 0$',
        'Write down $a$, $b$, $c$ with their signs',
        'Substitute with brackets; work out $b^2 - 4ac$ first',
        'Round only at the end, to the accuracy asked'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Solve $x^2 + 5x + 2 = 0$. Give your answers to $2$ decimal places.', scheme: 'Answer x = −0.44 or −4.56. M1 for substitution into the formula with a = 1, b = 5, c = 2. M1 for (−5 ± √17)/2. A1 for −0.44 and −4.56.' },
      { id: 'q2', marks: 3, tex: 'Solve $3x^2 - 2x - 4 = 0$. Give your answers to $3$ significant figures.', scheme: 'Answer x = 1.54 or −0.869. M1 for correct substitution. M1 for (2 ± √52)/6. A1 for 1.54 and −0.869.' },
      { id: 'q3', marks: 3, tex: 'Solve $x^2 - 6x + 4 = 0$, giving your answers in the form $a \\pm \\sqrt{b}$.', scheme: 'Answer 3 ± √5. M1 for (6 ± √20)/2. M1 for √20 = 2√5. A1 for 3 ± √5.' },
      { id: 'q4', marks: 4, tex: 'Solve $\\dfrac{2}{x} + \\dfrac{3}{x + 1} = 1$. Give your answers to $2$ decimal places.', scheme: 'Answer x = 4.45 or x = −0.45 (from 2 ± √6). M1 for 2(x + 1) + 3x = x(x + 1). M1 for x² − 4x − 2 = 0. M1 for (4 ± √24)/2 or 2 ± √6. A1 for 4.45 and −0.45.' },
      { id: 'q5', marks: 2, tex: 'Use the discriminant to show that $2x^2 + 3x + 5 = 0$ has no real solutions.', scheme: 'M1 for b² − 4ac = 9 − 40. A1 for −31 < 0 so no real solutions.' },
      { id: 'q6', marks: 3, tex: 'The equation $x^2 + kx + 9 = 0$ has exactly one solution. Find the possible values of $k$.', scheme: 'Answer k = 6 or −6. M1 for k² − 36 = 0. A1 for k = 6. A1 for k = −6.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
