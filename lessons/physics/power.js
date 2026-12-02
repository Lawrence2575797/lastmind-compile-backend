/* Lesson: Power (AQA GCSE Physics 8463, 4.1.1.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'power',
    subject: 'physics',
    title: 'Power',
    spec: ['4.1.1.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Energy transferred and <b>work done</b> are both measured in joules',
        'Time in seconds: 2 minutes = 120 s, 1 hour = 3600 s',
        'Work done = force × distance; lifting: energy = $m g h$',
        '1 kW = 1000 W, 1 MW = 1 000 000 W'] },

      { id: 'b-h', type: 'h', text: 'What power is' },
      { id: 'b-1', type: 'p', lines: ['<b>Power</b> is the rate at which energy is transferred, or the rate at which work is done',
        '>“rate” means how much each second'] },
      { id: 'b-eq', type: 'eq', tex: 'P = \\frac{E}{t} \\qquad P = \\frac{W}{t}' },
      { id: 'b-2', type: 'p', lines: ['$P$ in <b>watts</b> (W), $E$ or $W$ in joules, $t$ in seconds',
        '<b>1 watt is 1 joule per second</b>'] },
      { id: 'b-3', type: 'p', lines: ['Power is not energy',
        '>two lifts raise the same load by the same height: both do the <b>same work</b>',
        '>the one that does it in less time has <b>more power</b>'] },
      { id: 'b-fig', type: 'fig', plot: { w: 480, h: 280, x: [0, 40], y: [0, 8000], stepX: 10, stepY: 2000, gridX: 5, gridY: 1000, xLabel: 'time (s)', yLabel: 'work done (J)', polylines: [{ pts: [[0, 0], [10, 6000]], color: 'red' }, { pts: [[0, 0], [30, 6000]], color: 'green' }], lines: [{ from: [0, 6000], to: [30, 6000], color: 'muted', dash: true }], dots: [{ at: [10, 6000], color: 'red', label: 'A: 600 W', pos: 'n' }, { at: [30, 6000], color: 'green', label: 'B: 200 W', pos: 'n' }] }, alt: 'Graph of work done against time for two motors. Both reach 6000 joules; motor A reaches it in 10 seconds, a steeper line, and motor B in 30 seconds.' },
      { id: 'b-4', type: 'p', lines: ['On this graph the <b>gradient is the power</b>'] },

      { id: 'c-h', type: 'h', text: 'Using the equation' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: a motor', lines: ['An electric motor lifts a 50 kg load by 12 m in 20 s',
        '>work done = $m g h = 50 \\times 9.8 \\times 12 = 5880$ J',
        '>power = $5880 \\div 20 =$ <b>294 W</b>'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Worked example: energy from power', lines: ['A 2.2 kW kettle is on for 3 minutes',
        '>$P = 2200$ W, $t = 180$ s',
        '>$E = P t = 2200 \\times 180 =$ <b>396 000 J</b>'] },
      { id: 'c-ex3', type: 'box', kind: 'example', title: 'Worked example: time', lines: ['How long does a 60 W lamp take to transfer 9000 J?',
        '>$t = E \\div P = 9000 \\div 60 =$ <b>150 s</b>'] },

      { id: 'd-h', type: 'h', text: 'Measuring your own power' },
      { id: 'd-pr', type: 'box', kind: 'practical', ordered: true, title: 'Finding the power of a person climbing stairs', lines: ['Measure your mass with scales and work out your weight: $W = m g$',
        'Measure the <b>vertical</b> height of the stairs (height of one step × number of steps)',
        'Time how long it takes to walk up with a stopwatch; repeat and take a mean',
        'Work done = weight × height; power = work done ÷ time'] },
      { id: 'd-safe', type: 'box', kind: 'practical', title: 'Hazards and safety', lines: ['Trips and falls: clear the stairs, walk or run carefully, hold the rail if unsteady; do not take part if unwell'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Power</b>: the rate at which energy is transferred, or at which work is done',
        '$P = E \\div t$, $P = W \\div t$; 1 W = 1 J/s'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Change minutes to seconds and kW to W first',
        '“More powerful” means more energy transferred <b>each second</b>, not more energy in total'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Define power.', scheme: 'B1 the rate at which energy is transferred / work is done.' },
      { id: 'q2', marks: 2, tex: 'A motor transfers 7200 J in 40 s. Calculate its power.', scheme: 'M1 7200 ÷ 40. A1 180 W.' },
      { id: 'q3', marks: 2, tex: 'How much energy does a 1.5 kW heater transfer in 10 minutes?', scheme: 'M1 1500 × 600. A1 900 000 J.' },
      { id: 'q4', marks: 2, tex: 'A 25 W motor does 400 J of work. Calculate the time taken.', scheme: 'M1 400 ÷ 25. A1 16 s.' },
      { id: 'q5', marks: 3, tex: 'A 65 kg student climbs stairs of vertical height 4.0 m in 5.2 s. Calculate the student’s power. (g = 9.8 N/kg)', scheme: 'M1 work = 65 × 9.8 × 4.0 = 2548 J. M1 ÷ 5.2. A1 490 W.' },
      { id: 'q6', marks: 2, tex: 'Two cranes lift identical loads through the same height. Crane X takes 30 s and crane Y takes 45 s. Compare the work done and the power.', scheme: 'B1 the same work is done by each. B1 X has more power because it does the work in less time.' },
      { id: 'q7', marks: 3, tex: 'A 900 W microwave oven transfers 108 kJ. Calculate how long it was on, in minutes.', scheme: 'M1 108 000 ÷ 900. A1 120 s. B1 2 minutes.' },
      { id: 'q8', marks: 4, tex: 'A 2.0 kW electric motor lifts a 120 kg load at a steady speed. All of its output power is used to lift the load. Calculate the height the load rises in 6.0 s. (g = 9.8 N/kg)', scheme: 'M1 E = 2000 × 6.0 = 12 000 J. M1 12 000 = 120 × 9.8 × h. M1 h = 12 000 ÷ 1176. A1 10.2 m.' },
      { id: 'q9', marks: 4, tex: 'Describe how you could measure the power of a student running up a flight of stairs.', scheme: 'B1 measure the mass (or weight) with scales. B1 measure the vertical height of the stairs with a tape measure. B1 time the run with a stopwatch, repeat and take a mean. B1 power = weight × height ÷ time.' },
      { id: 'q10', marks: 3, tex: 'A motor lifts a 20 kg load through 3.0 m in 4.0 s. Calculate its useful power (g = 9.8 N/kg).', scheme: 'M1 20 × 9.8 × 3.0 = 588 J. M1 588 ÷ 4.0. A1 147 W.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
