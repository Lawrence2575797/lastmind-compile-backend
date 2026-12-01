/* Lesson: Sequences (Edexcel GCSE Higher, A23, A24, A25). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'sequences',
    subject: 'maths',
    title: 'Sequences',
    spec: ['A23', 'A24', 'A25'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Term-to-term and position-to-term' },
      { id: 'a-1', type: 'p', lines: ['A <b>sequence</b> is a list of numbers following a rule',
        'A <b>term-to-term</b> rule gets each term from the one before',
        '>$5, 8, 11, 14, \\dots$: add $3$',
        'A <b>position-to-term</b> rule (the $n$th term) gets any term straight from its position $n$',
        '>$3n + 2$: the $10$th term is $3 \\times 10 + 2 = 32$',
        '>>no need to work through the first nine'] },

      { id: 'b-h', type: 'h', text: 'Arithmetic (linear) sequences' },
      { id: 'b-1', type: 'p', lines: ['An <b>arithmetic</b> sequence goes up (or down) by the same amount each time',
        '>that amount is the <b>common difference</b> $d$'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 470, h: 150, view: [0, 10, 0, 3],
        items: [
          { t: 'text', at: [1, 1], text: '5', big: true }, { t: 'text', at: [3, 1], text: '8', big: true }, { t: 'text', at: [5, 1], text: '11', big: true }, { t: 'text', at: [7, 1], text: '14', big: true }, { t: 'text', at: [9, 1], text: '17', big: true },
          { t: 'arc', c: [2, 1.5], r: 0.8, from: 160, to: 20, color: B }, { t: 'arc', c: [4, 1.5], r: 0.8, from: 160, to: 20, color: B }, { t: 'arc', c: [6, 1.5], r: 0.8, from: 160, to: 20, color: B }, { t: 'arc', c: [8, 1.5], r: 0.8, from: 160, to: 20, color: B },
          { t: 'text', at: [2, 2.6], text: '+3', color: B }, { t: 'text', at: [4, 2.6], text: '+3', color: B }, { t: 'text', at: [6, 2.6], text: '+3', color: B }, { t: 'text', at: [8, 2.6], text: '+3', color: B },
        ] },
        alt: 'The sequence 5, 8, 11, 14, 17 with +3 arcs between consecutive terms.' },
      { id: 'b-2', type: 'p', lines: ['Going up $3$ each time is like the $3$ times table, $3n$: $3, 6, 9, 12, \\dots$',
        '>each term here is $2$ more than the $3$ times table',
        '>>$$n\\text{th term} = 3n + 2$$',
        'In general, $n$th term $= dn + (\\text{first term} - d)$'] },
      { id: 'b-3', type: 'p', lines: ['Is $100$ in the sequence?',
        '>$3n + 2 = 100$ gives $n = 32.\\dot{6}$, not a whole number',
        '>>so $100$ is not a term'] },

      { id: 'c-h', type: 'h', text: 'Quadratic sequences' },
      { id: 'c-1', type: 'p', lines: ['In a <b>quadratic</b> sequence the differences change, but the <b>second differences</b> are constant',
        '>$4, 9, 18, 31, 48$',
        '>>first differences: $5, 9, 13, 17$',
        '>>second differences: $4, 4, 4$'] },
      { id: 'c-2', type: 'p', lines: ['The $n$th term is $an^2 + bn + c$, and $a$ is <b>half</b> the second difference',
        '>because $n^2$ ($1, 4, 9, 16, \\dots$) has second difference $2$',
        '>here $a = 2$'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Finding the rest', lines: ['Subtract $2n^2$ from each term to leave a linear sequence',
        '>$2n^2$: $2, 8, 18, 32, 50$',
        '>term $- 2n^2$: $2, 1, 0, -1, -2$',
        '>>this is linear: $-n + 3$',
        '>>' + '$$n\\text{th term} = 2n^2 - n + 3$$',
        'Check: $n = 3$ gives $18 - 3 + 3 = 18$ ✓'] },

      { id: 'd-h', type: 'h', text: 'Geometric and other sequences' },
      { id: 'd-1', type: 'p', lines: ['A <b>geometric</b> sequence multiplies by the same number $r$ each time',
        '>$3, 6, 12, 24, \\dots$: $r = 2$; $n$th term $3 \\times 2^{n-1}$',
        '>$\\sqrt{2}, 2, 2\\sqrt{2}, 4, \\dots$: $r = \\sqrt{2}$',
        'Also recognise: square numbers, cube numbers, triangular numbers $1, 3, 6, 10, \\dots$, and <b>Fibonacci</b>-type sequences where each term is the sum of the two before',
        '>$1, 1, 2, 3, 5, 8, \\dots$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Linear: common difference $d$; $n$th term $dn + c$',
        'Quadratic: half the second difference is $a$; subtract $an^2$; the rest is linear',
        'Geometric: common ratio $r$; $n$th term $ar^{n-1}$',
        'Is $x$ a term? Set the $n$th term equal to $x$ and check $n$ is a positive whole number'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Find the $n$th term of $7, 11, 15, 19, \\dots$', scheme: 'Answer 4n + 3. M1 for 4n. A1 for 4n + 3.' },
      { id: 'q2', marks: 2, tex: 'The $n$th term of a sequence is $50 - 3n$. Is $-13$ a term of the sequence? Show how you decide.', scheme: 'Answer yes, the 21st term. M1 for 50 − 3n = −13. A1 for n = 21, a whole number, so yes.' },
      { id: 'q3', marks: 3, tex: 'Find the $n$th term of the quadratic sequence $3, 10, 21, 36, 55, \\dots$', scheme: 'Answer 2n² + n. M1 for second difference 4 so 2n². M1 for subtracting: 1, 2, 3, 4, 5 (= n). A1 for 2n² + n.' },
      { id: 'q4', marks: 3, tex: 'Find the $n$th term of $2, 7, 14, 23, 34, \\dots$', scheme: 'Answer n² + 2n − 1. M1 for second difference 2 so n². M1 for 1, 3, 5, 7, 9 → 2n − 1. A1 for n² + 2n − 1.' },
      { id: 'q5', marks: 2, tex: 'The first term of a geometric sequence is $5$ and the common ratio is $3$. Find the $6$th term.', scheme: 'Answer 1215. M1 for 5 × 3⁵. A1 for 1215.' },
      { id: 'q6', marks: 3, tex: 'A sequence starts $a, b, a + b, a + 2b, 2a + 3b, \\dots$ (each term is the sum of the two before). The $3$rd term is $9$ and the $5$th term is $24$. Find $a$ and $b$.', scheme: 'Answer a = 3, b = 6. M1 for a + b = 9 and 2a + 3b = 24. M1 for solving simultaneously. A1 for a = 3, b = 6.' },
      { id: 'q7', marks: 2, tex: 'Write down the next two terms of the sequence $\\sqrt{3}, 3, 3\\sqrt{3}, 9, \\dots$', scheme: 'Answer 9√3, 27. B1 for 9√3. B1 for 27.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
