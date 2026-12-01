/* Lesson: Algebraic proof (Edexcel GCSE Higher, A6). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'proof',
    subject: 'maths',
    title: 'Algebraic proof',
    spec: ['A6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Examples are not proof' },
      { id: 'a-1', type: 'p', lines: ['“The sum of two odd numbers is even”',
        '>$3 + 5 = 8$, $7 + 11 = 18$… checking examples shows it is <b>likely</b>',
        '>>but a proof shows it is true for <b>every</b> case, using algebra'] },
      { id: 'a-2', type: 'p', lines: ['To disprove a statement, one counter-example is enough',
        '>“All prime numbers are odd”: $2$ is prime and even, so the statement is false'] },

      { id: 'b-h', type: 'h', text: 'Writing numbers in algebra' },
      { id: 'b-1', type: 'p', lines: ['Let $n$ be any integer',
        '>an even number: $2n$ (a multiple of $2$)',
        '>an odd number: $2n + 1$ (one more than an even number)',
        '>consecutive integers: $n$, $n + 1$, $n + 2$',
        '>two <b>different</b> odd numbers: $2n + 1$ and $2m + 1$',
        '>>using $2n + 1$ and $2n + 3$ only covers consecutive odd numbers'] },
      { id: 'b-2', type: 'p', lines: ['To show something is a multiple of $k$: write it as $k \\times (\\text{an integer})$',
        '>$6n + 9 = 3(2n + 3)$, and $2n + 3$ is an integer, so it is a multiple of $3$'] },

      { id: 'c-h', type: 'h', text: 'Worked proofs' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Two odd numbers', lines: ['Prove that the sum of any two odd numbers is even',
        '>let the odd numbers be $2n + 1$ and $2m + 1$, where $n$ and $m$ are integers',
        '>>$$(2n + 1) + (2m + 1) = 2n + 2m + 2 = 2(n + m + 1)$$',
        '>>$n + m + 1$ is an integer, so the sum is a multiple of $2$: it is even'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Consecutive squares', lines: ['Prove that the difference between the squares of two consecutive integers is always odd',
        '>let the integers be $n$ and $n + 1$',
        '>>' + '$$\\begin{aligned} (n + 1)^2 - n^2 &= n^2 + 2n + 1 - n^2 \\\\ &= 2n + 1 \\end{aligned}$$',
        '>>$2n$ is even, so $2n + 1$ is odd'] },
      { id: 'c-ex3', type: 'box', kind: 'example', title: 'An identity', lines: ['Show that $(n + 3)^2 - (n - 3)^2 = 12n$',
        '>expand the left-hand side only, and simplify until it matches',
        '>>' + '$$\\begin{aligned} (n + 3)^2 - (n - 3)^2 &= (n^2 + 6n + 9) - (n^2 - 6n + 9) \\\\ &= 12n \\end{aligned}$$',
        'The sign $\\equiv$ means “identically equal”: true for every value of $n$'] },
      { id: 'c-1', type: 'p', lines: ['Finish with a sentence that answers the question',
        '>“so it is always even”, “so it is a multiple of $4$”',
        '>>a proof without the conclusion loses the last mark'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Define your integers ($n$, $2n$, $2n + 1$, …)',
        'Write the expression and simplify it',
        'Factorise to show the required form, e.g. $2(\\dots)$ or $4(\\dots)$',
        'State that the bracket is an integer, and conclude'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Prove that the product of two odd numbers is always odd.', scheme: 'M1 for (2n + 1)(2m + 1). M1 for 4nm + 2n + 2m + 1 = 2(2nm + n + m) + 1. A1 for conclusion: one more than a multiple of 2, so odd.' },
      { id: 'q2', marks: 3, tex: 'Prove that the sum of any three consecutive integers is a multiple of $3$.', scheme: 'M1 for n + (n + 1) + (n + 2). M1 for 3n + 3 = 3(n + 1). A1 for conclusion with n + 1 an integer.' },
      { id: 'q3', marks: 3, tex: 'Prove that $(2n + 3)^2 - (2n - 1)^2$ is always a multiple of $8$.', scheme: 'M1 for expanding both: 4n² + 12n + 9 − (4n² − 4n + 1). M1 for 16n + 8 = 8(2n + 1). A1 for conclusion.' },
      { id: 'q4', marks: 2, tex: '“$n^2 + n + 41$ is always prime for every positive integer $n$.” Show that this statement is false.', scheme: 'B2 for a counter-example with working, e.g. n = 40: 1600 + 40 + 41 = 1681 = 41², or n = 41: 41 × 43. (B1 for a correct n without full justification.)' },
      { id: 'q5', marks: 4, tex: 'Prove that the sum of the squares of two consecutive odd numbers is $2$ more than a multiple of $8$.', scheme: 'M1 for (2n + 1)² + (2n + 3)². M1 for 8n² + 16n + 10. M1 for 8(n² + 2n + 1) + 2. A1 for conclusion.' },
      { id: 'q6', marks: 3, tex: 'Show that $(x + 4)^2 - 3(x + 2) \\equiv x^2 + 5x + 10$.', scheme: 'M1 for x² + 8x + 16. M1 for − 3x − 6. A1 for x² + 5x + 10 shown.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
