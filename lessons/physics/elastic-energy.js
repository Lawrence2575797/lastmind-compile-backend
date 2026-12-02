/* Lesson: Elastic potential energy (AQA GCSE Physics 8463, 4.1.1.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'elastic-energy',
    subject: 'physics',
    title: 'Elastic potential energy',
    spec: ['4.1.1.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['<b>Extension</b>: how much longer something gets = stretched length − original length',
        'Newton (N) is the unit of force',
        'Convert centimetres to metres: 4.0 cm = 0.040 m',
        'Square first: $0.040^2 = 0.0016$'] },

      { id: 'b-h', type: 'h', text: 'Storing energy by stretching' },
      { id: 'b-1', type: 'p', lines: ['When you stretch or squash a spring, a force moves its ends, so <b>work is done</b>',
        '>energy is transferred mechanically to the spring’s <b>elastic potential energy</b> store',
        '>when it is released, the store falls and usually a kinetic store rises'] },
      { id: 'b-fig', type: 'fig', geo: { w: 500, h: 314, view: [0, 10, 0, 6], items: [{ t: 'seg', a: [1, 5.6], b: [4, 5.6], color: 'ink', w: 3 }, { t: 'seg', a: [6, 5.6], b: [9, 5.6], color: 'ink', w: 3 }, { t: 'poly', pts: [[2.5, 5.6], [2.928, 5.545], [2.765, 5.49], [2.235, 5.435], [2.072, 5.38], [2.5, 5.325], [2.928, 5.27], [2.765, 5.215], [2.235, 5.16], [2.072, 5.105], [2.5, 5.05], [2.928, 4.995], [2.765, 4.94], [2.235, 4.885], [2.072, 4.83], [2.5, 4.775], [2.928, 4.72], [2.765, 4.665], [2.235, 4.61], [2.072, 4.555], [2.5, 4.5], [2.928, 4.445], [2.765, 4.39], [2.235, 4.335], [2.072, 4.28], [2.5, 4.225], [2.928, 4.17], [2.765, 4.115], [2.235, 4.06], [2.072, 4.005], [2.5, 3.95], [2.928, 3.895], [2.765, 3.84], [2.235, 3.785], [2.072, 3.73], [2.5, 3.675], [2.928, 3.62], [2.765, 3.565], [2.235, 3.51], [2.072, 3.455], [2.5, 3.4]], color: 'green', open: true, w: 2.2 }, { t: 'poly', pts: [[7.5, 5.6], [7.928, 5.51], [7.765, 5.42], [7.235, 5.33], [7.072, 5.24], [7.5, 5.15], [7.928, 5.06], [7.765, 4.97], [7.235, 4.88], [7.072, 4.79], [7.5, 4.7], [7.928, 4.61], [7.765, 4.52], [7.235, 4.43], [7.072, 4.34], [7.5, 4.25], [7.928, 4.16], [7.765, 4.07], [7.235, 3.98], [7.072, 3.89], [7.5, 3.8], [7.928, 3.71], [7.765, 3.62], [7.235, 3.53], [7.072, 3.44], [7.5, 3.35], [7.928, 3.26], [7.765, 3.17], [7.235, 3.08], [7.072, 2.99], [7.5, 2.9], [7.928, 2.81], [7.765, 2.72], [7.235, 2.63], [7.072, 2.54], [7.5, 2.45], [7.928, 2.36], [7.765, 2.27], [7.235, 2.18], [7.072, 2.09], [7.5, 2]], color: 'green', open: true, w: 2.2 }, { t: 'seg', a: [2.5, 3.4], b: [9, 3.4], color: 'muted', dash: true, w: 1.6 }, { t: 'seg', a: [7.5, 2], b: [9, 2], color: 'muted', dash: true, w: 1.6 }, { t: 'seg', a: [8.7, 3.38], b: [8.7, 2.02], color: 'navy', arrow: 'both', w: 1.6 }, { t: 'text', at: [8.9, 2.7], text: 'extension e', color: 'navy', pos: 'e', dx: -4 }, { t: 'seg', a: [7.5, 2], b: [7.5, 0.7], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [7.7, 1.1], text: 'F', color: 'red', pos: 'e' }, { t: 'text', at: [2.5, 2.8], text: 'unstretched', color: 'muted' }] }, alt: 'A spring before and after stretching: the stretched spring is longer by the extension e, with a force F pulling down.' },
      { id: 'b-eq', type: 'eq', tex: 'E_e = \\tfrac{1}{2} k e^2' },
      { id: 'b-2', type: 'p', lines: ['$E_e$ in joules (J)',
        '$k$ is the <b>spring constant</b> in newtons per metre (N/m): how stiff the spring is',
        '$e$ is the <b>extension</b> (or compression) in metres (m)',
        'Only works while the spring is <b>not stretched past its limit of proportionality</b>',
        'Extension is squared: double the extension, <b>four</b> times the energy'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: energy stored', lines: ['A spring with $k$ = 200 N/m is stretched by 12 cm',
        '>convert: $e$ = 0.12 m',
        '>$E_e = \\tfrac{1}{2} \\times 200 \\times 0.12^2$',
        '>$= 100 \\times 0.0144 =$ <b>1.44 J</b>'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: finding the extension', lines: ['A spring with $k$ = 500 N/m stores 10 J',
        '>$10 = \\tfrac{1}{2} \\times 500 \\times e^2 = 250\\,e^2$',
        '>$e^2 = 0.040$, so $e = 0.20$ m = <b>20 cm</b>'] },

      { id: 'c-h', type: 'h', text: 'Elastic to kinetic to gravitational' },
      { id: 'c-1', type: 'p', lines: ['A toy is launched by a compressed spring: elastic → kinetic → gravitational',
        'If nothing is dissipated, the same number of joules moves along'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: a launched ball', lines: ['A spring ($k$ = 800 N/m) compressed by 5.0 cm launches a 0.040 kg ball straight up',
        '>elastic store: $\\tfrac{1}{2} \\times 800 \\times 0.050^2 = 1.0$ J',
        '>launch speed: $\\tfrac{1}{2} \\times 0.040 \\times v^2 = 1.0$, so $v^2 = 50$, $v =$ <b>7.1 m/s</b>',
        '>height: $0.040 \\times 9.8 \\times h = 1.0$, so $h =$ <b>2.6 m</b>'] },
      { id: 'c-2', type: 'p', lines: ['Real height is less: energy goes to the thermal store of the spring, ball and air'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['$E_e = \\tfrac{1}{2} k e^2$ (below the limit of proportionality)',
        '<b>Extension</b>: increase in length, not the total length',
        '<b>Spring constant</b>: stiffness, in N/m'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['If you are given two lengths, subtract them to get the extension',
        'Convert cm to m before squaring: it is the most common lost mark',
        'Chain questions: work out the joules once, then set them equal to the next store'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What does the spring constant of a spring tell you?', scheme: 'B1 how stiff it is / the force needed per metre of extension.' },
      { id: 'q2', marks: 2, tex: 'A spring with spring constant 60 N/m is stretched by 0.10 m. Calculate the energy stored.', scheme: 'M1 0.5 × 60 × 0.10². A1 0.30 J.' },
      { id: 'q3', marks: 3, tex: 'A spring is 8.0 cm long unstretched and 14.0 cm long when stretched. Its spring constant is 250 N/m. Calculate the elastic potential energy.', scheme: 'B1 e = 6.0 cm = 0.060 m. M1 0.5 × 250 × 0.060². A1 0.45 J.' },
      { id: 'q4', marks: 2, tex: 'The extension of a spring is doubled. Explain what happens to the energy stored.', scheme: 'B1 it becomes four times bigger. B1 because the energy depends on the extension squared.' },
      { id: 'q5', marks: 3, tex: 'A spring stores 4.5 J when its extension is 0.15 m. Calculate its spring constant.', scheme: 'M1 4.5 = 0.5 × k × 0.15². M1 k = 9.0 ÷ 0.0225. A1 400 N/m.' },
      { id: 'q6', marks: 2, tex: 'Why might the equation give the wrong energy for a spring stretched a long way?', scheme: 'B1 it may be past its limit of proportionality. B1 so the extension is no longer proportional to the force / the equation no longer applies.' },
      { id: 'q7', marks: 4, tex: 'A catapult with spring constant 450 N/m is stretched by 0.20 m and fires a 0.050 kg stone. Calculate the maximum speed of the stone.', scheme: 'M1 Ee = 0.5 × 450 × 0.20² = 9.0 J. M1 0.5 × 0.050 × v² = 9.0. M1 v² = 360. A1 19 m/s.' },
      { id: 'q8', marks: 2, tex: 'Describe the energy changes when a trampolinist is at the lowest point and then moves upwards off the trampoline.', scheme: 'B1 elastic potential store of the trampoline decreases. B1 kinetic store, then gravitational potential store, of the person increases.' },
      { id: 'q9', marks: 4, tex: 'A 60 kg bungee jumper falls 40 m from rest to the lowest point. At that point all the energy is in the elastic store of the cord, which has stretched 20 m. Calculate the spring constant of the cord. (g = 9.8 N/kg)', scheme: 'M1 Ep lost = 60 × 9.8 × 40 = 23 520 J. M1 23 520 = 0.5 × k × 20². M1 k = 23 520 ÷ 200. A1 118 N/m (accept 120).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
