// Check: How the model of the atom developed
module.exports = {
  lesson: 'atomic-model',
  plan: ['kam.spheres', 'kam.plum', 'kam.alpha', 'kam.nuclear', 'kam.bohr', 'kam.compare'],
  C: {
    'kam.spheres': { t: 'Solid spheres, and why the electron changed it', main: 'KAM-1a', spare: 'KAM-1b', mis: 'CHM-MODELS' },
    'kam.plum': { t: 'The plum pudding model', main: 'KAM-2a', spare: 'KAM-2b', mis: 'CHM-MODELS' },
    'kam.alpha': { t: 'What each alpha scattering result showed', main: 'KAM-3a', spare: 'KAM-3b', mis: 'CHM-SCATTER' },
    'kam.nuclear': { t: 'The nuclear model', main: 'KAM-4a', spare: 'KAM-4b', mis: 'CHM-SCATTER' },
    'kam.bohr': { t: 'Bohr’s shells and Chadwick’s neutron', main: 'KAM-5a', spare: 'KAM-5b', mis: 'CHM-MODELS' },
    'kam.compare': { t: 'Comparing plum pudding and nuclear models', main: 'KAM-6a', spare: 'KAM-6b', mis: 'CHM-MODELS' },
  },
  Q: {
    'KAM-1a': { k: 'pick', q: 'Which discovery showed that atoms are not solid spheres that cannot be divided?', o: [['the electron', true], ['the neutron', 'CHM-MODELS', 'That came much later, after the nucleus'], ['the periodic table', 'CHM-MODELS', 'That is about elements, not inside atoms']] },
    'KAM-1b': { k: 'pick', q: 'Why does a scientific model get changed?', o: [['new evidence does not fit it', true], ['it gets too old', 'CHM-MODELS', 'Age is not a reason: evidence is'], ['scientists vote on it each year', 'CHM-MODELS', 'Evidence decides']] },

    'KAM-2a': { k: 'text', q: 'Describe the plum pudding model.', marks: 2,
      pts: [{ m: 'a ball of positive charge', any: ['ball|sphere positive', 'positive charge spread|ball|throughout'], mis: 'CHM-MODELS' },
        { m: 'with electrons embedded in it', any: ['electron|electrons embedded|in|inside|dotted|scattered|throughout'], mis: 'CHM-MODELS', not: [['nucleus'], 'CHM-MODELS', 'The plum pudding model had no nucleus', 'always'] }],
      good: ['A ball of positive charge with negative electrons embedded in it.'],
      bad: [['A nucleus with electrons orbiting it.', 0], ['It has electrons embedded in it.', 1]] },
    'KAM-2b': { k: 'pick', q: 'In the plum pudding model, where is the mass?', o: [['spread through the whole atom', true], ['in a tiny nucleus', 'CHM-MODELS', 'That is the nuclear model'], ['in the electrons only', 'CHM-MODELS', 'Electrons are very light']] },

    'KAM-3a': { k: 'pick', q: 'Most alpha particles went straight through the gold foil. What did this show?', o: [['most of the atom is empty space', true], ['the atom is a solid ball', 'CHM-SCATTER', 'A solid ball would stop them'], ['the nucleus is negative', 'CHM-SCATTER', 'Nothing was in their way at all']] },
    'KAM-3b': { k: 'text', q: 'A few alpha particles bounced back. What did this show about the atom?', marks: 1,
      pts: [{ m: 'the positive charge and mass are concentrated in a tiny nucleus', any: ['positive|mass concentrated|small|tiny|centre|nucleus', 'nucleus', 'concentrated'], mis: 'CHM-SCATTER' }],
      good: ['The mass and positive charge are concentrated in a tiny nucleus.'],
      bad: [['The foil was too thick.', 0]] },

    'KAM-4a': { k: 'text', q: 'Describe the nuclear model of the atom.', marks: 2,
      pts: [{ m: 'a tiny positive nucleus holding almost all the mass', any: ['small|tiny positive nucleus', 'nucleus positive', 'nucleus mass'], mis: 'CHM-SCATTER' },
        { m: 'electrons outside the nucleus (mostly empty space)', any: ['electrons outside|around|orbit|shells', 'empty space'] }],
      good: ['A tiny positive nucleus containing most of the mass, with electrons around it and mostly empty space.'],
      bad: [['A ball of positive charge with electrons in it.', 0], ['It has a tiny positive nucleus.', 1]] },
    'KAM-4b': { k: 'pick', q: 'The plum pudding model predicted that the alpha particles would', o: [['all pass almost straight through', true], ['mostly bounce back', 'CHM-SCATTER', 'Its spread-out charge was too weak to turn them'], ['stick to the foil', 'CHM-SCATTER', 'They were fast and passed through']] },

    'KAM-5a': { k: 'pick', q: 'Why was Bohr’s idea of electrons in shells accepted?', o: [['his calculations agreed with experimental observations', true], ['he was the most famous scientist', 'CHM-MODELS', 'Evidence, not fame'], ['nobody could test it', 'CHM-MODELS', 'It was accepted because it was tested']] },
    'KAM-5b': { k: 'pick', q: 'Who showed that the nucleus contains neutrons?', o: [['James Chadwick', true], ['Niels Bohr', 'CHM-MODELS', 'Bohr suggested shells'], ['Dmitri Mendeleev', 'CHM-MODELS', 'He arranged the periodic table']] },

    'KAM-6a': { k: 'text', q: 'Give one difference between the plum pudding model and the nuclear model.', marks: 1,
      pts: [{ m: 'nuclear: mass and positive charge concentrated in a nucleus; plum pudding: spread out (no nucleus)', any: ['nuclear nucleus', 'plum no nucleus', 'plum spread', 'nuclear concentrated', 'nuclear empty space'], mis: 'CHM-MODELS' }],
      good: ['The nuclear model has a nucleus but the plum pudding model has its positive charge spread out.', 'In the plum pudding model there is no nucleus.'],
      bad: [['They are different colours.', 0]] },
    'KAM-6b': { k: 'pick', q: 'What do the plum pudding and nuclear models have in common?', o: [['both have negative electrons and no overall charge', true], ['both have a nucleus', 'CHM-MODELS', 'Plum pudding had none'], ['both are mostly empty space', 'CHM-MODELS', 'Only the nuclear model']] },
  },
  MIS: {
    'CHM-MODELS': { t: 'Mixes up the models of the atom or their order', check: 'KAM-2b',
      clash: 'The plum pudding model came before anyone fired alpha particles at gold. Could it have had a nucleus in it?',
      teach: ['Solid spheres → plum pudding (electron found) → nuclear (alpha scattering)', 'Then Bohr’s shells, then protons, then Chadwick’s neutron', 'Each change came from new evidence'],
      g: ['Which model was replaced because of alpha scattering?', 'plum pudding', 'Its spread charge could not turn alphas back.', 'plum pudding|plum'] },
    'CHM-SCATTER': { t: 'Mixes up what the alpha scattering results showed', check: 'KAM-3a',
      clash: 'If most alpha particles meet nothing at all, what must most of the atom be?',
      teach: ['Most straight through: mostly empty space', 'Some deflected: positive charge concentrated', 'A few back: tiny, massive, positive nucleus'],
      g: ['Some alpha particles were deflected. What does this tell you about the positive charge?', 'concentrated', 'Packed into a small nucleus.', 'concentrated|nucleus|small'] },
  },
};
