/* Lesson: The National Grid (AQA GCSE Physics 8463, 4.2.4.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'national-grid',
    subject: 'physics',
    title: 'The National Grid',
    spec: ['4.2.4.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['$P = V I$ and $P = I^2 R$',
        'A cable has resistance, so a current in it transfers energy by heating (wasted)',
        'Alternating current: what the mains supplies'] },

      { id: 'b-h', type: 'h', text: 'What it is' },
      { id: 'b-1', type: 'p', lines: ['The <b>National Grid</b> is a system of <b>cables and transformers</b> linking <b>power stations to consumers</b> (homes, factories, offices)'] },
      { id: 'b-fig', type: 'fig', geo: { w: 600, h: 213, view: [0, 14, 0, 4.4], items: [{ t: 'rect', x0: 0.3, y0: 1.8, x1: 2.5, y1: 3, fill: 'greenSoft', color: 'green', round: 6 }, { t: 'text', at: [1.4, 2.4], text: 'power station', color: 'ink' }, { t: 'rect', x0: 3.6, y0: 1.8, x1: 5.6, y1: 3, fill: 'navySoft', color: 'navy', round: 6 }, { t: 'text', at: [4.6, 2.4], text: 'step-up', color: 'ink' }, { t: 'seg', a: [7, 0.9], b: [7, 3.4], color: 'ink', w: 3 }, { t: 'seg', a: [8, 0.9], b: [8, 3.4], color: 'ink', w: 3 }, { t: 'seg', a: [6.6, 3.1], b: [7.4, 3.1], color: 'ink', w: 2 }, { t: 'seg', a: [7.6, 3.1], b: [8.4, 3.1], color: 'ink', w: 2 }, { t: 'poly', pts: [[5.6, 2.4], [6.6, 3.1]], color: 'red', open: true, w: 2 }, { t: 'poly', pts: [[7.4, 3.1], [7.6, 3.1]], color: 'red', open: true, w: 2 }, { t: 'poly', pts: [[8.4, 3.1], [9.4, 2.4]], color: 'red', open: true, w: 2 }, { t: 'rect', x0: 9.4, y0: 1.8, x1: 11.4, y1: 3, fill: 'navySoft', color: 'navy', round: 6 }, { t: 'text', at: [10.4, 2.4], text: 'step-down', color: 'ink' }, { t: 'rect', x0: 12.2, y0: 1.8, x1: 13.8, y1: 3, fill: 'greenSoft', color: 'green', round: 6 }, { t: 'text', at: [13, 2.4], text: 'homes', color: 'ink' }, { t: 'seg', a: [2.5, 2.4], b: [3.55, 2.4], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [11.4, 2.4], b: [12.15, 2.4], color: 'ink', arrow: true, w: 2.4 }, { t: 'text', at: [1.4, 1.4], text: '25 000 V', color: 'muted' }, { t: 'text', at: [7.5, 0.4], text: '400 000 V, small current', color: 'red' }, { t: 'text', at: [13, 1.4], text: '230 V', color: 'muted' }] }, alt: 'Power station to step-up transformer to pylons with high voltage cables to step-down transformer to homes.' },
      { id: 'b-2', type: 'p', lines: ['<b>Step-up transformer</b> (near the power station): <b>increases</b> the p.d.',
        '<b>Step-down transformer</b> (near homes): <b>decreases</b> the p.d. to a safe value, about 230 V'] },

      { id: 'c-h', type: 'h', text: 'Why a high potential difference' },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'The chain of reasoning', lines: ['A certain <b>power</b> must be sent: $P = V I$',
        'So if the p.d. is <b>increased</b>, the current for the same power is <b>decreased</b>',
        'Power wasted heating the cables is $P = I^2 R$; smaller current, <b>much</b> less wasted energy',
        'So the grid is more <b>efficient</b>'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['Send 100 MW ($1.0 \\times 10^8$ W) through cables of resistance 5 Ω',
        '>at 25 000 V: $I = 10^8 \\div 25\\,000 = 4000$ A; wasted = $4000^2 \\times 5 = 80$ MW',
        '>at 400 000 V: $I = 10^8 \\div 400\\,000 = 250$ A; wasted = $250^2 \\times 5 = 0.3125$ MW',
        '>about <b>256 times</b> less wasted'] },
      { id: 'c-1', type: 'p', lines: ['High p.d. is dangerous: so cables are high up, and step-down transformers lower it before homes',
        '>why step down: 400 000 V would cause shocks, and appliances are made for 230 V',
        'Transformers only work with <b>alternating</b> current'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>National Grid</b>: cables and transformers linking power stations to consumers',
        'Step-up raises p.d. and lowers current: less energy wasted by heating. Step-down lowers p.d. for safety'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Full chain for “why high p.d.”: high p.d. → small current (for the same power) → less heating of the cables → more efficient',
        'Do not say “it goes faster”: it does not',
        'A transformer changes the p.d. and current; the power is the same (if ideal)'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is the National Grid?', scheme: 'B1 a system of cables and transformers linking power stations to consumers.' },
      { id: 'q2', marks: 2, tex: 'What is the job of a step-up transformer and of a step-down transformer?', scheme: 'B1 step-up: increases the p.d. (decreases the current). B1 step-down: decreases the p.d.' },
      { id: 'q3', marks: 4, tex: 'Explain why electricity is transmitted at a very high potential difference.', scheme: 'B1 power = p.d. × current, so a higher p.d. gives a lower current for the same power. B1 power wasted = I²R. B1 so less energy is dissipated by heating the cables. B1 the grid is more efficient.' },
      { id: 'q4', marks: 2, tex: 'Explain why step-down transformers are used before electricity reaches homes.', scheme: 'B1 a very high p.d. is dangerous / could cause a fatal shock. B1 domestic appliances work at about 230 V.' },
      { id: 'q5', marks: 2, tex: '20 MW of power is transmitted at 400 000 V. Calculate the current.', scheme: 'M1 20 000 000 ÷ 400 000. A1 50 A.' },
      { id: 'q6', marks: 2, tex: 'Calculate the power wasted in cables of resistance 8.0 Ω when the current is 50 A.', scheme: 'M1 50² × 8.0. A1 20 000 W.' },
      { id: 'q7', marks: 3, tex: 'Transmission at 132 000 V carries 66 MW. The cable resistance is 2.0 Ω. Calculate the power wasted.', scheme: 'M1 I = 66 000 000 ÷ 132 000 = 500 A. M1 500² × 2.0. A1 500 000 W.' },
      { id: 'q8', marks: 3, tex: 'A cable wastes 40 kW when it carries 200 A. Calculate its resistance, and the power wasted if the current is halved.', scheme: 'M1 40 000 ÷ 200². A1 1.0 Ω. A1 10 kW.' },
      { id: 'q9', marks: 4, tex: 'A village is supplied with 4.0 MW from a power station through cables of total resistance 2.0 Ω. Compare the power wasted at 10 kV with that at 40 kV, and state the conclusion.', scheme: 'M1 at 10 kV: I = 400 A, wasted = 400² × 2.0 = 320 kW. M1 at 40 kV: I = 100 A. A1 wasted = 100² × 2.0 = 20 kW. B1 four times the p.d. means 16 times less power wasted, so the high p.d. is more efficient.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
