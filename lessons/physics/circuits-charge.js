/* Lesson: Circuits, charge and current (AQA GCSE Physics 8463, 4.2.1.1, 4.2.1.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'circuits-charge',
    subject: 'physics',
    title: 'Circuits, charge and current',
    spec: ['4.2.1.1', '4.2.1.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Atoms contain <b>electrons</b>, which are negatively charged',
        'In a metal some electrons are <b>free to move</b> (delocalised)',
        'Time in seconds; 1 mA = 0.001 A, 1 minute = 60 s'] },

      { id: 'b-h', type: 'h', text: 'Circuit symbols' },
      { id: 'b-fig', type: 'fig', geo: { w: 580, h: 487, view: [0, 12.8, 0.2, 10.8], items: [{ t: 'seg', a: [0.5, 9.2], b: [2.7, 9.2], color: 'ink' }, { t: 'rect', x0: 1.2, y0: 9.12, x1: 2, y1: 9.28, fill: 'white', color: 'white', w: 2 }, { t: 'seg', a: [1.2, 9.2], b: [1.95, 9.6], color: 'ink' }, { t: 'dot', at: [1.2, 9.2], color: 'ink' }, { t: 'dot', at: [2, 9.2], color: 'ink' }, { t: 'text', at: [1.6, 8.25], text: 'open switch', color: 'muted' }, { t: 'seg', a: [3.7, 9.2], b: [5.9, 9.2], color: 'ink' }, { t: 'dot', at: [4.4, 9.2], color: 'ink' }, { t: 'dot', at: [5.2, 9.2], color: 'ink' }, { t: 'text', at: [4.8, 8.25], text: 'closed switch', color: 'muted' }, { t: 'seg', a: [6.9, 9.2], b: [9.1, 9.2], color: 'ink' }, { t: 'rect', x0: 7.88, y0: 9.12, x1: 8.12, y1: 9.28, fill: 'white', color: 'white', w: 2 }, { t: 'seg', a: [7.88, 8.8], b: [7.88, 9.6], color: 'ink' }, { t: 'seg', a: [8.12, 9], b: [8.12, 9.4], color: 'ink', w: 4 }, { t: 'text', at: [8, 8.25], text: 'cell', color: 'muted' }, { t: 'seg', a: [10.1, 9.2], b: [12.3, 9.2], color: 'ink' }, { t: 'rect', x0: 10.78, y0: 9.12, x1: 11.62, y1: 9.28, fill: 'white', color: 'white', w: 2 }, { t: 'seg', a: [10.78, 8.8], b: [10.78, 9.6], color: 'ink' }, { t: 'seg', a: [11, 9], b: [11, 9.4], color: 'ink', w: 4 }, { t: 'seg', a: [11.08, 9.2], b: [11.32, 9.2], color: 'muted', dash: true, w: 1.6 }, { t: 'seg', a: [11.4, 8.8], b: [11.4, 9.6], color: 'ink' }, { t: 'seg', a: [11.62, 9], b: [11.62, 9.4], color: 'ink', w: 4 }, { t: 'text', at: [11.2, 8.25], text: 'battery', color: 'muted' }, { t: 'seg', a: [0.5, 6.6], b: [2.7, 6.6], color: 'ink' }, { t: 'circle', c: [1.6, 6.6], r: 0.36, fill: 'white', color: 'ink' }, { t: 'seg', a: [1.35, 6.35], b: [1.85, 6.85], color: 'ink' }, { t: 'seg', a: [1.35, 6.85], b: [1.85, 6.35], color: 'ink' }, { t: 'text', at: [1.6, 5.65], text: 'lamp', color: 'muted' }, { t: 'seg', a: [3.7, 6.6], b: [5.9, 6.6], color: 'ink' }, { t: 'rect', x0: 4.3, y0: 6.42, x1: 5.3, y1: 6.78, fill: 'white', color: 'ink', w: 2 }, { t: 'text', at: [4.8, 5.65], text: 'resistor', color: 'muted' }, { t: 'seg', a: [6.9, 6.6], b: [9.1, 6.6], color: 'ink' }, { t: 'rect', x0: 7.5, y0: 6.42, x1: 8.5, y1: 6.78, fill: 'white', color: 'ink', w: 2 }, { t: 'seg', a: [7.55, 6.18], b: [8.45, 7.02], color: 'ink', arrow: true, w: 1.8 }, { t: 'text', at: [8, 5.65], text: 'variable resistor', color: 'muted' }, { t: 'seg', a: [10.1, 6.6], b: [12.3, 6.6], color: 'ink' }, { t: 'rect', x0: 10.7, y0: 6.42, x1: 11.7, y1: 6.78, fill: 'white', color: 'ink', w: 2 }, { t: 'seg', a: [10.7, 6.6], b: [11.7, 6.6], color: 'ink' }, { t: 'text', at: [11.2, 5.65], text: 'fuse', color: 'muted' }, { t: 'seg', a: [0.5, 4], b: [2.7, 4], color: 'ink' }, { t: 'poly', pts: [[1.3, 4.3], [1.3, 3.7], [1.9, 4]], color: 'ink', fill: 'white' }, { t: 'seg', a: [1.9, 3.68], b: [1.9, 4.32], color: 'ink' }, { t: 'seg', a: [1.1, 4], b: [2.1, 4], color: 'ink' }, { t: 'text', at: [1.6, 3.05], text: 'diode', color: 'muted' }, { t: 'seg', a: [3.7, 4], b: [5.9, 4], color: 'ink' }, { t: 'circle', c: [4.8, 4], r: 0.55, fill: 'white', color: 'ink' }, { t: 'poly', pts: [[4.5, 4.3], [4.5, 3.7], [5.1, 4]], color: 'ink', fill: 'white' }, { t: 'seg', a: [5.1, 3.68], b: [5.1, 4.32], color: 'ink' }, { t: 'seg', a: [4.3, 4], b: [5.3, 4], color: 'ink' }, { t: 'seg', a: [5.1, 4.6], b: [5.45, 5], color: 'ink', arrow: true, w: 1.6 }, { t: 'seg', a: [5.4, 4.4], b: [5.75, 4.8], color: 'ink', arrow: true, w: 1.6 }, { t: 'text', at: [4.8, 3.05], text: 'LED', color: 'muted' }, { t: 'seg', a: [6.9, 4], b: [9.1, 4], color: 'ink' }, { t: 'rect', x0: 7.5, y0: 3.82, x1: 8.5, y1: 4.18, fill: 'white', color: 'ink', w: 2 }, { t: 'poly', pts: [[7.35, 3.6], [7.6, 3.6], [8.4, 4.4]], color: 'ink', open: true, w: 1.8 }, { t: 'text', at: [8, 3.05], text: 'thermistor', color: 'muted' }, { t: 'seg', a: [10.1, 4], b: [12.3, 4], color: 'ink' }, { t: 'circle', c: [11.2, 4], r: 0.62, fill: 'white', color: 'ink' }, { t: 'rect', x0: 10.78, y0: 3.84, x1: 11.62, y1: 4.16, fill: 'white', color: 'ink', w: 2 }, { t: 'seg', a: [10, 5.05], b: [10.48, 4.6], color: 'ink', arrow: true, w: 1.6 }, { t: 'seg', a: [10.3, 5.25], b: [10.78, 4.8], color: 'ink', arrow: true, w: 1.6 }, { t: 'text', at: [11.2, 3.05], text: 'LDR', color: 'muted' }, { t: 'seg', a: [0.5, 1.4], b: [2.7, 1.4], color: 'ink' }, { t: 'circle', c: [1.6, 1.4], r: 0.36, fill: 'white', color: 'ink' }, { t: 'text', at: [1.6, 1.4], text: 'A', color: 'ink' }, { t: 'text', at: [1.6, 0.45], text: 'ammeter', color: 'muted' }, { t: 'seg', a: [3.7, 1.4], b: [5.9, 1.4], color: 'ink' }, { t: 'circle', c: [4.8, 1.4], r: 0.36, fill: 'white', color: 'ink' }, { t: 'text', at: [4.8, 1.4], text: 'V', color: 'ink' }, { t: 'text', at: [4.8, 0.45], text: 'voltmeter', color: 'muted' }] }, alt: 'Standard circuit symbols in a grid: open switch, closed switch, cell, battery, lamp, resistor, variable resistor, fuse, diode, LED, thermistor, LDR, ammeter and voltmeter.' },
      { id: 'b-1', type: 'p', lines: ['A circuit must be a <b>closed loop</b> with a <b>source of potential difference</b> (a cell) for charge to flow',
        'Long line of the cell is the positive side',
        '<b>Ammeter</b> in <b>series</b>; <b>voltmeter</b> in <b>parallel</b> with the component'] },

      { id: 'c-h', type: 'h', text: 'Charge and current' },
      { id: 'c-1', type: 'p', lines: ['Electric <b>current</b> is the <b>rate of flow of electric charge</b>',
        '>in a wire, the charge is carried by electrons',
        '>the cell pushes all of them round together, so current starts everywhere at once'] },
      { id: 'c-fig', type: 'fig', geo: { w: 500, h: 184, view: [0, 10, 0, 3.2], items: [{ t: 'rect', x0: 0.4, y0: 0.8, x1: 9.6, y1: 2.4, fill: 'mutedSoft', color: 'muted', round: 10 }, { t: 'dot', at: [1.2, 1.2], color: 'navy', r: 6 }, { t: 'seg', a: [1.4, 1.2], b: [2.05, 1.2], color: 'navy', arrow: true, w: 1.6 }, { t: 'dot', at: [2.5, 1.6], color: 'navy', r: 6 }, { t: 'seg', a: [2.7, 1.6], b: [3.35, 1.6], color: 'navy', arrow: true, w: 1.6 }, { t: 'dot', at: [3.6, 2], color: 'navy', r: 6 }, { t: 'seg', a: [3.8, 2], b: [4.45, 2], color: 'navy', arrow: true, w: 1.6 }, { t: 'dot', at: [6.2, 1.2], color: 'navy', r: 6 }, { t: 'seg', a: [6.4, 1.2], b: [7.05, 1.2], color: 'navy', arrow: true, w: 1.6 }, { t: 'dot', at: [7.4, 1.6], color: 'navy', r: 6 }, { t: 'seg', a: [7.6, 1.6], b: [8.25, 1.6], color: 'navy', arrow: true, w: 1.6 }, { t: 'dot', at: [8.6, 2], color: 'navy', r: 6 }, { t: 'seg', a: [8.8, 2], b: [9.45, 2], color: 'navy', arrow: true, w: 1.6 }, { t: 'seg', a: [5, 0.4], b: [5, 2.9], color: 'red', dash: true, w: 1.6 }, { t: 'text', at: [5, 0.15], text: 'count the charge passing here each second', color: 'red' }] }, alt: 'A section of wire with electrons drifting along it past a marked line; the current is the charge passing the line each second.' },
      { id: 'c-eq', type: 'eq', tex: 'Q = I t' },
      { id: 'c-2', type: 'p', lines: ['$Q$ is charge in <b>coulombs</b> (C), $I$ is current in <b>amperes</b> (A), $t$ is time in seconds (s)',
        '>1 A = 1 C passing each second',
        'In a <b>single closed loop</b> the current is the <b>same at every point</b>',
        '>charge cannot pile up or get lost, so whatever flows in must flow out',
        '>current is <b>not used up</b>; it is energy that is transferred'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A current of 0.40 A flows for 5 minutes',
        '>$t = 5 \\times 60 = 300$ s',
        '>$Q = 0.40 \\times 300 =$ <b>120 C</b>'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Worked example: current', lines: ['54 C passes in 90 s',
        '>$I = Q \\div t = 54 \\div 90 =$ <b>0.60 A</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Current</b>: the rate of flow of electric charge',
        '$Q = I t$; a current needs a closed circuit and a potential difference',
        'The current is the same everywhere in a single loop'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw symbols exactly, with no gaps where wires join',
        '“Electricity flows” is too vague: say charge, current or electrons',
        'Change minutes and mA before substituting'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is electric current?', scheme: 'B1 the rate of flow of electric charge.' },
      { id: 'q2', marks: 2, tex: 'State two things needed for a current to flow in a circuit.', scheme: 'B1 a closed circuit / complete loop. B1 a source of potential difference.' },
      { id: 'q3', marks: 2, tex: 'A current of 2.5 A flows for 40 s. Calculate the charge that flows.', scheme: 'M1 2.5 × 40. A1 100 C.' },
      { id: 'q4', marks: 3, tex: 'A charge of 90 C flows through a lamp in 10 minutes. Calculate the current.', scheme: 'B1 t = 600 s. M1 90 ÷ 600. A1 0.15 A.' },
      { id: 'q5', marks: 2, tex: 'Draw the circuit symbols for a resistor and a variable resistor.', scheme: 'B1 resistor: a rectangle in the wire. B1 variable resistor: a rectangle with a diagonal arrow through it.' },
      { id: 'q6', marks: 2, tex: 'How should an ammeter and a voltmeter be connected to measure the current in a lamp and the potential difference across it?', scheme: 'B1 ammeter in series with the lamp. B1 voltmeter in parallel with the lamp.' },
      { id: 'q7', marks: 2, tex: 'The current before a lamp in a series circuit is 0.30 A. A student says the current after the lamp will be less because the lamp uses some up. Explain why the student is wrong.', scheme: 'B1 the current is the same at all points in a single loop (0.30 A). B1 charge is not used up; energy is transferred by the lamp.' },
      { id: 'q8', marks: 3, tex: 'How long does it take for 240 C to flow when the current is 80 mA? Give your answer in minutes.', scheme: 'M1 240 ÷ 0.080. A1 3000 s. B1 50 minutes.' },
      { id: 'q9', marks: 4, tex: 'A phone battery can supply 10 800 C in total. The phone takes a steady current of 0.25 A. Calculate how many hours the battery lasts, and explain what is moving in the wires.', scheme: 'M1 t = 10 800 ÷ 0.25 = 43 200 s. M1 ÷ 3600. A1 12 hours. B1 electrons (negative charges) move round the circuit.' },
      { id: 'q10', marks: 3, tex: 'The current at one point in a single closed loop is 0.30 A. State the current elsewhere in the loop, and calculate the time for 54 C to pass.', scheme: 'B1 0.30 A at every point. M1 54 ÷ 0.30. A1 180 s.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
