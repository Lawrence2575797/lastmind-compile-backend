// Check: The structure of the atom
module.exports = {
  lesson: 'nuclear-atom',
  plan: ['pna.parts', 'pna.size', 'pna.neutral', 'pna.levels', 'pna.ion', 'pna.numbers', 'pna.isotope'],
  C: {
    'pna.parts': { t: 'Protons, neutrons and electrons', main: 'PNA-1a', spare: 'PNA-1b', mis: 'PH-ATOM' },
    'pna.size': { t: 'The size of the atom and nucleus', main: 'PNA-2a', spare: 'PNA-2b', mis: 'PH-ATOM' },
    'pna.neutral': { t: 'Why atoms have no overall charge', main: 'PNA-3a', spare: 'PNA-3b', mis: 'PH-ATOM' },
    'pna.levels': { t: 'Absorbing and emitting radiation', main: 'PNA-4a', spare: 'PNA-4b', mis: 'PH-LEVELS' },
    'pna.ion': { t: 'Ions', main: 'PNA-5a', spare: 'PNA-5b', mis: 'PH-PROTON' },
    'pna.numbers': { t: 'Mass number and atomic number', main: 'PNA-6a', spare: 'PNA-6b', mis: 'PH-AZ' },
    'pna.isotope': { t: 'Isotopes', main: 'PNA-7a', spare: 'PNA-7b', mis: 'PH-AZ' },
  },
  Q: {
    'PNA-1a': { k: 'pick', q: 'The nucleus contains', o: [['protons and neutrons', true], ['protons and electrons', 'PH-ATOM', 'Electrons are outside the nucleus'], ['only neutrons', 'PH-ATOM', 'The nucleus is positive, so it has protons']] },
    'PNA-1b': { k: 'pick', q: 'Where is almost all the mass of an atom?', o: [['in the nucleus', true], ['in the electrons', 'PH-ATOM', 'Electrons have very little mass'], ['spread evenly through the atom', 'PH-ATOM', 'It is concentrated in the tiny nucleus']] },

    'PNA-2a': { k: 'pick', q: 'The radius of an atom is about', o: [['`1 × 10^-10` m', true], ['`1 × 10^-14` m', 'PH-ATOM', 'That is about the size of the nucleus'], ['`1 × 10^-3` m', 'PH-ATOM', 'That is a millimetre, far too big']] },
    'PNA-2b': { k: 'pick', q: 'Compared with the atom, the radius of the nucleus is', o: [['less than 1/10 000 of it', true], ['about half of it', 'PH-ATOM', 'The atom is mostly empty space'], ['about the same', 'PH-ATOM', 'The nucleus is tiny']] },

    'PNA-3a': { k: 'text', q: 'Why does an atom have no overall charge?', marks: 1,
      pts: [{ m: 'it has equal numbers of protons and electrons', any: ['equal|same number protons & electrons', 'protons equal|same electrons'], mis: 'PH-ATOM', not: [['neutrons cancel|balance'], 'PH-ATOM', 'Neutrons have no charge; protons and electrons balance', 'always'] }],
      good: ['It has equal numbers of protons and electrons, so the charges cancel.'],
      bad: [['Because of the neutrons.', 0]] },
    'PNA-3b': { k: 'pick', q: 'An atom has 8 protons. How many electrons does it have?', o: [['8', true], ['16', 'PH-ATOM', 'Equal numbers of protons and electrons'], ['0', 'PH-ATOM', 'A neutral atom has as many electrons as protons']] },

    'PNA-4a': { k: 'pick', q: 'An electron absorbs electromagnetic radiation. It', o: [['moves to a higher energy level, further from the nucleus', true], ['moves to a lower energy level', 'PH-LEVELS', 'That happens when radiation is emitted'], ['leaves the nucleus', 'PH-LEVELS', 'Electrons are not in the nucleus']] },
    'PNA-4b': { k: 'text', q: 'What happens to an electron when an atom emits electromagnetic radiation?', marks: 1,
      pts: [{ m: 'it moves to a lower energy level, closer to the nucleus', any: ['lower energy level|level', 'closer|nearer nucleus', 'moves|drops|falls down'], mis: 'PH-LEVELS' }],
      good: ['It moves down to a lower energy level, closer to the nucleus.'],
      bad: [['It moves up a level.', 0]] },

    'PNA-5a': { k: 'pick', q: 'An atom loses an outer electron. It becomes', o: [['a positive ion', true], ['a negative ion', 'PH-PROTON', 'Losing negative charge leaves it positive'], ['a different element', 'PH-AZ', 'The protons are unchanged, so it is the same element']] },
    'PNA-5b': { k: 'pick', q: 'A sodium atom has 11 protons and 11 electrons. A `Na^+` ion has', o: [['11 protons and 10 electrons', true], ['10 protons and 11 electrons', 'PH-PROTON', 'Protons never change in an ion'], ['11 protons and 12 electrons', 'PH-PROTON', 'Gaining an electron makes a negative ion']] },

    'PNA-6a': { k: 'num', q: 'An atom has mass number `27` and atomic number `13`. How many neutrons does it have?', unit: 'neutrons', a: [14], w: { '13': ['PH-AZ', 'That is the number of protons'], '40': ['PH-AZ', 'Subtract, do not add'], '27': ['PH-AZ', 'That is protons plus neutrons'] } },
    'PNA-6b': { k: 'pick', q: 'The atomic number is', o: [['the number of protons', true], ['the number of protons plus neutrons', 'PH-AZ', 'That is the mass number'], ['the number of neutrons', 'PH-AZ', 'Neutrons = mass number − atomic number']] },

    'PNA-7a': { k: 'text', q: 'What are isotopes?', marks: 2,
      pts: [{ m: 'atoms of the same element (same number of protons)', any: ['same element', 'same number protons', 'same protons', 'same atomic number'], mis: 'PH-AZ' },
        { m: 'with different numbers of neutrons', any: ['different number|numbers neutrons', 'different neutrons', 'different mass number'], mis: 'PH-AZ', not: [['different number|numbers protons|electrons'], 'PH-AZ', 'Isotopes have the same protons; neutrons differ', 'always'] }],
      good: ['Atoms of the same element, with the same number of protons but different numbers of neutrons.'],
      bad: [['Atoms with different numbers of protons.', 0], ['Atoms with different numbers of neutrons.', 1]] },
    'PNA-7b': { k: 'pick', q: 'Carbon-12 and carbon-14 have different', o: [['numbers of neutrons', true], ['numbers of protons', 'PH-AZ', 'Both are carbon: 6 protons'], ['atomic numbers', 'PH-AZ', 'Same element, same atomic number']] },
  },
  MIS: {
    'PH-ATOM': { t: 'Unsure of the parts or sizes of the atom', check: 'PNA-1a',
      clash: 'If the nucleus is positive, which particle must it contain?',
      teach: ['Nucleus: protons (+1) and neutrons (0), almost all the mass', 'Electrons (−1) in energy levels around it', 'Atom about 1 × 10⁻¹⁰ m; nucleus less than 1/10 000 of that', 'Equal protons and electrons → no overall charge'],
      g: ['What is the charge of a neutron?', '0', 'Neutrons are neutral.', 'zero|none|no charge|neutral'] },
    'PH-LEVELS': { t: 'Mixes up absorbing and emitting', check: 'PNA-4a',
      clash: 'To climb further from the nucleus, does an electron need to gain or lose energy?',
      teach: ['Absorb radiation → electron moves up to a higher level, further away', 'Emit radiation → electron moves down to a lower level, closer'],
      g: ['An electron drops to a lower level. Is radiation absorbed or emitted?', 'emitted', 'It gives out the energy.', 'emits|given out'] },
    'PH-AZ': { t: 'Mixes up mass number, atomic number and isotopes', check: 'PNA-6b',
      clash: 'Which number tells you which element it is?',
      teach: ['Atomic number (bottom): protons; identifies the element', 'Mass number (top): protons + neutrons', 'Neutrons = mass number − atomic number', 'Isotopes: same protons, different neutrons'],
      g: ['Mass number `16`, atomic number `8`. How many neutrons?', '8', '`16 − 8 = 8`.'] },
  },
};
