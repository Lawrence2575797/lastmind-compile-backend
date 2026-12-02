/* Lesson: Mains electricity (AQA GCSE Physics 8463, 4.2.3.1, 4.2.3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'mains-electricity',
    subject: 'physics',
    title: 'Mains electricity',
    spec: ['4.2.3.1', '4.2.3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Potential difference drives a current; earth (ground) is at 0 V',
        'A short circuit has very low resistance, so a very large current',
        'Frequency: how many cycles each second, in hertz (Hz)'] },

      { id: 'b-h', type: 'h', text: 'Direct and alternating' },
      { id: 'b-1', type: 'p', lines: ['<b>Direct p.d.</b> (d.c.): always in one direction, e.g. from a cell',
        '<b>Alternating p.d.</b> (a.c.): keeps <b>changing direction</b>'] },
      { id: 'b-fig', type: 'fig', plots: [{ x: [0, 10], y: [-4, 4], w: 250, h: 200, noTicks: true, xLabel: 'time', yLabel: 'V', polylines: [{ pts: [[0, 2], [9.6, 2]], color: 'green' }], labels: [{ at: [5, 3], text: 'direct', color: 'green', pos: 'c' }] }, { x: [0, 10], y: [-4, 4], w: 250, h: 200, noTicks: true, xLabel: 'time', yLabel: 'V', polylines: [{ pts: [[0, 0], [0.16, 0.499], [0.32, 0.976], [0.48, 1.411], [0.64, 1.784], [0.8, 2.078], [0.96, 2.283], [1.12, 2.387], [1.28, 2.387], [1.44, 2.283], [1.6, 2.078], [1.76, 1.784], [1.92, 1.411], [2.08, 0.976], [2.24, 0.499], [2.4, 0], [2.56, -0.499], [2.72, -0.976], [2.88, -1.411], [3.04, -1.784], [3.2, -2.078], [3.36, -2.283], [3.52, -2.387], [3.68, -2.387], [3.84, -2.283], [4, -2.078], [4.16, -1.784], [4.32, -1.411], [4.48, -0.976], [4.64, -0.499], [4.8, 0], [4.96, 0.499], [5.12, 0.976], [5.28, 1.411], [5.44, 1.784], [5.6, 2.078], [5.76, 2.283], [5.92, 2.387], [6.08, 2.387], [6.24, 2.283], [6.4, 2.078], [6.56, 1.784], [6.72, 1.411], [6.88, 0.976], [7.04, 0.499], [7.2, 0], [7.36, -0.499], [7.52, -0.976], [7.68, -1.411], [7.84, -1.784], [8, -2.078], [8.16, -2.283], [8.32, -2.387], [8.48, -2.387], [8.64, -2.283], [8.8, -2.078], [8.96, -1.784], [9.12, -1.411], [9.28, -0.976], [9.44, -0.499], [9.6, 0]], color: 'red' }], labels: [{ at: [6, 3.4], text: 'alternating', color: 'red', pos: 'c' }] }], alt: 'Two graphs of potential difference against time: direct is a flat line above zero, alternating is a wave going above and below zero.' },
      { id: 'b-2', type: 'p', lines: ['UK mains: a.c., frequency <b>50 Hz</b>, about <b>230 V</b>'] },

      { id: 'c-h', type: 'h', text: 'The three-core cable' },
      { id: 'c-fig', type: 'fig', geo: { w: 460, h: 358, view: [0, 10, 0, 7.6], items: [{ t: 'poly', pts: [[1.6, 1.2], [8.4, 1.2], [8.8, 5], [7.2, 7], [2.8, 7], [1.2, 5]], color: 'ink', fill: 'mutedSoft', w: 2 }, { t: 'rect', x0: 4.6, y0: 5.4, x1: 5.4, y1: 6.6, fill: 'white', color: 'ink' }, { t: 'rect', x0: 1.9, y0: 3.1, x1: 2.7, y1: 4.3, fill: 'white', color: 'ink' }, { t: 'rect', x0: 7.3, y0: 3.1, x1: 8.1, y1: 4.3, fill: 'white', color: 'ink' }, { t: 'rect', x0: 7.35, y0: 4.45, x1: 8.05, y1: 5.3, fill: 'redSoft', color: 'red' }, { t: 'poly', pts: [[4.6, 1.4], [4.2, 2.6], [2.4, 3.1]], color: 'navy', open: true, w: 4 }, { t: 'poly', pts: [[5, 1.4], [5, 5.4]], color: 'green', open: true, w: 4 }, { t: 'poly', pts: [[5.4, 1.4], [5.8, 2.6], [7, 4.8], [7.35, 4.8]], color: 'red', open: true, w: 4 }, { t: 'rect', x0: 4.1, y0: 0.1, x1: 5.9, y1: 1.5, fill: 'white', color: 'ink' }, { t: 'rect', x0: 3.7, y0: 1.5, x1: 6.3, y1: 1.9, fill: 'muted', color: 'ink' }, { t: 'text', at: [2.3, 2.6], text: 'neutral', color: 'navy', pos: 's', dx: -4 }, { t: 'text', at: [7.8, 2.75], text: 'live', color: 'red', pos: 's', dy: -12 }, { t: 'text', at: [5.4, 6], text: 'earth', color: 'green', pos: 'e', dx: -4 }, { t: 'text', at: [8.9, 4.9], text: 'fuse', color: 'red', pos: 'e', dx: -4 }, { t: 'text', at: [6.4, 1.75], text: 'cable grip', color: 'ink', pos: 'e', dx: -2 }, { t: 'text', at: [6, 0.6], text: 'cable', color: 'muted', pos: 'e' }] }, alt: 'A three-pin plug drawn open: live brown wire on the right through a fuse, neutral blue wire on the left, earth green and yellow wire at the top, with the cable coming in at the bottom under the cable grip.' },
      { id: 'c-1', type: 'p', lines: ['Colours (in the diagram live is drawn red)',
        '><b>live</b>: <b>brown</b>; carries the alternating p.d. from the supply, about 230 V',
        '><b>neutral</b>: <b>blue</b>; completes the circuit, at or close to 0 V',
        '><b>earth</b>: <b>green and yellow stripes</b>; at 0 V; a <b>safety</b> wire, carries a current only if there is a <b>fault</b>',
        'Plastic covering: insulator, so that wires cannot touch each other or you'] },

      { id: 'd-h', type: 'h', text: 'Why the live wire is dangerous' },
      { id: 'd-1', type: 'p', lines: ['Your body is at 0 V (you are in contact with the ground)',
        'Touching the live wire puts about 230 V <b>across you</b>',
        '>a current flows through you to earth: an <b>electric shock</b>, which can kill',
        'The live wire is dangerous <b>even when the switch is open</b>',
        '>the switch is in the live wire; the part up to the switch is still at 230 V',
        'Connecting live to earth is dangerous: very low resistance, huge current → heating and fire'] },

      { id: 'e-h', type: 'h', text: 'How the earth wire and fuse protect you' },
      { id: 'e-pr', type: 'box', kind: 'practical', ordered: true, title: 'What happens in a fault (metal-cased appliance)', lines: ['The live wire comes loose and touches the metal case',
        'The case is connected to the earth wire, which has very low resistance',
        'A very large current flows from live, through the case, to earth',
        'The <b>fuse</b> wire melts and breaks the circuit',
        'The appliance is disconnected from the live supply, so the case cannot give a shock',
        'Fuse: rated a little above the normal current (3 A, 5 A, 13 A)',
        '<b>Double insulated</b> appliances have a plastic case, so need no earth wire'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['UK mains: a.c., 50 Hz, about 230 V',
        'Live brown (230 V); neutral blue (0 V); earth green and yellow (0 V, safety)'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Earth and fuse explanations need the <b>chain</b>: low resistance → large current → fuse melts → circuit broken',
        'Give the p.d. between: live and neutral 230 V, live and earth 230 V, neutral and earth 0 V',
        'Say “current flows through you to earth”, not “electricity”'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'State the frequency and the potential difference of the UK mains supply.', scheme: 'B1 50 Hz. B1 about 230 V.' },
      { id: 'q2', marks: 2, tex: 'What is the difference between direct and alternating potential difference?', scheme: 'B1 direct: always in the same direction. B1 alternating: repeatedly changes direction.' },
      { id: 'q3', marks: 3, tex: 'Give the colour of the insulation on each wire in a three-core cable.', scheme: 'B1 live: brown. B1 neutral: blue. B1 earth: green and yellow stripes.' },
      { id: 'q4', marks: 2, tex: 'What is the function of the neutral wire and of the earth wire?', scheme: 'B1 neutral: completes the circuit. B1 earth: safety wire, stops the appliance becoming live (carries current only in a fault).' },
      { id: 'q5', marks: 3, tex: 'Explain why touching the live wire can be fatal even when the appliance is switched off.', scheme: 'B1 the live wire is at about 230 V up to the switch. B1 the body is at 0 V, so there is a p.d. across it. B1 a current flows through the body to earth.' },
      { id: 'q6', marks: 1, tex: 'What is the potential difference between the neutral wire and the earth wire?', scheme: 'B1 0 V.' },
      { id: 'q7', marks: 4, tex: 'The live wire in a metal toaster touches its case. Explain how the earth wire and fuse protect the user.', scheme: 'B1 the case is earthed through a low-resistance wire. B1 a large current flows to earth. B1 the fuse melts. B1 the circuit is broken / case disconnected from the live supply, so there is no shock.' },
      { id: 'q8', marks: 2, tex: 'A hairdryer has a plastic case and no earth wire. Explain why it is safe.', scheme: 'B1 it is double insulated / the plastic does not conduct. B1 so the case cannot become live.' },
      { id: 'q9', marks: 2, tex: 'Explain why a fuse should be fitted in the live wire and not in the neutral wire.', scheme: 'B1 when it melts it disconnects the appliance from the 230 V supply. B1 in the neutral wire the appliance would still be at 230 V / could give a shock.' },
      { id: 'q10', marks: 3, tex: 'Explain why touching the live wire is dangerous even if the appliance is switched off.', scheme: 'B1 the switch is open but the live wire before the switch is still at about 230 V. B1 a person is at earth potential (0 V), so there is a large p.d. across the body. B1 a current flows through the body to earth, giving a shock.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
