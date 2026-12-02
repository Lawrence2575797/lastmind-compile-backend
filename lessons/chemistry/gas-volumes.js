/* Lesson: Volumes of gases (AQA GCSE Chemistry 8462, 4.3.5, Higher). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'gas-volumes',
    subject: 'chemistry',
    title: 'Volumes of gases (Higher)',
    spec: ['4.3.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['moles = mass ÷ $M_r$; one mole of anything has $6.02 \\times 10^{23}$ particles',
        'Gas particles are very far apart: almost all of a gas is empty space',
        'The balancing numbers in an equation give the mole ratio',
        '1 dm³ = 1000 cm³'] },

      { id: 'b-h', type: 'h', text: 'The molar volume' },
      { id: 'b-1', type: 'p', lines: ['Because the particles are so far apart, the size of the particles hardly matters',
        '>so equal numbers of moles of <b>any</b> gas take up the same volume (at the same temperature and pressure)',
        'At room temperature and pressure (RTP: 20 °C and 1 atmosphere), one mole of any gas occupies <b>24 dm³</b>'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{volume of gas (dm}^3) = \\text{moles} \\times 24' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked examples', lines: ['Volume of 0.25 mol of hydrogen at RTP',
        '>0.25 × 24 = <b>6.0 dm³</b>',
        'Volume of 4.4 g of carbon dioxide at RTP',
        '>moles = 4.4 ÷ 44 = 0.10; volume = 0.10 × 24 = <b>2.4 dm³</b>',
        'Mass of 1.2 dm³ of oxygen at RTP',
        '>moles = 1.2 ÷ 24 = 0.050; mass = 0.050 × 32 = <b>1.6 g</b>'] },

      { id: 'c-h', type: 'h', text: 'Gas volumes in reactions' },
      { id: 'c-1', type: 'p', lines: ['Since volume is proportional to moles, gases react in the same <b>volume ratio</b> as the mole ratio',
        '>2H₂ + O₂ → 2H₂O: 100 cm³ of hydrogen reacts with 50 cm³ of oxygen',
        'Gas from a solid: combine moles from mass with the ratio',
        '>Mg + 2HCl → MgCl₂ + H₂: 2.4 g Mg = 0.10 mol, so 0.10 mol H₂ = <b>2.4 dm³</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['One mole of any gas occupies 24 dm³ at room temperature and pressure',
        'Gases react in volume ratios equal to the mole ratios in the equation'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['24 dm³ = 24 000 cm³: match the units to the question',
        'Only gases: do not use 24 dm³ for liquids or solids (water at RTP is a liquid)'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What volume does 0.40 mol of nitrogen occupy at RTP?', scheme: 'B1 9.6 dm³.' },
      { id: 'q2', marks: 2, tex: 'How many moles are in 600 cm³ of a gas at RTP?', scheme: 'M1 600 cm³ = 0.6 dm³, ÷ 24. A1 0.025 mol.' },
      { id: 'q3', marks: 3, tex: 'Calculate the volume of hydrogen made at RTP when 2.4 g of magnesium reacts with excess acid. Mg + 2HCl → MgCl₂ + H₂', scheme: 'M1 moles Mg = 2.4 ÷ 24 = 0.10. M1 moles H₂ = 0.10. A1 2.4 dm³.' },
      { id: 'q4', marks: 2, tex: 'Propane burns: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. What volume of oxygen is needed to burn 20 cm³ of propane, and what volume of carbon dioxide forms? (Same conditions.)', scheme: 'B1 100 cm³ oxygen. B1 60 cm³ carbon dioxide.' },
      { id: 'q5', marks: 2, tex: 'Calculate the mass of 3.6 dm³ of carbon dioxide at RTP. ($M_r$ 44)', scheme: 'M1 3.6 ÷ 24 = 0.15 mol. A1 6.6 g.' },
      { id: 'q6', marks: 4, tex: '(Higher) 5.0 g of calcium carbonate reacts with excess hydrochloric acid: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Calculate the volume of carbon dioxide in cm³ at RTP. ($M_r$ CaCO₃ = 100; molar volume 24 dm³/mol)', scheme: 'M1 5.0 ÷ 100 = 0.050 mol. B1 1 : 1 ratio so 0.050 mol of CO₂. M1 0.050 × 24 = 1.2 dm³. A1 1200 cm³.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
