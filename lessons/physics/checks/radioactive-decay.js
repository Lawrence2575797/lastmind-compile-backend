// Check: Radioactive decay and nuclear radiation
module.exports = {
  lesson: 'radioactive-decay',
  plan: ['prd.unstable', 'prd.activity', 'prd.types', 'prd.penetrate', 'prd.ionise', 'prd.alpha', 'prd.beta', 'prd.gamma'],
  C: {
    'prd.unstable': { t: 'Unstable nuclei decay at random', main: 'PRD-1a', spare: 'PRD-1b', mis: 'PH-RANDOM' },
    'prd.activity': { t: 'Activity and count-rate', main: 'PRD-2a', spare: 'PRD-2b', mis: 'PH-RANDOM' },
    'prd.types': { t: 'What alpha, beta and gamma are', main: 'PRD-3a', spare: 'PRD-3b', mis: 'PH-ABG' },
    'prd.penetrate': { t: 'What stops each one', main: 'PRD-4a', spare: 'PRD-4b', mis: 'PH-ABG' },
    'prd.ionise': { t: 'Ionising power and range', main: 'PRD-5a', spare: 'PRD-5b', mis: 'PH-ABG' },
    'prd.alpha': { t: 'Alpha decay equations', main: 'PRD-6a', spare: 'PRD-6b', mis: 'PH-NUCEQ' },
    'prd.beta': { t: 'Beta decay equations', main: 'PRD-7a', spare: 'PRD-7b', mis: 'PH-NUCEQ' },
    'prd.gamma': { t: 'Gamma and neutron emission', main: 'PRD-8a', spare: 'PRD-8b', mis: 'PH-NUCEQ' },
  },
  Q: {
    'PRD-1a': { k: 'pick', q: 'Radioactive decay is random. This means', o: [['you cannot predict which nucleus will decay next, or when', true], ['it happens at a steady rate for each nucleus', 'PH-RANDOM', 'No single decay can be predicted'], ['it can be speeded up by heating', 'PH-RANDOM', 'It is not affected by temperature']] },
    'PRD-1b': { k: 'pick', q: 'Why do some nuclei give out radiation?', o: [['they are unstable, and decay to become more stable', true], ['they are heated', 'PH-RANDOM', 'It happens on its own, at random'], ['they collide with electrons', 'PH-RANDOM', 'It comes from inside unstable nuclei']] },

    'PRD-2a': { k: 'pick', q: 'Activity is measured in', o: [['becquerels (Bq)', true], ['grays', 'PH-RANDOM', 'Activity is decays per second: becquerels'], ['hertz', 'PH-RANDOM', 'Hertz is for waves']] },
    'PRD-2b': { k: 'pick', q: 'A source has an activity of `200` Bq. This means', o: [['200 nuclei decay each second', true], ['it has 200 nuclei', 'PH-RANDOM', 'Activity is a rate'], ['it gives out 200 J each second', 'PH-RANDOM', '1 Bq is 1 decay per second']] },

    'PRD-3a': { k: 'pick', q: 'An alpha particle is', o: [['2 protons and 2 neutrons', true], ['a fast electron', 'PH-ABG', 'That is a beta particle'], ['an electromagnetic wave', 'PH-ABG', 'That is gamma']] },
    'PRD-3b': { k: 'text', q: 'What is a beta particle and where does it come from?', marks: 2,
      pts: [{ m: 'a fast-moving electron', any: ['electron|electrons'], mis: 'PH-ABG' },
        { m: 'from the nucleus, when a neutron turns into a proton', any: ['nucleus', 'neutron proton|turns|changes'], mis: 'PH-ABG', not: [['energy level|shell|orbit'], 'PH-ABG', 'It comes from the nucleus, not an energy level', 'always'] }],
      good: ['A fast electron emitted from the nucleus when a neutron turns into a proton.'],
      bad: [['An electron from the outer shell.', 1], ['It comes from an energy level.', 0]] },

    'PRD-4a': { k: 'pick', q: 'Which radiation is stopped by a sheet of paper?', o: [['alpha', true], ['beta', 'PH-ABG', 'Beta needs a few mm of aluminium'], ['gamma', 'PH-ABG', 'Gamma needs thick lead']] },
    'PRD-4b': { k: 'pick', q: 'A radiation passes through paper but is stopped by `3` mm of aluminium. It is', o: [['beta', true], ['alpha', 'PH-ABG', 'Alpha is stopped by paper'], ['gamma', 'PH-ABG', 'Gamma passes through aluminium']] },

    'PRD-5a': { k: 'pick', q: 'Which is the most strongly ionising?', o: [['alpha', true], ['beta', 'PH-ABG', 'Alpha ionises most'], ['gamma', 'PH-ABG', 'Gamma ionises least']] },
    'PRD-5b': { k: 'text', q: 'Explain why alpha particles have a short range in air.', marks: 2,
      pts: [{ m: 'they are strongly ionising: big and highly charged, so they interact with many atoms', any: ['strongly|most|highly ionising|ionizing', 'ionise|ionises|ionize many|lots|atoms', 'big|large|heavy & charge|charged', 'interact|collide many|lots atoms'], mis: 'PH-ABG' },
        { m: 'so they lose their energy quickly', any: ['lose|loses|lost energy quickly|fast|quick|soon', 'lose energy'], mis: 'PH-ABG' }],
      good: ['They are big and highly charged, so they ionise many atoms and lose their energy quickly.'],
      bad: [['They are slow.', 0], ['They are strongly ionising.', 1]] },

    'PRD-6a': { k: 'pick', q: 'In alpha decay, the mass number and atomic number change by', o: [['−4 and −2', true], ['0 and +1', 'PH-NUCEQ', 'That is beta decay'], ['−2 and −4', 'PH-NUCEQ', 'Mass drops by 4, atomic number by 2']] },
    'PRD-6b': { k: 'num', q: 'Uranium-238 (atomic number `92`) emits an alpha particle. What is the mass number of the new nucleus?', unit: '', a: [234], w: { '236': ['PH-NUCEQ', 'Alpha removes 4 from the mass number'], '238': ['PH-NUCEQ', 'Alpha decay changes the mass number'], '90': ['PH-NUCEQ', 'That is the new atomic number'] } },

    'PRD-7a': { k: 'pick', q: 'In beta decay, the mass number and atomic number change by', o: [['0 and +1', true], ['0 and −1', 'PH-NUCEQ', 'A neutron becomes a proton: one more proton'], ['−4 and −2', 'PH-NUCEQ', 'That is alpha decay']] },
    'PRD-7b': { k: 'num', q: 'Carbon-14 (atomic number `6`) decays by beta emission. What is the atomic number of the new nucleus?', unit: '', a: [7], w: { '5': ['PH-NUCEQ', 'A neutron becomes a proton: add one'], '6': ['PH-NUCEQ', 'Beta decay adds a proton'], '14': ['PH-NUCEQ', 'That is the mass number'] } },

    'PRD-8a': { k: 'pick', q: 'When a nucleus emits gamma radiation', o: [['its mass number and atomic number stay the same', true], ['its atomic number goes up by 1', 'PH-NUCEQ', 'That is beta'], ['its mass number goes down by 4', 'PH-NUCEQ', 'That is alpha']] },
    'PRD-8b': { k: 'pick', q: 'A nucleus emits a neutron. Its mass number', o: [['goes down by 1, with the atomic number unchanged', true], ['goes down by 4', 'PH-NUCEQ', 'That is alpha'], ['stays the same', 'PH-NUCEQ', 'A neutron has a mass number of 1']] },
  },
  MIS: {
    'PH-RANDOM': { t: 'Thinks decay can be predicted or controlled', check: 'PRD-1a',
      clash: 'Can you say which popcorn kernel will pop next?',
      teach: ['Unstable nuclei decay at random to become more stable', 'You cannot predict which or when, only how many of a large number', 'Activity: decays per second, in becquerels (Bq)'],
      g: ['What is the unit of activity?', 'becquerel', 'One decay per second.', 'becquerels|bq'] },
    'PH-ABG': { t: 'Mixes up alpha, beta and gamma', check: 'PRD-4a',
      clash: 'Which is biggest and most charged, and so stopped most easily?',
      teach: ['Alpha: 2p + 2n; most ionising; a few cm of air; stopped by paper', 'Beta: fast electron from the nucleus; a few m of air; stopped by aluminium', 'Gamma: EM wave; least ionising; reduced by thick lead'],
      g: ['Which radiation is an electromagnetic wave?', 'gamma', 'It has no mass or charge.', 'gamma rays|γ'] },
    'PH-NUCEQ': { t: 'Gets the number changes in nuclear equations wrong', check: 'PRD-7a',
      clash: 'In beta decay a neutron becomes a proton. Does the number of protons go up or down?',
      teach: ['Alpha: mass −4, atomic number −2', 'Beta: mass 0, atomic number +1', 'Gamma: no change; neutron: mass −1', 'Top and bottom numbers balance on both sides'],
      g: ['A nucleus with mass number `210` emits an alpha particle. What is the new mass number?', '206', '`210 − 4`.'] },
  },
};
