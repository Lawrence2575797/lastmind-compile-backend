/* Lesson: Direct and inverse proportion (Edexcel GCSE Higher, R10, R13). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'proportion',
    subject: 'maths',
    title: 'Direct and inverse proportion',
    spec: ['R10', 'R13'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Direct proportion' },
      { id: 'a-1', type: 'p', lines: ['$y$ is <b>directly proportional</b> to $x$ if doubling $x$ doubles $y$, tripling $x$ triples $y$, and so on',
        '>written $y \\propto x$',
        '>>so $y = kx$ for some constant $k$',
        '>its graph is a straight line through the origin'] },
      { id: 'a-fig', type: 'fig', plots: [
        { x: [0, 5], y: [0, 10], w: 260, h: 240, noTicks: true, curves: [{ fn: function (x) { return 2 * x; }, color: G }], labels: [{ at: [1.2, 9], text: 'y ∝ x', color: G, pos: 'e' }] },
        { x: [0, 5], y: [0, 10], w: 260, h: 240, noTicks: true, curves: [{ fn: function (x) { return x < 0.2 ? NaN : 2 / x; }, color: B }], labels: [{ at: [2.6, 9], text: 'y ∝ 1/x', color: B, pos: 'e' }] },
      ], alt: 'Left: a straight line through the origin, y proportional to x. Right: a curve that falls and levels off, y inversely proportional to x.' },
      { id: 'a-2', type: 'p', lines: ['Other direct proportions: $y \\propto x^2$ means $y = kx^2$; $y \\propto \\sqrt{x}$ means $y = k\\sqrt{x}$'] },

      { id: 'b-h', type: 'h', text: 'Inverse proportion' },
      { id: 'b-1', type: 'p', lines: ['$y$ is <b>inversely proportional</b> to $x$ if doubling $x$ halves $y$',
        '>written $y \\propto \\dfrac{1}{x}$',
        '>>so $y = \\dfrac{k}{x}$, equivalently $xy = k$',
        '>e.g. more workers, less time: $4$ people take $6$ days, so $8$ people take $3$ days'] },
      { id: 'b-2', type: 'p', lines: ['Also $y \\propto \\dfrac{1}{x^2}$ means $y = \\dfrac{k}{x^2}$',
        '>like light intensity: twice as far away is a quarter as bright'] },

      { id: 'c-h', type: 'h', text: 'The method' },
      { id: 'c-1', type: 'p', lines: ['Write the equation with $k$',
        'Use the given pair of values to find $k$',
        'Write the full formula, then use it'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Direct, with a square', lines: ['$d$ is directly proportional to $t^2$. When $t = 3$, $d = 45$. Find $d$ when $t = 5$.',
        '>$d = kt^2$',
        '>$45 = k \\times 9$, so $k = 5$',
        '>>$d = 5t^2$',
        '>$t = 5$: $d = 5 \\times 25 = 125$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Inverse, with a square root', lines: ['$y$ is inversely proportional to $\\sqrt{x}$. When $x = 16$, $y = 3$. Find $x$ when $y = 6$.',
        '>$y = \\dfrac{k}{\\sqrt{x}}$',
        '>$3 = \\dfrac{k}{4}$, so $k = 12$',
        '>$6 = \\dfrac{12}{\\sqrt{x}}$, so $\\sqrt{x} = 2$ and $x = 4$'] },
      { id: 'c-2', type: 'p', lines: ['Scaling without $k$: if $y \\propto x^3$ and $x$ is doubled, $y$ is multiplied by $2^3 = 8$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['“proportional to” means $= k \\times$',
        '“inversely proportional to” means $= k \\div$',
        'Find $k$ from the given values',
        'Write the formula, then substitute'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: '$y$ is directly proportional to $x$. When $x = 6$, $y = 21$. Find $y$ when $x = 10$.', scheme: 'Answer 35. M1 for y = kx. M1 for k = 3.5. A1 for 35.' },
      { id: 'q2', marks: 3, tex: '$P$ is inversely proportional to $V$. When $V = 8$, $P = 15$. Find $P$ when $V = 20$.', scheme: 'Answer 6. M1 for P = k/V. M1 for k = 120. A1 for 6.' },
      { id: 'q3', marks: 4, tex: '$E$ is directly proportional to the square of $v$. When $v = 4$, $E = 40$. Find $E$ when $v = 10$, and find $v$ when $E = 360$.', scheme: 'Answers 250 and 12. M1 for E = kv². M1 for k = 2.5. A1 for 250. A1 for v = 12.' },
      { id: 'q4', marks: 4, tex: '$F$ is inversely proportional to the square of $d$. When $d = 2$, $F = 50$. Find $F$ when $d = 5$.', scheme: 'Answer 8. M1 for F = k/d². M1 for k = 200. A1 for 200/25. A1 for 8.' },
      { id: 'q5', marks: 2, tex: '$y \\propto x^3$. What happens to $y$ when $x$ is halved?', scheme: 'Answer y is divided by 8. M1 for (1/2)³. A1 for divided by 8 (or multiplied by 1/8).' },
      { id: 'q6', marks: 3, tex: 'It takes $6$ machines $20$ hours to do a job. How long would it take $8$ machines working at the same rate?', scheme: 'Answer 15 hours. M1 for 6 × 20 = 120 machine-hours. M1 for 120 ÷ 8. A1 for 15.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
