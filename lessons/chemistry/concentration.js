/* Lesson: Concentration of solutions (AQA GCSE Chemistry 8462, 4.3.2.5, 4.3.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'concentration',
    subject: 'chemistry',
    title: 'Concentration of solutions',
    spec: ['4.3.2.5', '4.3.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A <b>solution</b> is a solute dissolved in a solvent (in chemistry, usually water)',
        'Volume units: 1 dm³ = 1000 cm³ (a cube 10 cm each way: 1 litre)',
        '>cm³ → dm³: divide by 1000, so 250 cm³ = 0.25 dm³',
        'moles = mass ÷ $M_r$ (Higher)'] },

      { id: 'b-h', type: 'h', text: 'Concentration in g/dm³' },
      { id: 'b-1', type: 'p', lines: ['Concentration is how much solute is in each unit of volume',
        '>more solute in the same volume, or the same solute in less volume, means more concentrated'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{concentration (g/dm}^3) = \\dfrac{\\text{mass of solute (g)}}{\\text{volume of solution (dm}^3)}' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked examples', lines: ['5.0 g dissolved to make 250 cm³ of solution',
        '>volume = 250 ÷ 1000 = 0.25 dm³',
        '>concentration = 5.0 ÷ 0.25 = <b>20 g/dm³</b>',
        'Mass of solute in 50 cm³ of a 40 g/dm³ solution',
        '>mass = concentration × volume = 40 × 0.050 = <b>2.0 g</b>'] },

      { id: 'c-h', type: 'h', text: 'Concentration in mol/dm³ (Higher)' },
      { id: 'c-eq', type: 'eq', tex: '\\text{concentration (mol/dm}^3) = \\dfrac{\\text{moles of solute}}{\\text{volume (dm}^3)}' },
      { id: 'c-1', type: 'p', lines: ['Rearranged: moles = concentration × volume (dm³)',
        'Converting between the two units',
        '>g/dm³ = mol/dm³ × $M_r$',
        '>mol/dm³ = g/dm³ ÷ $M_r$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked examples (Higher)', lines: ['Moles of NaOH in 25.0 cm³ of 0.100 mol/dm³ solution',
        '>moles = 0.100 × (25.0 ÷ 1000) = <b>0.00250 mol</b>',
        '0.50 mol/dm³ sodium hydroxide in g/dm³ ($M_r$ 40)',
        '>0.50 × 40 = <b>20 g/dm³</b>',
        'Concentration when 0.10 mol is dissolved to make 500 cm³',
        '>0.10 ÷ 0.500 = <b>0.20 mol/dm³</b>'] },
      { id: 'c-2', type: 'p', lines: ['Titration results use these steps to find an unknown concentration (titrations lesson)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Concentration = amount of solute ÷ volume of solution, in g/dm³ or mol/dm³',
        'Always convert cm³ to dm³ (÷ 1000) first'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['The commonest error: leaving the volume in cm³',
        'Write the unit on every line',
        'Check the size of the answer: dissolving the same mass in less water must give a higher concentration'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: '12 g of salt is dissolved to make 400 cm³ of solution. Calculate the concentration in g/dm³.', scheme: 'M1 400 cm³ = 0.4 dm³ and 12 ÷ 0.4. A1 30 g/dm³.' },
      { id: 'q2', marks: 2, tex: 'What mass of solute is in 200 cm³ of a 15 g/dm³ solution?', scheme: 'M1 15 × 0.2. A1 3.0 g.' },
      { id: 'q3', marks: 2, tex: '(Higher) 0.10 mol of solute is dissolved to make 500 cm³ of solution. Calculate the concentration in mol/dm³.', scheme: 'M1 0.10 ÷ 0.500. A1 0.20 mol/dm³.' },
      { id: 'q4', marks: 2, tex: '(Higher) Convert 2.0 mol/dm³ hydrochloric acid into g/dm³. ($M_r$ HCl = 36.5)', scheme: 'M1 2.0 × 36.5. A1 73 g/dm³.' },
      { id: 'q5', marks: 2, tex: '(Higher) How many moles of acid are in 20.0 cm³ of 0.50 mol/dm³ sulfuric acid?', scheme: 'M1 0.50 × 0.0200. A1 0.010 mol.' },
      { id: 'q6', marks: 3, tex: '(Higher) 4.0 g of sodium hydroxide ($M_r$ 40) is dissolved to make 250 cm³ of solution. Calculate the concentration in mol/dm³.', scheme: 'M1 moles = 4.0 ÷ 40 = 0.10. M1 volume = 0.250 dm³. A1 0.40 mol/dm³.' },
      { id: 'q7', marks: 4, tex: '(Higher) A student needs 250 cm³ of 0.200 mol/dm³ sodium carbonate, Na₂CO₃. Calculate the mass needed, and the concentration in g/dm³. ($A_r$: Na 23, C 12, O 16)', scheme: 'M1 0.250 × 0.200 = 0.0500 mol. B1 $M_r$ = 106. A1 0.0500 × 106 = 5.30 g. A1 5.30 ÷ 0.250 (or 0.200 × 106) = 21.2 g/dm³.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
