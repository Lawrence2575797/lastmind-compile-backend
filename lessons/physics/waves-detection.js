/* Lesson: Using waves for detection (AQA GCSE Physics 8463, 4.6.1.5). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'waves-detection',
    subject: 'physics',
    title: 'Using waves for detection',
    spec: ['4.6.1.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Sound above 20 kHz is <b>ultrasound</b>',
        'A wave is partly reflected at a boundary between two materials',
        '$s = v t$; an echo travels there and back'] },

      { id: 'b-h', type: 'h', text: 'Ultrasound (Higher)' },
      { id: 'b-1', type: 'p', lines: ['<b>Ultrasound</b>: waves with frequency higher than the upper limit of human hearing (20 kHz)',
        '<b>Partly reflected</b> at each boundary between different media; the rest passes on',
        '>the time taken to return shows how far away the boundary is'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{distance to boundary} = \\frac{v \\times t}{2}' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A pulse takes 0.00010 s to return from a boundary in tissue; speed 1500 m/s',
        '>distance there and back = $1500 \\times 0.00010 = 0.15$ m',
        '>depth = <b>0.075 m</b>'] },
      { id: 'b-2', type: 'p', lines: ['<b>Uses</b>: scanning a fetus, finding tumours, detecting cracks in metal (no harm from ionising radiation)'] },
      { id: 'b-fig', type: 'fig', geo: { w: 440, h: 238, view: [0, 10, 0, 5], items: [{ t: 'rect', x0: 0.5, y0: 0.5, x1: 9.5, y1: 1.6, fill: 'greenSoft', color: 'green' }, { t: 'rect', x0: 0.5, y0: 1.6, x1: 9.5, y1: 2.9, fill: 'navySoft', color: 'navy' }, { t: 'rect', x0: 0.5, y0: 2.9, x1: 9.5, y1: 4.2, fill: 'mutedSoft', color: 'muted' }, { t: 'rect', x0: 2, y0: 4.25, x1: 4, y1: 4.95, fill: 'white', color: 'ink', round: 6 }, { t: 'text', at: [3, 4.6], text: 'transducer', color: 'ink' }, { t: 'seg', a: [2.4, 4.2], b: [2.4, 3], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [2.4, 2.9], b: [2.4, 1.7], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [3.6, 2.95], b: [3.6, 4.1], color: 'green', arrow: true, w: 2 }, { t: 'seg', a: [4.2, 1.65], b: [4.2, 4.1], color: 'green', arrow: true, w: 2 }, { t: 'text', at: [5, 3.6], text: 'echo from top boundary', color: 'green', pos: 'e', dx: -4 }, { t: 'text', at: [5, 2.2], text: 'echo from next boundary', color: 'green', pos: 'e', dx: -4 }] }, alt: 'An ultrasound pulse passing through layers: part is reflected at each boundary and the rest carries on.' },

      { id: 'c-h', type: 'h', text: 'Echo sounding (Higher)' },
      { id: 'c-1', type: 'p', lines: ['Sound pulses sent down from a ship reflect from the sea bed',
        'Depth = speed × time ÷ 2'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A pulse takes 0.20 s to return; speed in water 1500 m/s',
        '>depth = $1500 \\times 0.20 \\div 2 =$ <b>150 m</b>'] },
      { id: 'c-2', type: 'p', lines: ['Uses: depth of sea, finding fish shoals, wrecks'] },

      { id: 'd-h', type: 'h', text: 'Seismic waves (Higher)' },
      { id: 'd-1', type: 'p', lines: ['Earthquakes produce waves that travel through the Earth',
        '<b>P-waves</b>: longitudinal, travel through <b>solids and liquids</b>, faster',
        '<b>S-waves</b>: transverse, travel only through <b>solids</b>'] },
      { id: 'd-pr', type: 'box', kind: 'practical', ordered: true, title: 'What P- and S-waves tell us', lines: ['S-waves are not detected on the far side of the Earth',
        'So the <b>outer core is liquid</b> (S-waves cannot pass through)',
        'P-waves pass through, but their path bends where the speed changes',
        'P-waves slow down in the liquid outer core, so they change direction',
        'So the Earth has a <b>solid crust, solid mantle, liquid outer core and solid inner core</b>'] },
      { id: 'd-fig', type: 'fig', geo: { w: 460, h: 284, view: [0, 13, 0, 7.6], items: [{ t: 'circle', c: [5, 3.8], r: 3.4, fill: 'mutedSoft', color: 'ink' }, { t: 'circle', c: [5, 3.8], r: 1.9, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [5, 3.8], r: 0.65, fill: 'navySoft', color: 'navy' }, { t: 'dot', at: [5, 7.2], color: 'ink' }, { t: 'seg', a: [4.8, 7.1], b: [3.4, 5.1], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [5.2, 7.1], b: [6.6, 5.1], color: 'green', arrow: true, w: 2.4 }, { t: 'poly', pts: [[5, 7.2], [4.4, 5.6], [4.2, 2.1], [4.55, 0.65]], color: 'navy', open: true, w: 2 }, { t: 'seg', a: [4.5, 0.8], b: [4.62, 0.42], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [8.6, 6.8], text: 'earthquake', color: 'ink', pos: 'e', dx: -30 }, { t: 'text', at: [8.5, 5.6], text: 'S: stops at liquid core', color: 'green', pos: 'e' }, { t: 'text', at: [5, 3.8], text: 'solid', color: 'navy' }, { t: 'text', at: [5.4, 2.6], text: 'liquid', color: 'red' }, { t: 'text', at: [7.6, 1.2], text: 'P-wave passes', color: 'navy', pos: 'e', dx: -8 }] }, alt: 'Cross-section of the Earth: S-waves stop at the liquid outer core, P-waves pass through but bend, leaving shadow zones.' },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Ultrasound</b>: above 20 kHz; partly reflected at boundaries',
        'P-waves: longitudinal, solid and liquid. S-waves: transverse, solid only'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Divide by 2 for an echo',
        'S-waves not reaching a detector → liquid layer',
        'Partial reflection at each boundary gives an image'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: '(Higher) What is ultrasound?', scheme: 'B1 sound / waves with a frequency above 20 kHz (the upper limit of human hearing).' },
      { id: 'q2', marks: 3, tex: '(Higher) Explain how ultrasound is used to find the depth of a boundary inside the body.', scheme: 'B1 pulse is partly reflected at the boundary. B1 time for the echo to return is measured. B1 distance = speed × time ÷ 2.' },
      { id: 'q3', marks: 2, tex: '(Higher) A ship’s echo takes 0.16 s to return from the sea bed. Speed of sound in water is 1500 m/s. Calculate the depth.', scheme: 'M1 1500 × 0.16 ÷ 2. A1 120 m.' },
      { id: 'q4', marks: 2, tex: '(Higher) Describe two differences between P-waves and S-waves.', scheme: 'B1 P longitudinal, S transverse. B1 P travel through solids and liquids, S only solids (accept P faster).' },
      { id: 'q5', marks: 3, tex: '(Higher) Explain how seismic waves show that the outer core is liquid.', scheme: 'B1 S-waves cannot travel through liquid. B1 S-waves are not detected on the opposite side of the Earth. B1 so there is a liquid layer.' },
      { id: 'q6', marks: 2, tex: '(Higher) Why is ultrasound preferred to X-rays for scanning a fetus?', scheme: 'B1 ultrasound is not ionising. B1 so there is no risk of damage to cells.' },
      { id: 'q7', marks: 4, tex: '(Higher) A pulse of ultrasound is sent into a metal casting of depth 0.12 m. The speed of ultrasound in the metal is 6000 m/s. A crack reflects a pulse after 0.000030 s. Calculate the depth of the crack, and explain why the pulse from the far side takes longer.', scheme: 'M1 6000 × 0.000030 ÷ 2. A1 0.090 m. B1 far side is further away. B1 so a longer path at the same speed takes a longer time (0.00004 s).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
