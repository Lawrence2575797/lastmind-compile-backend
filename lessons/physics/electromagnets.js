/* Lesson: Magnetic field of a current (AQA GCSE Physics 8463, 4.7.2.1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'electromagnets',
    subject: 'physics',
    title: 'Magnetic field of a current',
    spec: ['4.7.2.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Current: rate of flow of charge, from + to − in a circuit',
        'Field direction: the force on a north pole',
        'Iron can become an induced magnet'] },

      { id: 'b-h', type: 'h', text: 'A straight wire' },
      { id: 'b-1', type: 'p', lines: ['A current in a wire produces a <b>magnetic field</b> around the wire',
        '>circles centred on the wire, at right angles to it',
        'Strength increases with a <b>larger current</b> and <b>closer</b> to the wire',
        'Direction: <b>right-hand grip rule</b>',
        '>thumb along the current, fingers curl in the direction of the field'] },
      { id: 'b-fig', type: 'fig', geo: { w: 420, h: 243, view: [0, 10, 0, 5.4], items: [{ t: 'circle', c: [5, 2.7], r: 0.8, fill: 'none', color: 'green' }, { t: 'circle', c: [5, 2.7], r: 1.5, fill: 'none', color: 'green' }, { t: 'circle', c: [5, 2.7], r: 2.4, fill: 'none', color: 'green' }, { t: 'circle', c: [5, 2.7], r: 0.25, fill: 'white', color: 'red' }, { t: 'dot', at: [5, 2.7], color: 'red' }, { t: 'seg', a: [5.1, 3.5], b: [4.85, 3.5], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [5.1, 4.2], b: [4.85, 4.2], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [5.1, 5.1], b: [4.85, 5.1], color: 'green', arrow: true, w: 2.4 }, { t: 'text', at: [7.7, 3.4], text: 'field', color: 'green', pos: 'e' }, { t: 'text', at: [7.6, 2.2], text: 'current out of the page', color: 'red', pos: 'e' }] }, alt: 'A wire seen end on with current coming out of the page; circular field lines go anticlockwise and get further apart.' },

      { id: 'c-h', type: 'h', text: 'A solenoid' },
      { id: 'c-1', type: 'p', lines: ['Wire wound into a coil is a <b>solenoid</b>',
        '>the fields of all the turns add up, so the field is <b>stronger</b>',
        '>inside: <b>strong and uniform</b> (parallel, equally spaced lines)',
        '>outside: the same shape as a bar magnet’s field'] },
      { id: 'c-fig', type: 'fig', geo: { w: 480, h: 268, view: [0, 11.5, 0, 6], items: [{ t: 'poly', pts: [[3.42, 3], [3.415, 3.187], [3.401, 3.366], [3.378, 3.529], [3.347, 3.669], [3.31, 3.779], [3.268, 3.856], [3.223, 3.895], [3.177, 3.895], [3.132, 3.856], [3.09, 3.779], [3.053, 3.669], [3.022, 3.529], [2.999, 3.366], [2.985, 3.187], [2.98, 3], [2.985, 2.813], [2.999, 2.634], [3.022, 2.471], [3.053, 2.331], [3.09, 2.221], [3.132, 2.144], [3.177, 2.105], [3.223, 2.105], [3.268, 2.144], [3.31, 2.221], [3.347, 2.331], [3.378, 2.471], [3.401, 2.634], [3.415, 2.813]], color: 'red', fill: 'none' }, { t: 'poly', pts: [[4.17, 3], [4.165, 3.187], [4.151, 3.366], [4.128, 3.529], [4.097, 3.669], [4.06, 3.779], [4.018, 3.856], [3.973, 3.895], [3.927, 3.895], [3.882, 3.856], [3.84, 3.779], [3.803, 3.669], [3.772, 3.529], [3.749, 3.366], [3.735, 3.187], [3.73, 3], [3.735, 2.813], [3.749, 2.634], [3.772, 2.471], [3.803, 2.331], [3.84, 2.221], [3.882, 2.144], [3.927, 2.105], [3.973, 2.105], [4.018, 2.144], [4.06, 2.221], [4.097, 2.331], [4.128, 2.471], [4.151, 2.634], [4.165, 2.813]], color: 'red', fill: 'none' }, { t: 'poly', pts: [[4.92, 3], [4.915, 3.187], [4.901, 3.366], [4.878, 3.529], [4.847, 3.669], [4.81, 3.779], [4.768, 3.856], [4.723, 3.895], [4.677, 3.895], [4.632, 3.856], [4.59, 3.779], [4.553, 3.669], [4.522, 3.529], [4.499, 3.366], [4.485, 3.187], [4.48, 3], [4.485, 2.813], [4.499, 2.634], [4.522, 2.471], [4.553, 2.331], [4.59, 2.221], [4.632, 2.144], [4.677, 2.105], [4.723, 2.105], [4.768, 2.144], [4.81, 2.221], [4.847, 2.331], [4.878, 2.471], [4.901, 2.634], [4.915, 2.813]], color: 'red', fill: 'none' }, { t: 'poly', pts: [[5.67, 3], [5.665, 3.187], [5.651, 3.366], [5.628, 3.529], [5.597, 3.669], [5.56, 3.779], [5.518, 3.856], [5.473, 3.895], [5.427, 3.895], [5.382, 3.856], [5.34, 3.779], [5.303, 3.669], [5.272, 3.529], [5.249, 3.366], [5.235, 3.187], [5.23, 3], [5.235, 2.813], [5.249, 2.634], [5.272, 2.471], [5.303, 2.331], [5.34, 2.221], [5.382, 2.144], [5.427, 2.105], [5.473, 2.105], [5.518, 2.144], [5.56, 2.221], [5.597, 2.331], [5.628, 2.471], [5.651, 2.634], [5.665, 2.813]], color: 'red', fill: 'none' }, { t: 'poly', pts: [[6.42, 3], [6.415, 3.187], [6.401, 3.366], [6.378, 3.529], [6.347, 3.669], [6.31, 3.779], [6.268, 3.856], [6.223, 3.895], [6.177, 3.895], [6.132, 3.856], [6.09, 3.779], [6.053, 3.669], [6.022, 3.529], [5.999, 3.366], [5.985, 3.187], [5.98, 3], [5.985, 2.813], [5.999, 2.634], [6.022, 2.471], [6.053, 2.331], [6.09, 2.221], [6.132, 2.144], [6.177, 2.105], [6.223, 2.105], [6.268, 2.144], [6.31, 2.221], [6.347, 2.331], [6.378, 2.471], [6.401, 2.634], [6.415, 2.813]], color: 'red', fill: 'none' }, { t: 'poly', pts: [[7.17, 3], [7.165, 3.187], [7.151, 3.366], [7.128, 3.529], [7.097, 3.669], [7.06, 3.779], [7.018, 3.856], [6.973, 3.895], [6.927, 3.895], [6.882, 3.856], [6.84, 3.779], [6.803, 3.669], [6.772, 3.529], [6.749, 3.366], [6.735, 3.187], [6.73, 3], [6.735, 2.813], [6.749, 2.634], [6.772, 2.471], [6.803, 2.331], [6.84, 2.221], [6.882, 2.144], [6.927, 2.105], [6.973, 2.105], [7.018, 2.144], [7.06, 2.221], [7.097, 2.331], [7.128, 2.471], [7.151, 2.634], [7.165, 2.813]], color: 'red', fill: 'none' }, { t: 'poly', pts: [[7.92, 3], [7.915, 3.187], [7.901, 3.366], [7.878, 3.529], [7.847, 3.669], [7.81, 3.779], [7.768, 3.856], [7.723, 3.895], [7.677, 3.895], [7.632, 3.856], [7.59, 3.779], [7.553, 3.669], [7.522, 3.529], [7.499, 3.366], [7.485, 3.187], [7.48, 3], [7.485, 2.813], [7.499, 2.634], [7.522, 2.471], [7.553, 2.331], [7.59, 2.221], [7.632, 2.144], [7.677, 2.105], [7.723, 2.105], [7.768, 2.144], [7.81, 2.221], [7.847, 2.331], [7.878, 2.471], [7.901, 2.634], [7.915, 2.813]], color: 'red', fill: 'none' }, { t: 'seg', a: [2.2, 2.6], b: [9, 2.6], color: 'green', arrow: true, w: 1.6 }, { t: 'seg', a: [2.2, 3], b: [9, 3], color: 'green', arrow: true, w: 1.6 }, { t: 'seg', a: [2.2, 3.4], b: [9, 3.4], color: 'green', arrow: true, w: 1.6 }, { t: 'poly', pts: [[9.2, 3.5], [9.189, 3.649], [9.156, 3.797], [9.101, 3.944], [9.024, 4.087], [8.926, 4.227], [8.808, 4.363], [8.67, 4.493], [8.512, 4.617], [8.337, 4.734], [8.146, 4.844], [7.938, 4.945], [7.716, 5.037], [7.481, 5.12], [7.234, 5.193], [6.978, 5.255], [6.712, 5.307], [6.44, 5.348], [6.163, 5.377], [5.882, 5.394], [5.6, 5.4], [5.318, 5.394], [5.037, 5.377], [4.76, 5.348], [4.488, 5.307], [4.222, 5.255], [3.966, 5.193], [3.719, 5.12], [3.484, 5.037], [3.262, 4.945], [3.054, 4.844], [2.863, 4.734], [2.688, 4.617], [2.53, 4.493], [2.392, 4.363], [2.274, 4.227], [2.176, 4.087], [2.099, 3.944], [2.044, 3.797], [2.011, 3.649], [2, 3.5]], color: 'green', open: true, w: 1.6 }, { t: 'seg', a: [5.8, 5.4], b: [5.4, 5.4], color: 'green', arrow: true, w: 1.6 }, { t: 'poly', pts: [[9.2, 2.5], [9.189, 2.351], [9.156, 2.203], [9.101, 2.056], [9.024, 1.913], [8.926, 1.773], [8.808, 1.637], [8.67, 1.507], [8.512, 1.383], [8.337, 1.266], [8.146, 1.156], [7.938, 1.055], [7.716, 0.963], [7.481, 0.88], [7.234, 0.807], [6.978, 0.745], [6.712, 0.693], [6.44, 0.652], [6.163, 0.623], [5.882, 0.606], [5.6, 0.6], [5.318, 0.606], [5.037, 0.623], [4.76, 0.652], [4.488, 0.693], [4.222, 0.745], [3.966, 0.807], [3.719, 0.88], [3.484, 0.963], [3.262, 1.055], [3.054, 1.156], [2.863, 1.266], [2.688, 1.383], [2.53, 1.507], [2.392, 1.637], [2.274, 1.773], [2.176, 1.913], [2.099, 2.056], [2.044, 2.203], [2.011, 2.351], [2, 2.5]], color: 'green', open: true, w: 1.6 }, { t: 'seg', a: [5.8, 0.6], b: [5.4, 0.6], color: 'green', arrow: true, w: 1.6 }, { t: 'text', at: [9.6, 3], text: 'N', color: 'ink', pos: 'e' }, { t: 'text', at: [1.5, 3], text: 'S', color: 'ink' }] }, alt: 'Solenoid: straight parallel field lines inside, and curved lines outside like those of a bar magnet.' },
      { id: 'c-2', type: 'p', lines: ['Make it stronger: larger current, more turns on the same length, <b>iron core</b>',
        '>the core becomes an induced magnet and adds its own field',
        '<b>Electromagnet</b>: a solenoid with an iron core',
        '>can be switched on and off, and its strength and direction changed with the current'] },

      { id: 'd-h', type: 'h', text: 'Devices that use electromagnets' },
      { id: 'd-pr', type: 'box', kind: 'practical', ordered: true, title: 'Electromagnetic relay: a small current switches a large one', lines: ['A small current flows in the coil',
        'The iron core becomes magnetised and attracts an iron armature',
        'The armature turns on its pivot and closes the contacts of the second circuit',
        'The large current flows in the second circuit',
        'When the coil current stops, the core loses its magnetism, the spring opens the contacts'] },
      { id: 'd-pr2', type: 'box', kind: 'practical', ordered: true, title: 'Electric bell', lines: ['Current in the coil: the electromagnet attracts the iron arm and the hammer hits the bell',
        'As the arm moves, it breaks the circuit at the contact',
        'The electromagnet loses its magnetism, and a spring pulls the arm back',
        'The circuit is made again and the cycle repeats'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Scrap yard crane', lines: ['Switch on: iron and steel attracted. Switch off: dropped. A permanent magnet could not release them'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Solenoid: strong uniform field inside; bar-magnet shape outside',
        '<b>Electromagnet</b>: solenoid with an iron core'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Increase the number of turns <b>in the same length</b>',
        'For devices, follow the chain: current → magnetised → attracts → contact',
        'Iron core, not steel: it loses its magnetism when the current stops'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is a solenoid?', scheme: 'B1 a coil of wire (carrying a current).' },
      { id: 'q2', marks: 2, tex: 'State two ways of increasing the strength of the field around a straight wire at a given point or near it.', scheme: 'B1 larger current. B1 closer to the wire.' },
      { id: 'q3', marks: 2, tex: 'Describe the magnetic field inside a solenoid.', scheme: 'B1 strong. B1 uniform.' },
      { id: 'q4', marks: 3, tex: 'Give three ways to make the magnetic field of a solenoid stronger.', scheme: 'B1 larger current. B1 more turns (in the same length). B1 add an iron core.' },
      { id: 'q5', marks: 2, tex: 'Explain why adding an iron core makes the field of a solenoid stronger.', scheme: 'B1 the iron becomes an induced magnet. B1 its field adds to the field of the solenoid.' },
      { id: 'q6', marks: 3, tex: 'A wire runs vertically through a card and carries a current upwards. Describe the field on the card and how its strength changes.', scheme: 'B1 circles centred on the wire. B1 anticlockwise seen from above. B1 weaker further from the wire (circles further apart).' },
      { id: 'q7', marks: 2, tex: 'Explain why an electromagnet, rather than a permanent magnet, is used in a scrap-yard crane.', scheme: 'B1 it can be switched off. B1 so the metal can be released.' },
      { id: 'q8', marks: 4, tex: 'Explain how a relay allows a small current to switch on a large current.', scheme: 'B1 small current in the coil makes a magnetic field. B1 the core is magnetised and attracts the iron armature. B1 the armature turns and closes the contacts. B1 so the large current flows in the second circuit.' },
      { id: 'q9', marks: 4, tex: 'Explain how an electric bell keeps ringing while its switch is closed.', scheme: 'B1 current magnetises the electromagnet, which attracts the arm so the hammer hits the bell. B1 this breaks the circuit. B1 the electromagnet loses its magnetism and the spring pulls the arm back. B1 the circuit is made again and the cycle repeats.' },
      { id: 'q10', marks: 6, tex: 'Plan an investigation into how the number of turns on an electromagnet affects its strength.', scheme: 'Levels marking. Indicative content: insulated wire wound on an iron nail; power supply, ammeter, variable resistor; change turns, e.g. 10, 20, 30, 40, 50; measure strength by number of paper clips held, or mass of iron held, or reading on a balance; same current kept constant with the variable resistor; same core, same wire, coils over the same length; repeats and means; switch off between readings as the wire gets hot; low voltage; graph of strength against turns. Level 3 (5–6): a workable method with measurements, control of current, repeats and safety. Level 2 (3–4): a method that would give some results. Level 1 (1–2): simple relevant steps.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
