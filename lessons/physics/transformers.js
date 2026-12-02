/* Lesson: Transformers (AQA GCSE Physics 8463, 4.7.3.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'transformers',
    subject: 'physics',
    title: 'Transformers',
    spec: ['4.7.3.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['An alternating current makes a changing magnetic field',
        'A changing field through a coil induces a p.d. (generator effect)',
        'Power $P = V I$; energy wasted in a wire depends on $I^2 R$'] },

      { id: 'b-h', type: 'h', text: 'Structure (Higher)' },
      { id: 'b-1', type: 'p', lines: ['A <b>primary coil</b> and a <b>secondary coil</b> wound on an <b>iron core</b>',
        '>iron because it is easily magnetised (and loses it easily)'] },
      { id: 'b-fig', type: 'fig', geo: { w: 460, h: 252, view: [0, 11, 0, 5.6], items: [{ t: 'rect', x0: 3, y0: 0.6, x1: 8, y1: 5, fill: 'mutedSoft', color: 'ink' }, { t: 'rect', x0: 4, y0: 1.6, x1: 7, y1: 4, fill: 'white', color: 'ink' }, { t: 'poly', pts: [[2.75, 2.1], [4.25, 2.3]], color: 'red', open: true, w: 2.4 }, { t: 'poly', pts: [[2.75, 2.46], [4.25, 2.66]], color: 'red', open: true, w: 2.4 }, { t: 'poly', pts: [[2.75, 2.82], [4.25, 3.02]], color: 'red', open: true, w: 2.4 }, { t: 'poly', pts: [[2.75, 3.18], [4.25, 3.38]], color: 'red', open: true, w: 2.4 }, { t: 'poly', pts: [[6.75, 1.8], [8.25, 1.97]], color: 'navy', open: true, w: 2.4 }, { t: 'poly', pts: [[6.75, 2.1], [8.25, 2.27]], color: 'navy', open: true, w: 2.4 }, { t: 'poly', pts: [[6.75, 2.4], [8.25, 2.57]], color: 'navy', open: true, w: 2.4 }, { t: 'poly', pts: [[6.75, 2.7], [8.25, 2.87]], color: 'navy', open: true, w: 2.4 }, { t: 'poly', pts: [[6.75, 3], [8.25, 3.17]], color: 'navy', open: true, w: 2.4 }, { t: 'poly', pts: [[6.75, 3.3], [8.25, 3.47]], color: 'navy', open: true, w: 2.4 }, { t: 'poly', pts: [[6.75, 3.6], [8.25, 3.77]], color: 'navy', open: true, w: 2.4 }, { t: 'text', at: [5.5, 4.5], text: 'iron core', color: 'ink' }, { t: 'text', at: [1.5, 2.9], text: 'primary', color: 'red' }, { t: 'text', at: [9.6, 2.9], text: 'secondary', color: 'navy' }] }, alt: 'Transformer: an iron core ring with a primary coil on the left and a secondary coil with more turns on the right.' },

      { id: 'c-h', type: 'h', text: 'How it works (Higher)' },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Step by step', lines: ['An <b>alternating</b> current in the primary makes a <b>changing magnetic field</b>',
        'The iron core carries this field through the secondary coil',
        'The changing field <b>induces an alternating p.d.</b> in the secondary',
        'If the secondary is part of a complete circuit, a current flows',
        'With d.c. the field would not change, so nothing would be induced',
        '><b>step-up</b>: more turns on the secondary, $V_s > V_p$',
        '><b>step-down</b>: fewer turns on the secondary, $V_s < V_p$'] },

      { id: 'd-h', type: 'h', text: 'Turns and p.d. (Higher)' },
      { id: 'd-eq', type: 'eq', tex: '\\frac{V_p}{V_s} = \\frac{n_p}{n_s}' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['230 V primary with 1000 turns; secondary 50 turns',
        '>$V_s = 230 \\times \\frac{50}{1000} =$ <b>11.5 V</b> (step-down)'] },
      { id: 'd-ex2', type: 'box', kind: 'example', title: 'Worked example: finding turns', lines: ['A transformer changes 25 000 V to 400 000 V, with 500 primary turns',
        '>$n_s = 500 \\times \\frac{400\\,000}{25\\,000} =$ <b>8000 turns</b>'] },

      { id: 'e-h', type: 'h', text: 'Power (Higher)' },
      { id: 'e-1', type: 'p', lines: ['If 100% efficient, power in = power out'] },
      { id: 'e-eq', type: 'eq', tex: 'V_s I_s = V_p I_p' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['230 V supply; the secondary gives 12 V and 5.0 A',
        '>$I_p = \\frac{12 \\times 5.0}{230} =$ <b>0.26 A</b>'] },
      { id: 'e-2', type: 'p', lines: ['Step up the p.d. → the current goes <b>down</b>, for the same power'] },

      { id: 'f-h', type: 'h', text: 'The National Grid (Higher)' },
      { id: 'f-pr', type: 'box', kind: 'practical', ordered: true, title: 'Why high p.d.', lines: ['Step-up transformers raise the p.d. for the cables',
        'For the same power, the current is smaller',
        'Energy wasted heating the cables depends on $I^2 R$, so much less is wasted',
        'Step-down transformers lower the p.d. to a safer value for homes'] },
      { id: 'f-ex', type: 'box', kind: 'example', title: 'How much is saved', lines: ['2 MW sent at 20 000 V: $I$ = 100 A; through cables of 10 Ω, loss = $100^2 \\times 10$ = 100 000 W',
        'At 400 000 V: $I$ = 5.0 A, loss = $5.0^2 \\times 10$ = <b>250 W</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['(Higher) Step-up: $V_s > V_p$. Step-down: $V_s < V_p$'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Changing / alternating magnetic field” earns the key mark',
        'Current is <b>not</b> passed through the iron: it carries the field',
        'Secondary current goes down when p.d. goes up'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: '(Higher) Describe the structure of a transformer.', scheme: 'B1 a primary and a secondary coil. B1 wound on an iron core.' },
      { id: 'q2', marks: 1, tex: '(Higher) Why is the core of a transformer made of iron?', scheme: 'B1 it is easily magnetised.' },
      { id: 'q3', marks: 2, tex: '(Higher) Explain why a transformer does not work with a direct current.', scheme: 'B1 d.c. makes a magnetic field that does not change. B1 so no p.d. is induced in the secondary.' },
      { id: 'q4', marks: 2, tex: '(Higher) A transformer has 200 primary turns and 4000 secondary turns. The primary p.d. is 12 V. Calculate the secondary p.d.', scheme: 'M1 12 × 4000 ÷ 200. A1 240 V.' },
      { id: 'q5', marks: 3, tex: '(Higher) A 100% efficient transformer has a primary p.d. of 230 V. The secondary supplies 4.6 A at 10 V. Calculate the primary current.', scheme: 'M1 V_p I_p = V_s I_s. M1 10 × 4.6 ÷ 230. A1 0.20 A.' },
      { id: 'q6', marks: 3, tex: '(Higher) Explain why electrical energy is transmitted at a high p.d.', scheme: 'B1 for the same power the current is lower. B1 energy wasted heating the cables is lower (I²R). B1 so transmission is more efficient.' },
      { id: 'q7', marks: 4, tex: '(Higher) Explain how an alternating p.d. across the primary coil causes a p.d. across the secondary.', scheme: 'B1 alternating current in the primary. B1 makes a changing magnetic field. B1 in the iron core, which passes through the secondary. B1 induces an alternating p.d. across the secondary.' },
      { id: 'q8', marks: 4, tex: '(Higher) A transformer steps 25 kV down to 250 V. The secondary has 120 turns and supplies 400 A. Calculate the number of primary turns and the primary current, assuming 100% efficiency.', scheme: 'M1 120 × 25 000 ÷ 250. A1 12 000 turns. M1 250 × 400 ÷ 25 000. A1 4.0 A.' },
      { id: 'q9', marks: 6, tex: '(Higher) Explain how transformers are used in the National Grid, including how a transformer works and why the p.d. is changed.', scheme: 'Levels marking. Indicative content: step-up at the power station, step-down near users; a.c. in primary makes changing field; iron core; induces alternating p.d. in secondary; turns ratio sets the p.d.; power the same, so higher p.d. means lower current; less energy wasted heating cables (I²R), more efficient; step-down gives safer p.d. for homes. Level 3 (5–6): how a transformer works linked to why p.d. is stepped up and down. Level 2 (3–4): part of each, or one fully. Level 1 (1–2): simple statements.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
