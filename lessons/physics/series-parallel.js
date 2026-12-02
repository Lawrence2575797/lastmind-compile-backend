/* Lesson: Series and parallel circuits (AQA GCSE Physics 8463, 4.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'series-parallel',
    subject: 'physics',
    title: 'Series and parallel circuits',
    spec: ['4.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Current: rate of flow of charge, same all round a single loop',
        'Potential difference: energy per coulomb',
        '$V = I R$'] },

      { id: 'b-h', type: 'h', text: 'Series circuits' },
      { id: 'b-1', type: 'p', lines: ['One loop: each component follows the next'] },
      { id: 'b-fig', type: 'fig', geo: { w: 460, h: 265, view: [0, 10, 0, 5.4], items: [{ t: 'poly', pts: [[1.5, 1.2], [8.5, 1.2], [8.5, 4.2], [1.5, 4.2]], color: 'ink', w: 2 }, { t: 'rect', x0: 4.58, y0: 4.12, x1: 5.42, y1: 4.28, fill: 'white', color: 'white', w: 2 }, { t: 'seg', a: [4.58, 3.8], b: [4.58, 4.6], color: 'ink' }, { t: 'seg', a: [4.8, 4], b: [4.8, 4.4], color: 'ink', w: 4 }, { t: 'seg', a: [4.88, 4.2], b: [5.12, 4.2], color: 'muted', dash: true, w: 1.6 }, { t: 'seg', a: [5.2, 3.8], b: [5.2, 4.6], color: 'ink' }, { t: 'seg', a: [5.42, 4], b: [5.42, 4.4], color: 'ink', w: 4 }, { t: 'rect', x0: 2.8, y0: 1.02, x1: 3.8, y1: 1.38, fill: 'white', color: 'ink', w: 2 }, { t: 'rect', x0: 6.2, y0: 1.02, x1: 7.2, y1: 1.38, fill: 'white', color: 'ink', w: 2 }, { t: 'text', at: [5, 5.1], text: '12 V', color: 'ink' }, { t: 'text', at: [3.3, 0.5], text: '4 Ω: 8 V', color: 'green' }, { t: 'text', at: [6.7, 0.5], text: '2 Ω: 4 V', color: 'green' }, { t: 'seg', a: [1.5, 3.1], b: [1.5, 2.3], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [1.7, 2.7], text: '2 A', color: 'red', pos: 'e', dx: -4 }, { t: 'seg', a: [8.5, 2.3], b: [8.5, 3.1], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [8.3, 2.7], text: '2 A', color: 'red', pos: 'w', dx: 4 }] }, alt: 'A series circuit: a 12 volt battery with two resistors, 4 ohms and 2 ohms. The current is 2 amps everywhere, and the p.d.s across the resistors are 8 volts and 4 volts.' },
      { id: 'b-2', type: 'p', lines: ['<b>Current</b>: the same through each component',
        '<b>P.d.</b>: the supply p.d. is <b>shared</b> between components',
        '<b>Resistance</b>: the total is the <b>sum</b>'] },
      { id: 'b-eq', type: 'eq', tex: 'R_{\\text{total}} = R_1 + R_2' },
      { id: 'b-3', type: 'p', lines: ['Why: charge must go through every resistor, so each one makes it harder; each coulomb gives up part of its energy in each component',
        'Cells in series: their p.d.s add, if they point the same way'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['12 V battery, 4 Ω and 2 Ω in series',
        '>total = 4 + 2 = 6 Ω',
        '>$I = 12 \\div 6 =$ <b>2 A</b> everywhere',
        '>p.d.s: $2 \\times 4 = 8$ V and $2 \\times 2 = 4$ V (add to 12 V)'] },

      { id: 'c-h', type: 'h', text: 'Parallel circuits' },
      { id: 'c-1', type: 'p', lines: ['More than one path: each component is in its own branch'] },
      { id: 'c-fig', type: 'fig', geo: { w: 460, h: 307, view: [0, 10, 0, 6.4], items: [{ t: 'poly', pts: [[1.5, 2.6], [8.5, 2.6], [8.5, 5.4], [1.5, 5.4]], color: 'ink', w: 2 }, { t: 'poly', pts: [[1.5, 2.6], [1.5, 0.9], [8.5, 0.9], [8.5, 2.6]], color: 'ink', open: true, w: 2 }, { t: 'rect', x0: 4.58, y0: 5.32, x1: 5.42, y1: 5.48, fill: 'white', color: 'white', w: 2 }, { t: 'seg', a: [4.58, 5], b: [4.58, 5.8], color: 'ink' }, { t: 'seg', a: [4.8, 5.2], b: [4.8, 5.6], color: 'ink', w: 4 }, { t: 'seg', a: [4.88, 5.4], b: [5.12, 5.4], color: 'muted', dash: true, w: 1.6 }, { t: 'seg', a: [5.2, 5], b: [5.2, 5.8], color: 'ink' }, { t: 'seg', a: [5.42, 5.2], b: [5.42, 5.6], color: 'ink', w: 4 }, { t: 'rect', x0: 4.5, y0: 2.42, x1: 5.5, y1: 2.78, fill: 'white', color: 'ink', w: 2 }, { t: 'rect', x0: 4.5, y0: 0.72, x1: 5.5, y1: 1.08, fill: 'white', color: 'ink', w: 2 }, { t: 'dot', at: [1.5, 2.6], color: 'ink' }, { t: 'dot', at: [8.5, 2.6], color: 'ink' }, { t: 'text', at: [5, 6.2], text: '12 V', color: 'ink' }, { t: 'text', at: [5, 3.2], text: '4 Ω', color: 'green' }, { t: 'text', at: [5, 1.5], text: '12 Ω', color: 'green' }, { t: 'seg', a: [1.5, 4.2], b: [1.5, 3.4], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [1.7, 3.9], text: '4 A', color: 'red', pos: 'e', dx: -4 }, { t: 'seg', a: [2.4, 2.6], b: [3.2, 2.6], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [2.8, 3], text: '3 A', color: 'red' }, { t: 'seg', a: [2.4, 0.9], b: [3.2, 0.9], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [2.8, 1.3], text: '1 A', color: 'red' }] }, alt: 'A parallel circuit: a 12 volt battery with a 4 ohm resistor and a 12 ohm resistor in separate branches. The branch currents are 3 amps and 1 amp, and the current from the battery is 4 amps.' },
      { id: 'c-2', type: 'p', lines: ['<b>P.d.</b>: the <b>same across each branch</b>',
        '<b>Current</b>: the total from the supply is the <b>sum</b> of the branch currents',
        '<b>Resistance</b>: the total is <b>less than the smallest</b> branch resistance',
        '>why: each branch gives charge another path, so for the same p.d. more current flows, and $R = V \\div I$ is smaller'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['12 V across 4 Ω and 12 Ω in parallel',
        '>branch currents: $12 \\div 4 = 3$ A, $12 \\div 12 = 1$ A',
        '>total = 3 + 1 = <b>4 A</b>',
        '>total resistance = $12 \\div 4 =$ <b>3 Ω</b> (less than 4 Ω)'] },
      { id: 'c-3', type: 'p', lines: ['You do not need a formula for the total of resistors in parallel at GCSE'] },

      { id: 'd-h', type: 'h', text: 'Which is used where' },
      { id: 'd-1', type: 'p', lines: ['House lights and sockets are in parallel',
        '>each gets the full mains p.d., and can be switched on and off separately',
        '>if one breaks, the others still work',
        'Fairy lights in series: one breaks and all go out'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Series</b>: same current, p.d. shared, resistances add',
        '<b>Parallel</b>: same p.d., currents add, total resistance less than the smallest'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Two-loop problems: find what is the same first (current in series, p.d. in parallel)',
        '“Why does total resistance fall when a resistor is added in parallel?” → more paths → more total current for the same p.d.'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Two resistors of 5 Ω and 8 Ω are in series. What is their total resistance?', scheme: 'B1 13 Ω.' },
      { id: 'q2', marks: 2, tex: 'Two lamps are in parallel across a 6 V battery. What is the p.d. across each lamp, and why?', scheme: 'B1 6 V. B1 components in parallel have the same p.d. across them.' },
      { id: 'q3', marks: 3, tex: 'A 9.0 V battery is connected to 10 Ω and 20 Ω resistors in series. Calculate the current and the p.d. across the 20 Ω resistor.', scheme: 'M1 9.0 ÷ 30. A1 0.30 A. A1 6.0 V.' },
      { id: 'q4', marks: 2, tex: 'Explain why adding a resistor in parallel decreases the total resistance of a circuit.', scheme: 'B1 there is another path for the charge. B1 so the total current increases for the same p.d.' },
      { id: 'q5', marks: 3, tex: 'Resistors of 6.0 Ω and 3.0 Ω are in parallel across 6.0 V. Calculate the current from the battery.', scheme: 'M1 6.0 ÷ 6.0 = 1.0 A. M1 6.0 ÷ 3.0 = 2.0 A. A1 3.0 A.' },
      { id: 'q6', marks: 2, tex: 'Give two reasons why lights in a house are wired in parallel.', scheme: 'B1 each has the full mains p.d. / works at full brightness. B1 each can be switched separately / if one fails the others work.' },
      { id: 'q7', marks: 2, tex: 'Three 1.5 V cells in series are connected to a 9.0 Ω resistor. Calculate the current.', scheme: 'B1 4.5 V. A1 0.50 A.' },
      { id: 'q8', marks: 4, tex: 'A 12 V supply is connected to a 5.0 Ω resistor in series with a lamp. The current is 0.80 A. Calculate the p.d. across the lamp and its resistance.', scheme: 'M1 p.d. across resistor = 0.80 × 5.0 = 4.0 V. A1 p.d. across lamp = 8.0 V. M1 8.0 ÷ 0.80. A1 10 Ω.' },
      { id: 'q9', marks: 4, tex: 'Two identical lamps can be connected in series or in parallel to the same battery. Explain which arrangement makes them brighter.', scheme: 'B1 parallel. B1 each lamp has the full p.d. of the battery, not half. B1 so a larger current flows in each lamp. B1 and more energy is transferred each second (greater power).' },
      { id: 'q10', marks: 3, tex: 'A 4.0 Ω and an 8.0 Ω resistor are in series with a 6.0 V battery. Calculate the p.d. across the 8.0 Ω resistor.', scheme: 'M1 current = 6.0 ÷ 12 = 0.50 A. M1 0.50 × 8.0. A1 4.0 V.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
