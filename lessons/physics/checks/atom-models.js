// Check: How the model of the atom developed
module.exports = {
  lesson: 'atom-models',
  plan: ['pam.order', 'pam.plum', 'pam.through', 'pam.deflect', 'pam.back', 'pam.bohr', 'pam.change'],
  C: {
    'pam.order': { t: 'The models in order', main: 'PAM-1a', spare: 'PAM-1b', mis: 'PH-MODELS' },
    'pam.plum': { t: 'The plum pudding model', main: 'PAM-2a', spare: 'PAM-2b', mis: 'PH-MODELS' },
    'pam.through': { t: 'Most went straight through', main: 'PAM-3a', spare: 'PAM-3b', mis: 'PH-SCATTER' },
    'pam.deflect': { t: 'Some were deflected', main: 'PAM-4a', spare: 'PAM-4b', mis: 'PH-SCATTER' },
    'pam.back': { t: 'Why the plum pudding model failed', main: 'PAM-5a', spare: 'PAM-5b', mis: 'PH-SCATTER' },
    'pam.bohr': { t: 'Bohr, protons and Chadwick', main: 'PAM-6a', spare: 'PAM-6b', mis: 'PH-MODELS' },
    'pam.change': { t: 'Why models change', main: 'PAM-7a', spare: 'PAM-7b', mis: 'PH-MODELS' },
  },
  Q: {
    'PAM-1a': { k: 'pick', q: 'Which model came straight after the discovery of the electron?', o: [['the plum pudding model', true], ['the nuclear model', 'PH-MODELS', 'That came after alpha scattering'], ['tiny solid spheres', 'PH-MODELS', 'That was Dalton’s, before the electron']] },
    'PAM-1b': { k: 'pick', q: 'Who found evidence for the neutron?', o: [['Chadwick', true], ['Thomson', 'PH-MODELS', 'Thomson discovered the electron'], ['Bohr', 'PH-MODELS', 'Bohr suggested energy levels']] },

    'PAM-2a': { k: 'text', q: 'Describe the plum pudding model of the atom.', marks: 2,
      pts: [{ m: 'a ball (sphere) of positive charge', any: ['ball|sphere|cloud positive', 'positive charge spread|ball'], mis: 'PH-MODELS' },
        { m: 'with electrons embedded in it', any: ['electron|electrons embedded|in|inside|dotted|scattered'], mis: 'PH-MODELS', not: [['nucleus'], 'PH-MODELS', 'The plum pudding model had no nucleus', 'always'] }],
      good: ['A ball of positive charge with negative electrons embedded in it.'],
      bad: [['A nucleus with electrons around it.', 0], ['Electrons embedded in it.', 1]] },
    'PAM-2b': { k: 'pick', q: 'In the plum pudding model, the positive charge is', o: [['spread out through the whole atom', true], ['in a tiny nucleus', 'PH-MODELS', 'That is the nuclear model'], ['carried by the electrons', 'PH-MODELS', 'Electrons are negative']] },

    'PAM-3a': { k: 'pick', q: 'Most alpha particles passed straight through the gold foil. This showed that', o: [['most of the atom is empty space', true], ['the nucleus is negative', 'PH-SCATTER', 'The nucleus repelled positive alphas'], ['atoms are solid spheres', 'PH-SCATTER', 'Solid spheres would stop them']] },
    'PAM-3b': { k: 'pick', q: 'Why was the gold foil very thin?', o: [['so the alpha particles could pass through it', true], ['to make it heavier', 'PH-SCATTER', 'Alpha particles are stopped by a little material'], ['to make the gold radioactive', 'PH-SCATTER', 'The source was separate']] },

    'PAM-4a': { k: 'text', q: 'Some alpha particles were deflected by the gold foil. What did this show?', marks: 1,
      pts: [{ m: 'the positive charge is concentrated in one place (a positive nucleus repels them)', any: ['positive charge concentrated|centre|small|nucleus', 'positive nucleus', 'concentrated', 'repel|repelled'], mis: 'PH-SCATTER' }],
      good: ['The positive charge is concentrated in a small nucleus that repels the alpha particles.'],
      bad: [['The foil was bent.', 0]] },
    'PAM-4b': { k: 'pick', q: 'A very few alpha particles bounced straight back. This showed that', o: [['most of the mass is in a tiny, positive nucleus', true], ['the electrons are heavy', 'PH-SCATTER', 'Electrons are very light'], ['the atom is empty', 'PH-SCATTER', 'Something massive turned them back']] },

    'PAM-5a': { k: 'text', q: 'Why did the alpha scattering results mean the plum pudding model had to be replaced?', marks: 2,
      pts: [{ m: 'the plum pudding model predicted all would pass straight through (charge spread out)', any: ['predicted|expected all|every straight|through', 'all through', 'charge spread'], mis: 'PH-SCATTER' },
        { m: 'but some were deflected or came back, which it could not explain', any: ['some deflected|back|bounced|reflected', 'deflected|bounced back', 'not explain|fit|match'], mis: 'PH-SCATTER' }],
      good: ['It predicted that all the alpha particles would pass straight through, but some were deflected and a few came back, which it could not explain.'],
      bad: [['It was old.', 0], ['Some bounced back.', 1]] },
    'PAM-5b': { k: 'pick', q: 'The plum pudding model predicted that alpha particles would', o: [['all pass almost straight through', true], ['all bounce back', 'PH-SCATTER', 'Its charge was too spread out to turn them'], ['be absorbed by the electrons', 'PH-SCATTER', 'They were expected to pass through']] },

    'PAM-6a': { k: 'pick', q: 'Bohr’s change to the nuclear model was that', o: [['electrons orbit at specific distances (energy levels)', true], ['the nucleus contains neutrons', 'PH-MODELS', 'That was Chadwick'], ['atoms contain electrons', 'PH-MODELS', 'That was Thomson']] },
    'PAM-6b': { k: 'pick', q: 'Why was Bohr’s model accepted?', o: [['his calculations agreed with experimental results', true], ['he was famous', 'PH-MODELS', 'Models are accepted on evidence'], ['nobody tested it', 'PH-MODELS', 'It agreed with the experiments']] },

    'PAM-7a': { k: 'text', q: 'Why do scientific models of the atom change over time?', marks: 1,
      pts: [{ m: 'new evidence that the old model cannot explain', any: ['new evidence|results|discoveries|experiments', 'not explain|fit'], mis: 'PH-MODELS' }],
      good: ['New evidence is found that the old model cannot explain.'],
      bad: [['Scientists change their minds.', 0]] },
    'PAM-7b': { k: 'pick', q: 'Why do other scientists repeat an important experiment?', o: [['to check that the results are repeatable', true], ['to prove the first scientist wrong', 'PH-MODELS', 'It is to check the results'], ['to change the model', 'PH-MODELS', 'It is to check the evidence']] },
  },
  MIS: {
    'PH-MODELS': { t: 'Mixes up the models or who did what', check: 'PAM-2b',
      clash: 'Before alpha scattering, did anyone think the positive charge was in a tiny centre?',
      teach: ['Dalton: solid spheres → Thomson: plum pudding (positive ball, electrons in it)', '→ Rutherford: nuclear model → Bohr: energy levels → protons → Chadwick: neutrons', 'Models change when new evidence does not fit'],
      g: ['Which model had a ball of positive charge with electrons in it?', 'plum pudding', 'Thomson’s model.', 'the plum pudding model|plum pudding model'] },
    'PH-SCATTER': { t: 'Cannot link alpha scattering results to conclusions', check: 'PAM-3a',
      clash: 'If most alphas sail straight through, what is most of the atom?',
      teach: ['Most went through → mostly empty space', 'Some deflected → positive charge concentrated', 'A few came back → mass in a tiny positive nucleus', 'Plum pudding predicted all straight through, so it was replaced'],
      g: ['Most alpha particles went straight through. What does that show the atom is mostly?', 'empty space', 'There is nothing to hit.', 'empty|space'] },
  },
};
