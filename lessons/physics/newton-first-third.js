/* Lesson: Newton’s first and third laws (AQA GCSE Physics 8463, 4.5.6.2.1, 4.5.6.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'newton-first-third',
    subject: 'physics',
    title: 'Newton’s first and third laws',
    spec: ['4.5.6.2.1', '4.5.6.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Resultant force: the single force equal to all the forces together',
        'Velocity includes direction; a change of direction is a change of velocity',
        'Vector arrows in the same direction add, opposite directions subtract'] },

      { id: 'b-h', type: 'h', text: 'Newton’s first law' },
      { id: 'b-1', type: 'p', lines: ['If the resultant force on an object is <b>zero</b>',
        '><b>at rest</b>: it stays at rest',
        '><b>moving</b>: it continues at the <b>same velocity</b> (same speed, same direction)',
        'It needs a resultant force to <b>change</b> an object’s velocity: speed or direction',
        'So an object keeps moving without a force pushing it: the force is needed to overcome friction'] },
      { id: 'b-fig', type: 'fig', geo: { w: 500, h: 203, view: [0, 10, 0, 3.6], items: [{ t: 'rect', x0: 0.5, y0: 0.4, x1: 9.5, y1: 0.6, fill: 'mutedSoft', color: 'muted' }, { t: 'rect', x0: 3.5, y0: 0.9, x1: 6.5, y1: 2.1, fill: 'greenSoft', color: 'green' }, { t: 'circle', c: [4.2, 0.8], r: 0.28, fill: 'white', color: 'ink' }, { t: 'circle', c: [5.8, 0.8], r: 0.28, fill: 'white', color: 'ink' }, { t: 'seg', a: [6.5, 1.5], b: [8.7, 1.5], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [3.5, 1.5], b: [1.3, 1.5], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [7.6, 2], text: 'driving force', color: 'red' }, { t: 'text', at: [2.3, 2], text: 'resistive force', color: 'navy' }, { t: 'text', at: [5, 3], text: 'equal: velocity does not change', color: 'ink' }] }, alt: 'A car moving to the right at constant velocity with driving force and resistive forces of equal size.' },
      { id: 'b-2', type: 'p', lines: ['Vehicle at steady speed: driving force = resistive forces (resultant zero)'] },

      { id: 'c-h', type: 'h', text: 'Inertia (Higher)' },
      { id: 'c-1', type: 'p', lines: ['<b>Inertia</b>: the tendency of an object to continue in its state of rest or uniform motion',
        '<b>Inertial mass</b>: how difficult it is to change the velocity of an object'] },
      { id: 'c-eq', type: 'eq', tex: '\\text{inertial mass} = \\frac{F}{a}' },
      { id: 'c-2', type: 'p', lines: ['>a large inertial mass needs a large force for the same acceleration'] },

      { id: 'd-h', type: 'h', text: 'Newton’s third law' },
      { id: 'd-1', type: 'p', lines: ['When two objects interact, they exert <b>equal and opposite</b> forces on each other',
        '>the two forces are the <b>same size and type</b>, <b>opposite directions</b>, and act on <b>different objects</b>'] },
      { id: 'd-fig', type: 'fig', geo: { w: 460, h: 206, view: [0, 10, 0, 4], items: [{ t: 'rect', x0: 6.6, y0: 0.6, x1: 7.4, y1: 3.6, fill: 'mutedSoft', color: 'muted' }, { t: 'circle', c: [3.2, 2.9], r: 0.4, fill: 'white', color: 'ink', w: 2 }, { t: 'seg', a: [3.2, 2.5], b: [3.2, 1.3], color: 'ink', w: 2 }, { t: 'seg', a: [3.2, 1.3], b: [2.7, 0.6], color: 'ink', w: 2 }, { t: 'seg', a: [3.2, 1.3], b: [3.7, 0.6], color: 'ink', w: 2 }, { t: 'seg', a: [3.2, 2.2], b: [4.4, 2.2], color: 'ink', w: 2 }, { t: 'seg', a: [4.4, 2.2], b: [6.4, 2.2], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [6.6, 1.6], b: [4.6, 1.6], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [5.4, 2.65], text: 'on wall', color: 'red' }, { t: 'text', at: [5.4, 1.2], text: 'on person', color: 'navy' }] }, alt: 'A person pushing on a wall: the hand pushes the wall right, and the wall pushes the hand left with an equal force.' },
      { id: 'd-2', type: 'p', lines: ['Force pair: Earth pulls the apple down (gravitational); apple pulls the Earth up (gravitational)',
        '>not a pair: weight of a book and normal force (same object, different types)',
        'Walking: foot pushes ground back, ground pushes foot forward',
        'Rocket: gases pushed down, rocket pushed up'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Identifying a pair', lines: ['A box on a table: “Earth pulls box down” and “box pulls Earth up”: a Newton’s third law pair',
        '“Box weight down” and “normal contact force up” are <b>balanced</b> but not a pair (both act on the box)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['First law: no resultant force → at rest or constant velocity',
        'Third law: equal and opposite forces of the same type on different objects',
        '(Higher) <b>Inertia</b>: tendency to stay at rest or keep moving'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Equal and opposite” must also say “on different objects”',
        'Constant velocity means zero resultant force, not zero force',
        'Do not mix a balanced pair with a third law pair'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'State Newton’s first law.', scheme: 'B1 if the resultant force is zero, an object at rest stays at rest. B1 a moving object continues at constant velocity.' },
      { id: 'q2', marks: 1, tex: 'A book is on a table. Which force is equal and opposite to the book’s weight under Newton’s third law?', scheme: 'B1 the gravitational pull of the book on the Earth.' },
      { id: 'q3', marks: 2, tex: 'State Newton’s third law.', scheme: 'B1 when two objects interact, they exert equal and opposite forces on each other. B1 the forces act on different objects.' },
      { id: 'q4', marks: 2, tex: 'A cyclist moves at a constant 6 m/s on level ground. Explain what you can say about the forces on the cyclist.', scheme: 'B1 the resultant force is zero. B1 the driving force equals the resistive forces.' },
      { id: 'q5', marks: 3, tex: 'A man leans on a wall with a force of 80 N to the left. Give the size and direction of the force of the wall on the man, and explain.', scheme: 'B1 80 N. B1 to the right. B1 Newton’s third law: the forces are equal and opposite.' },
      { id: 'q6', marks: 3, tex: 'Explain how a rocket moves upwards, using Newton’s third law.', scheme: 'B1 the rocket pushes gases downwards. B1 the gases push the rocket upwards with an equal force. B1 so there is an upward resultant force if this is greater than the weight.' },
      { id: 'q7', marks: 2, tex: '(Higher) What is meant by inertia, and how does it relate to mass?', scheme: 'B1 tendency to stay at rest or keep moving at constant velocity. B1 greater mass, greater inertia / harder to change velocity.' },
      { id: 'q8', marks: 2, tex: 'Explain why passengers move forward when a bus brakes suddenly.', scheme: 'B1 they continue at the same velocity (Newton’s first law / inertia). B1 because there is no force on them to slow them down as quickly as the bus.' },
      { id: 'q9', marks: 4, tex: 'A student says “if a force acts on an object it will move, and if no force acts it will stop”. Discuss whether the student is correct.', scheme: 'B1 a resultant force changes the velocity, not just any force. B1 if forces are balanced an object at rest stays at rest. B1 a moving object with balanced forces keeps moving at constant velocity. B1 it stops only because of friction (a force), not because there is no force.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
