/* Lesson: Thermistors, LDRs and sensing circuits (AQA GCSE Physics 8463, 4.2.1.4, 4.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'thermistors-ldrs',
    subject: 'physics',
    title: 'Thermistors, LDRs and sensing circuits',
    spec: ['4.2.1.4', '4.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['$V = I R$',
        'In a series circuit the current is the same through each component, and the p.d. of the supply is <b>shared</b>',
        '>the component with more resistance gets the bigger share'] },

      { id: 'b-h', type: 'h', text: 'Resistance that depends on the surroundings' },
      { id: 'b-1', type: 'p', lines: ['<b>Thermistor</b>: as <b>temperature increases</b>, resistance <b>decreases</b>',
        '>uses: thermostats, fire alarms, car engine sensors',
        '<b>LDR</b> (light dependent resistor): as <b>light intensity increases</b>, resistance <b>decreases</b>',
        '>uses: switching lights on when it gets dark, night lights, camera exposure'] },
      { id: 'b-fig', type: 'fig', plots: [{ x: [0, 10], y: [0, 10], w: 260, h: 210, noTicks: true, xLabel: 'temperature', yLabel: 'R', polylines: [{ pts: [[0.3, 8.744], [0.533, 8.136], [0.765, 7.574], [0.998, 7.054], [1.23, 6.573], [1.463, 6.127], [1.695, 5.715], [1.928, 5.334], [2.16, 4.981], [2.392, 4.654], [2.625, 4.352], [2.857, 4.072], [3.09, 3.813], [3.323, 3.573], [3.555, 3.352], [3.787, 3.147], [4.02, 2.957], [4.252, 2.781], [4.485, 2.618], [4.717, 2.468], [4.95, 2.328], [5.182, 2.2], [5.415, 2.08], [5.647, 1.97], [5.88, 1.868], [6.112, 1.773], [6.345, 1.686], [6.577, 1.605], [6.81, 1.53], [7.042, 1.46], [7.275, 1.396], [7.507, 1.337], [7.74, 1.282], [7.972, 1.231], [8.205, 1.184], [8.438, 1.14], [8.67, 1.1], [8.903, 1.063], [9.135, 1.028], [9.368, 0.996], [9.6, 0.967]], color: 'red' }], labels: [{ at: [4, 5.5], text: 'thermistor', color: 'red', pos: 'e' }] }, { x: [0, 10], y: [0, 10], w: 270, h: 230, noTicks: true, xLabel: 'light intensity', yLabel: 'R', polylines: [{ pts: [[0.3, 8.442], [0.533, 7.709], [0.765, 7.044], [0.998, 6.439], [1.23, 5.891], [1.463, 5.393], [1.695, 4.941], [1.928, 4.531], [2.16, 4.159], [2.392, 3.821], [2.625, 3.515], [2.857, 3.236], [3.09, 2.984], [3.323, 2.754], [3.555, 2.546], [3.787, 2.357], [4.02, 2.186], [4.252, 2.03], [4.485, 1.889], [4.717, 1.761], [4.95, 1.644], [5.182, 1.539], [5.415, 1.443], [5.647, 1.356], [5.88, 1.277], [6.112, 1.205], [6.345, 1.14], [6.577, 1.081], [6.81, 1.027], [7.042, 0.978], [7.275, 0.934], [7.507, 0.894], [7.74, 0.858], [7.972, 0.825], [8.205, 0.795], [8.438, 0.768], [8.67, 0.743], [8.903, 0.72], [9.135, 0.7], [9.368, 0.682], [9.6, 0.665]], color: 'navy' }], labels: [{ at: [4, 5.5], text: 'LDR', color: 'navy', pos: 'e' }] }], alt: 'Two graphs. Left: thermistor resistance falls steeply then levels out as temperature increases. Right: LDR resistance falls steeply then levels out as light intensity increases.' },
      { id: 'b-2', type: 'p', lines: ['Notice this is the <b>opposite</b> of a metal filament, whose resistance rises when hot'] },

      { id: 'c-h', type: 'h', text: 'Sensing circuits' },
      { id: 'c-fig', type: 'fig', geo: { w: 460, h: 316, view: [0, 10, 0, 6.6], items: [{ t: 'poly', pts: [[1.5, 0.8], [6, 0.8], [6, 5.8], [1.5, 5.8]], color: 'ink', w: 2 }, { t: 'rect', x0: 1.42, y0: 2.88, x1: 1.58, y1: 3.72, fill: 'white', color: 'white', w: 2 }, { t: 'seg', a: [1.1, 3.72], b: [1.9, 3.72], color: 'ink' }, { t: 'seg', a: [1.3, 3.5], b: [1.7, 3.5], color: 'ink', w: 4 }, { t: 'seg', a: [1.5, 3.42], b: [1.5, 3.18], color: 'muted', dash: true, w: 1.6 }, { t: 'seg', a: [1.1, 3.1], b: [1.9, 3.1], color: 'ink' }, { t: 'seg', a: [1.3, 2.88], b: [1.7, 2.88], color: 'ink', w: 4 }, { t: 'rect', x0: 5.82, y0: 4, x1: 6.18, y1: 5, fill: 'white', color: 'ink', w: 2 }, { t: 'poly', pts: [[5.6, 5.15], [5.6, 4.9], [6.4, 4.1]], color: 'ink', open: true, w: 1.8 }, { t: 'rect', x0: 5.82, y0: 1.5, x1: 6.18, y1: 2.5, fill: 'white', color: 'ink', w: 2 }, { t: 'poly', pts: [[6, 3.1], [8.4, 3.1], [8.4, 0.8], [6, 0.8]], color: 'ink', open: true, w: 2 }, { t: 'circle', c: [8.4, 2], r: 0.36, fill: 'white', color: 'ink' }, { t: 'text', at: [8.4, 2], text: 'V', color: 'ink' }, { t: 'dot', at: [6, 3.1], color: 'ink' }, { t: 'dot', at: [6, 0.8], color: 'ink' }, { t: 'text', at: [0.6, 3.3], text: '6 V', color: 'ink' }, { t: 'text', at: [5.3, 4.5], text: 'thermistor', color: 'red', pos: 'w' }, { t: 'text', at: [5.6, 2], text: 'fixed resistor', color: 'ink', pos: 'w' }, { t: 'text', at: [8.9, 2], text: 'output', color: 'green', pos: 'e', dx: -4 }] }, alt: 'A series circuit with a 6 volt supply, a thermistor at the top and a fixed resistor below it. A voltmeter is across the fixed resistor to give the output.' },
      { id: 'c-1', type: 'p', lines: ['Chain of reasoning (memorise the pattern)',
        '>temperature rises → thermistor’s resistance <b>falls</b>',
        '>→ total resistance falls → <b>current rises</b>',
        '>→ p.d. across the fixed resistor ($V = I R$) <b>rises</b>',
        '>→ p.d. across the thermistor falls (the two add up to 6 V)',
        'So: the output across the <b>fixed resistor</b> goes up when hotter: it can switch on a fan',
        'The output across the <b>thermistor</b> goes up when colder: it can switch on a heater',
        'For an LDR: the p.d. across the <b>LDR</b> goes up in the <b>dark</b>: it can switch on a lamp'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['6.0 V supply; fixed resistor 200 Ω; thermistor 400 Ω at 20 °C and 100 Ω at 60 °C',
        'At 20 °C: $I = 6.0 \\div 600 = 0.010$ A, so p.d. across resistor = $0.010 \\times 200 =$ <b>2.0 V</b>',
        'At 60 °C: $I = 6.0 \\div 300 = 0.020$ A, so p.d. = $0.020 \\times 200 =$ <b>4.0 V</b>'] },

      { id: 'd-h', type: 'h', text: 'Finding how a thermistor’s resistance changes' },
      { id: 'd-pr', type: 'box', kind: 'practical', ordered: true, title: 'Method', lines: ['Put the thermistor in a beaker of water with ice, and a thermometer beside it',
        'Connect it in series with a cell and ammeter, with a voltmeter across it (or use an ohmmeter)',
        'Record temperature, p.d. and current; work out $R = V \\div I$',
        'Warm the water by 10 °C at a time, stirring so that the thermistor is at the water’s temperature, up to 80 °C',
        'Plot resistance against temperature'] },
      { id: 'd-safe', type: 'box', kind: 'practical', title: 'Hazards and safety', lines: ['Hot water scalds → steady beaker, do not carry; keep electrical supply away from water; low p.d.'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Thermistor: temperature up → resistance down',
        'LDR: light intensity up → resistance down'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Write the chain: resistance → current → p.d.; do not jump',
        'Say “light intensity”, not just “light”',
        'The two p.d.s in series always add up to the supply p.d.'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What happens to the resistance of an LDR when the light gets brighter?', scheme: 'B1 it decreases.' },
      { id: 'q2', marks: 1, tex: 'What happens to the resistance of a thermistor when it is cooled?', scheme: 'B1 it increases.' },
      { id: 'q3', marks: 2, tex: 'Give one use of a thermistor and one use of an LDR.', scheme: 'B1 thermistor: thermostat / fire alarm / engine temperature sensor. B1 LDR: switching lights on when dark / camera / burglar alarm.' },
      { id: 'q4', marks: 4, tex: 'A thermistor and a fixed resistor are in series across a battery. Explain what happens to the p.d. across the fixed resistor when the thermistor gets hotter.', scheme: 'B1 thermistor resistance decreases. B1 total resistance decreases, so the current increases. B1 V = IR for the fixed resistor, whose resistance is constant. B1 so the p.d. across it increases.' },
      { id: 'q5', marks: 3, tex: 'A 9.0 V battery is connected across an LDR of resistance 1000 Ω in series with a 500 Ω resistor. Calculate the current, and the p.d. across the LDR.', scheme: 'M1 9.0 ÷ 1500. A1 0.0060 A. A1 6.0 V.' },
      { id: 'q6', marks: 2, tex: 'An LDR is in series with a fixed resistor. Where should a lamp’s switching circuit be connected so that it receives a larger p.d. in the dark? Explain.', scheme: 'B1 across the LDR. B1 in the dark its resistance is larger, so it has a larger share of the p.d.' },
      { id: 'q7', marks: 2, tex: 'Describe one difference between the way the resistance of a filament lamp and of a thermistor changes when heated.', scheme: 'B1 lamp: resistance increases. B1 thermistor: resistance decreases.' },
      { id: 'q8', marks: 4, tex: 'Describe how you would find how the resistance of a thermistor changes with temperature between 0 °C and 80 °C.', scheme: 'B1 thermistor and thermometer in water, starting with ice. B1 heat and record temperature at intervals, stirring. B1 measure p.d. and current each time, R = V ÷ I. B1 plot resistance against temperature (accept a precaution or repeats).' },
      { id: 'q9', marks: 3, tex: 'Design a circuit, using an LDR, a fixed resistor and a battery in series, that turns on a lamp when it gets dark. State across which component the lamp’s switching circuit is connected, and explain why.', scheme: 'B1 across the LDR. B1 in the dark the resistance of the LDR increases. B1 so it takes a larger share of the p.d., which switches the lamp on.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
