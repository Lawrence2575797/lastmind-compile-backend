/* Lesson: Probability and relative frequency (Edexcel GCSE Higher, P1-P5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // two-dice sample space: a 6 by 6 grid of totals, with the totals of 8 shaded
  var grid = [];
  for (var i = 1; i <= 6; i++) for (var j = 1; j <= 6; j++) {
    if (i + j === 8) grid.push({ t: 'rect', x0: i - 0.5, y0: j - 0.5, x1: i + 0.5, y1: j + 0.5, fill: 'greenSoft', color: 'none' });
    grid.push({ t: 'text', at: [i, j], text: String(i + j), color: i + j === 8 ? G : M });
  }
  for (var k = 1; k <= 6; k++) { grid.push({ t: 'text', at: [k, 0.1], text: String(k), color: B }); grid.push({ t: 'text', at: [0.1, k], text: String(k), color: B }); }
  for (var l = 0; l <= 6; l++) { grid.push({ t: 'seg', a: [l + 0.5, 0.5], b: [l + 0.5, 6.5], color: M, w: 0.8 }); grid.push({ t: 'seg', a: [0.5, l + 0.5], b: [6.5, l + 0.5], color: M, w: 0.8 }); }
  grid.push({ t: 'text', at: [3.5, -0.55], text: 'first dice', color: B, small: true });
  grid.push({ t: 'text', at: [-0.75, 3.5], text: 'second', color: B, small: true });
  var LESSON = {
    id: 'probability-basics',
    subject: 'maths',
    title: 'Probability and relative frequency',
    spec: ['P1', 'P2', 'P3', 'P4', 'P5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The scale' },
      { id: 'a-1', type: 'p', lines: ['Probability measures how likely something is, from $0$ (impossible) to $1$ (certain)',
        '>written as a fraction, decimal or percentage, never as “1 in 4” or a ratio',
        'When all outcomes are equally likely',
        '>$$P(\\text{event}) = \\frac{\\text{number of ways it can happen}}{\\text{total number of outcomes}}$$',
        '>>a bag of $5$ red, $3$ blue, $2$ green: $P(\\text{red}) = \\dfrac{5}{10} = \\dfrac{1}{2}$'] },

      { id: 'b-h', type: 'h', text: 'It happens or it does not' },
      { id: 'b-1', type: 'p', lines: ['The probabilities of all possible outcomes add up to $1$',
        '>$$P(\\text{not } A) = 1 - P(A)$$',
        '>>$P(\\text{not blue}) = 1 - \\dfrac{3}{10} = \\dfrac{7}{10}$',
        '<b>Mutually exclusive</b> events cannot happen together',
        '>for these, $P(A \\text{ or } B) = P(A) + P(B)$'] },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'A missing probability', lines: ['A spinner lands on A, B, C or D. $P(A) = 0.2$, $P(B) = 0.35$, and D is twice as likely as C. Find $P(D)$.',
        '>let $P(C) = x$, so $P(D) = 2x$',
        '>$$\\begin{aligned} 0.2 + 0.35 + x + 2x &= 1 \\\\ 3x &= 0.45 \\\\ x &= 0.15 \\end{aligned}$$',
        '>>$P(D) = 0.3$'] },

      { id: 'c-h', type: 'h', text: 'Two things at once' },
      { id: 'c-1', type: 'p', lines: ['List every combination in a <b>sample space</b> diagram'] },
      { id: 'c-fig', type: 'fig', geo: { w: 360, h: 340, view: [-1.6, 7, -1, 6.8], items: grid },
        callouts: [
          { at: [5, 3], lines: ['$36$ equally likely outcomes', '>$5$ of them total $8$: $P(8) = \\dfrac{5}{36}$'] },
        ],
        alt: 'A six by six grid of the totals of two dice. The five cells totalling 8 are shaded.' },
      { id: 'c-2', type: 'p', lines: ['Events are <b>independent</b> if one does not affect the other',
        '>then $P(A \\text{ and } B) = P(A) \\times P(B)$',
        '>>two sixes: $\\dfrac{1}{6} \\times \\dfrac{1}{6} = \\dfrac{1}{36}$',
        '“At least one” is usually quickest as $1 -$ “none”',
        '>at least one six from two dice: $1 - \\dfrac{5}{6} \\times \\dfrac{5}{6} = \\dfrac{11}{36}$'] },

      { id: 'd-h', type: 'h', text: 'From experiments' },
      { id: 'd-1', type: 'p', lines: ['When outcomes are not equally likely (a biased dice), estimate by experiment',
        '>$$\\text{relative frequency} = \\frac{\\text{number of times it happened}}{\\text{number of trials}}$$',
        '>>more trials give a more reliable estimate',
        'If the relative frequency is far from the theoretical probability over many trials, the dice may be biased'] },
      { id: 'd-2', type: 'p', lines: ['<b>Expected</b> number of times $= $ probability $\\times$ number of trials',
        '>$P(3) = 0.25$, spun $200$ times: expect $0.25 \\times 200 = 50$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Rules', ordered: true, lines: ['$P(\\text{not } A) = 1 - P(A)$',
        'Mutually exclusive: add',
        'Independent: multiply',
        'At least one: $1 - P(\\text{none})$',
        'Expected $= P \\times n$; relative frequency $=$ successes $\\div$ trials'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A bag has $5$ red, $3$ blue and $2$ green counters. One is taken at random. Find the probability it is not blue.', scheme: 'Answer 7/10. B1.' },
      { id: 'q2', marks: 3, tex: 'A spinner lands on A, B, C or D. $P(A) = 0.2$, $P(B) = 0.35$ and D is twice as likely as C. Find $P(D)$.', scheme: 'Answer 0.3. M1 for 0.2 + 0.35 + x + 2x = 1. M1 for 3x = 0.45. A1 for 0.3.' },
      { id: 'q3', marks: 2, tex: 'The probability a spinner lands on $3$ is $0.25$. It is spun $200$ times. How many times would you expect it to land on $3$?', scheme: 'Answer 50. M1 for 0.25 × 200. A1 for 50.' },
      { id: 'q4', marks: 2, tex: 'A coin is flipped $80$ times and lands heads $26$ times. Find the relative frequency of heads. Does this suggest the coin is biased? Give a reason.', scheme: 'Answer 0.325. B1 for 26/80 = 0.325. B1 for: possibly biased, since 0.325 is well below 0.5 (accept: more trials needed to be sure).' },
      { id: 'q5', marks: 2, tex: 'Two fair dice are rolled and their scores added. Find the probability of a total of $8$.', scheme: 'Answer 5/36. M1 for 36 outcomes or listing (2,6), (3,5), (4,4), (5,3), (6,2). A1 for 5/36.' },
      { id: 'q6', marks: 3, tex: 'Two fair dice are rolled. Find the probability of getting at least one six.', scheme: 'Answer 11/36. M1 for P(no six) = 5/6 × 5/6 = 25/36. M1 for 1 − 25/36. A1 for 11/36.' },
      { id: 'q7', marks: 2, tex: 'Events $A$ and $B$ are independent, with $P(A) = 0.4$ and $P(B) = 0.7$. Find the probability that neither happens.', scheme: 'Answer 0.18. M1 for 0.6 × 0.3. A1 for 0.18.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
