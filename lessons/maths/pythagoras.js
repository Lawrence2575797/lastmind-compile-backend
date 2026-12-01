/* Lesson: Pythagoras' theorem (Edexcel GCSE Higher, G20). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'pythagoras',
    subject: 'maths',
    title: 'Pythagoras’ theorem',
    spec: ['G20'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The theorem' },
      { id: 'a-1', type: 'p', lines: ['In a right-angled triangle, the longest side is the <b>hypotenuse</b>',
        '>it is opposite the right angle',
        'Pythagoras’ theorem links the three sides:',
        '>$$a^2 + b^2 = c^2$$',
        '>>$c$ is the hypotenuse; $a$ and $b$ are the shorter sides'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 440, h: 360, view: [-1, 9, -1, 8],
        items: [
          { t: 'poly', pts: [[0, 0], [4, 0], [0, 3]], fill: 'white', color: G, w: 2.4 },
          { t: 'angle', at: [0, 0], a: [4, 0], b: [0, 3], right: true, color: M },
          { t: 'poly', pts: [[0, 0], [4, 0], [4, -4], [0, -4]], fill: 'navySoft', color: B },
          { t: 'poly', pts: [[0, 0], [0, 3], [-3, 3], [-3, 0]], fill: 'navySoft', color: B },
          { t: 'poly', pts: [[4, 0], [0, 3], [3, 7], [7, 4]], fill: 'greenSoft', color: G },
          { t: 'text', at: [2, -2], text: '16', big: true, color: B }, { t: 'text', at: [-1.5, 1.5], text: '9', big: true, color: B }, { t: 'text', at: [3.5, 3.5], text: '25', big: true, color: G },
          { t: 'text', at: [2, 0.4], text: '4', color: M }, { t: 'text', at: [0.4, 1.5], text: '3', color: M },
        ] },
        callouts: [
          { at: [7, 4], lines: ['The square on the hypotenuse has area $25$', '>side $5$'] },
          { at: [4, -2], lines: ['The squares on the other two sides: $9 + 16 = 25$', '>$3^2 + 4^2 = 5^2$'] },
        ],
        alt: 'A 3-4-5 right-angled triangle with a square drawn on each side: areas 9 and 16 on the shorter sides and 25 on the hypotenuse.' },
      { id: 'a-recap', type: 'box', kind: 'recap', title: 'Squares and square roots', lines: ['$5^2 = 25$ and $\\sqrt{25} = 5$',
        '>a square root undoes a square',
        'Leave exact answers as surds when asked: $\\sqrt{50} = 5\\sqrt{2}$'] },

      { id: 'b-h', type: 'h', text: 'Finding a side' },
      { id: 'b-1', type: 'p', lines: ['The hypotenuse: <b>add</b> the squares, then square root',
        '>shorter sides $6$ and $8$: $c^2 = 36 + 64 = 100$, so $c = 10$',
        'A shorter side: <b>subtract</b> from the hypotenuse squared',
        '>hypotenuse $13$, one side $5$: $a^2 = 169 - 25 = 144$, so $a = 12$'] },
      { id: 'b-2', type: 'p', lines: ['Quick check: the hypotenuse must be the longest side',
        '>if your “shorter side” comes out longer, you added instead of subtracting'] },

      { id: 'c-h', type: 'h', text: 'Using it in problems' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Distance between two points', lines: ['Find the distance from $A(1, 2)$ to $B(7, 10)$',
        '>across $7 - 1 = 6$, up $10 - 2 = 8$',
        '>>' + '$$AB = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Isosceles triangle', lines: ['An isosceles triangle has sides $10$, $10$ and $12$ cm. Find its area.',
        '>split it down the middle: two right-angled triangles with base $6$ and hypotenuse $10$',
        '>>height $= \\sqrt{100 - 36} = 8$ cm',
        '>>area $= \\tfrac{1}{2} \\times 12 \\times 8 = 48$ cm²'] },
      { id: 'c-1', type: 'p', lines: ['Converse: if $a^2 + b^2 = c^2$, the triangle <b>is</b> right-angled',
        '>$7, 24, 25$: $49 + 576 = 625$ ✓, so it has a right angle'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Find the hypotenuse (opposite the right angle)',
        'Hypotenuse: add the squares, square root',
        'Shorter side: subtract the squares, square root',
        'Check the hypotenuse is the longest'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'A right-angled triangle has shorter sides $9$ cm and $12$ cm. Find the hypotenuse.', scheme: 'Answer 15 cm. M1 for 81 + 144. M1 for √225. A1 for 15.' },
      { id: 'q2', marks: 3, tex: 'A ladder $6.5$ m long leans against a wall with its foot $2.5$ m from the wall. How high up the wall does it reach?', scheme: 'Answer 6 m. M1 for 6.5² − 2.5². M1 for √36. A1 for 6.' },
      { id: 'q3', marks: 3, tex: 'Find the distance between $(-2, 3)$ and $(4, -5)$.', scheme: 'Answer 10. M1 for differences 6 and 8. M1 for √(36 + 64). A1 for 10.' },
      { id: 'q4', marks: 2, tex: 'Is a triangle with sides $8$ cm, $15$ cm and $17$ cm right-angled? Show how you decide.', scheme: 'Answer yes. M1 for 64 + 225 = 289. A1 for = 17², so right-angled.' },
      { id: 'q5', marks: 4, tex: 'A rectangle measures $5$ cm by $x$ cm. Its diagonal is $13$ cm. Find its area.', scheme: 'Answer 60 cm². M1 for x² = 169 − 25. A1 for x = 12. M1 for 5 × 12. A1 for 60.' },
      { id: 'q6', marks: 3, tex: 'Find the exact length of the diagonal of a square of side $4$ cm, in its simplest surd form.', scheme: 'Answer 4√2 cm. M1 for √(16 + 16). M1 for √32. A1 for 4√2.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
