/* Lesson: Solving linear equations (Edexcel GCSE Higher, A17). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'linear-equations',
    subject: 'maths',
    title: 'Solving linear equations',
    spec: ['A17'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What solving means' },
      { id: 'a-1', type: 'p', lines: ['An <b>equation</b> says two expressions are equal',
        '>solving it means finding the value of the unknown that makes that true',
        'The rule: <b>do the same to both sides</b>',
        '>like a balance, it stays level whatever you do, as long as you do it to both pans'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 440, h: 220, view: [0, 10, 0, 5],
        items: [
          { t: 'poly', pts: [[4.6, 0.4], [5.4, 0.4], [5, 1.6]], fill: 'mutedSoft', color: M },
          { t: 'seg', a: [1, 1.6], b: [9, 1.6], color: M, w: 3 },
          { t: 'rect', x0: 1.6, y0: 1.6, x1: 2.6, y1: 2.6, fill: 'greenSoft', color: G, label: 'x' },
          { t: 'rect', x0: 2.8, y0: 1.6, x1: 3.8, y1: 2.6, fill: 'greenSoft', color: G, label: 'x' },
          { t: 'rect', x0: 2.2, y0: 2.6, x1: 3.2, y1: 3.6, fill: 'navySoft', color: B, label: '3' },
          { t: 'rect', x0: 6.4, y0: 1.6, x1: 7.6, y1: 2.6, fill: 'navySoft', color: B, label: '11' },
        ] },
        callouts: [
          { at: [3.2, 3.1], lines: ['Left pan: $2x + 3$'] },
          { at: [7.6, 2.1], lines: ['Right pan: $11$', '>take $3$ off both pans: $2x = 8$', '>>halve both: $x = 4$'] },
        ],
        alt: 'A balance: two blocks labelled x and a block labelled 3 on the left pan, a block labelled 11 on the right pan, level.' },
      { id: 'b-h', type: 'h', text: 'Undoing, step by step' },
      { id: 'b-1', type: 'p', lines: ['Undo the operations in reverse order',
        '>$$\\begin{aligned} 5x - 7 &= 18 \\\\ 5x &= 25 \\quad (+7) \\\\ x &= 5 \\quad (\\div 5) \\end{aligned}$$'] },
      { id: 'b-2', type: 'p', lines: ['Unknowns on both sides: collect them on the side with more',
        '>$$\\begin{aligned} 7x + 4 &= 3x + 20 \\\\ 4x + 4 &= 20 \\quad (-3x) \\\\ 4x &= 16 \\\\ x &= 4 \\end{aligned}$$'] },
      { id: 'b-3', type: 'p', lines: ['Brackets: expand first',
        '>$$\\begin{aligned} 3(2x - 1) &= 2(x + 5) \\\\ 6x - 3 &= 2x + 10 \\\\ 4x &= 13 \\\\ x &= \\tfrac{13}{4} \\end{aligned}$$',
        '>>leave it as a fraction unless asked for a decimal'] },

      { id: 'c-h', type: 'h', text: 'Fractions in equations' },
      { id: 'c-1', type: 'p', lines: ['Multiply both sides by the denominator (the LCM if there are several) to clear the fractions'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Two fractions', lines: ['Solve $\\dfrac{x + 2}{3} + \\dfrac{x - 1}{4} = 4$',
        '>multiply every term by $12$',
        '>>' + '$$\\begin{aligned} 4(x + 2) + 3(x - 1) &= 48 \\\\ 4x + 8 + 3x - 3 &= 48 \\\\ 7x + 5 &= 48 \\\\ x &= \\tfrac{43}{7} \\end{aligned}$$',
        'Put brackets round each numerator when you multiply',
        '>the whole of $x - 1$ is multiplied by $3$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Setting up an equation', lines: ['A rectangle is $3$ cm longer than it is wide. Its perimeter is $38$ cm. Find its width.',
        '>let the width be $w$; the length is $w + 3$',
        '>>' + '$$\\begin{aligned} 2w + 2(w + 3) &= 38 \\\\ 4w + 6 &= 38 \\\\ w &= 8 \\text{ cm} \\end{aligned}$$',
        'Say what your letter stands for, and answer the question asked'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Clear fractions: multiply every term by the LCM of the denominators',
        'Expand brackets',
        'Collect the unknown on one side and numbers on the other',
        'Divide by the coefficient',
        'Check by substituting back'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Solve $8 - 3x = 2x - 17$.', scheme: 'Answer x = 5. M1 for 25 = 5x or −5x = −25. A1 for 5.' },
      { id: 'q2', marks: 3, tex: 'Solve $4(3y - 2) = 5(2y + 3)$.', scheme: 'Answer y = 23/2 (11.5). M1 for expanding: 12y − 8 = 10y + 15. M1 for 2y = 23. A1 for 11.5.' },
      { id: 'q3', marks: 3, tex: 'Solve $\\dfrac{2x - 1}{5} = \\dfrac{x + 4}{3}$.', scheme: 'Answer x = 23. M1 for 3(2x − 1) = 5(x + 4). M1 for 6x − 3 = 5x + 20. A1 for 23.' },
      { id: 'q4', marks: 3, tex: 'Solve $\\dfrac{x}{2} - \\dfrac{x - 3}{5} = 3$.', scheme: 'Answer x = 8. M1 for multiplying by 10: 5x − 2(x − 3) = 30. M1 for 3x + 6 = 30. A1 for 8. Common error: 5x − 2x − 6.' },
      { id: 'q5', marks: 4, tex: 'The angles of a triangle are $x$, $2x + 15$ and $3x - 21$ degrees. Find the largest angle.', scheme: 'Answer 77°. M1 for x + 2x + 15 + 3x − 21 = 180. M1 for 6x − 6 = 180. A1 for x = 31. A1 for the largest angle 2x + 15 = 77° (the angles are 31°, 77°, 72°).' },
      { id: 'q6', marks: 3, tex: 'Ann is $3$ times as old as Bo. In $8$ years Ann will be twice as old as Bo. How old is Bo now?', scheme: 'Answer 8. M1 for 3b + 8 = 2(b + 8). M1 for 3b + 8 = 2b + 16. A1 for b = 8.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
