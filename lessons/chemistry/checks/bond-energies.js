// Check: Bond energies (Higher)
module.exports = {
  lesson: 'bond-energies',
  plan: ['kbe.break', 'kbe.make', 'kbe.define', 'kbe.sign', 'kbe.calc', 'kbe.count'],
  C: {
    'kbe.break': { t: 'Breaking bonds takes in energy', main: 'KBE-1a', spare: 'KBE-1b', mis: 'CHM-BREAKMAKE' },
    'kbe.make': { t: 'Making bonds releases energy', main: 'KBE-2a', spare: 'KBE-2b', mis: 'CHM-BREAKMAKE' },
    'kbe.define': { t: 'Bond energy per mole', main: 'KBE-3a', spare: 'KBE-3b', mis: 'CHM-BREAKMAKE' },
    'kbe.sign': { t: 'Broken − made: negative means exothermic', main: 'KBE-4a', spare: 'KBE-4b', mis: 'CHM-BESIGN' },
    'kbe.calc': { t: 'Calculating the energy change', main: 'KBE-5a', spare: 'KBE-5b', mis: 'CHM-BESIGN' },
    'kbe.count': { t: 'Counting every bond from displayed formulae', main: 'KBE-6a', spare: 'KBE-6b', mis: 'CHM-BECOUNT' },
  },
  Q: {
    'KBE-1a': { k: 'pick', q: 'Breaking a covalent bond is', o: [['endothermic: energy is needed', true], ['exothermic: energy is released', 'CHM-BREAKMAKE', 'Pulling atoms apart takes energy'], ['neither', 'CHM-BREAKMAKE', 'It always needs energy']] },
    'KBE-1b': { k: 'text', q: 'Why does breaking a bond need energy?', marks: 1,
      pts: [{ m: 'the atoms are attracted to the shared electrons, so energy is needed to pull them apart', any: ['attracted|attraction|held shared|electrons', 'pull|separate|apart', 'overcome attraction'], mis: 'CHM-BREAKMAKE' }],
      good: ['The atoms are attracted to the shared pair of electrons, so energy is needed to pull them apart.'],
      bad: [['Bonds contain energy that is released.', 0]] },

    'KBE-2a': { k: 'pick', q: 'When a new bond forms, energy is', o: [['released', true], ['taken in', 'CHM-BREAKMAKE', 'That is bond breaking'], ['destroyed', 'CHM-BREAKMAKE', 'Energy is conserved']] },
    'KBE-2b': { k: 'pick', q: 'The H–Cl bond energy is `432` kJ/mol. Making `1` mol of H–Cl bonds', o: [['releases `432` kJ', true], ['takes in `432` kJ', 'CHM-BREAKMAKE', 'Making releases; breaking takes in'], ['releases `864` kJ', 'CHM-BECOUNT', 'One mole of bonds: 432 kJ']] },

    'KBE-3a': { k: 'pick', q: 'The bond energy of C–H is `413` kJ/mol. This means', o: [['`413` kJ is needed to break one mole of C–H bonds', true], ['one C–H bond has `413` kJ', 'CHM-BREAKMAKE', 'It is per mole of bonds'], ['`413` kJ is released when C–H bonds break', 'CHM-BREAKMAKE', 'Breaking takes in energy']] },
    'KBE-3b': { k: 'pick', q: 'Which unit is used for bond energies?', o: [['kJ/mol', true], ['kJ', 'CHM-BREAKMAKE', 'It is energy per mole'], ['mol/kJ', 'CHM-BREAKMAKE', 'Energy per mole']] },

    'KBE-4a': { k: 'pick', q: 'Energy to break bonds `679` kJ; energy released making bonds `864` kJ. The reaction is', o: [['exothermic, −`185` kJ/mol', true], ['endothermic, +`185` kJ/mol', 'CHM-BESIGN', 'More released than taken in: exothermic'], ['exothermic, +`1543` kJ/mol', 'CHM-BESIGN', 'Subtract: broken − made']] },
    'KBE-4b': { k: 'pick', q: 'A reaction has an energy change of +`60` kJ/mol. It is', o: [['endothermic', true], ['exothermic', 'CHM-BESIGN', 'Positive: more energy taken in breaking bonds'], ['impossible', 'CHM-BESIGN', 'Positive values are endothermic']] },

    'KBE-5a': { k: 'num', q: 'H₂ + Br₂ → 2HBr. Bond energies: H–H `436`, Br–Br `193`, H–Br `366` kJ/mol. Calculate the energy change.', unit: 'kJ/mol', a: [-103], w: { '263': ['CHM-BECOUNT', 'Two H–Br bonds are made'], '103': ['CHM-BESIGN', 'Broken − made is negative'], '1361': ['CHM-BESIGN', 'Subtract the bonds made'] } },
    'KBE-5b': { k: 'num', q: 'Breaking bonds takes in `2648` kJ and making bonds releases `3466` kJ. Calculate the energy change.', unit: 'kJ/mol', a: [-818], w: { '818': ['CHM-BESIGN', 'Broken − made: 2648 − 3466'], '6114': ['CHM-BESIGN', 'Subtract, do not add'] } },

    'KBE-6a': { k: 'pick', q: 'How many C=O bonds are in one CO₂ molecule?', o: [['`2`', true], ['`1`', 'CHM-BECOUNT', 'O=C=O: one each side'], ['`4`', 'CHM-BECOUNT', 'Two double bonds, counted as 2']] },
    'KBE-6b': { k: 'pick', q: 'CH₄ + 2O₂ → CO₂ + 2H₂O. Which bonds are broken?', o: [['4 C–H and 2 O=O', true], ['1 C–H and 1 O=O', 'CHM-BECOUNT', 'Methane has 4 C–H; there are 2 O₂'], ['2 C=O and 4 O–H', 'CHM-BECOUNT', 'Those are made in the products']] },
  },
  MIS: {
    'CHM-BREAKMAKE': { t: 'Thinks breaking bonds releases energy', check: 'KBE-1a',
      clash: 'You have to pull two magnets apart. Does that take effort or give it out?',
      teach: ['Breaking bonds: endothermic, energy in', 'Making bonds: exothermic, energy out', 'Bond energy: kJ to break 1 mol of that bond'],
      g: ['Is making bonds exothermic or endothermic?', 'exothermic', 'Energy is released.', 'exothermic'] },
    'CHM-BESIGN': { t: 'Gets the sign of the energy change wrong', check: 'KBE-4b',
      clash: 'If making the new bonds gives out more energy than breaking the old ones took, is energy left over to go to the surroundings?',
      teach: ['Energy change = bonds broken − bonds made', 'Negative: exothermic', 'Positive: endothermic'],
      g: ['Broken `500` kJ, made `700` kJ. Energy change?', '-200', '500 − 700.'] },
    'CHM-BECOUNT': { t: 'Misses bonds when counting', check: 'KBE-6a',
      clash: '2H₂O means two water molecules. Each has two O–H bonds. How many O–H bonds is that?',
      teach: ['Draw the displayed formula of every molecule', 'Multiply by the balancing numbers', 'CO₂ has two C=O bonds; water has two O–H'],
      g: ['How many O–H bonds in 2H₂O?', '4', '2 molecules × 2 bonds.'] },
  },
};
