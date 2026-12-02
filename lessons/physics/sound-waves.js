/* Lesson: Sound waves (AQA GCSE Physics 8463, 4.6.1.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'sound-waves',
    subject: 'physics',
    title: 'Sound waves',
    spec: ['4.6.1.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Sound is a longitudinal wave with compressions and rarefactions',
        'Frequency in hertz; amplitude shows size',
        'Solids have particles close together, gases far apart'] },

      { id: 'b-h', type: 'h', text: 'How sound travels (Higher)' },
      { id: 'b-1', type: 'p', lines: ['Sound is made by vibrations and travels through a medium as longitudinal waves',
        'In a <b>solid</b>: the vibrations are passed on along the particles',
        '>solids carry sound fastest, then liquids, then gases',
        'Sound cannot travel through a <b>vacuum</b>: no particles to vibrate'] },

      { id: 'c-h', type: 'h', text: 'Hearing (Higher)' },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'How the ear works', lines: ['Sound waves in air reach the <b>eardrum</b> and make it vibrate',
        'The small bones pass the vibration to the inner ear',
        'The inner ear turns it into nerve signals that go to the brain',
        'The conversion of sound into vibration of a solid works only over a <b>limited frequency range</b>',
        'Human hearing: <b>20 Hz to 20 kHz</b>',
        '>this narrows with age and with exposure to loud sound'] },
      { id: 'c-fig', type: 'fig', geo: { w: 520, h: 181, view: [0, 12, 0, 3.6], items: [{ t: 'arc', c: [0.9, 1.9], r: 0.5, from: -25, to: 25, color: 'navy' }, { t: 'arc', c: [0.9, 1.9], r: 1, from: -25, to: 25, color: 'navy' }, { t: 'arc', c: [0.9, 1.9], r: 1.5, from: -25, to: 25, color: 'navy' }, { t: 'arc', c: [0.9, 1.9], r: 2, from: -25, to: 25, color: 'navy' }, { t: 'arc', c: [0.9, 1.9], r: 2.5, from: -25, to: 25, color: 'navy' }, { t: 'seg', a: [4.2, 0.8], b: [4.2, 3], color: 'red', w: 4 }, { t: 'text', at: [4.2, 3.4], text: 'eardrum', color: 'red' }, { t: 'rect', x0: 5.5, y0: 1.45, x1: 7.3, y1: 2.35, fill: 'white', color: 'ink', round: 6 }, { t: 'text', at: [6.4, 1.9], text: 'bones', color: 'ink' }, { t: 'rect', x0: 8.2, y0: 1.45, x1: 10.6, y1: 2.35, fill: 'greenSoft', color: 'green', round: 6 }, { t: 'text', at: [9.4, 1.9], text: 'inner ear', color: 'ink' }, { t: 'seg', a: [4.5, 1.9], b: [5.4, 1.9], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [7.4, 1.9], b: [8.1, 1.9], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [10.7, 1.9], b: [11.6, 1.9], color: 'ink', arrow: true, w: 2.4 }, { t: 'text', at: [11.3, 1.2], text: 'nerve', color: 'muted' }] }, alt: 'Sound waves travel through air, hit the ear drum which vibrates, and the vibration passes to small bones and the inner ear.' },
      { id: 'c-1', type: 'p', lines: ['<b>Pitch</b> depends on frequency: higher frequency = higher pitch',
        '<b>Loudness</b> depends on amplitude: larger amplitude = louder'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Reading a graph', lines: ['Two oscilloscope traces of the same time scale: more waves in the same time = higher frequency (higher pitch); taller = larger amplitude (louder)'] },

      { id: 'd-h', type: 'h', text: 'Using sound: speed through materials' },
      { id: 'd-1', type: 'p', lines: ['Sound speed: air about 330 m/s, water about 1500 m/s, steel about 5000 m/s'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['Sound of frequency 1000 Hz in air ($v$ = 330 m/s): wavelength = $330 \\div 1000 =$ <b>0.33 m</b>',
        'In steel ($v$ = 5000 m/s): frequency the same, wavelength = $5000 \\div 1000 =$ <b>5.0 m</b>'] },
      { id: 'd-2', type: 'p', lines: ['Converting between air and solid changes the wavelength because the speed changes'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Human hearing: 20 Hz to 20 kHz',
        '(Higher) The ear converts sound waves to vibrations of solids over a limited frequency range'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Pitch → frequency; loudness → amplitude',
        'Sound needs a medium; light does not'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: '(Higher) What is the range of human hearing?', scheme: 'B1 20 Hz to 20 kHz (20 000 Hz).' },
      { id: 'q2', marks: 2, tex: '(Higher) Explain why sound cannot travel through a vacuum.', scheme: 'B1 sound is passed on by vibrating particles. B1 there are no particles in a vacuum.' },
      { id: 'q3', marks: 3, tex: '(Higher) Describe how sound waves in the air are converted to nerve signals in the ear.', scheme: 'B1 they make the eardrum vibrate. B1 the vibration passes through the small bones to the inner ear. B1 which makes nerve signals to the brain.' },
      { id: 'q4', marks: 2, tex: '(Higher) Describe how pitch and loudness relate to a sound wave.', scheme: 'B1 pitch depends on frequency. B1 loudness depends on amplitude.' },
      { id: 'q5', marks: 2, tex: '(Higher) A sound has frequency 2.0 kHz and its speed in air is 340 m/s. Calculate its wavelength.', scheme: 'M1 340 ÷ 2000. A1 0.17 m.' },
      { id: 'q6', marks: 3, tex: '(Higher) A sound wave travels from air (340 m/s) into steel (5100 m/s). Its frequency is 850 Hz. Compare its wavelength in each.', scheme: 'M1 340 ÷ 850 = 0.40 m. M1 5100 ÷ 850. A1 6.0 m, 15 times longer.' },
      { id: 'q7', marks: 2, tex: '(Higher) Explain why older people may not hear high-pitched sounds.', scheme: 'B1 the range of frequencies the ear can convert to vibration narrows. B1 high frequencies (near 20 kHz) no longer detected.' },
      { id: 'q8', marks: 4, tex: '(Higher) Explain why we hear a limited range of frequencies, and what happens when a sound with a frequency of 25 kHz reaches a person’s ear.', scheme: 'B1 the ear converts sound waves to vibrations of solid parts. B1 only over a limited range of frequencies. B1 about 20 Hz to 20 kHz. B1 25 kHz is above this, so it is not heard (ultrasound).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
