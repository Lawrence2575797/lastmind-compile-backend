/* Lesson: The electromagnetic spectrum (AQA GCSE Physics 8463, 4.6.2.1, 4.6.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'em-spectrum',
    subject: 'physics',
    title: 'The electromagnetic spectrum',
    spec: ['4.6.2.1', '4.6.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Transverse waves; $v = f \\lambda$',
        'Frequency and wavelength: longer wavelength, lower frequency (same speed)',
        'Electrons in atoms can move between energy levels'] },

      { id: 'b-h', type: 'h', text: 'What electromagnetic waves are' },
      { id: 'b-1', type: 'p', lines: ['All are <b>transverse</b> waves',
        'Transfer <b>energy</b> from a source to an absorber',
        'All travel at the <b>same speed</b> in a vacuum: $3.0 \\times 10^8$ m/s',
        'Make a <b>continuous spectrum</b>; grouped by wavelength and frequency'] },
      { id: 'b-fig', type: 'fig', geo: { w: 620, h: 203, view: [0, 14, 0, 4], items: [{ t: 'rect', x0: 0.3, y0: 1.6, x1: 2.15, y1: 2.8, fill: 'navySoft', color: 'navy' }, { t: 'text', at: [1.22, 2.2], text: 'radio', color: 'ink', small: false }, { t: 'rect', x0: 2.22, y0: 1.6, x1: 4.07, y1: 2.8, fill: 'navySoft', color: 'navy' }, { t: 'text', at: [3.14, 2.2], text: 'microwave', color: 'ink', small: false }, { t: 'rect', x0: 4.14, y0: 1.6, x1: 5.99, y1: 2.8, fill: 'redSoft', color: 'red' }, { t: 'text', at: [5.06, 2.2], text: 'infrared', color: 'ink', small: false }, { t: 'rect', x0: 6.06, y0: 1.6, x1: 7.91, y1: 2.8, fill: 'greenSoft', color: 'green' }, { t: 'text', at: [6.98, 2.2], text: 'visible', color: 'ink', small: false }, { t: 'rect', x0: 7.98, y0: 1.6, x1: 9.83, y1: 2.8, fill: 'mutedSoft', color: 'muted' }, { t: 'text', at: [8.9, 2.2], text: 'ultraviolet', color: 'ink', small: false }, { t: 'rect', x0: 9.9, y0: 1.6, x1: 11.75, y1: 2.8, fill: 'mutedSoft', color: 'muted' }, { t: 'text', at: [10.82, 2.2], text: 'X-ray', color: 'ink', small: false }, { t: 'rect', x0: 11.82, y0: 1.6, x1: 13.67, y1: 2.8, fill: 'mutedSoft', color: 'muted' }, { t: 'text', at: [12.74, 2.2], text: 'gamma', color: 'ink', small: false }, { t: 'seg', a: [0.3, 0.8], b: [13.7, 0.8], color: 'ink', arrow: true, w: 2.4 }, { t: 'text', at: [7, 0.35], text: 'shorter wavelength, higher frequency, more energy', color: 'ink' }, { t: 'text', at: [1.2, 3.3], text: '10³ m', color: 'muted' }, { t: 'text', at: [12.6, 3.3], text: '10⁻¹² m', color: 'muted' }] }, alt: 'The electromagnetic spectrum from radio to gamma: wavelength getting shorter and frequency getting higher.' },
      { id: 'b-2', type: 'p', lines: ['Order from long to short wavelength: <b>radio, microwave, infrared, visible (red to violet), ultraviolet, X-ray, gamma</b>',
        'Visible light is the only part our eyes detect',
        'Changes in <b>electrons or nuclei</b> can emit EM waves',
        '>radio from oscillating charges; visible from electrons dropping levels; gamma from nuclei'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: order', lines: ['Red light: wavelength about $7 \\times 10^{-7}$ m; blue about $4 \\times 10^{-7}$ m, so blue has the higher frequency',
        '$f = 3.0 \\times 10^8 \\div 4.0 \\times 10^{-7} =$ <b>$7.5 \\times 10^{14}$ Hz</b>'] },

      { id: 'c-h', type: 'h', text: 'How materials respond' },
      { id: 'c-1', type: 'p', lines: ['When EM waves reach a substance they may be',
        '>absorbed, transmitted, refracted or reflected; different wavelengths are treated differently',
        'When absorbed: energy is transferred; temperature can rise',
        '<b>Radio waves</b> (Higher): can be produced by oscillations in electrical circuits',
        '>when radio waves are absorbed, they can induce an alternating current in a circuit of the <b>same frequency</b> as the wave'] },

      { id: 'd-h', type: 'h', text: 'Hazards' },
      { id: 'd-1', type: 'p', lines: ['Ionising: <b>X-rays and gamma rays</b>; ultraviolet can be ionising',
        '>damage DNA in cells: mutations, cancer',
        '<b>Dose</b> depends on the energy absorbed and the type of radiation',
        'Ultraviolet: skin ageing, skin cancer, eye damage',
        'X-ray and gamma: can cause mutations and cancer, can kill cells'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['EM spectrum: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma',
        'All transverse and at $3.0 \\times 10^8$ m/s in a vacuum',
        '(Higher) Radio waves can be made by, and can induce, currents of the same frequency'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Order the groups before thinking about frequency or wavelength',
        'All have the same speed in a vacuum; do not say light is fastest',
        'Ionising starts at ultraviolet'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which type of electromagnetic wave has the longest wavelength?', scheme: 'B1 radio.' },
      { id: 'q2', marks: 2, tex: 'Give two properties that all electromagnetic waves have in common.', scheme: 'B1 transverse. B1 travel at 3 × 10⁸ m/s (same speed) in a vacuum.' },
      { id: 'q3', marks: 3, tex: 'List the seven groups of electromagnetic waves in order of increasing frequency.', scheme: 'B1 radio, microwave, infrared. B1 visible, ultraviolet. B1 X-ray, gamma.' },
      { id: 'q4', marks: 2, tex: 'Why does a microwave have a lower frequency than visible light?', scheme: 'B1 its wavelength is longer. B1 the speed is the same, so f = v ÷ λ is smaller.' },
      { id: 'q5', marks: 2, tex: 'Give two effects of X-rays or gamma rays on living cells.', scheme: 'B1 can damage DNA / cause mutations. B1 cause cancer / kill cells.' },
      { id: 'q6', marks: 3, tex: '(Higher) Describe how radio waves are produced and how they can make a current in a receiver.', scheme: 'B1 produced by oscillations in electrical circuits. B1 when absorbed by an aerial. B1 they induce an alternating current with the same frequency as the wave.' },
      { id: 'q7', marks: 2, tex: 'Calculate the wavelength of an electromagnetic wave of frequency $5.0 \\times 10^{9}$ Hz. ($3.0 \\times 10^8$ m/s)', scheme: 'M1 3.0 × 10⁸ ÷ 5.0 × 10⁹. A1 0.060 m.' },
      { id: 'q8', marks: 4, tex: 'Compare radio waves and gamma rays. Include wavelength, frequency, source and one hazard or use of each.', scheme: 'B1 radio has the longer wavelength (lower frequency) / gamma the shortest. B1 radio from oscillating currents; gamma from changes in the nucleus. B1 radio not ionising: used for communication. B1 gamma ionising: can cause cancer but used for sterilising / treatment.' },
      { id: 'q9', marks: 4, tex: 'Explain how the hazards of ultraviolet, X-rays and gamma rays can be reduced, and why the same precautions are not needed for radio waves.', scheme: 'B1 ultraviolet: sunscreen / clothing. B1 X-rays and gamma: lead shielding, distance, short time. B1 these are ionising and can damage DNA. B1 radio waves are not ionising / lower energy.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
