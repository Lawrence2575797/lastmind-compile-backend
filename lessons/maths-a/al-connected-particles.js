/* Lesson: Connected particles and pulleys (Edexcel A level 9MA0, M8.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-connected-particles',
    subject: 'maths-a',
    title: 'Connected particles and pulleys',
    spec: ['M8.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Towing' },
      { id: 'a-1', type: 'p', lines: ['Objects joined by a light inextensible rope or a rigid tow bar have the same acceleration',
        '>whole system: internal forces (the tension) cancel, so use total mass and external forces',
        '>each object on its own: the tension appears, so this finds it',
        'A tow bar can push as well as pull: if the car brakes, the tow bar is in thrust'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Car and trailer', lines: ['Car $1000$ kg, trailer $400$ kg, driving force $2400$ N, resistances $500$ N (car) and $200$ N (trailer)',
        '>whole system: $2400 - 700 = 1400a$, $a = 1.21$ m s⁻²',
        '>trailer alone: $T - 200 = 400a$, $T = 686$ N'] },

      { id: 'b-h', type: 'h', text: 'Pulleys' },
      { id: 'b-1', type: 'p', lines: ['A smooth pulley changes the direction of the string but not the tension',
        '>write $F = ma$ for each particle in its own direction of motion',
        '>add the equations to remove $T$'] },
      { id: 'b-fig', type: 'fig', geo: { w: 300, h: 260, view: [-3, 3, -5, 1.4], items: [
        { t: 'circle', c: [0, 0], r: 0.6, color: M, w: 2 }, { t: 'seg', a: [0, 0.6], b: [0, 1.3], color: M, w: 2 },
        { t: 'seg', a: [-0.6, 0], b: [-0.6, -2.2], color: B }, { t: 'seg', a: [0.6, 0], b: [0.6, -3.2], color: B },
        { t: 'rect', x0: -1.2, x1: 0, y0: -3.4, y1: -2.2, color: G, fill: 'greenSoft', label: '5 kg' },
        { t: 'rect', x0: 0.1, x1: 1.1, y0: -4.2, y1: -3.2, color: G, fill: 'greenSoft', label: '3 kg' },
        { t: 'vec', a: [-0.6, -1.4], b: [-0.6, -0.6], color: R, label: 'T', pos: 'w' }, { t: 'vec', a: [0.6, -2.4], b: [0.6, -1.6], color: R, label: 'T', pos: 'e' }] },
        alt: 'Masses of 5 kg and 3 kg hang on either side of a smooth pulley, joined by a string with tension T acting upwards on each.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: '5 kg and 3 kg over a pulley', lines: ['$5$ kg moves down: $5g - T = 5a$',
        '>$3$ kg moves up: $T - 3g = 3a$',
        '>add: $2g = 8a$, $a = 2.45$ m s⁻²; then $T = 36.75$ N',
        'The force on the pulley from the string is $2T = 73.5$ N'] },
      { id: 'b-2', type: 'p', lines: ['Table and pulley: $4$ kg on a smooth table, $1$ kg hanging over the edge',
        '>$4$ kg: $T = 4a$; $1$ kg: $g - T = a$',
        '>$a = \\tfrac{g}{5} = 1.96$ m s⁻², $T = 7.84$ N',
        'When a string goes slack or a particle hits the ground, the other particle carries on with its speed at that moment, now with a new acceleration'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Same acceleration only while the string is taut',
        'Use each particle’s own direction of motion as positive',
        'Whole system for $a$, single particle for $T$'] },
    ],
    questions: [
      { id: 'q1', marks: 5, tex: 'A car of mass $1000$ kg tows a trailer of mass $400$ kg using a light rigid tow bar. The driving force is $2400$ N and the resistances are $500$ N on the car and $200$ N on the trailer. Find the acceleration and the tension in the tow bar.', scheme: 'M1 whole system 2400 − 700 = 1400a. A1 a = 1.21 m s⁻². M1 trailer T − 200 = 400a. A1 T = 686 N. B1 (or car equation used consistently).' },
      { id: 'q2', marks: 5, tex: 'Particles of mass $5$ kg and $3$ kg are connected by a light inextensible string over a smooth fixed pulley and released from rest. Find the acceleration, the tension, and the force exerted on the pulley by the string.', scheme: 'M1 5g − T = 5a. M1 T − 3g = 3a. A1 a = 2.45 m s⁻². A1 T = 36.75 N. B1 2T = 73.5 N.' },
      { id: 'q3', marks: 4, tex: 'A $4$ kg block on a smooth horizontal table is joined by a light inextensible string over a smooth pulley at the edge to a $1$ kg particle hanging freely. Find the acceleration and the tension.', scheme: 'M1 T = 4a. M1 g − T = a. A1 a = 1.96 m s⁻². A1 T = 7.84 N.' },
      { id: 'q4', marks: 4, tex: 'In the previous question the $1$ kg particle starts $0.5$ m above the floor. Find its speed when it hits the floor, and the block’s acceleration afterwards.', scheme: 'M1 v² = 2(1.96)(0.5). A1 1.4 m s⁻¹. B1 string goes slack. A1 block’s acceleration is 0 (smooth table): it moves on at 1.4 m s⁻¹.' },
      { id: 'q5', marks: 2, tex: 'Explain why the modelling assumption that the string is inextensible is needed in connected particle problems.', scheme: 'B1 the particles then move the same distance. B1 so they have the same speed and acceleration.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
