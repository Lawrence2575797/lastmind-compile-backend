/* Lesson: Conservation of mass and relative formula mass (AQA GCSE Chemistry 8462, 4.3.1.1 to 4.3.1.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'conservation-of-mass',
    subject: 'chemistry',
    title: 'Conservation of mass and relative formula mass',
    spec: ['4.3.1.1', '4.3.1.2', '4.3.1.3', '4.3.1.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['In a chemical reaction atoms are rearranged: none are made or destroyed',
        'A balanced equation has the same number of each type of atom on both sides',
        '>2Mg + O₂ → 2MgO: 2 Mg and 2 O on each side',
        'Relative atomic mass, $A_r$, is on the periodic table: H 1, C 12, O 16, Na 23, Mg 24, Cl 35.5, Ca 40',
        'A formula tells you how many of each atom: Ca(OH)₂ has 1 Ca, 2 O, 2 H (the 2 multiplies everything in the bracket)'] },

      { id: 'b-h', type: 'h', text: 'Conservation of mass' },
      { id: 'b-1', type: 'p', lines: ['Because no atoms are created or destroyed, the <b>total mass of the products equals the total mass of the reactants</b>',
        'Use it to find a missing mass',
        '>12 g of magnesium burns to give 20 g of magnesium oxide',
        '>>mass of oxygen that reacted = 20 − 12 = <b>8 g</b>'] },

      { id: 'c-h', type: 'h', text: 'Relative formula mass, Mr' },
      { id: 'c-1', type: 'p', lines: ['The <b>relative formula mass</b> ($M_r$) is the sum of the relative atomic masses of all the atoms in the formula',
        '>CO₂: 12 + 2 × 16 = <b>44</b>',
        '>H₂SO₄: 2 × 1 + 32 + 4 × 16 = <b>98</b>',
        '>Ca(OH)₂: 40 + 2 × (16 + 1) = <b>74</b>',
        '>MgCl₂: 24 + 2 × 35.5 = <b>95</b>',
        'It has no units: it is a ratio to the mass of carbon-12 atoms'] },
      { id: 'c-2', type: 'p', lines: ['In a balanced equation, the sum of $M_r$ of the reactants (times the numbers in front) equals the sum for the products',
        '>2Mg + O₂ → 2MgO',
        '>>2 × 24 + 32 = 80 and 2 × 40 = 80 ✓'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Percentage by mass of an element', lines: ['% of element = ($A_r$ × number of atoms) ÷ $M_r$ × 100',
        'Calcium in CaCO₃: $M_r$ = 40 + 12 + 3 × 16 = 100',
        '>% Ca = 40 ÷ 100 × 100 = <b>40%</b>'] },

      { id: 'd-h', type: 'h', text: 'Reactions where the mass seems to change' },
      { id: 'd-1', type: 'p', lines: ['Mass is always conserved, but a gas can enter or leave an open container unseen',
        '<b>Mass increases</b> when a reactant is a gas from the air',
        '>heating magnesium in a crucible: oxygen from the air joins on, so the solid gets heavier',
        '<b>Mass decreases</b> when a product is a gas that escapes',
        '>thermal decomposition: CaCO₃ → CaO + CO₂',
        '>>100 g of calcium carbonate leaves only 56 g of solid: 44 g of carbon dioxide has gone into the air',
        '>acid + metal carbonate in an open flask: the carbon dioxide fizzes out',
        'In a sealed container, the mass stays the same'] },

      { id: 'e-h', type: 'h', text: 'Uncertainty in measurements' },
      { id: 'e-1', type: 'p', lines: ['Repeat a measurement and the results spread out',
        'The <b>mean</b> is the best estimate',
        'The <b>uncertainty</b> is about half the range: mean ± (range ÷ 2)',
        '>results 24.1, 24.5, 24.3 g: mean = 72.9 ÷ 3 = 24.3 g; range = 24.5 − 24.1 = 0.4 g',
        '>>result: 24.3 ± 0.2 g',
        'Leave out anomalous results (clearly outside the others) before taking the mean'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Conservation of mass</b>: no atoms are lost or made, so mass of products = mass of reactants',
        '<b>Relative formula mass ($M_r$)</b>: the sum of the relative atomic masses of the atoms in the formula'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Brackets: multiply everything inside by the number outside',
        '“Explain why the mass decreased”: name the gas, and say it escaped into the air',
        '“Explain why the mass increased”: oxygen (from the air) was added / combined',
        'Uncertainty: show the range, then halve it'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Calculate the relative formula mass of sodium hydroxide, NaOH. ($A_r$: Na 23, O 16, H 1)', scheme: 'B1 40.' },
      { id: 'q2', marks: 1, tex: 'Calculate the $M_r$ of calcium carbonate, CaCO₃. ($A_r$: Ca 40, C 12, O 16)', scheme: 'B1 100.' },
      { id: 'q3', marks: 2, tex: 'Calculate the $M_r$ of aluminium sulfate, Al₂(SO₄)₃. ($A_r$: Al 27, S 32, O 16)', scheme: 'M1 2 × 27 + 3 × (32 + 4 × 16) or 54 + 3 × 96. A1 342.' },
      { id: 'q4', marks: 2, tex: '10.0 g of calcium carbonate is heated until it has fully decomposed. 5.6 g of calcium oxide is left. Find the mass of carbon dioxide made and explain why the solid lost mass.', scheme: 'B1 4.4 g. B1 carbon dioxide is a gas that escapes into the air.' },
      { id: 'q5', marks: 2, tex: 'A student heats copper in air. The mass of the solid increases. Explain why, and say whether mass is conserved.', scheme: 'B1 oxygen from the air reacts with / is added to the copper (forming copper oxide). B1 mass is conserved: the mass of oxygen added accounts for the increase.' },
      { id: 'q6', marks: 3, tex: 'Four results for a mass: 3.42 g, 3.46 g, 3.44 g, 3.92 g. Give the mean with its uncertainty.', scheme: 'B1 identifies 3.92 as anomalous and leaves it out. B1 mean = 3.44 g. B1 uncertainty ± 0.02 g (range 0.04 ÷ 2).' },
      { id: 'q7', marks: 2, tex: 'Calculate the percentage by mass of nitrogen in ammonium nitrate, NH₄NO₃. ($A_r$: N 14, H 1, O 16)', scheme: 'M1 $M_r$ = 80 and nitrogen mass = 28. A1 35%.' },
      { id: 'q8', marks: 4, tex: 'Calcium carbonate decomposes when heated: CaCO₃ → CaO + CO₂. Show, using relative formula masses, that mass is conserved, and explain why the mass in an open crucible falls. ($A_r$: Ca 40, C 12, O 16)', scheme: 'B1 CaCO₃ = 100. B1 CaO = 56 and CO₂ = 44, total 100 (equal). B1 carbon dioxide is a gas. B1 it escapes to the surroundings / is not weighed, so the measured mass falls.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
