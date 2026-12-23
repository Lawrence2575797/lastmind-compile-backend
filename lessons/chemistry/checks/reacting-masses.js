// Check: Reacting masses and limiting reactants (Higher)
module.exports = {
  lesson: 'reacting-masses',
  plan: ['krm.steps', 'krm.product', 'krm.ratio', 'krm.balance', 'krm.limiting', 'krm.find', 'krm.excess'],
  C: {
    'krm.steps': { t: 'Mass → moles → ratio → mass', main: 'KRM-1a', spare: 'KRM-1b', mis: 'CHM-MASSRATIO' },
    'krm.product': { t: 'Mass of product from mass of reactant', main: 'KRM-2a', spare: 'KRM-2b', mis: 'CHM-MASSRATIO' },
    'krm.ratio': { t: 'Ratios that are not 1 : 1', main: 'KRM-3a', spare: 'KRM-3b', mis: 'CHM-MOLRATIO' },
    'krm.balance': { t: 'Balancing an equation from masses', main: 'KRM-4a', spare: 'KRM-4b', mis: 'CHM-MOLRATIO' },
    'krm.limiting': { t: 'The limiting reactant is used up', main: 'KRM-5a', spare: 'KRM-5b', mis: 'CHM-LIMIT' },
    'krm.find': { t: 'Finding which reactant is limiting', main: 'KRM-6a', spare: 'KRM-6b', mis: 'CHM-LIMIT' },
    'krm.excess': { t: 'Product from the limiting reactant only', main: 'KRM-7a', spare: 'KRM-7b', mis: 'CHM-LIMIT' },
  },
  Q: {
    'KRM-1a': { k: 'pick', q: 'In a reacting mass calculation, what is the first step?', o: [['turn the known mass into moles', true], ['use the mass ratio from the equation', 'CHM-MASSRATIO', 'Always go through moles'], ['multiply by the Avogadro constant', 'CHM-MOLE', 'Particle numbers are not needed']] },
    'KRM-1b': { k: 'pick', q: 'Why can you not use the balancing numbers as a ratio of masses?', o: [['they are a ratio of moles, and each mole has a different mass', true], ['they are only there to look neat', 'CHM-MOLRATIO', 'They give the mole ratio'], ['masses are not conserved', 'CHM-MASSCHANGE', 'Mass is always conserved']] },

    'KRM-2a': { k: 'num', q: '2Mg + O₂ → 2MgO. What mass of MgO (Mr `40`) is made from `6.0` g of Mg (A_r `24`)?', unit: 'g', a: [10], w: { '6': ['CHM-MASSRATIO', 'Change the moles of MgO back into grams'], '0.25': ['CHM-MASSRATIO', 'That is the moles: multiply by 40'], '5': ['CHM-MOLRATIO', 'The ratio Mg : MgO is 2 : 2'] } },
    'KRM-2b': { k: 'num', q: 'CaCO₃ → CaO + CO₂. What mass of CaO (Mr `56`) is made from `50` g of CaCO₃ (Mr `100`)?', unit: 'g', a: [28], w: { '50': ['CHM-MASSRATIO', 'The ratio is 1 : 1 in moles, not grams: go through moles'], '0.5': ['CHM-MASSRATIO', 'That is the moles: multiply by 56'] } },

    'KRM-3a': { k: 'num', q: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂. What mass of iron (A_r `56`) is made from `80` g of Fe₂O₃ (Mr `160`)?', unit: 'g', a: [56], w: { '28': ['CHM-MOLRATIO', 'One Fe₂O₃ gives 2 Fe'], '1': ['CHM-MASSRATIO', 'That is the moles of iron: × 56'] } },
    'KRM-3b': { k: 'num', q: '2H₂ + O₂ → 2H₂O. What mass of water (Mr `18`) is made from `8.0` g of O₂ (Mr `32`)?', unit: 'g', a: [9], w: { '4.5': ['CHM-MOLRATIO', '1 O₂ gives 2 H₂O'], '0.5': ['CHM-MASSRATIO', 'That is moles of water: × 18'] } },

    'KRM-4a': { k: 'pick', q: '`4.8` g Mg (A_r `24`) reacts with `3.2` g O₂ (Mr `32`) to make `8.0` g MgO (Mr `40`). What is the mole ratio Mg : O₂ : MgO?', o: [['`2 : 1 : 2`', true], ['`4.8 : 3.2 : 8.0`', 'CHM-MASSRATIO', 'Turn each mass into moles first'], ['`1 : 1 : 1`', 'CHM-MOLRATIO', '0.2 : 0.1 : 0.2, then divide by 0.1']] },
    'KRM-4b': { k: 'pick', q: 'To balance an equation from masses, after finding the moles of each substance you', o: [['divide them all by the smallest', true], ['add them together', 'CHM-MOLRATIO', 'You want the simplest whole-number ratio'], ['multiply by the Mr', 'CHM-MASSRATIO', 'That takes you back to grams']] },

    'KRM-5a': { k: 'text', q: 'What is a limiting reactant?', marks: 1,
      pts: [{ m: 'the reactant that is completely used up, so it limits the amount of product', any: ['used up|runs out|completely', 'used first', 'limits product|amount'], mis: 'CHM-LIMIT', not: [['left over|excess'], 'CHM-LIMIT', 'Left over is in excess; the limiting one runs out', 'always'] }],
      good: ['The reactant that is completely used up, which limits the amount of product made.'],
      bad: [['The reactant that is left over.', 0]] },
    'KRM-5b': { k: 'pick', q: 'Why is one reactant often added in excess?', o: [['so that all of the other reactant reacts', true], ['to make the reaction slower', 'CHM-LIMIT', 'It is to use up the other one completely'], ['to make more of the excess reactant', 'CHM-LIMIT', 'The excess is just left over']] },

    'KRM-6a': { k: 'pick', q: 'Mg + 2HCl → MgCl₂ + H₂. `0.1` mol Mg is added to `0.5` mol HCl. Which is limiting?', o: [['magnesium', true], ['hydrochloric acid', 'CHM-LIMIT', '0.1 mol Mg needs only 0.2 mol HCl'], ['neither', 'CHM-LIMIT', 'One runs out first']] },
    'KRM-6b': { k: 'pick', q: '2H₂ + O₂ → 2H₂O. `3` mol H₂ is mixed with `1` mol O₂. Which is limiting?', o: [['oxygen', true], ['hydrogen', 'CHM-LIMIT', '1 mol O₂ needs only 2 mol H₂'], ['both run out together', 'CHM-LIMIT', '3 mol H₂ would need 1.5 mol O₂']] },

    'KRM-7a': { k: 'num', q: 'Mg + 2HCl → MgCl₂ + H₂. `2.4` g Mg (A_r `24`) reacts with excess acid. What mass of hydrogen (Mr `2`) forms?', unit: 'g', a: [0.2], tol: 0.001, w: { '0.1': ['CHM-MASSRATIO', 'That is moles of H₂: × 2'], '2.4': ['CHM-MASSRATIO', 'Go through moles'] } },
    'KRM-7b': { k: 'pick', q: 'The amount of product is worked out from', o: [['the limiting reactant', true], ['the reactant in excess', 'CHM-LIMIT', 'Some of that is left over'], ['the larger mass', 'CHM-LIMIT', 'It is whichever runs out']] },
  },
  MIS: {
    'CHM-MASSRATIO': { t: 'Uses masses straight from the equation instead of going through moles', check: 'KRM-1a',
      clash: '2Mg + O₂ → 2MgO: 2 Mg atoms weigh 48, and 2 MgO weigh 80. Is “6 g of Mg gives 6 g of MgO” right?',
      teach: ['1. mass → moles of what you know', '2. use the mole ratio from the equation', '3. moles → mass of what you want'],
      g: ['How many moles are in `12` g of Mg (A_r `24`)?', '0.5', '12 ÷ 24.'] },
    'CHM-LIMIT': { t: 'Mixes up the limiting reactant and the one in excess', check: 'KRM-6a',
      clash: 'You have 10 bread rolls and 4 burgers. How many burgers in buns can you make, and which runs out?',
      teach: ['Limiting: completely used up; it stops the reaction', 'Excess: some left over', 'Work out product from the limiting reactant'],
      g: ['A + B → C. `2` mol A and `5` mol B. Which is limiting?', 'A', 'It runs out first in a 1 : 1 ratio.', 'a'] },
  },
};
