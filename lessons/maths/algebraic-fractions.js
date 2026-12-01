/* Lesson: Algebraic fractions (Edexcel GCSE Higher, A4, A6). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'algebraic-fractions',
    subject: 'maths',
    title: 'Algebraic fractions',
    spec: ['A4', 'A6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Same rules as number fractions' },
      { id: 'a-1', type: 'p', lines: ['An algebraic fraction follows exactly the rules of number fractions',
        '>simplify by cancelling common <b>factors</b>',
        '>add by finding a common denominator',
        '>multiply tops and bottoms; divide by multiplying by the reciprocal'] },

      { id: 'b-h', type: 'h', text: 'Simplifying' },
      { id: 'b-1', type: 'p', lines: ['You can only cancel something that multiplies the whole top and the whole bottom',
        '>so <b>factorise first</b>',
        '>$$\\frac{x^2 - 9}{x^2 + 5x + 6} = \\frac{(x + 3)(x - 3)}{(x + 3)(x + 2)} = \\frac{x - 3}{x + 2}$$',
        '>>you cannot cancel the $x^2$s or the $x$s: they are terms, not factors'] },
      { id: 'b-2', type: 'p', lines: ['A useful trick: $b - a = -(a - b)$',
        '>$$\\frac{4 - x}{x^2 - 16} = \\frac{-(x - 4)}{(x + 4)(x - 4)} = \\frac{-1}{x + 4}$$'] },

      { id: 'c-h', type: 'h', text: 'Adding and subtracting' },
      { id: 'c-1', type: 'p', lines: ['Write both over a common denominator, then combine the numerators',
        '>$$\\begin{aligned} \\frac{3}{x + 2} + \\frac{2}{x - 1} &= \\frac{3(x - 1) + 2(x + 2)}{(x + 2)(x - 1)} \\\\ &= \\frac{3x - 3 + 2x + 4}{(x + 2)(x - 1)} \\\\ &= \\frac{5x + 1}{(x + 2)(x - 1)} \\end{aligned}$$'] },
      { id: 'c-2', type: 'p', lines: ['Subtracting: put the second numerator in a bracket',
        '>$$\\frac{x}{3} - \\frac{x - 4}{2} = \\frac{2x - 3(x - 4)}{6} = \\frac{-x + 12}{6}$$',
        '>>$-3 \\times -4 = +12$'] },

      { id: 'd-h', type: 'h', text: 'Multiplying and dividing' },
      { id: 'd-1', type: 'p', lines: ['Factorise everything, then cancel, then multiply',
        '>$$\\frac{x^2 - 4}{3x} \\times \\frac{6x^2}{x + 2} = \\frac{(x + 2)(x - 2)}{3x} \\times \\frac{6x^2}{x + 2} = 2x(x - 2)$$'] },
      { id: 'd-2', type: 'p', lines: ['Dividing: flip the second fraction, then multiply',
        '>$$\\frac{x + 1}{4} \\div \\frac{x^2 - 1}{8} = \\frac{x + 1}{4} \\times \\frac{8}{(x + 1)(x - 1)} = \\frac{2}{x - 1}$$'] },

      { id: 'e-h', type: 'h', text: 'Equations with algebraic fractions' },
      { id: 'e-ex1', type: 'box', kind: 'example', title: 'Leading to a quadratic', lines: ['Solve $\\dfrac{4}{x + 1} + \\dfrac{3}{x} = 2$',
        '>multiply every term by $x(x + 1)$',
        '>>' + '$$\\begin{aligned} 4x + 3(x + 1) &= 2x(x + 1) \\\\ 7x + 3 &= 2x^2 + 2x \\\\ 0 &= 2x^2 - 5x - 3 \\\\ 0 &= (2x + 1)(x - 3) \\end{aligned}$$',
        '>>$x = -\\tfrac{1}{2}$ or $x = 3$',
        'Check neither answer makes a denominator zero'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Factorise every numerator and denominator first',
        'Cancel only factors, never terms',
        'Add/subtract: common denominator, brackets round numerators',
        'Equations: multiply every term by the common denominator'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Simplify fully $\\dfrac{x^2 + x - 12}{x^2 - 16}$.', scheme: 'Answer (x − 3)/(x − 4). M1 for (x + 4)(x − 3). M1 for (x + 4)(x − 4). A1 for (x − 3)/(x − 4).' },
      { id: 'q2', marks: 3, tex: 'Simplify fully $\\dfrac{2x^2 - 7x - 15}{4x^2 - 9}$.', scheme: 'Answer (x − 5)/(2x − 3). M1 for (2x + 3)(x − 5). M1 for (2x + 3)(2x − 3). A1 for (x − 5)/(2x − 3).' },
      { id: 'q3', marks: 3, tex: 'Write $\\dfrac{2}{x - 3} - \\dfrac{1}{x + 2}$ as a single fraction in its simplest form.', scheme: 'Answer (x + 7)/((x − 3)(x + 2)). M1 for common denominator (x − 3)(x + 2). M1 for 2(x + 2) − (x − 3). A1 for (x + 7)/((x − 3)(x + 2)).' },
      { id: 'q4', marks: 3, tex: 'Simplify $\\dfrac{x^2 - 25}{2x + 6} \\div \\dfrac{x + 5}{x + 3}$.', scheme: 'Answer (x − 5)/2. M1 for flipping the second fraction. M1 for factorising (x + 5)(x − 5) and 2(x + 3). A1 for (x − 5)/2.' },
      { id: 'q5', marks: 4, tex: 'Solve $\\dfrac{3}{x - 2} - \\dfrac{2}{x + 1} = 1$.', scheme: 'Answer x = 1 ± √10 (x = 4.16 or −2.16 to 3 s.f.). M1 for 3(x + 1) − 2(x − 2) = (x − 2)(x + 1). M1 for x + 7 = x² − x − 2. M1 for x² − 2x − 9 = 0 with a correct method (formula or completing the square). A1 for 1 ± √10.' },
      { id: 'q6', marks: 3, tex: 'Show that $\\dfrac{1}{n} - \\dfrac{1}{n + 1} = \\dfrac{1}{n(n + 1)}$.', scheme: 'M1 for common denominator n(n + 1). M1 for numerator (n + 1) − n. A1 for 1/(n(n + 1)) fully shown.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
