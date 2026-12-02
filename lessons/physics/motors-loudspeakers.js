/* Lesson: Electric motors and loudspeakers (AQA GCSE Physics 8463, 4.7.2.3, 4.7.2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'motors-loudspeakers',
    subject: 'physics',
    title: 'Electric motors and loudspeakers',
    spec: ['4.7.2.3', '4.7.2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Fleming’s left-hand rule: field, current, force',
        'Moment = force × perpendicular distance from the pivot',
        'a.c. changes direction repeatedly; d.c. flows one way',
        'Sound is a longitudinal wave made by vibration'] },

      { id: 'b-h', type: 'h', text: 'The d.c. motor (Higher)' },
      { id: 'b-1', type: 'p', lines: ['A coil carrying a current in a magnetic field tends to <b>rotate</b>'] },
      { id: 'b-pr', type: 'box', kind: 'practical', ordered: true, title: 'Why it turns', lines: ['Current flows up one side of the coil and down the other, so in opposite directions',
        'Both sides are in the same field, so the forces on them are in <b>opposite directions</b>: one up, one down',
        'Together the forces have a turning effect (moment), so the coil rotates',
        'Each half turn the <b>split-ring commutator</b> swaps the coil’s connections',
        'The current in the coil reverses, so the side now on the left is always pushed the same way',
        'So the coil keeps turning in the same direction'] },
      { id: 'b-fig', type: 'fig', geo: { w: 500, h: 255, view: [0, 11, 0, 5.2], items: [{ t: 'rect', x0: 0.5, y0: 1.4, x1: 2.2, y1: 3.8, fill: 'redSoft', color: 'red' }, { t: 'rect', x0: 8.8, y0: 1.4, x1: 10.5, y1: 3.8, fill: 'mutedSoft', color: 'ink' }, { t: 'text', at: [1.35, 2.6], text: 'N', color: 'red' }, { t: 'text', at: [9.65, 2.6], text: 'S', color: 'ink' }, { t: 'seg', a: [2.3, 3.7], b: [8.7, 3.7], color: 'green', arrow: true, w: 1.4 }, { t: 'seg', a: [2.3, 1.5], b: [8.7, 1.5], color: 'green', arrow: true, w: 1.4 }, { t: 'seg', a: [3.6, 2.6], b: [7.4, 2.6], color: 'ink', w: 3 }, { t: 'circle', c: [3.6, 2.6], r: 0.3, fill: 'white', color: 'navy' }, { t: 'dot', at: [3.6, 2.6], color: 'navy' }, { t: 'circle', c: [7.4, 2.6], r: 0.3, fill: 'white', color: 'navy' }, { t: 'seg', a: [7.2, 2.4], b: [7.6, 2.8], color: 'navy' }, { t: 'seg', a: [7.2, 2.8], b: [7.6, 2.4], color: 'navy' }, { t: 'seg', a: [3.6, 2.95], b: [3.6, 4.8], color: 'red', arrow: true, w: 3 }, { t: 'seg', a: [7.4, 2.25], b: [7.4, 0.4], color: 'red', arrow: true, w: 3 }, { t: 'dot', at: [5.5, 2.6], color: 'ink' }, { t: 'text', at: [5.5, 2.15], text: 'axle', color: 'muted' }, { t: 'text', at: [3.9, 4.6], text: 'force', color: 'red', pos: 'e' }, { t: 'text', at: [7.7, 0.6], text: 'force', color: 'red', pos: 'e' }, { t: 'text', at: [5.5, 4.1], text: 'field', color: 'green' }] }, alt: 'Coil between magnet poles seen end-on: the left side is pushed up and the right side is pushed down, so the coil turns clockwise.' },
      { id: 'b-2', type: 'p', lines: ['In the diagram: a dot is current out of the page, a cross is current into the page',
        'When the coil is at right angles to the field, the forces have no turning effect',
        '>its motion carries it past this point, and the commutator swaps the current',
        'Turn faster: larger current, stronger magnet, more turns',
        'Reverse the direction: reverse the current <b>or</b> the field'] },

      { id: 'c-h', type: 'h', text: 'Loudspeakers and headphones (Higher)' },
      { id: 'c-1', type: 'p', lines: ['Use the motor effect to turn <b>variations in current</b> into <b>pressure variations in sound waves</b>'] },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'How it works', lines: ['An alternating current passes through a coil attached to a cone',
        'The coil is in the field of a permanent magnet, so it experiences a force',
        'When the current reverses, the force reverses, so the coil and cone move in and out',
        'The cone vibrates at the same frequency as the current',
        'The vibrating cone makes the air vibrate: pressure variations, a sound wave'] },
      { id: 'c-fig', type: 'fig', geo: { w: 500, h: 289, view: [0, 11, 0, 6], items: [{ t: 'poly', pts: [[1, 1], [3.4, 1], [3.4, 1.7], [1.9, 1.7], [1.9, 4.3], [3.4, 4.3], [3.4, 5], [1, 5]], color: 'ink', fill: 'mutedSoft' }, { t: 'rect', x0: 1.9, y0: 2.6, x1: 3.9, y1: 3.4, fill: 'redSoft', color: 'red' }, { t: 'text', at: [2.7, 3], text: 'magnet', color: 'red' }, { t: 'rect', x0: 3.3, y0: 3.5, x1: 4.2, y1: 3.75, fill: 'greenSoft', color: 'green' }, { t: 'rect', x0: 3.3, y0: 2.25, x1: 4.2, y1: 2.5, fill: 'greenSoft', color: 'green' }, { t: 'poly', pts: [[4.2, 3.62], [6.6, 5.4]], color: 'ink', open: true, w: 3 }, { t: 'poly', pts: [[4.2, 2.38], [6.6, 0.6]], color: 'ink', open: true, w: 3 }, { t: 'seg', a: [4.2, 2.38], b: [4.2, 3.62], color: 'ink', w: 2 }, { t: 'seg', a: [4.7, 3], b: [6.1, 3], color: 'navy', arrow: 'both', w: 1.6 }, { t: 'text', at: [6.4, 3], text: 'cone moves in and out', color: 'navy', pos: 'e', dx: -6 }, { t: 'text', at: [3.9, 4.2], text: 'coil', color: 'green' }, { t: 'text', at: [6.8, 5.2], text: 'cone', color: 'ink', pos: 'e' }] }, alt: 'Loudspeaker from the side: a coil around the pole of a permanent magnet is attached to a paper cone which moves in and out.' },
      { id: 'c-2', type: 'p', lines: ['Louder: larger current, larger force, larger amplitude. Higher pitch: higher frequency of current'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['(Higher) Split-ring commutator: reverses the current in the coil every half turn',
        '(Higher) Loudspeaker: current variations → pressure variations'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Motor: opposite forces on the two sides give a moment',
        'Commutator: “reverses the current each half turn so it keeps turning the same way”',
        'Loudspeaker needs a.c.; with d.c. the cone moves once and stays'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: '(Higher) Explain why the forces on the two sides of a motor coil are in opposite directions.', scheme: 'B1 the current flows in opposite directions on the two sides. B1 in the same magnetic field.' },
      { id: 'q2', marks: 2, tex: '(Higher) What is the purpose of the split-ring commutator in a d.c. motor?', scheme: 'B1 reverses the current in the coil every half turn. B1 so the coil keeps rotating in the same direction.' },
      { id: 'q3', marks: 3, tex: '(Higher) Give three ways of making a motor turn faster.', scheme: 'B1 larger current. B1 stronger magnetic field. B1 more turns on the coil.' },
      { id: 'q4', marks: 1, tex: '(Higher) Give one way of reversing the direction of rotation of a d.c. motor.', scheme: 'B1 reverse the current / reverse the field.' },
      { id: 'q5', marks: 2, tex: '(Higher) What energy or signal change does a loudspeaker make?', scheme: 'B1 variations in current in the coil. B1 into pressure variations in sound waves.' },
      { id: 'q6', marks: 3, tex: '(Higher) Explain why a loudspeaker does not give a continuous sound when connected to a battery.', scheme: 'B1 the current is in one direction only, so the force is in one direction. B1 the cone moves once and stays there. B1 no vibration, so no sound wave.' },
      { id: 'q7', marks: 4, tex: '(Higher) Explain how a d.c. motor rotates continuously.', scheme: 'B1 current in the coil in a magnetic field experiences a force. B1 forces on opposite sides are opposite, giving a moment / rotation. B1 the commutator reverses the current every half turn. B1 so the turning effect stays in the same direction.' },
      { id: 'q8', marks: 6, tex: '(Higher) Explain how a loudspeaker turns an alternating current into sound, and how the frequency and size of the current affect the sound.', scheme: 'Levels marking. Indicative content: current in the coil makes a magnetic field / coil is in the field of the permanent magnet; force on the coil (motor effect); alternating current so the force reverses; coil attached to cone, which vibrates; the cone pushes the air, compressions and rarefactions, pressure variations; frequency of vibration equals frequency of the current, so higher frequency gives higher pitch; larger current gives a larger force, larger amplitude, louder. Level 3 (5–6): full chain from current to sound, with the effect of both frequency and size. Level 2 (3–4): some linked steps, with the effect of one. Level 1 (1–2): simple statements.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
