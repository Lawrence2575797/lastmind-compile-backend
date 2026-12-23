// Check: Covalent bonding and simple molecules
module.exports = {
  lesson: 'covalent-bonding',
  plan: ['kcb.share', 'kcb.number', 'kcb.molecules', 'kcb.double', 'kcb.lowbp', 'kcb.size', 'kcb.conduct', 'kcb.polymer'],
  C: {
    'kcb.share': { t: 'A covalent bond is a shared pair of electrons', main: 'KCB-1a', spare: 'KCB-1b', mis: 'CHM-BONDTYPE' },
    'kcb.number': { t: 'How many bonds each atom forms', main: 'KCB-2a', spare: 'KCB-2b', mis: 'CHM-NBONDS' },
    'kcb.molecules': { t: 'Water, ammonia, methane, hydrogen chloride', main: 'KCB-3a', spare: 'KCB-3b', mis: 'CHM-NBONDS' },
    'kcb.double': { t: 'Double and triple bonds: O₂ and N₂', main: 'KCB-4a', spare: 'KCB-4b', mis: 'CHM-NBONDS' },
    'kcb.lowbp': { t: 'Low boiling points: weak intermolecular forces', main: 'KCB-5a', spare: 'KCB-5b', mis: 'CHM-BREAKBOND' },
    'kcb.size': { t: 'Bigger molecules, higher boiling points', main: 'KCB-6a', spare: 'KCB-6b', mis: 'CHM-BREAKBOND' },
    'kcb.conduct': { t: 'Molecules do not conduct', main: 'KCB-7a', spare: 'KCB-7b', mis: 'CHM-MOLCOND' },
    'kcb.polymer': { t: 'Polymers: very large molecules, solid at room temperature', main: 'KCB-8a', spare: 'KCB-8b', mis: 'CHM-BREAKBOND' },
  },
  Q: {
    'KCB-1a': { k: 'text', q: 'What is a covalent bond?', marks: 1,
      pts: [{ m: 'a shared pair of electrons between two (non-metal) atoms', any: ['shared|sharing|share pair|pairs electrons', 'pair electrons shared', 'share|shared|sharing electrons'], mis: 'CHM-BONDTYPE', not: [['transfer|transferred|lose|gain'], 'CHM-BONDTYPE', 'Covalent bonds share electrons; ionic bonds transfer them', 'always'] }],
      good: ['A shared pair of electrons between two atoms.'],
      bad: [['Electrons transferred from one atom to another.', 0]] },
    'KCB-1b': { k: 'pick', q: 'What holds two atoms together in a covalent bond?', o: [['both nuclei are attracted to the shared pair of electrons', true], ['the attraction between a positive and a negative ion', 'CHM-BONDTYPE', 'That is ionic bonding'], ['a sea of delocalised electrons', 'CHM-BONDTYPE', 'That is metallic bonding']] },

    'KCB-2a': { k: 'num', q: 'Nitrogen has `5` outer electrons. How many covalent bonds does a nitrogen atom form?', a: [3], w: { '5': ['CHM-NBONDS', 'It forms as many bonds as electrons it needs: 8 − 5'], '8': ['CHM-NBONDS', 'It needs 3 more to make 8'] } },
    'KCB-2b': { k: 'pick', q: 'How many covalent bonds does a carbon atom usually form?', o: [['`4`', true], ['`2`', 'CHM-NBONDS', 'Carbon has 4 outer electrons and needs 4 more'], ['`6`', 'CHM-NBONDS', '6 is its atomic number']] },

    'KCB-3a': { k: 'pick', q: 'In a water molecule, how many outer electrons does the oxygen atom have, counting shared ones?', o: [['`8`', true], ['`6`', 'CHM-NBONDS', 'Add the 2 shared from hydrogen'], ['`10`', 'CHM-NBONDS', 'Each bond adds one electron from hydrogen: 6 + 2']] },
    'KCB-3b': { k: 'pick', q: 'Ammonia is', o: [['one N atom bonded to three H atoms', true], ['one N atom bonded to four H atoms', 'CHM-NBONDS', 'N needs 3 more electrons, so 3 bonds'], ['two N atoms bonded to two H atoms', 'CHM-NBONDS', 'Ammonia is NH₃']] },

    'KCB-4a': { k: 'pick', q: 'Why does an oxygen molecule have a double bond?', o: [['each oxygen atom needs 2 more electrons, so they share two pairs', true], ['oxygen has two shells', 'CHM-NBONDS', 'It is about electrons needed, 8 − 6'], ['oxygen is a metal', 'CHM-BONDTYPE', 'Oxygen is a non-metal']] },
    'KCB-4b': { k: 'pick', q: 'A nitrogen molecule N₂ has', o: [['a triple bond', true], ['a single bond', 'CHM-NBONDS', 'Each N needs 3 more electrons'], ['an ionic bond', 'CHM-BONDTYPE', 'Two non-metal atoms share']] },

    'KCB-5a': { k: 'text', q: 'Explain why methane has a low boiling point.', marks: 2,
      pts: [{ m: 'only weak intermolecular forces between the molecules are overcome', any: ['weak intermolecular|forces', 'intermolecular weak', 'weak forces between molecules'], mis: 'CHM-BREAKBOND', not: [['covalent bonds break|broken|overcome', 'bonds break|broken'], 'CHM-BREAKBOND', 'Boiling separates whole molecules: the covalent bonds stay intact', 'always'] },
        { m: 'so little energy is needed', any: ['little|less|small energy', 'not much energy', 'easily'], not: [['covalent bonds break|broken|overcome', 'bonds break|broken'], 'CHM-BREAKBOND', 'Boiling separates whole molecules: the covalent bonds stay intact', 'always'] }],
      good: ['There are only weak intermolecular forces between methane molecules, so little energy is needed to overcome them.'],
      bad: [['The covalent bonds are weak and break easily.', 0], ['Weak intermolecular forces.', 1]] },
    'KCB-5b': { k: 'pick', q: 'When water boils, what is overcome?', o: [['the weak forces between water molecules', true], ['the covalent bonds between O and H', 'CHM-BREAKBOND', 'The molecules stay H₂O: steam is still water'], ['the ionic bonds', 'CHM-BONDTYPE', 'Water is covalent']] },

    'KCB-6a': { k: 'pick', q: 'Why does octane (C₈H₁₈) boil at a higher temperature than methane (CH₄)?', o: [['its larger molecules have stronger intermolecular forces', true], ['it has more covalent bonds to break', 'CHM-BREAKBOND', 'Boiling does not break covalent bonds'], ['it is ionic', 'CHM-BONDTYPE', 'Both are covalent molecules']] },
    'KCB-6b': { k: 'pick', q: 'As simple molecules get bigger, their boiling points', o: [['increase', true], ['decrease', 'CHM-BREAKBOND', 'Bigger molecules: stronger intermolecular forces'], ['stay the same', 'CHM-BREAKBOND', 'The forces between molecules get stronger']] },

    'KCB-7a': { k: 'text', q: 'Explain why simple molecular substances do not conduct electricity.', marks: 1,
      pts: [{ m: 'molecules have no overall charge (no free ions or electrons)', any: ['no overall charge', 'no charge', 'not charged', 'no free|delocalised electrons|ions'], mis: 'CHM-MOLCOND' }],
      good: ['The molecules have no overall electric charge, so nothing charged can move to carry a current.'],
      bad: [['They are gases.', 0]] },
    'KCB-7b': { k: 'pick', q: 'Does pure liquid bromine conduct electricity?', o: [['no: its molecules have no overall charge', true], ['yes: it is a liquid', 'CHM-MOLCOND', 'Being liquid only helps if there are charged particles'], ['yes: it has free electrons', 'CHM-MOLCOND', 'Its electrons are held in bonds and shells']] },

    'KCB-8a': { k: 'pick', q: 'Why are polymers solid at room temperature?', o: [['their very large molecules have relatively strong intermolecular forces', true], ['they are ionic', 'CHM-BONDTYPE', 'Polymers are covalent'], ['they have no intermolecular forces', 'CHM-BREAKBOND', 'Their forces are strong because the molecules are huge']] },
    'KCB-8b': { k: 'pick', q: 'Within a polymer chain, the atoms are joined by', o: [['strong covalent bonds', true], ['weak intermolecular forces', 'CHM-BREAKBOND', 'Those are between chains'], ['ionic bonds', 'CHM-BONDTYPE', 'Polymer chains are covalent']] },
  },
  MIS: {
    'CHM-NBONDS': { t: 'Gives an atom the wrong number of covalent bonds', check: 'KCB-2b',
      clash: 'Carbon has 4 outer electrons. How many more does it need to reach 8?',
      teach: ['An atom forms as many bonds as electrons it needs', 'H 1, Cl 1, O 2, N 3, C 4', 'O₂ has a double bond, N₂ a triple bond'],
      g: ['How many bonds does an oxygen atom form?', '2', 'It has 6 and needs 8.'] },
    'CHM-BREAKBOND': { t: 'Says covalent bonds break when a simple molecular substance melts or boils', check: 'KCB-5b',
      clash: 'Steam condenses back into water. If boiling had broken the O–H bonds, would you get water back?',
      teach: ['Inside molecules: strong covalent bonds', 'Between molecules: weak intermolecular forces', 'Melting and boiling overcome only the weak forces between molecules'],
      g: ['When ice melts, are the covalent bonds in the water molecules broken?', 'no', 'Only the forces between molecules are overcome.', 'no'] },
    'CHM-MOLCOND': { t: 'Thinks a molecular substance conducts', check: 'KCB-7b',
      clash: 'Pure water barely conducts at all. What is missing that a current needs?',
      teach: ['A current needs charged particles that can move', 'Molecules have no overall charge', 'So simple molecular substances do not conduct'],
      g: ['Does sugar dissolved in water conduct electricity?', 'no', 'Sugar molecules have no charge.', 'no'] },
  },
};
