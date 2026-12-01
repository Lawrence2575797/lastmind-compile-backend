/* Lesson: Venn diagrams and set notation (Edexcel GCSE Higher, P6, P9). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'venn-diagrams',
    subject: 'maths',
    title: 'Venn diagrams and set notation',
    spec: ['P6', 'P9'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Sets' },
      { id: 'a-1', type: 'p', lines: ['A <b>set</b> is a collection of things, written in curly brackets: $A = \\{2, 4, 6\\}$',
        '$\\xi$ is the <b>universal set</b>: everything being considered',
        '$A \\cap B$: in $A$ <b>and</b> $B$ (the intersection, the overlap)',
        '$A \\cup B$: in $A$ <b>or</b> $B$ or both (the union)',
        '$A\\prime$: <b>not</b> in $A$ (the complement)',
        '$x \\in A$ means $x$ is a member of $A$'] },

      { id: 'b-h', type: 'h', text: 'Venn diagrams' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 440, h: 300, view: [-0.5, 10.5, -0.6, 6.4],
        items: [
          { t: 'rect', x0: 0, y0: 0, x1: 10, y1: 6, color: M },
          { t: 'text', at: [0.45, 5.55], text: 'ξ', color: M, big: true },
          { t: 'circle', c: [3.9, 3], r: 2.3, fill: 'greenSoft', color: G, w: 2.2 },
          { t: 'circle', c: [6.1, 3], r: 2.3, fill: 'navySoft', color: B, w: 2.2 },
          { t: 'text', at: [2.2, 5.5], text: 'F', color: G, big: true }, { t: 'text', at: [7.8, 5.5], text: 'T', color: B, big: true },
          { t: 'text', at: [3, 3], text: '13', color: G, big: true }, { t: 'text', at: [5, 3], text: '5', color: 'ink', big: true }, { t: 'text', at: [7, 3], text: '7', color: B, big: true },
          { t: 'text', at: [9.2, 0.6], text: '5', color: M, big: true },
        ] },
        callouts: [
          { at: [5, 3.4], lines: ['Both: start in the middle', '>$5$ play football and tennis'] },
          { at: [3, 2.6], lines: ['Football only: $18 - 5 = 13$'] },
          { at: [9.2, 0.6], lines: ['Neither: $30 - 13 - 5 - 7 = 5$'] },
        ],
        alt: 'A Venn diagram inside a rectangle labelled ξ. Circle F holds 13 on its own, circle T holds 7 on its own, the overlap holds 5, and 5 are outside both circles.' },
      { id: 'b-1', type: 'p', lines: ['$30$ students: $18$ play football, $12$ tennis, $5$ both',
        '>fill the overlap first, then subtract to get each “only” region',
        '>>tennis only: $12 - 5 = 7$',
        '>the four numbers must add up to the total, $30$'] },

      { id: 'c-h', type: 'h', text: 'Reading probabilities' },
      { id: 'c-1', type: 'p', lines: ['$P(F \\cap T) = \\dfrac{5}{30} = \\dfrac{1}{6}$',
        '$P(F \\cup T) = \\dfrac{13 + 5 + 7}{30} = \\dfrac{25}{30} = \\dfrac{5}{6}$',
        '$P(T\\prime) = \\dfrac{13 + 5}{30} = \\dfrac{18}{30}$',
        'Given that: only look inside the given set',
        '>$P(T \\mid F)$: of the $18$ football players, $5$ play tennis',
        '>>$P(T \\mid F) = \\dfrac{5}{18}$'] },
      { id: 'c-2', type: 'p', lines: ['With probabilities instead of counts',
        '>$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$',
        '>>subtract the overlap, because it was counted twice',
        'Independent events: $P(A \\cap B) = P(A) \\times P(B)$'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Finding the overlap', lines: ['$40$ people: $22$ have a cat, $15$ a dog, $8$ neither. How many have both?',
        '>$40 - 8 = 32$ have at least one',
        '>$22 + 15 = 37$ counts the “both” group twice',
        '>>both $= 37 - 32 = 5$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Remember', ordered: true, lines: ['$\\cap$ and; $\\cup$ or; $\\prime$ not; $\\xi$ everything',
        'Fill the overlap first; then the “only” regions; then outside',
        'Check the regions add to the total',
        'Given $B$: the denominator is everything in $B$'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Of $30$ students, $18$ play football, $12$ play tennis and $5$ play both. A student is chosen at random. Find $P(F \\cup T)$ and $P(T \\mid F)$.', scheme: 'Answer 5/6 and 5/18. B1 for regions 13, 5, 7, 5. B1 for 25/30. B1 for 5/18.' },
      { id: 'q2', marks: 3, tex: '$\\xi = \\{1, 2, \\dots, 12\\}$. $A$ is the multiples of $3$ and $B$ is the even numbers. List $A \\cap B$, and find $n(A \\cup B)$ and $n(A\\prime)$.', scheme: 'Answer {6, 12}; 8; 8. B1 for {6, 12}. B1 for 8 elements in A ∪ B. B1 for 8 in A′.' },
      { id: 'q3', marks: 3, tex: '$P(A) = 0.6$, $P(B) = 0.5$ and $P(A \\cap B) = 0.3$. Find $P(A \\cup B)$, and decide whether $A$ and $B$ are independent.', scheme: 'Answer 0.8; independent. M1 for 0.6 + 0.5 − 0.3. A1 for 0.8. B1 for 0.6 × 0.5 = 0.3 = P(A ∩ B), so independent.' },
      { id: 'q4', marks: 3, tex: '$40$ people were asked about pets: $22$ have a cat, $15$ have a dog and $8$ have neither. One of the cat owners is chosen at random. Find the probability they also have a dog.', scheme: 'Answer 5/22. M1 for both = 22 + 15 − 32. A1 for 5. A1 for 5/22.' },
      { id: 'q5', marks: 2, tex: 'Shade, or describe in words, the region $(A \\cup B)\\prime$.', scheme: 'B2 for outside both circles / in neither A nor B. (B1 for the complement of one set only.)' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
