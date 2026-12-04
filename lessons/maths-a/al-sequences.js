/* Lesson: Sequences, recurrence relations and sigma notation (Edexcel A level 9MA0, P4.2, P4.3, P4.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-sequences',
    subject: 'maths-a',
    title: 'Sequences, recurrence relations and sigma notation',
    spec: ['P4.2', 'P4.3', 'P4.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Two ways to describe a sequence' },
      { id: 'a-1', type: 'p', lines: ['An <b>nth term</b> (position-to-term) rule gives any term directly from its position',
        '>$u_n = n^2 + 1$: $u_1 = 2$, $u_2 = 5$, $u_{10} = 101$',
        'A <b>recurrence relation</b> (term-to-term) gives each term from the one before, plus a starting term',
        '>$u_{n+1} = 2u_n - 1$, $u_1 = 3$: $3, 5, 9, 17, 33, \\dots$',
        '>without the first term the sequence is not fixed'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Finding an unknown in a recurrence relation', lines: ['$u_{n+1} = ku_n + 4$, $u_1 = 2$, and $u_3 = 22$',
        '>$u_2 = 2k + 4$',
        '>$u_3 = k(2k + 4) + 4 = 2k^2 + 4k + 4 = 22$',
        '>$2k^2 + 4k - 18 = 0$, $k^2 + 2k - 9 = 0$, $k = -1 \\pm \\sqrt{10}$'] },

      { id: 'b-h', type: 'h', text: 'How sequences behave' },
      { id: 'b-1', type: 'p', lines: ['<b>Increasing</b>: $u_{n+1} > u_n$ for all $n$; <b>decreasing</b>: $u_{n+1} < u_n$ for all $n$',
        '>to prove it, show $u_{n+1} - u_n > 0$ (or $< 0$) for every $n$',
        '>$u_n = 3n^2 + 1$: $u_{n+1} - u_n = 3(2n + 1) > 0$, so increasing',
        '<b>Periodic</b>: the terms repeat in a cycle; the <b>order</b> is the length of the cycle',
        '>$u_{n+1} = \\dfrac{1}{u_n}$, $u_1 = 3$: $3, \\tfrac{1}{3}, 3, \\tfrac{1}{3}, \\dots$, order $2$',
        '>$u_n = \\cos(90n°)$: $0, -1, 0, 1, 0, \\dots$, order $4$',
        'A sequence that is neither, e.g. $u_n = (-1)^n n$, is just “not monotonic”'] },
      { id: 'b-2', type: 'p', lines: ['For a periodic sequence, a sum over many terms is (number of full cycles) $\\times$ (sum of one cycle) plus the leftover terms'] },

      { id: 'c-h', type: 'h', text: 'Sigma notation' },
      { id: 'c-1', type: 'p', lines: ['$\\displaystyle\\sum_{r=1}^{n} u_r$ means $u_1 + u_2 + \\dots + u_n$: put each value of $r$ in turn into the expression and add',
        '>$\\displaystyle\\sum_{r=1}^{4} r^2 = 1 + 4 + 9 + 16 = 30$',
        '>the number of terms in $\\displaystyle\\sum_{r=a}^{b}$ is $b - a + 1$ (count both ends)',
        '>$\\displaystyle\\sum_{r=1}^{n} 1 = n$; $\\displaystyle\\sum_{r=1}^{n} r = \\tfrac{1}{2}n(n + 1)$ (an arithmetic series)',
        'Sums of arithmetic and geometric sequences have formulas: see the next two lessons'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['A recurrence relation needs its first term',
        'Prove “increasing” for all $n$, not from a few terms',
        'Count the terms in a sigma sum carefully'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'A sequence is defined by $u_{n+1} = 3u_n - 2$, $u_1 = 4$. Find $u_2$, $u_3$ and $\\displaystyle\\sum_{r=1}^{3} u_r$.', scheme: 'Answer 10, 28, sum 42. B1 u2 = 10. B1 u3 = 28. B1 4 + 10 + 28 = 42.' },
      { id: 'q2', marks: 4, tex: 'A sequence is defined by $u_{n+1} = \\dfrac{a}{u_n}$, $u_1 = 2$, where $a$ is a constant, and $u_2 = 5$. (a) Find $a$. (b) Show that the sequence is periodic and state its order. (c) Find $\\displaystyle\\sum_{r=1}^{25} u_r$.', scheme: '(a) B1 a = 10. (b) M1 u3 = 10/5 = 2 = u1. A1 periodic, order 2. (c) Answer 86. A1 12 × 7 + 2 = 86 (12 full pairs and one extra 2).' },
      { id: 'q3', marks: 3, tex: 'Prove that the sequence $u_n = n^2 - 4n + 10$ is increasing for $n \\geq 2$.', scheme: 'M1 u(n+1) − u(n) = (n + 1)² − 4(n + 1) − n² + 4n. A1 = 2n − 3. A1 for n ≥ 2, 2n − 3 ≥ 1 > 0, so increasing.' },
      { id: 'q4', marks: 4, tex: 'A sequence is defined by $u_{n+1} = ku_n - 3$, $u_1 = 2$. Given that $u_3 = 2$, find the possible values of $k$.', scheme: 'Answer k = 5/2 or k = −1. M1 u2 = 2k − 3. M1 u3 = k(2k − 3) − 3 = 2. A1 2k² − 3k − 5 = 0. A1 (2k − 5)(k + 1) = 0: k = 5/2 or −1.' },
      { id: 'q5', marks: 2, tex: 'Evaluate $\\displaystyle\\sum_{r=1}^{20} (5r - 2)$.', scheme: 'Answer 1010. M1 arithmetic with first term 3, last 98, 20 terms, or 5 × 210 − 40. A1 1010.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
