// Check: Moles (Higher)
module.exports = {
  lesson: 'moles',
  plan: ['kmo.avogadro', 'kmo.mass', 'kmo.moles', 'kmo.massfrom', 'kmo.particles', 'kmo.atoms', 'kmo.ratio'],
  C: {
    'kmo.avogadro': { t: 'A mole is 6.02 × 10²³ particles', main: 'KMO-1a', spare: 'KMO-1b', mis: 'CHM-MOLE' },
    'kmo.mass': { t: 'One mole weighs its Mr in grams', main: 'KMO-2a', spare: 'KMO-2b', mis: 'CHM-MOLE' },
    'kmo.moles': { t: 'moles = mass ÷ Mr', main: 'KMO-3a', spare: 'KMO-3b', mis: 'CHM-MOLEDIV' },
    'kmo.massfrom': { t: 'mass = moles × Mr', main: 'KMO-4a', spare: 'KMO-4b', mis: 'CHM-MOLEDIV' },
    'kmo.particles': { t: 'Number of particles from moles', main: 'KMO-5a', spare: 'KMO-5b', mis: 'CHM-MOLE' },
    'kmo.atoms': { t: 'Atoms or molecules?', main: 'KMO-6a', spare: 'KMO-6b', mis: 'CHM-ATOMMOL' },
    'kmo.ratio': { t: 'Balancing numbers are mole ratios', main: 'KMO-7a', spare: 'KMO-7b', mis: 'CHM-MOLRATIO' },
  },
  Q: {
    'KMO-1a': { k: 'pick', q: 'What is the Avogadro constant?', o: [['`6.02 × 10^23` particles in one mole', true], ['the mass of one mole', 'CHM-MOLE', 'That is the Mr in grams'], ['`6.02 × 10^23` grams', 'CHM-MOLE', 'It is a number of particles']] },
    'KMO-1b': { k: 'pick', q: 'One mole of water and one mole of carbon dioxide contain', o: [['the same number of molecules', true], ['the same mass', 'CHM-MOLE', '18 g and 44 g'], ['the same number of atoms', 'CHM-ATOMMOL', 'Both have 3 atoms per molecule here, but a mole counts molecules']] },

    'KMO-2a': { k: 'num', q: 'What is the mass of one mole of CO₂ (Mr = `44`)?', unit: 'g', a: [44], w: { '6.02': ['CHM-MOLE', 'The mass of a mole is the Mr in grams'] } },
    'KMO-2b': { k: 'pick', q: 'Which has a mass of `18` g?', o: [['one mole of water (Mr `18`)', true], ['one molecule of water', 'CHM-MOLE', 'One molecule is far, far lighter'], ['18 moles of water', 'CHM-MOLE', 'That is 18 × 18 g']] },

    'KMO-3a': { k: 'num', q: 'How many moles are in `22` g of CO₂ (Mr = `44`)?', unit: 'mol', a: [0.5], w: { '2': ['CHM-MOLEDIV', 'Divide the mass by the Mr, not the other way'], '968': ['CHM-MOLEDIV', 'Divide, do not multiply'] } },
    'KMO-3b': { k: 'num', q: 'How many moles are in `4.0` g of NaOH (Mr = `40`)?', unit: 'mol', a: [0.1], w: { '10': ['CHM-MOLEDIV', 'mass ÷ Mr, not Mr ÷ mass'], '160': ['CHM-MOLEDIV', 'Divide, do not multiply'] } },

    'KMO-4a': { k: 'num', q: 'What is the mass of `0.25` mol of H₂SO₄ (Mr = `98`)?', unit: 'g', a: [24.5], w: { '392': ['CHM-MOLEDIV', 'mass = moles × Mr'], '0.00255': ['CHM-MOLEDIV', 'Multiply, do not divide'] } },
    'KMO-4b': { k: 'num', q: 'What is the mass of `3` mol of water (Mr = `18`)?', unit: 'g', a: [54], w: { '6': ['CHM-MOLEDIV', 'Multiply: mass = moles × Mr'] } },

    'KMO-5a': { k: 'pick', q: 'How many molecules are in `0.5` mol of oxygen gas?', o: [['`3.01 × 10^23`', true], ['`6.02 × 10^23`', 'CHM-MOLE', 'That is one whole mole'], ['`1.2 × 10^24`', 'CHM-MOLE', 'Multiply by 0.5, do not divide']] },
    'KMO-5b': { k: 'pick', q: 'How many atoms are in `2` mol of helium?', o: [['`1.204 × 10^24`', true], ['`6.02 × 10^23`', 'CHM-MOLE', 'That is one mole'], ['`2`', 'CHM-MOLE', 'Multiply by the Avogadro constant']] },

    'KMO-6a': { k: 'pick', q: '`1` mol of O₂ molecules contains how many oxygen atoms?', o: [['`1.204 × 10^24`', true], ['`6.02 × 10^23`', 'CHM-ATOMMOL', 'Each molecule has 2 atoms'], ['`3.01 × 10^23`', 'CHM-ATOMMOL', 'Multiply by 2, not divide']] },
    'KMO-6b': { k: 'pick', q: '`22` g of CO₂ is `0.5` mol, which is `3.01 × 10^23` molecules. How many atoms is that?', o: [['`9.03 × 10^23`', true], ['`3.01 × 10^23`', 'CHM-ATOMMOL', 'Each CO₂ has 3 atoms'], ['`6.02 × 10^23`', 'CHM-ATOMMOL', '3 atoms per molecule, not 2']] },

    'KMO-7a': { k: 'pick', q: '2Mg + O₂ → 2MgO. How many moles of oxygen react with `2` mol of magnesium?', o: [['`1`', true], ['`2`', 'CHM-MOLRATIO', 'The ratio Mg : O₂ is 2 : 1'], ['`0.5`', 'CHM-MOLRATIO', '2 mol Mg needs half as many moles of O₂']] },
    'KMO-7b': { k: 'pick', q: 'N₂ + 3H₂ → 2NH₃. `3` mol of hydrogen makes how many moles of ammonia?', o: [['`2`', true], ['`3`', 'CHM-MOLRATIO', 'The ratio H₂ : NH₃ is 3 : 2'], ['`6`', 'CHM-MOLRATIO', '3 H₂ give 2 NH₃']] },
  },
  MIS: {
    'CHM-MOLE': { t: 'Mixes up a mole, its mass and the Avogadro constant', check: 'KMO-1a',
      clash: 'A dozen eggs and a dozen melons have the same number but different masses. Is a mole a number or a mass?',
      teach: ['A mole is 6.02 × 10²³ particles', 'One mole has a mass equal to its Mr in grams', 'Particles = moles × 6.02 × 10²³'],
      g: ['How many particles are in one mole?', '6.02 × 10²³', 'The Avogadro constant.', '6.02'] },
    'CHM-MOLEDIV': { t: 'Divides the wrong way in moles = mass ÷ Mr', check: 'KMO-3a',
      clash: '44 g of CO₂ is 1 mol. Is 22 g more or less than that?',
      teach: ['moles = mass ÷ Mr', 'mass = moles × Mr', 'Check: less mass than the Mr means less than 1 mol'],
      g: ['How many moles are in `36` g of water (Mr `18`)?', '2', '36 ÷ 18.'] },
    'CHM-ATOMMOL': { t: 'Mixes up atoms and molecules when counting', check: 'KMO-6a',
      clash: 'One O₂ molecule is two O atoms joined. In a mole of O₂ molecules, are there more atoms than molecules?',
      teach: ['A mole of molecules has 6.02 × 10²³ molecules', 'Multiply by the atoms in each molecule for atoms', 'O₂ has 2 atoms; CO₂ and H₂O have 3'],
      g: ['How many atoms are in one molecule of H₂O?', '3', '2 H and 1 O.'] },
    'CHM-MOLRATIO': { t: 'Ignores the balancing numbers when using mole ratios', check: 'KMO-7a',
      clash: '2H₂ + O₂ → 2H₂O. Does 1 mol of oxygen react with 1 mol or 2 mol of hydrogen?',
      teach: ['The big numbers in front give the mole ratio', 'Use wanted ÷ known from those numbers', 'Ratios are of moles, not grams'],
      g: ['2H₂ + O₂ → 2H₂O. How many moles of water from `2` mol of H₂?', '2', 'Ratio 2 : 2.'] },
  },
};
