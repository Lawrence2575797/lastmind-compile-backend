// Check: Conservation of mass and relative formula mass
module.exports = {
  lesson: 'conservation-of-mass',
  plan: ['kcm.conserve', 'kcm.mr', 'kcm.brackets', 'kcm.percent', 'kcm.gain', 'kcm.loss', 'kcm.uncert'],
  C: {
    'kcm.conserve': { t: 'Mass of products = mass of reactants', main: 'KCM-1a', spare: 'KCM-1b', mis: 'CHM-BALANCE' },
    'kcm.mr': { t: 'Relative formula mass Mr', main: 'KCM-2a', spare: 'KCM-2b', mis: 'CHM-MR' },
    'kcm.brackets': { t: 'Mr with brackets', main: 'KCM-3a', spare: 'KCM-3b', mis: 'CHM-MR' },
    'kcm.percent': { t: 'Percentage by mass of an element', main: 'KCM-4a', spare: 'KCM-4b', mis: 'CHM-MR' },
    'kcm.gain': { t: 'Mass goes up when a gas from the air joins on', main: 'KCM-5a', spare: 'KCM-5b', mis: 'CHM-MASSCHANGE' },
    'kcm.loss': { t: 'Mass goes down when a gas escapes', main: 'KCM-6a', spare: 'KCM-6b', mis: 'CHM-MASSCHANGE' },
    'kcm.uncert': { t: 'Mean and uncertainty', main: 'KCM-7a', spare: 'KCM-7b', mis: 'CHM-UNCERT' },
  },
  Q: {
    'KCM-1a': { k: 'num', q: '`24` g of magnesium burns to give `40` g of magnesium oxide. What mass of oxygen reacted?', unit: 'g', a: [16], w: { '64': ['CHM-BALANCE', 'The oxygen is part of the 40 g: subtract'] } },
    'KCM-1b': { k: 'num', q: '`5.6` g of iron reacts with `3.2` g of sulfur. What mass of iron sulfide forms?', unit: 'g', a: [8.8], w: { '2.4': ['CHM-BALANCE', 'All the atoms end up in the product: add'] } },

    'KCM-2a': { k: 'num', q: 'Calculate the Mr of CO₂ (C = `12`, O = `16`).', a: [44], w: { '28': ['CHM-MR', 'There are two oxygen atoms'], '192': ['CHM-MR', 'Add, do not multiply, the A_r values'] } },
    'KCM-2b': { k: 'num', q: 'Calculate the Mr of H₂SO₄ (H = `1`, S = `32`, O = `16`).', a: [98], w: { '49': ['CHM-MR', 'There are 2 H and 4 O'], '50': ['CHM-COUNT', 'Count 2 H and 4 O'] } },

    'KCM-3a': { k: 'num', q: 'Calculate the Mr of Ca(OH)₂ (Ca = `40`, O = `16`, H = `1`).', a: [74], w: { '57': ['CHM-COUNT', 'The 2 doubles the whole OH'], '58': ['CHM-COUNT', 'Brackets: multiply both O and H by 2'] } },
    'KCM-3b': { k: 'num', q: 'Calculate the Mr of Mg(NO₃)₂ (Mg = `24`, N = `14`, O = `16`).', a: [148], w: { '86': ['CHM-COUNT', 'The 2 doubles everything in the bracket'], '100': ['CHM-COUNT', 'Brackets: 2 × (14 + 48)'] } },

    'KCM-4a': { k: 'num', q: 'Calculate the percentage by mass of calcium in CaCO₃ (Ca = `40`, C = `12`, O = `16`).', unit: '%', a: [40], w: { '0.4': ['CHM-MR', 'Multiply by 100'], '250': ['CHM-MR', 'Divide the calcium by the Mr, not the other way'] } },
    'KCM-4b': { k: 'num', q: 'Calculate the percentage by mass of oxygen in H₂O (H = `1`, O = `16`). Give your answer to `1` decimal place.', unit: '%', a: [88.9], tol: 0.05, w: { '11.1': ['CHM-MR', 'That is the hydrogen'], '50': ['CHM-MR', 'Use masses, not numbers of atoms'] } },

    'KCM-5a': { k: 'text', q: 'Magnesium ribbon is heated in a crucible. The solid gets heavier. Explain why.', marks: 2,
      pts: [{ m: 'oxygen from the air reacts (combines) with the magnesium', any: ['oxygen air', 'oxygen added|combines|joins|reacts', 'oxygen'], mis: 'CHM-MASSCHANGE' },
        { m: 'so the product, magnesium oxide, has the mass of the oxygen added', any: ['magnesium oxide', 'mass oxygen added', 'added|extra mass'] }],
      good: ['Oxygen from the air combines with the magnesium to make magnesium oxide, so the oxygen’s mass is added.'],
      bad: [['Mass is made in the reaction.', 0], ['Oxygen from the air reacts with it.', 1]] },
    'KCM-5b': { k: 'pick', q: 'Copper is heated in air and its mass increases. Is mass conserved?', o: [['yes: the extra mass is oxygen from the air', true], ['no: mass was created', 'CHM-MASSCHANGE', 'Atoms cannot be made'], ['no: the copper expanded', 'CHM-MASSCHANGE', 'Expanding does not change mass']] },

    'KCM-6a': { k: 'text', q: 'Calcium carbonate is heated in an open tube and the mass of solid falls. Explain why.', marks: 2,
      pts: [{ m: 'carbon dioxide is made', any: ['carbon dioxide|co2|co₂', 'gas made|produced|formed'], mis: 'CHM-MASSCHANGE' },
        { m: 'it escapes into the air', any: ['escapes|escaped|leaves|lost|given off|released', 'into air'] }],
      good: ['Carbon dioxide gas is produced and escapes into the air.'],
      bad: [['The atoms are destroyed.', 0], ['Carbon dioxide is made.', 1]] },
    'KCM-6b': { k: 'num', q: '`100` g of calcium carbonate is heated and `56` g of calcium oxide is left. What mass of carbon dioxide was given off?', unit: 'g', a: [44], w: { '156': ['CHM-MASSCHANGE', 'The CO₂ left: subtract'] } },

    'KCM-7a': { k: 'num', q: 'Three masses are `24.1` g, `24.5` g and `24.3` g. What is the mean?', unit: 'g', a: [24.3], tol: 0.01, w: { '72.9': ['CHM-UNCERT', 'Divide the total by 3'] } },
    'KCM-7b': { k: 'num', q: 'Results are `24.1` g, `24.5` g and `24.3` g. What is the uncertainty (± half the range)?', unit: 'g', a: [0.2], tol: 0.001, w: { '0.4': ['CHM-UNCERT', 'That is the range: halve it'] } },
  },
  MIS: {
    'CHM-MR': { t: 'Adds up Mr or percentage by mass wrongly', check: 'KCM-2a',
      clash: 'CO₂ has one carbon and two oxygens. Does the Mr count the oxygen once or twice?',
      teach: ['Mr = the sum of A_r of every atom in the formula', 'Count each atom: small numbers and brackets multiply', '% of an element = (A_r × number of atoms) ÷ Mr × 100'],
      g: ['What is the Mr of H₂O (H = `1`, O = `16`)?', '18', '2 × 1 + 16.'] },
    'CHM-MASSCHANGE': { t: 'Thinks mass really changes in a reaction', check: 'KCM-5b',
      clash: 'The same reaction done in a sealed flask shows no change in mass. Where did the “lost” mass go in the open one?',
      teach: ['Mass is always conserved', 'Up: a gas from the air joined on (oxygen)', 'Down: a gas product escaped (carbon dioxide); sealed, nothing changes'],
      g: ['Acid and marble chips react in an open flask. Does the mass on the balance go up or down?', 'down', 'Carbon dioxide escapes.', 'down|decrease|decreases'] },
    'CHM-UNCERT': { t: 'Gets the mean or uncertainty wrong', check: 'KCM-7b',
      clash: 'Results 10.0 and 10.4: the true value is somewhere in between. How far either side of the mean is that?',
      teach: ['Mean: add the results, divide by how many', 'Range: biggest − smallest', 'Uncertainty: ± half the range; leave out anomalies first'],
      g: ['The range of some results is `0.6` g. What is the uncertainty?', '0.3', 'Half the range.'] },
  },
};
