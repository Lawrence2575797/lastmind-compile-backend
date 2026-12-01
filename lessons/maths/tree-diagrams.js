/* Lesson: Tree diagrams and conditional probability (Edexcel GCSE Higher, P6, P8, P9). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var S = [0, 0], R1 = [3, 1.8], B1 = [3, -1.8];
  var RR = [6.2, 2.7], RB = [6.2, 0.9], BR = [6.2, -0.9], BB = [6.2, -2.7];
  var br = function (a, b, p, out, col) {
    return [
      { t: 'seg', a: a, b: b, color: col },
      { t: 'text', at: [(a[0] + b[0]) / 2 - 0.15, (a[1] + b[1]) / 2 + (b[1] > a[1] ? 0.42 : -0.42)], text: p, color: col },
      { t: 'text', at: [b[0] + 0.25, b[1]], text: out, color: col, pos: 'e' },
    ];
  };
  var items = [].concat(
    br(S, R1, '4/10', 'R', G), br(S, B1, '6/10', 'B', B),
    br([R1[0] + 0.55, R1[1]], RR, '3/9', 'R', G), br([R1[0] + 0.55, R1[1]], RB, '6/9', 'B', B),
    br([B1[0] + 0.55, B1[1]], BR, '4/9', 'R', G), br([B1[0] + 0.55, B1[1]], BB, '5/9', 'B', B),
    [
      { t: 'text', at: [9.4, 2.7], text: '4/10 × 3/9 = 12/90', color: G },
      { t: 'text', at: [9.4, 0.9], text: '4/10 × 6/9 = 24/90', color: M },
      { t: 'text', at: [9.4, -0.9], text: '6/10 × 4/9 = 24/90', color: M },
      { t: 'text', at: [9.4, -2.7], text: '6/10 × 5/9 = 30/90', color: B },
      { t: 'text', at: [1.5, -3.5], text: '1st counter', color: M, small: true },
      { t: 'text', at: [5, -3.5], text: '2nd counter', color: M, small: true },
    ]);
  var LESSON = {
    id: 'tree-diagrams',
    subject: 'maths',
    title: 'Tree diagrams and conditional probability',
    spec: ['P6', 'P8', 'P9'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Building from the basics' },
      { id: 'a-1', type: 'p', lines: ['Two rules carry the whole topic',
        '>“and” (one after the other): <b>multiply</b>',
        '>“or” (different routes to the same result): <b>add</b>',
        'A tree diagram shows every route, with the probability on each branch',
        '>the branches from any one point add up to $1$'] },

      { id: 'b-h', type: 'h', text: 'Without replacement' },
      { id: 'b-1', type: 'p', lines: ['A bag has $4$ red and $6$ blue counters. Two are taken out, one after the other, <b>without</b> putting the first back',
        '>after a red is taken, $3$ red are left out of $9$',
        '>>the second branches change: the events are <b>dependent</b>',
        '>multiply along a route for its probability'] },
      { id: 'b-fig', type: 'fig', geo: { w: 600, h: 360, view: [-0.6, 12, -3.9, 3.3], items: items },
        alt: 'A tree diagram. First counter: red 4/10, blue 6/10. After red: red 3/9, blue 6/9. After blue: red 4/9, blue 5/9. The four routes multiply to 12/90, 24/90, 24/90 and 30/90.' },
      { id: 'b-2', type: 'p', lines: ['$P(\\text{same colour})$: two routes, so add them',
        '>$$\\begin{aligned} P(RR) + P(BB) &= \\tfrac{12}{90} + \\tfrac{30}{90} \\\\ &= \\tfrac{42}{90} = \\tfrac{7}{15} \\end{aligned}$$',
        '$P(\\text{different colours}) = 1 - \\tfrac{7}{15} = \\tfrac{8}{15}$',
        '>check: $\\tfrac{24}{90} + \\tfrac{24}{90} = \\tfrac{48}{90} = \\tfrac{8}{15}$'] },
      { id: 'b-3', type: 'p', lines: ['<b>With</b> replacement the counter goes back, so the second branches are the same as the first',
        '>the events are independent: $P(RR) = \\tfrac{4}{10} \\times \\tfrac{4}{10} = \\tfrac{4}{25}$'] },

      { id: 'c-h', type: 'h', text: 'Conditional probability' },
      { id: 'c-1', type: 'p', lines: ['$P(B \\mid A)$ means the probability of $B$ <b>given that</b> $A$ has happened',
        '>on a tree, the second branches are already conditional: $P(R \\text{ second} \\mid R \\text{ first}) = \\tfrac{3}{9}$',
        'Given information shrinks the set of outcomes you are choosing from',
        '>$$P(A \\mid B) = \\frac{P(A \\text{ and } B)}{P(B)}$$'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Working backwards', lines: ['$P(\\text{rain}) = 0.3$. If it rains, $P(\\text{late}) = 0.4$; if not, $P(\\text{late}) = 0.1$. Given that Sam is late, find the probability it rained.',
        '>$P(\\text{rain and late}) = 0.3 \\times 0.4 = 0.12$',
        '>$P(\\text{dry and late}) = 0.7 \\times 0.1 = 0.07$',
        '>$P(\\text{late}) = 0.12 + 0.07 = 0.19$',
        '>>$P(\\text{rain} \\mid \\text{late}) = \\dfrac{0.12}{0.19} = \\dfrac{12}{19}$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'An unknown number', lines: ['A bag has $n$ sweets, $6$ orange. Two are taken without replacement. $P(\\text{both orange}) = \\tfrac{1}{3}$. Find $n$.',
        '>$$\\begin{aligned} \\frac{6}{n} \\times \\frac{5}{n - 1} &= \\frac{1}{3} \\\\ 90 &= n(n - 1) \\\\ n^2 - n - 90 &= 0 \\\\ (n - 10)(n + 9) &= 0 \\end{aligned}$$',
        '>>$n = 10$ (a count cannot be negative)'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Method', ordered: true, lines: ['Draw the tree; branches from a point add to $1$',
        'Without replacement: reduce the numbers on the second branches',
        'Multiply along a route; add between routes',
        'At least one: $1 - P(\\text{none})$',
        'Given that: $P(A \\mid B) = P(A \\text{ and } B) \\div P(B)$'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'A bag has $4$ red and $6$ blue counters. One is taken, replaced, and a second taken. Find $P(\\text{both red})$.', scheme: 'Answer 4/25 (16/100). M1 for 4/10 × 4/10. A1.' },
      { id: 'q2', marks: 3, tex: 'From the same bag, two counters are taken without replacement. Find the probability they are different colours.', scheme: 'Answer 8/15 (48/90). M1 for 4/10 × 6/9 or 6/10 × 4/9. M1 for adding both routes. A1 for 8/15.' },
      { id: 'q3', marks: 3, tex: '$P(\\text{rain}) = 0.3$. If it rains, the probability Sam is late is $0.4$; otherwise it is $0.1$. Find the probability Sam is late.', scheme: 'Answer 0.19. M1 for 0.3 × 0.4 or 0.7 × 0.1. M1 for adding. A1 for 0.19.' },
      { id: 'q4', marks: 2, tex: 'For the situation in the last question, given that Sam is late, find the probability that it rained.', scheme: 'Answer 12/19. M1 for 0.12 ÷ 0.19. A1 for 12/19 (0.632).' },
      { id: 'q5', marks: 3, tex: 'A bag has $5$ red and $3$ green balls. Three are taken without replacement. Find the probability at least one is green.', scheme: 'Answer 23/28. M1 for P(no green) = 5/8 × 4/7 × 3/6. A1 for 5/28. A1 for 23/28.' },
      { id: 'q6', marks: 4, tex: 'A bag contains $n$ sweets, of which $6$ are orange. Two are taken without replacement. The probability both are orange is $\\tfrac{1}{3}$. Find $n$.', scheme: 'Answer 10. M1 for 6/n × 5/(n − 1) = 1/3. M1 for n² − n − 90 = 0. M1 for (n − 10)(n + 9) = 0. A1 for n = 10 only.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
