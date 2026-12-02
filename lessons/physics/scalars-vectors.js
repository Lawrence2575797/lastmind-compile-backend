/* Lesson: Scalars, vectors and types of force (AQA GCSE Physics 8463, 4.5.1.1, 4.5.1.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'scalars-vectors',
    subject: 'physics',
    title: 'Scalars, vectors and types of force',
    spec: ['4.5.1.1', '4.5.1.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A <b>force</b> is a push or a pull, measured in newtons (N)',
        'A quantity is something you can measure: a number and a unit',
        'Arrows can show direction; their length can show size'] },

      { id: 'b-h', type: 'h', text: 'Scalars and vectors' },
      { id: 'b-1', type: 'p', lines: ['<b>Scalar</b>: has magnitude (size) only',
        '>e.g. distance, speed, mass, time, energy, temperature',
        '<b>Vector</b>: has magnitude <b>and direction</b>',
        '>e.g. displacement, velocity, acceleration, force, weight, momentum',
        'A vector is drawn as an <b>arrow</b>: length = magnitude, direction = direction'] },
      { id: 'b-fig', type: 'fig', geo: { w: 460, h: 172, view: [0, 10, 0, 3.2], items: [{ t: 'seg', a: [5, 1.6], b: [7, 1.6], color: 'green', arrow: true, w: 2.4 }, { t: 'text', at: [6, 2.1], text: '3 N right', color: 'green' }, { t: 'seg', a: [5, 1.6], b: [1, 1.6], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [3, 2.1], text: '6 N left', color: 'red' }, { t: 'text', at: [5, 0.6], text: 'twice the length = twice the size', color: 'muted' }] }, alt: 'Two arrows from a point. A 3 newton arrow to the right and a 6 newton arrow to the left, twice as long.' },
      { id: 'b-2', type: 'p', lines: ['Opposite directions can be given opposite signs: right is +, left is −'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Speed or velocity?', lines: ['A runner does one lap of a 400 m track and ends where they began',
        '>distance = 400 m (scalar)',
        '>displacement = 0 (vector: straight line from start to finish)'] },

      { id: 'c-h', type: 'h', text: 'Types of force' },
      { id: 'c-1', type: 'p', lines: ['A force is caused by the <b>interaction</b> of two objects: both feel a force',
        '<b>Contact forces</b> (objects touching)',
        '>friction, air resistance, tension, normal contact force',
        '<b>Non-contact forces</b> (objects apart)',
        '>gravitational, electrostatic, magnetic'] },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Meaning of each contact force', lines: ['<b>Normal contact force</b>: pushes at right angles to a surface, stopping objects passing through it',
        '<b>Friction</b>: opposes motion between touching surfaces',
        '<b>Air resistance</b>: friction between an object and the air',
        '<b>Tension</b>: the pull in a stretched rope or wire',
        '<b>Upthrust</b>: upward push on an object in a fluid'] },

      { id: 'd-h', type: 'h', text: 'Interaction pairs' },
      { id: 'd-1', type: 'p', lines: ['A book on a table: the book pushes down on the table and the table pushes up on the book',
        '>two objects, two forces, opposite directions, same type',
        'Magnets: each pulls the other'] },
      { id: 'd-fig', type: 'fig', geo: { w: 460, h: 248, view: [0, 10, 0, 5], items: [{ t: 'rect', x0: 0.8, y0: 0.6, x1: 9.2, y1: 0.8, fill: 'mutedSoft', color: 'muted' }, { t: 'rect', x0: 3.6, y0: 0.8, x1: 6.4, y1: 2.6, fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [6.4, 1.7], b: [8.6, 1.7], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [7.5, 2.15], text: 'push', color: 'red' }, { t: 'seg', a: [3.6, 1], b: [1.5, 1], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [2.4, 1.45], text: 'friction', color: 'navy' }, { t: 'seg', a: [5, 2.6], b: [5, 4.4], color: 'green', arrow: true, w: 2.4 }, { t: 'text', at: [5.2, 3.6], text: 'normal contact force', color: 'green', pos: 'e' }, { t: 'seg', a: [5, 1.7], b: [5, 0.05], color: 'ink', arrow: true, w: 2.4 }, { t: 'text', at: [5.2, 0.3], text: 'weight', color: 'ink', pos: 'e', dy: 8 }] }, alt: 'A box on a surface with a force pushing it to the right, friction to the left, weight down and normal contact force up.' },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Scalar</b>: magnitude only. <b>Vector</b>: magnitude and direction',
        '<b>Contact</b>: touching. <b>Non-contact</b>: not touching'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Distance, speed and mass are scalars; displacement, velocity, force and acceleration are vectors',
        'A velocity answer needs a direction',
        '“Mass” is a scalar; “weight” is a force, so a vector'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is the difference between a scalar and a vector quantity?', scheme: 'B1 a vector has direction as well as magnitude.' },
      { id: 'q2', marks: 2, tex: 'Sort into scalars and vectors: mass, velocity, temperature, force.', scheme: 'B1 scalars: mass, temperature. B1 vectors: velocity, force.' },
      { id: 'q3', marks: 2, tex: 'Give two contact forces and two non-contact forces.', scheme: 'B1 contact: two of friction, air resistance, tension, normal contact force. B1 non-contact: two of gravitational, electrostatic, magnetic.' },
      { id: 'q4', marks: 2, tex: 'A student walks 30 m north then 40 m south. Give the distance and the displacement.', scheme: 'B1 distance 70 m. B1 displacement 10 m south.' },
      { id: 'q5', marks: 2, tex: 'Describe how a vector arrow shows the magnitude and direction of a force.', scheme: 'B1 the length is proportional to the magnitude. B1 the arrow points in the direction of the force.' },
      { id: 'q6', marks: 3, tex: 'A car travels round a roundabout at a constant speed. Explain why its velocity is not constant.', scheme: 'B1 velocity is a vector. B1 it has a direction. B1 the direction of the car is changing, so its velocity is changing.' },
      { id: 'q7', marks: 2, tex: 'A magnet attracts a nail without touching. Explain what kind of force this is and describe the interaction.', scheme: 'B1 a non-contact (magnetic) force. B1 the magnet pulls the nail and the nail pulls the magnet.' },
      { id: 'q8', marks: 4, tex: 'A box rests on the floor and is pulled to the right by a rope, but does not move. Name four forces on the box and give the direction of each.', scheme: 'B1 weight, down. B1 normal contact force, up. B1 tension, right. B1 friction, left.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
