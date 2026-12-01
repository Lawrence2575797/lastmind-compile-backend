/* Lesson: Rounding, error intervals and bounds (Edexcel GCSE Higher, N15, N16). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'bounds',
    subject: 'maths',
    title: 'Rounding, error intervals and bounds',
    spec: ['N15', 'N16'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Rounding' },
      { id: 'a-1', type: 'p', lines: ['To round, look at the digit just after the last one you keep',
        '>$5$ or more: round up; $4$ or less: leave it',
        '>$3.847$ to $2$ decimal places is $3.85$',
        '>$0.004\\,682$ to $2$ significant figures is $0.0047$',
        '>>significant figures start at the first non-zero digit'] },
      { id: 'a-2', type: 'p', lines: ['To estimate, round every number to $1$ significant figure first',
        '>$$\\frac{48.2 \\times 3.11}{0.52} \\approx \\frac{50 \\times 3}{0.5} = 300$$'] },

      { id: 'b-h', type: 'h', text: 'Error intervals' },
      { id: 'b-1', type: 'p', lines: ['A length is $7.4$ cm to $1$ decimal place',
        '>it could really be anything that rounds to $7.4$',
        '>>from $7.35$ up to (but not including) $7.45$'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 150, view: [7.25, 7.55, 0, 2],
        items: [
          { t: 'seg', a: [7.27, 1], b: [7.53, 1], color: M },
          { t: 'seg', a: [7.3, 0.85], b: [7.3, 1.15], color: M }, { t: 'text', at: [7.3, 0.45], text: '7.3', color: M },
          { t: 'seg', a: [7.4, 0.85], b: [7.4, 1.15], color: M }, { t: 'text', at: [7.4, 0.45], text: '7.4', color: M },
          { t: 'seg', a: [7.5, 0.85], b: [7.5, 1.15], color: M }, { t: 'text', at: [7.5, 0.45], text: '7.5', color: M },
          { t: 'seg', a: [7.35, 1.35], b: [7.45, 1.35], color: G, w: 5 },
          { t: 'dot', at: [7.35, 1.35], color: G, r: 6, label: '7.35', pos: 'n' },
          { t: 'circle', c: [7.45, 1.35], r: 0.004, color: G, fill: 'white', w: 2.4 }, { t: 'text', at: [7.45, 1.35], text: '7.45', color: G, pos: 'n', dy: -6 },
        ] },
        callouts: [
          { at: [7.35, 1.35], lines: ['Filled: $7.35$ is included', '>it rounds up to $7.4$'] },
          { at: [7.45, 1.35], lines: ['Open: $7.45$ is not included', '>it would round to $7.5$'] },
        ],
        alt: 'A number line from 7.3 to 7.5. A thick green segment runs from 7.35, marked with a filled dot, to 7.45, marked with an open circle.' },
      { id: 'b-2', type: 'p', lines: ['Write the error interval as an inequality',
        '>$$7.35 \\le x < 7.45$$',
        '>>the bounds are half a unit either side: half of $0.1$ is $0.05$'] },
      { id: 'b-3', type: 'p', lines: ['Truncating is different: the digits are just cut off',
        '>$x$ truncated to $1$ decimal place is $7.4$',
        '>>$7.4 \\le x < 7.5$: it could be anything from $7.4$ up to $7.5$'] },

      { id: 'c-h', type: 'h', text: 'Bounds in calculations' },
      { id: 'c-1', type: 'p', lines: ['To find the largest or smallest a result could be, choose each bound to push the answer the way you want',
        '>adding: biggest + biggest gives the upper bound',
        '>subtracting: biggest − <b>smallest</b> gives the upper bound',
        '>multiplying: biggest × biggest',
        '>dividing: biggest ÷ <b>smallest</b> gives the upper bound',
        '>>dividing by a smaller number gives a bigger answer'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Speed', lines: ['A car travels $200$ m, to the nearest $10$ m, in $8.4$ s, to the nearest $0.1$ s. Find the upper bound of its speed.',
        '>distance: $195 \\le d < 205$; time: $8.35 \\le t < 8.45$',
        '>>' + '$$\\text{UB speed} = \\frac{\\text{UB distance}}{\\text{LB time}}$$', '>>' + '$$= \\frac{205}{8.35} = 24.55\\dots \\text{ m/s}$$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'An answer to a suitable degree of accuracy', lines: ['The same car: lower bound speed $= \\dfrac{195}{8.45} = 23.07\\dots$ m/s',
        '>upper $24.55\\dots$ and lower $23.07\\dots$ both round to $20$ m/s to $1$ significant figure',
        '>>but not to the same value to $2$ significant figures ($25$ and $23$)',
        '>>so the speed is $20$ m/s, to $1$ significant figure, with confidence'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Bounds: half the unit of rounding either side',
        'Error interval: lower $\\le x <$ upper',
        'Upper bound of $a - b$ or $a \\div b$: upper of $a$ with lower of $b$',
        'Suitable accuracy: round both bounds until they agree'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'A mass $m$ is $36$ kg to the nearest kg. Write down the error interval for $m$.', scheme: 'Answer 35.5 ≤ m < 36.5. B1 for 35.5 and 36.5. B1 for correct inequality signs.' },
      { id: 'q2', marks: 2, tex: '$x = 4.7$ correct to $1$ decimal place. $y = 2.3$ truncated to $1$ decimal place. Write down the error intervals for $x$ and $y$.', scheme: 'Answer 4.65 ≤ x < 4.75 and 2.3 ≤ y < 2.4. B1 each.' },
      { id: 'q3', marks: 3, tex: 'A rectangle measures $12.5$ cm by $8.2$ cm, each to $1$ decimal place. Find the upper bound of its area.', scheme: 'Answer 103.4775 cm². B1 for 12.55 or 8.25. M1 for 12.55 × 8.25. A1 for 103.4775.' },
      { id: 'q4', marks: 3, tex: '$a = 9.6$ and $b = 3.2$, both to $1$ decimal place. Find the lower bound of $a - b$ and the upper bound of $\\dfrac{a}{b}$.', scheme: 'Answer LB of a − b = 6.3; UB of a/b = 3.0952… M1 for 9.55 − 3.25. A1 for 6.3. B1 for 9.65 ÷ 3.15 = 3.0952… (accept 3.10).' },
      { id: 'q5', marks: 4, tex: 'A runner covers $100$ m, measured to the nearest metre, in $12.5$ s, measured to the nearest $0.1$ s. Work out the speed to a suitable degree of accuracy. Give a reason for your answer.', scheme: 'Answer 8 m/s (1 s.f.). M1 for 100.5 ÷ 12.45 (= 8.072…). M1 for 99.5 ÷ 12.55 (= 7.928…). A1 for both bounds. A1 for 8 m/s since both round to 8 to 1 s.f. but not to the same 2 s.f.' },
      { id: 'q6', marks: 2, tex: 'Estimate the value of $\\dfrac{612 \\times 0.049}{3.12}$. Show your working.', scheme: 'Answer 10. M1 for 600 × 0.05 / 3 (rounding each to 1 s.f.). A1 for 10.' },
      { id: 'q7', marks: 3, tex: 'The volume of a cube is $500$ cm$^3$, to the nearest $10$ cm$^3$. Find the lower bound of the length of one edge, to $3$ significant figures.', scheme: 'Answer 7.91 cm. B1 for 495. M1 for cube root of 495. A1 for 7.91.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
