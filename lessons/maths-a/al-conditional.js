/* Lesson: Conditional probability (Edexcel A level 9MA0, S3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-conditional',
    subject: 'maths-a',
    title: 'Conditional probability',
    spec: ['S3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Given that…' },
      { id: 'a-1', type: 'p', lines: ['$P(A \\mid B)$ is the probability of $A$ <b>given that</b> $B$ has happened',
        '>knowing $B$ happened shrinks the possibilities to $B$ alone',
        '>of that, the part where $A$ also happens is $A \\cap B$'] },
      { id: 'a-eq', type: 'eq', tex: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} \\qquad P(A \\cap B) = P(A \\mid B)\\,P(B)' },
      { id: 'a-2', type: 'p', lines: ['From the Venn diagram with $0.2$ in $A$ only, $0.2$ in both, $0.3$ in $B$ only, $0.3$ outside',
        '>$P(A \\mid B) = \\dfrac{0.2}{0.5} = 0.4$',
        '>$P(B \\mid A\') = \\dfrac{0.3}{0.6} = 0.5$',
        'Independent events: $P(A \\mid B) = P(A)$; knowing $B$ tells you nothing about $A$'] },

      { id: 'b-h', type: 'h', text: 'Two-way tables and trees' },
      { id: 'b-1', type: 'p', lines: ['Two-way table: restrict to the row or column you are given',
        '>$100$ people: $40$ male, of whom $25$ wear glasses; $30$ of the $60$ females wear glasses',
        '>$P(\\text{glasses} \\mid \\text{female}) = \\dfrac{30}{60} = \\dfrac{1}{2}$',
        '>$P(\\text{male} \\mid \\text{glasses}) = \\dfrac{25}{55} = \\dfrac{5}{11}$',
        'On a tree, the second-stage branches are already conditional probabilities'] },
      { id: 'b-fig', type: 'fig', geo: { w: 380, h: 230, view: [0, 10, 0, 6], items: [
        { t: 'seg', a: [0.5, 3], b: [4, 4.8], color: G }, { t: 'seg', a: [0.5, 3], b: [4, 1.2], color: G },
        { t: 'seg', a: [4.6, 4.8], b: [8, 5.6], color: B }, { t: 'seg', a: [4.6, 4.8], b: [8, 4.0], color: B },
        { t: 'seg', a: [4.6, 1.2], b: [8, 2.0], color: B }, { t: 'seg', a: [4.6, 1.2], b: [8, 0.4], color: B },
        { t: 'text', at: [4.3, 4.8], text: 'D', pos: 'c' }, { t: 'text', at: [4.3, 1.2], text: 'D′', pos: 'c' },
        { t: 'text', at: [8.3, 5.6], text: '+', pos: 'e' }, { t: 'text', at: [8.3, 4.0], text: '−', pos: 'e' }, { t: 'text', at: [8.3, 2.0], text: '+', pos: 'e' }, { t: 'text', at: [8.3, 0.4], text: '−', pos: 'e' },
        { t: 'text', at: [2.2, 3.9], text: '0.02', pos: 'nw', color: G }, { t: 'text', at: [2.2, 2.1], text: '0.98', pos: 'sw', color: G },
        { t: 'text', at: [6.3, 5.2], text: '0.95', pos: 'nw', color: B }, { t: 'text', at: [6.3, 4.4], text: '0.05', pos: 'sw', color: B },
        { t: 'text', at: [6.3, 1.6], text: '0.10', pos: 'nw', color: B }, { t: 'text', at: [6.3, 0.8], text: '0.90', pos: 'sw', color: B }] },
        alt: 'Tree diagram: disease D with probability 0.02; given D, a positive test with probability 0.95; given no disease, a positive test with probability 0.10.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Reversing the condition', lines: ['A disease affects $2\\%$; the test is positive for $95\\%$ of those with it and $10\\%$ of those without',
        '>$P(+) = 0.02 \\times 0.95 + 0.98 \\times 0.10 = 0.117$',
        '>$P(D \\mid +) = \\dfrac{0.019}{0.117} = 0.162$',
        '>most positive results are false positives, because the disease is rare'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$P(A \\mid B)$ and $P(B \\mid A)$ are different: divide by the probability of the condition',
        'Use exact fractions from tables where you can',
        'Write the probability you want in notation first'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: '$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\mid B) = 0.3$. Find (a) $P(A \\cap B)$ (b) $P(B \\mid A)$ (c) $P(A \\cup B)$.', scheme: '(a) B1 0.12. (b) B1 0.12/0.5 = 0.24. (c) B1 0.5 + 0.4 − 0.12 = 0.78.' },
      { id: 'q2', marks: 3, tex: 'Of $100$ people, $40$ are male and $25$ of these wear glasses; $30$ of the females wear glasses. A person is chosen at random. Find (a) $P(\\text{glasses} \\mid \\text{female})$ (b) $P(\\text{male} \\mid \\text{glasses})$.', scheme: '(a) B1 30/60 = 1/2. (b) M1 55 wear glasses. A1 25/55 = 5/11.' },
      { id: 'q3', marks: 4, tex: 'A disease affects $2\\%$ of a population. A test gives a positive result for $95\\%$ of people with the disease and $10\\%$ of people without it. Find the probability that a person who tests positive has the disease.', scheme: 'M1 P(+) = 0.02 × 0.95 + 0.98 × 0.1. A1 0.117. M1 0.019/0.117. A1 0.162.' },
      { id: 'q4', marks: 2, tex: 'Given that $P(A \\mid B) = P(A)$, what can you say about events $A$ and $B$? Explain.', scheme: 'B1 they are independent. B1 knowing B happened does not change the probability of A.' },
      { id: 'q5', marks: 3, tex: 'In a Venn diagram, $A$ only has probability $0.2$, $A \\cap B$ has $0.2$, $B$ only has $0.3$ and the outside has $0.3$. Find $P(A \\mid B)$ and $P(B \\mid A\')$.', scheme: 'M1 divides by P(B) = 0.5. A1 0.4. A1 P(B|A′) = 0.3/0.6 = 0.5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
