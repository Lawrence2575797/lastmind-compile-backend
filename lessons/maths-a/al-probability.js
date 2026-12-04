/* Lesson: Probability (Edexcel A level 9MA0, S3.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-probability',
    subject: 'maths-a',
    title: 'Probability',
    spec: ['S3.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Set notation and Venn diagrams' },
      { id: 'a-1', type: 'p', lines: ['$A \\cap B$: $A$ and $B$ both happen; $A \\cup B$: $A$ or $B$ or both; $A\'$: $A$ does not happen',
        '>$P(A\') = 1 - P(A)$',
        '>addition rule: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ (the overlap would otherwise be counted twice)',
        'Fill a Venn diagram from the middle outwards'] },
      { id: 'a-fig', type: 'fig', geo: { w: 340, h: 220, view: [-4.2, 4.2, -2.6, 2.6], items: [
        { t: 'rect', x0: -4, x1: 4, y0: -2.4, y1: 2.4, color: M },
        { t: 'circle', c: [-1, 0], r: 1.8, color: G, w: 2 }, { t: 'circle', c: [1, 0], r: 1.8, color: B, w: 2 },
        { t: 'text', at: [-2.4, 1.6], text: 'A', color: G, pos: 'c' }, { t: 'text', at: [2.4, 1.6], text: 'B', color: B, pos: 'c' },
        { t: 'text', at: [-1.7, 0], text: '0.2', pos: 'c' }, { t: 'text', at: [0, 0], text: '0.2', pos: 'c' }, { t: 'text', at: [1.7, 0], text: '0.3', pos: 'c' }, { t: 'text', at: [3.4, -1.9], text: '0.3', pos: 'c' }] },
        alt: 'Venn diagram: 0.2 in A only, 0.2 in both, 0.3 in B only, 0.3 outside both. So P(A) = 0.4, P(B) = 0.5.' },

      { id: 'b-h', type: 'h', text: 'Mutually exclusive and independent' },
      { id: 'b-1', type: 'p', lines: ['<b>Mutually exclusive</b>: cannot both happen, $P(A \\cap B) = 0$, so $P(A \\cup B) = P(A) + P(B)$',
        '>on a Venn diagram the circles do not overlap',
        '<b>Independent</b>: one happening does not change the chance of the other',
        '>test: $P(A \\cap B) = P(A) \\times P(B)$',
        '>in the diagram above, $P(A)P(B) = 0.4 \\times 0.5 = 0.2 = P(A \\cap B)$, so $A$ and $B$ are independent',
        'Mutually exclusive events with non-zero probabilities are never independent: if one happens, the other cannot'] },

      { id: 'c-h', type: 'h', text: 'Tree diagrams and two-way tables' },
      { id: 'c-1', type: 'p', lines: ['Tree diagrams: multiply along branches, add the end results you want',
        '>bag of $5$ red and $3$ blue; two taken without replacement',
        '>$P(\\text{same colour}) = \\tfrac{5}{8} \\cdot \\tfrac{4}{7} + \\tfrac{3}{8} \\cdot \\tfrac{2}{7} = \\tfrac{26}{56} = \\tfrac{13}{28}$',
        '>“without replacement” changes the second-stage probabilities',
        'Two-way tables: totals in the margins; probabilities are cell ÷ grand total'] },
      { id: 'c-2', type: 'p', lines: ['Modelling assumptions: equally likely outcomes, independence between trials, fixed probabilities',
        '>comment on whether each is realistic in context'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Probabilities in a Venn diagram add to $1$',
        'Show the independence test with numbers',
        'Read “at least one” as $1 - P(\\text{none})$'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: '$P(A) = 0.4$, $P(B) = 0.5$ and $P(A \\cup B) = 0.7$. Find $P(A \\cap B)$ and show that $A$ and $B$ are independent.', scheme: 'M1 0.4 + 0.5 − P(A∩B) = 0.7. A1 0.2. B1 0.4 × 0.5 = 0.2 = P(A∩B), so independent.' },
      { id: 'q2', marks: 2, tex: 'Events $A$ and $B$ are mutually exclusive with $P(A) = 0.3$ and $P(A \\cup B) = 0.75$. Find $P(B)$.', scheme: 'M1 P(A∪B) = P(A) + P(B). A1 0.45.' },
      { id: 'q3', marks: 3, tex: 'A bag has $5$ red and $3$ blue counters. Two are taken at random without replacement. Find the probability that they are the same colour.', scheme: 'M1 5/8 × 4/7 or 3/8 × 2/7. M1 adds both. A1 13/28.' },
      { id: 'q4', marks: 2, tex: 'In a group of $60$ students, $25$ study Biology, $30$ study Chemistry and $10$ study both. Find the probability that a student chosen at random studies neither.', scheme: 'M1 25 + 30 − 10 = 45 study at least one. A1 15/60 = 1/4.' },
      { id: 'q5', marks: 3, tex: 'Events $A$ and $B$ are independent, with $P(A) = 0.6$ and $P(A \\cup B) = 0.8$. Find $P(B)$.', scheme: 'M1 P(A∩B) = 0.6P(B). M1 0.6 + P(B) − 0.6P(B) = 0.8. A1 P(B) = 0.5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
