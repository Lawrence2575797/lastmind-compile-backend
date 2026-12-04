/* Lesson: Arithmetic sequences and series (Edexcel A level 9MA0, P4.5, P4.7). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-arithmetic',
    subject: 'maths-a',
    title: 'Arithmetic sequences and series',
    spec: ['P4.5', 'P4.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Arithmetic sequences' },
      { id: 'a-1', type: 'p', lines: ['An <b>arithmetic</b> sequence adds the same <b>common difference</b> $d$ each time',
        '>first term $a$: $a, a + d, a + 2d, \\dots$',
        '>to reach the $n$th term you add $d$ only $n - 1$ times, so $u_n = a + (n - 1)d$'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Two terms given', lines: ['$u_5 = 19$ and $u_{12} = 47$',
        '>$a + 4d = 19$ and $a + 11d = 47$',
        '>subtract: $7d = 28$, $d = 4$; then $a = 3$'] },

      { id: 'b-h', type: 'h', text: 'Arithmetic series: the sum' },
      { id: 'b-1', type: 'p', lines: ['Write the sum forwards and backwards and add (the proof you may be asked for)',
        '>$S_n = a + (a + d) + \\dots + (a + (n - 1)d)$',
        '>$S_n = (a + (n - 1)d) + \\dots + (a + d) + a$',
        '>each pair adds to $2a + (n - 1)d$, and there are $n$ pairs: $2S_n = n[2a + (n - 1)d]$'] },
      { id: 'b-eq', type: 'eq', tex: 'S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right] = \\frac{n}{2}(a + l)' },
      { id: 'b-2', type: 'p', lines: ['$l$ is the last term; use $\\dfrac{n}{2}(a + l)$ when you know it',
        '>sum of the first $n$ natural numbers: $\\dfrac{n}{2}(1 + n)$',
        '>sum of the odd numbers $1 + 3 + \\dots + 99$: $50$ terms, $\\dfrac{50}{2}(1 + 99) = 2500$'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'How many terms are needed?', lines: ['$a = 3$, $d = 4$: find the least $n$ with $S_n > 1000$',
        '>$\\dfrac{n}{2}[6 + 4(n - 1)] = n(2n + 1) > 1000$',
        '>solve $2n^2 + n - 1000 = 0$: $n = 22.11\\dots$',
        '>$n$ is a whole number, so $n = 23$ (check: $S_{22} = 990$, $S_{23} = 1081$)'] },

      { id: 'c-h', type: 'h', text: 'Modelling' },
      { id: 'c-1', type: 'p', lines: ['A quantity that goes up (or down) by the same amount each period is arithmetic',
        '>savings: £$150$ in month $1$, then £$10$ more each month; total after $n$ months is $S_n$ with $a = 150$, $d = 10$',
        '>to reach £$12\\,000$: $\\dfrac{n}{2}[300 + 10(n - 1)] \\geq 12\\,000$ gives $n = 37$ months',
        'Comment on the model: will the increase really continue? Is it sensible to use whole months?'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$n - 1$ lots of $d$ in the $n$th term',
        '$S_n$ is a sum; $u_n$ is a single term: read which the question wants',
        'An inequality in $n$ is answered with a whole number, checked either side'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'An arithmetic sequence has first term $7$ and common difference $4$. Find (a) the $20$th term (b) the sum of the first $20$ terms.', scheme: '(a) B1 7 + 19 × 4 = 83. (b) M1 (20/2)(14 + 19 × 4) or 10(7 + 83). A1 900.' },
      { id: 'q2', marks: 4, tex: 'Prove that the sum of the first $n$ terms of an arithmetic series with first term $a$ and common difference $d$ is $\\tfrac{n}{2}[2a + (n - 1)d]$.', scheme: 'B1 S = a + (a + d) + … + (a + (n − 1)d). M1 written in reverse order. M1 add: each pair 2a + (n − 1)d, n pairs. A1 2S = n[2a + (n − 1)d], so S = (n/2)[2a + (n − 1)d].' },
      { id: 'q3', marks: 5, tex: 'The $5$th term of an arithmetic series is $19$ and the $12$th term is $47$. Find the least number of terms for which the sum exceeds $1000$.', scheme: 'Answer 23. M1 a + 4d = 19, a + 11d = 47. A1 a = 3, d = 4. M1 n(2n + 1) > 1000. M1 solves 2n² + n − 1000 = 0, n = 22.1. A1 n = 23.' },
      { id: 'q4', marks: 4, tex: 'Sam saves £$150$ in the first month and increases the amount by £$10$ each month. (a) How much does Sam save in month $24$? (b) After how many months has Sam saved at least £$12\\,000$ in total?', scheme: '(a) B1 150 + 23 × 10 = £380. (b) M1 (n/2)[300 + 10(n − 1)] ≥ 12 000. M1 5n² + 145n − 12 000 ≥ 0 solved, n = 36.6. A1 37 months.' },
      { id: 'q5', marks: 3, tex: 'Find $\\displaystyle\\sum_{r=1}^{40}(3r + 5)$.', scheme: 'Answer 2660. M1 first term 8, last term 125, 40 terms. M1 20(8 + 125). A1 2660.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
