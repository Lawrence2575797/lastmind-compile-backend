/* Lesson: Iteration (Edexcel GCSE Higher, A20). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'iteration',
    subject: 'maths',
    title: 'Iteration',
    spec: ['A20'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Equations you cannot solve exactly' },
      { id: 'a-1', type: 'p', lines: ['Some equations, like $x^3 + 2x - 5 = 0$, have no neat method at GCSE',
        '>we can still find the solution to any accuracy we like',
        '>>first <b>locate</b> it, then <b>home in</b> on it by iteration'] },

      { id: 'b-h', type: 'h', text: 'Locating a root: change of sign' },
      { id: 'b-1', type: 'p', lines: ['If $f(x) = x^3 + 2x - 5$ changes sign between two values, the graph crosses zero between them',
        '>$f(1) = 1 + 2 - 5 = -2$ (negative)',
        '>$f(2) = 8 + 4 - 5 = 7$ (positive)',
        '>>so there is a root between $x = 1$ and $x = 2$'] },
      { id: 'b-fig', type: 'fig', plot: {
        x: [-0.5, 2.5], y: [-6, 10], w: 440, h: 340, stepY: 2,
        curves: [{ fn: function (x) { return x * x * x + 2 * x - 5; }, color: G, label: 'y = x³ + 2x − 5', labelAt: 2.1, labelSide: 'left' }],
        dots: [{ at: [1, -2], color: B }, { at: [2, 7], color: B }, { at: [1.328, 0], color: M }],
      }, callouts: [
        { at: [1, -2], lines: ['$f(1) = -2$: below the axis'] },
        { at: [2, 7], lines: ['$f(2) = 7$: above the axis'] },
        { at: [1.33, 0], lines: ['So the curve crosses in between'] },
      ], alt: 'The curve y = x³ + 2x − 5, below the x-axis at x = 1 and above it at x = 2, crossing at about 1.33.' },

      { id: 'c-h', type: 'h', text: 'Homing in: an iterative formula' },
      { id: 'c-1', type: 'p', lines: ['Rearrange the equation into the form $x = g(x)$',
        '>$$\\begin{aligned} x^3 + 2x - 5 &= 0 \\\\ x^3 &= 5 - 2x \\\\ x &= \\sqrt[3]{5 - 2x} \\end{aligned}$$',
        'Turn it into a recipe that improves a guess:',
        '>$$x_{n+1} = \\sqrt[3]{5 - 2x_n}$$',
        '>>put a guess $x_0$ in, get a better $x_1$ out, and repeat'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Running it', lines: ['Start with $x_0 = 1$',
        '>$x_1 = \\sqrt[3]{5 - 2(1)} = 1.442\\dots$',
        '>$x_2 = \\sqrt[3]{5 - 2(1.442\\dots)} = 1.283\\dots$',
        '>$x_3 = 1.344\\dots$, $x_4 = 1.322\\dots$, $x_5 = 1.330\\dots$',
        '>>the values close in on $1.33$',
        'On a calculator: type $1$, press =, then type the formula using ANS, and keep pressing ='] },
      { id: 'c-2', type: 'p', lines: ['To show a value is correct to $2$ decimal places, show a sign change either side of the rounding boundaries',
        '>$f(1.325) = -0.024\\dots$ and $f(1.335) = 0.049\\dots$',
        '>>the root is between $1.325$ and $1.335$, so it is $1.33$ to $2$ d.p.'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Locate: a sign change of $f(x)$ between two values',
        'Rearrange $f(x) = 0$ into $x = g(x)$ (show each step)',
        'Iterate $x_{n+1} = g(x_n)$ from the given start',
        'Write each value to at least $4$ decimal places',
        'Confirm accuracy with a sign change at the rounding bounds'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Show that $x^3 - 4x - 1 = 0$ has a solution between $x = 2$ and $x = 3$.', scheme: 'M1 for f(2) = 8 − 8 − 1 = −1 and f(3) = 27 − 12 − 1 = 14. A1 for sign change so a root lies between 2 and 3.' },
      { id: 'q2', marks: 2, tex: 'Show that $x^3 - 4x - 1 = 0$ can be rearranged to give $x = \\sqrt[3]{4x + 1}$.', scheme: 'M1 for x³ = 4x + 1. A1 for taking cube roots, fully shown.' },
      { id: 'q3', marks: 3, tex: 'Using $x_{n+1} = \\sqrt[3]{4x_n + 1}$ with $x_0 = 2$, find $x_1$, $x_2$ and $x_3$ to $4$ decimal places.', scheme: 'Answer x₁ = 2.0801, x₂ = 2.1045, x₃ = 2.1118. M1 for one correct iteration. A1 for x₁ and x₂. A1 for x₃.' },
      { id: 'q4', marks: 2, tex: 'Hence state the solution to $2$ decimal places and explain how you could confirm it.', scheme: 'Answer 2.11 (the iterates converge to 2.1149…). B1 for 2.11. B1 for substituting 2.105 and 2.115 into f(x) = x³ − 4x − 1 and showing a sign change.' },
      { id: 'q5', marks: 3, tex: 'Show that $x^2 = 7 - \\dfrac{1}{x}$ can be rearranged to $x^3 - 7x + 1 = 0$, and use $x_{n+1} = \\sqrt{7 - \\dfrac{1}{x_n}}$ with $x_0 = 2.5$ to find $x_2$ to $3$ decimal places.', scheme: 'Answer x₂ = 2.571 (x₁ = 2.5690…, x₂ = 2.5711…). B1 for multiplying by x: x³ = 7x − 1, so x³ − 7x + 1 = 0. M1 for x₁ = √(7 − 1/2.5) = 2.5690. A1 for x₂ = 2.571.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
