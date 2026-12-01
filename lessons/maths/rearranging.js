/* Lesson: Rearranging formulae (Edexcel GCSE Higher, A5). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'rearranging',
    subject: 'maths',
    title: 'Rearranging formulae',
    spec: ['A5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Changing the subject' },
      { id: 'a-1', type: 'p', lines: ['The <b>subject</b> of a formula is the letter on its own on one side',
        '>in $v = u + at$, the subject is $v$',
        'Making another letter the subject uses exactly the same moves as solving an equation',
        '>do the same to both sides, undoing operations in reverse order'] },
      { id: 'a-2', type: 'p', lines: ['Make $t$ the subject of $v = u + at$',
        '>$$\\begin{aligned} v &= u + at \\\\ v - u &= at \\quad (-u) \\\\ \\frac{v - u}{a} &= t \\quad (\\div a) \\end{aligned}$$',
        '>>so $t = \\dfrac{v - u}{a}$'] },

      { id: 'b-h', type: 'h', text: 'Powers and roots' },
      { id: 'b-1', type: 'p', lines: ['Squaring undoes a square root, and a square root undoes squaring',
        '>make $r$ the subject of $A = \\pi r^2$',
        '>>' + '$$\\begin{aligned} \\frac{A}{\\pi} &= r^2 \\\\ r &= \\sqrt{\\frac{A}{\\pi}} \\end{aligned}$$',
        '>>a length is positive, so only the positive root is needed here'] },
      { id: 'b-2', type: 'p', lines: ['Make $x$ the subject of $y = \\sqrt{x + 4}$',
        '>$$\\begin{aligned} y^2 &= x + 4 \\\\ x &= y^2 - 4 \\end{aligned}$$'] },

      { id: 'c-h', type: 'h', text: 'When the subject appears twice' },
      { id: 'c-1', type: 'p', lines: ['Collect every term containing the subject on one side',
        '>then <b>factorise</b> it out, and divide by the bracket'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Factorising the subject out', lines: ['Make $x$ the subject of $ax + b = cx + d$',
        '>$$\\begin{aligned} ax - cx &= d - b \\\\ x(a - c) &= d - b \\\\ x &= \\frac{d - b}{a - c} \\end{aligned}$$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'With a fraction', lines: ['Make $x$ the subject of $y = \\dfrac{x + 3}{x - 2}$',
        '>multiply up by the denominator first',
        '>>' + '$$\\begin{aligned} y(x - 2) &= x + 3 \\\\ xy - 2y &= x + 3 \\\\ xy - x &= 2y + 3 \\\\ x(y - 1) &= 2y + 3 \\\\ x &= \\frac{2y + 3}{y - 1} \\end{aligned}$$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Clear fractions by multiplying up',
        'Expand brackets',
        'Collect subject terms on one side, the rest on the other',
        'Factorise out the subject, then divide',
        'Undo a square with a square root (and the reverse)'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Make $h$ the subject of $V = \\dfrac{1}{3}\\pi r^2 h$.', scheme: 'Answer h = 3V/(πr²). M1 for 3V = πr²h. A1 for h = 3V/(πr²).' },
      { id: 'q2', marks: 2, tex: 'Make $u$ the subject of $v^2 = u^2 + 2as$.', scheme: 'Answer u = √(v² − 2as). M1 for u² = v² − 2as. A1 for u = ±√(v² − 2as) (± accepted).' },
      { id: 'q3', marks: 3, tex: 'Make $x$ the subject of $3x + a = bx - 5$.', scheme: 'Answer x = (−5 − a)/(3 − b) or (a + 5)/(b − 3). M1 for collecting x terms: 3x − bx = −5 − a. M1 for factorising x(3 − b). A1 for correct answer.' },
      { id: 'q4', marks: 4, tex: 'Make $p$ the subject of $\\dfrac{p + 2q}{p - q} = 4$.', scheme: 'Answer p = 2q. M1 for p + 2q = 4(p − q). M1 for p + 2q = 4p − 4q. M1 for 6q = 3p. A1 for p = 2q.' },
      { id: 'q5', marks: 3, tex: 'Make $m$ the subject of $T = 2\\pi\\sqrt{\\dfrac{m}{k}}$.', scheme: 'Answer m = kT²/(4π²). M1 for T/(2π) = √(m/k). M1 for squaring: T²/(4π²) = m/k. A1 for m = kT²/(4π²).' },
      { id: 'q6', marks: 4, tex: 'Make $y$ the subject of $x = \\dfrac{2y - 1}{y + 3}$.', scheme: 'Answer y = (3x + 1)/(2 − x). M1 for x(y + 3) = 2y − 1. M1 for xy − 2y = −1 − 3x. M1 for y(x − 2) = −1 − 3x. A1 for y = (3x + 1)/(2 − x) or equivalent.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
