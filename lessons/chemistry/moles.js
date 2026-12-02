/* Lesson: Moles (AQA GCSE Chemistry 8462, 4.3.2.1, Higher). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'moles',
    subject: 'chemistry',
    title: 'Moles (Higher)',
    spec: ['4.3.2.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Relative formula mass $M_r$: add up the $A_r$ values (CO₂ = 44)',
        'Standard form: $6.02 \\times 10^{23}$ means 602 000 000 000 000 000 000 000',
        '>multiplying: $0.5 \\times 6.02 \\times 10^{23} = 3.01 \\times 10^{23}$',
        'Rearranging $a = b \\div c$ gives $b = a \\times c$'] },

      { id: 'b-h', type: 'h', text: 'Why chemists count in moles' },
      { id: 'b-1', type: 'p', lines: ['Atoms are far too small to count, but reactions happen atom by atom',
        '>so we need a way to weigh out a known <b>number</b> of particles',
        'A <b>mole</b> is a fixed number of particles: $6.02 \\times 10^{23}$, the <b>Avogadro constant</b>',
        '>like “a dozen” means 12, “a mole” means $6.02 \\times 10^{23}$ of atoms, molecules or ions',
        'The number is chosen so that one mole of a substance has a mass in grams equal to its $A_r$ or $M_r$',
        '>1 mol of carbon atoms: 12 g; 1 mol of CO₂ molecules: 44 g; 1 mol of water: 18 g'] },

      { id: 'c-h', type: 'h', text: 'The equation' },
      { id: 'c-eq', type: 'eq', tex: '\\text{moles} = \\dfrac{\\text{mass (g)}}{M_r}' },
      { id: 'c-1', type: 'p', lines: ['Rearranged: mass = moles × $M_r$',
        'Number of particles = moles × $6.02 \\times 10^{23}$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked examples', lines: ['How many moles in 22 g of CO₂?',
        '>$M_r$ = 44, moles = 22 ÷ 44 = <b>0.5 mol</b>',
        'Mass of 0.25 mol of H₂SO₄?',
        '>$M_r$ = 98, mass = 0.25 × 98 = <b>24.5 g</b>',
        'How many molecules in 22 g of CO₂?',
        '>0.5 × $6.02 \\times 10^{23}$ = <b>$3.01 \\times 10^{23}$</b>',
        'How many atoms in that CO₂?',
        '>each molecule has 3 atoms: $3 \\times 3.01 \\times 10^{23} = 9.03 \\times 10^{23}$'] },

      { id: 'd-h', type: 'h', text: 'What the numbers in an equation mean' },
      { id: 'd-1', type: 'p', lines: ['The balancing numbers give the ratio of <b>moles</b> that react',
        '>2Mg + O₂ → 2MgO: 2 mol Mg react with 1 mol O₂ to make 2 mol MgO',
        '>>in grams: 48 g + 32 g → 80 g',
        'This is the link used in reacting mass calculations (next lesson)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Mole</b>: the amount of substance containing $6.02 \\times 10^{23}$ particles (the Avogadro constant)',
        'The mass of one mole is its $A_r$ or $M_r$ in grams; moles = mass ÷ $M_r$'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Write the $M_r$ first, then the division: method marks are given for it',
        'Watch “atoms” v “molecules”: O₂ has 2 atoms per molecule',
        'Give answers in standard form to 3 significant figures for particle numbers'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'How many moles are in 8.0 g of sodium hydroxide, NaOH? ($M_r$ = 40)', scheme: 'M1 8.0 ÷ 40. A1 0.20 mol.' },
      { id: 'q2', marks: 2, tex: 'What is the mass of 0.15 mol of calcium carbonate, CaCO₃? ($M_r$ = 100)', scheme: 'M1 0.15 × 100. A1 15 g.' },
      { id: 'q3', marks: 3, tex: 'How many oxygen molecules are in 3.2 g of oxygen gas, O₂? ($A_r$ O = 16)', scheme: 'M1 $M_r$ = 32. M1 moles = 3.2 ÷ 32 = 0.1. A1 6.02 × 10²² molecules.' },
      { id: 'q4', marks: 1, tex: 'How many atoms are in 3.2 g of oxygen gas?', scheme: 'B1 1.204 × 10²³ (accept 1.20 × 10²³), 2 atoms per molecule.' },
      { id: 'q5', marks: 2, tex: 'Which contains more atoms: 1 mol of helium or 0.5 mol of methane, CH₄? Show your reasoning.', scheme: 'M1 methane: 0.5 × 5 = 2.5 mol of atoms (helium 1 mol). A1 methane.' },
      { id: 'q6', marks: 3, tex: 'A sample of a compound has mass 4.9 g and contains 0.05 mol. Find its $M_r$ and suggest which of these it is: HCl ($M_r$ 36.5), H₂SO₄ ($M_r$ 98), HNO₃ ($M_r$ 63).', scheme: 'M1 $M_r$ = mass ÷ moles. A1 4.9 ÷ 0.05 = 98. B1 H₂SO₄.' },
      { id: 'q7', marks: 4, tex: 'A student has 11 g of carbon dioxide, CO₂. Calculate the number of moles, the number of molecules and the total number of atoms. ($A_r$: C 12, O 16; Avogadro constant $6.02 \\times 10^{23}$)', scheme: 'B1 $M_r$ = 44. B1 11 ÷ 44 = 0.25 mol. B1 0.25 × 6.02 × 10²³ = 1.5 × 10²³ molecules. B1 × 3 = 4.5 × 10²³ atoms (follow through).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
