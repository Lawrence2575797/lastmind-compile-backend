/* Lesson: Momentum (AQA GCSE Physics 8463, 4.5.7.1, 4.5.7.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'momentum',
    subject: 'physics',
    title: 'Momentum',
    spec: ['4.5.7.1', '4.5.7.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Mass in kg, velocity in m/s; velocity has direction (sign)',
        'Newton’s third law: equal and opposite forces',
        'Vectors in opposite directions: give one a negative sign'] },

      { id: 'b-h', type: 'h', text: 'Momentum (Higher)' },
      { id: 'b-eq', type: 'eq', tex: 'p = m v' },
      { id: 'b-1', type: 'p', lines: ['$p$ is momentum in <b>kg m/s</b>, $m$ in kg, $v$ in m/s',
        '>a vector: same direction as velocity; opposite directions have opposite signs'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A 1500 kg car at 20 m/s: $p = 1500 \\times 20 =$ <b>30 000 kg m/s</b>'] },

      { id: 'c-h', type: 'h', text: 'Conservation of momentum (Higher)' },
      { id: 'c-1', type: 'p', lines: ['In a <b>closed system</b>: total momentum <b>before</b> an event = total momentum <b>after</b>'] },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Method for collisions and explosions', lines: ['Draw before and after; choose a positive direction',
        'Work out the total momentum before',
        'Write the total after in terms of the unknown',
        'Set equal, solve'] },
      { id: 'c-fig', type: 'fig', geo: { w: 520, h: 238, view: [0, 12, 0, 5], items: [{ t: 'rect', x0: 0.6, y0: 3.2, x1: 2.2, y1: 4.1, fill: 'greenSoft', color: 'green' }, { t: 'text', at: [1.4, 3.65], text: '2 kg', color: 'ink' }, { t: 'rect', x0: 3.6, y0: 3.2, x1: 4.8, y1: 4.1, fill: 'navySoft', color: 'navy' }, { t: 'text', at: [4.2, 3.65], text: '1 kg', color: 'ink' }, { t: 'seg', a: [2.2, 3.65], b: [3.3, 3.65], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [2.8, 4.5], text: '3 m/s', color: 'red' }, { t: 'text', at: [4.2, 4.5], text: 'at rest', color: 'muted' }, { t: 'text', at: [1.4, 2.7], text: 'before', color: 'ink' }, { t: 'rect', x0: 7.2, y0: 3.2, x1: 9.2, y1: 4.1, fill: 'greenSoft', color: 'green' }, { t: 'text', at: [8.2, 3.65], text: '3 kg', color: 'ink' }, { t: 'seg', a: [9.2, 3.65], b: [10.5, 3.65], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [9.9, 4.5], text: '2 m/s', color: 'red' }, { t: 'text', at: [8.2, 2.7], text: 'after', color: 'ink' }, { t: 'text', at: [5.5, 1.4], text: 'total before 2 × 3 = 6; total after 3 × 2 = 6 kg m/s', color: 'ink' }] }, alt: 'Two trolleys before and after a collision: 2 kilograms at 3 metres per second to the right hits a stationary 1 kilogram trolley; they stick together and move off at 2 metres per second.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: collision', lines: ['A 4.0 kg trolley at 2.0 m/s hits a 6.0 kg trolley moving at 1.0 m/s in the same direction. They stick together.',
        '>before: $4.0 \\times 2.0 + 6.0 \\times 1.0 = 14$ kg m/s',
        '>after: $(4.0 + 6.0) v = 14$',
        '>$v =$ <b>1.4 m/s</b>'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Worked example: opposite directions', lines: ['A 3.0 kg ball at 4.0 m/s to the right meets a 2.0 kg ball at 3.0 m/s to the left; they stick',
        '>before: $3.0 \\times 4.0 + 2.0 \\times (-3.0) = 6.0$',
        '>$v = 6.0 \\div 5.0 =$ <b>1.2 m/s to the right</b>'] },
      { id: 'c-ex3', type: 'box', kind: 'example', title: 'Worked example: explosion (recoil)', lines: ['A 500 kg cannon fires a 10 kg ball at 100 m/s',
        '>total before = 0',
        '>after: $10 \\times 100 + 500 v = 0$, so $v =$ <b>−2.0 m/s</b> (backwards)'] },

      { id: 'd-h', type: 'h', text: 'Why momentum is conserved' },
      { id: 'd-1', type: 'p', lines: ['During a collision the forces on the two objects are equal and opposite (Newton’s third law) and act for the same time, so the changes in momentum are equal and opposite and the total stays the same'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['$p = m v$ (kg m/s)',
        '<b>Conservation of momentum</b>: total before = total after in a closed system'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Put signs on velocities before you add',
        '“They stick together” → one mass after',
        'Explosion: starts from rest, so total momentum is zero'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: '(Higher) What is the unit of momentum?', scheme: 'B1 kg m/s.' },
      { id: 'q2', marks: 2, tex: '(Higher) Calculate the momentum of a 0.16 kg cricket ball at 30 m/s.', scheme: 'M1 0.16 × 30. A1 4.8 kg m/s.' },
      { id: 'q3', marks: 2, tex: '(Higher) State the principle of conservation of momentum.', scheme: 'B1 in a closed system, the total momentum before an event. B1 equals the total momentum after.' },
      { id: 'q4', marks: 3, tex: '(Higher) A 2.0 kg trolley at 3.0 m/s collides with a 4.0 kg trolley at rest and they stick together. Calculate their common velocity.', scheme: 'M1 2.0 × 3.0 = 6.0. M1 6.0 = 6.0 v. A1 1.0 m/s.' },
      { id: 'q5', marks: 3, tex: '(Higher) A 60 kg skater at rest pushes a 40 kg skater who moves off at 1.5 m/s. Calculate the velocity of the 60 kg skater.', scheme: 'M1 40 × 1.5 = 60 kg m/s. M1 0 = 60 + 60 v. A1 1.0 m/s in the opposite direction.' },
      { id: 'q6', marks: 3, tex: '(Higher) A 5.0 kg gun fires a 0.020 kg bullet at 400 m/s. Calculate the recoil velocity of the gun.', scheme: 'M1 0.020 × 400 = 8.0 kg m/s. M1 8.0 = 5.0 v. A1 1.6 m/s backwards.' },
      { id: 'q7', marks: 4, tex: '(Higher) A 1200 kg car travelling at 15 m/s to the right hits a 1800 kg van travelling at 5.0 m/s to the left. They stick together. Calculate their velocity after the collision.', scheme: 'M1 1200 × 15 + 1800 × (−5.0) = 18 000 − 9000. M1 9000 = 3000 v. A1 3.0 m/s. B1 to the right.' },
      { id: 'q8', marks: 2, tex: '(Higher) Explain why momentum is conserved in a collision, using Newton’s third law.', scheme: 'B1 the forces on the two objects are equal and opposite and act for the same time. B1 so their momentum changes are equal and opposite, so total change is zero.' },
      { id: 'q9', marks: 2, tex: '(Higher) A firework explodes into two pieces from rest. Explain why they move in opposite directions.', scheme: 'B1 total momentum before is zero, so total after is zero. B1 so the momenta are equal and opposite.' },
      { id: 'q10', marks: 3, tex: '(Higher) A 60 kg skater at rest pushes a 40 kg skater, who moves off at 1.5 m/s. Calculate the velocity of the 60 kg skater.', scheme: 'M1 total momentum before = 0. M1 60 × v = 40 × 1.5. A1 1.0 m/s in the opposite direction.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
