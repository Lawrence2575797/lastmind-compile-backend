/* Lesson: Bond energies (AQA GCSE Chemistry 8462, 4.5.1.3, Higher). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'bond-energies',
    subject: 'chemistry',
    title: 'Bond energies (Higher)',
    spec: ['4.5.1.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Exothermic: energy out to the surroundings; endothermic: energy taken in',
        'Displayed formulae: each line is a covalent bond, e.g. H–H, O=O, methane with four C–H bonds',
        'A balanced equation tells you how many molecules react: 2H₂ means two H–H bonds',
        'Subtracting negative numbers'] },

      { id: 'b-h', type: 'h', text: 'Breaking and making bonds' },
      { id: 'b-1', type: 'p', lines: ['In a reaction, bonds in the reactants are <b>broken</b> and new bonds in the products are <b>made</b>',
        '<b>Breaking</b> a bond needs energy: it is <b>endothermic</b>',
        '>the atoms are attracted to the shared electrons, so energy is needed to pull them apart',
        '<b>Making</b> a bond releases energy: it is <b>exothermic</b>',
        'The <b>bond energy</b> is the energy needed to break one mole of a particular bond (kJ/mol)',
        '>the same amount is released when that bond forms'] },

      { id: 'c-h', type: 'h', text: 'The overall energy change' },
      { id: 'c-eq', type: 'eq', tex: '\\text{energy change} = \\text{energy to break bonds} - \\text{energy released making bonds}' },
      { id: 'c-1', type: 'p', lines: ['<b>Negative</b> result: more energy released making bonds than used breaking them → <b>exothermic</b>',
        '<b>Positive</b> result: more energy used breaking bonds → <b>endothermic</b>'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'H₂ + Cl₂ → 2HCl. Bond energies: H–H 436, Cl–Cl 243, H–Cl 432 kJ/mol', lines: ['Bonds broken: one H–H + one Cl–Cl = 436 + 243 = 679 kJ',
        'Bonds made: two H–Cl = 2 × 432 = 864 kJ',
        'Energy change = 679 − 864 = <b>−185 kJ/mol</b>',
        'Negative, so the reaction is <b>exothermic</b>'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Methane burning: CH₄ + 2O₂ → CO₂ + 2H₂O', lines: ['Bond energies: C–H 413, O=O 498, C=O 805, O–H 464 kJ/mol',
        'Draw the displayed formulae and count',
        '>broken: 4 C–H and 2 O=O = 4 × 413 + 2 × 498 = 1652 + 996 = 2648 kJ',
        '>made: 2 C=O (in O=C=O) and 4 O–H (two in each water) = 2 × 805 + 4 × 464 = 1610 + 1856 = 3466 kJ',
        'Energy change = 2648 − 3466 = <b>−818 kJ/mol</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Bond breaking is endothermic; bond making is exothermic',
        'Energy change = bonds broken − bonds made; negative means exothermic'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw displayed formulae and count every bond, multiplied by the balancing number',
        'Keep the sign: “−185 kJ/mol”, and say exothermic',
        'Common slip: forgetting that CO₂ has two C=O double bonds'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain, in terms of bonds, why a reaction is exothermic.', scheme: 'B1 energy released making new bonds (in products). B1 is greater than the energy needed to break bonds (in reactants).' },
      { id: 'q2', marks: 3, tex: 'N₂ + 3H₂ → 2NH₃. Bond energies: N≡N 945, H–H 436, N–H 391 kJ/mol. Calculate the energy change.', scheme: 'M1 broken: 945 + 3 × 436 = 2253. M1 made: 6 × 391 = 2346. A1 −93 kJ/mol.' },
      { id: 'q3', marks: 4, tex: '2HBr → H₂ + Br₂. Bond energies: H–Br 366, H–H 436, Br–Br 193 kJ/mol. Calculate the energy change and say whether the reaction is exothermic or endothermic.', scheme: 'M1 broken: 2 × 366 = 732. M1 made: 436 + 193 = 629. A1 +103 kJ/mol. B1 endothermic (positive).' },
      { id: 'q4', marks: 1, tex: 'Is breaking a bond exothermic or endothermic?', scheme: 'B1 endothermic.' },
      { id: 'q5', marks: 3, tex: 'Hydrogen burns: 2H₂ + O₂ → 2H₂O. Bond energies: H–H 436, O=O 498, O–H 464 kJ/mol. Calculate the energy change.', scheme: 'M1 broken: 2 × 436 + 498 = 1370. M1 made: 4 × 464 = 1856. A1 −486 kJ/mol.' },
      { id: 'q6', marks: 4, tex: 'CH₄ + 2O₂ → CO₂ + 2H₂O. Bond energies in kJ/mol: C–H 413, O=O 498, C=O 805, O–H 464. Calculate the energy change and say whether the reaction is exothermic.', scheme: 'M1 bonds broken: 4 × 413 + 2 × 498 = 2648. M1 bonds made: 2 × 805 + 4 × 464 = 3466. A1 2648 − 3466 = −818 kJ/mol. B1 exothermic: more energy is released making bonds than is needed to break them.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
