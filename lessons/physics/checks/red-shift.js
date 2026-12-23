// Check: Red-shift and the Big Bang
module.exports = {
  lesson: 'red-shift',
  plan: ['prz.what', 'prz.why', 'prz.distance', 'prz.expand', 'prz.bigbang', 'prz.dark', 'prz.theory'],
  C: {
    'prz.what': { t: 'What red-shift is', main: 'PRZ-1a', spare: 'PRZ-1b', mis: 'PH-REDSHIFT' },
    'prz.why': { t: 'Galaxies moving away', main: 'PRZ-2a', spare: 'PRZ-2b', mis: 'PH-REDSHIFT' },
    'prz.distance': { t: 'Further away, faster', main: 'PRZ-3a', spare: 'PRZ-3b', mis: 'PH-REDSHIFT' },
    'prz.expand': { t: 'Space is expanding', main: 'PRZ-4a', spare: 'PRZ-4b', mis: 'PH-EXPAND' },
    'prz.bigbang': { t: 'The Big Bang theory', main: 'PRZ-5a', spare: 'PRZ-5b', mis: 'PH-BIGBANG' },
    'prz.dark': { t: 'Dark matter and dark energy', main: 'PRZ-6a', spare: 'PRZ-6b', mis: 'PH-DARK' },
    'prz.theory': { t: 'How theories change', main: 'PRZ-7a', spare: 'PRZ-7b', mis: 'PH-BIGBANG' },
  },
  Q: {
    'PRZ-1a': { k: 'pick', q: 'Red-shift is', o: [['an increase in the observed wavelength of light from distant galaxies', true], ['a decrease in the wavelength of light', 'PH-REDSHIFT', 'Red-shift means a longer wavelength'], ['galaxies turning red in colour', 'PH-REDSHIFT', 'The spectral lines shift towards red; the galaxy does not go red']] },
    'PRZ-1b': { k: 'pick', q: 'In the spectrum of a distant galaxy, the dark lines are', o: [['moved towards the red end', true], ['moved towards the blue end', 'PH-REDSHIFT', 'That would be blue-shift'], ['missing', 'PH-REDSHIFT', 'They are there but shifted']] },

    'PRZ-2a': { k: 'pick', q: 'Light from a distant galaxy is red-shifted. This shows the galaxy is', o: [['moving away from us', true], ['moving towards us', 'PH-REDSHIFT', 'That would be blue-shift'], ['very hot', 'PH-REDSHIFT', 'Red-shift is about motion, not temperature']] },
    'PRZ-2b': { k: 'pick', q: 'When light is red-shifted, its frequency', o: [['decreases', true], ['increases', 'PH-VFL', 'Longer wavelength, lower frequency'], ['stays the same', 'PH-VFL', 'Wavelength up means frequency down']] },

    'PRZ-3a': { k: 'pick', q: 'Galaxy A is further away than galaxy B. Galaxy A’s red-shift is', o: [['bigger, because it is moving away faster', true], ['smaller', 'PH-REDSHIFT', 'Further galaxies have bigger red-shift'], ['the same', 'PH-REDSHIFT', 'Red-shift increases with distance']] },
    'PRZ-3b': { k: 'text', q: 'State the two observations about red-shift that support the Big Bang theory.', marks: 2,
      pts: [{ m: 'light from distant galaxies is red-shifted, so they are moving away', any: ['moving away|receding', 'red_shifted|redshifted', 'red shifted'], mis: 'PH-REDSHIFT' },
        { m: 'the further away a galaxy is, the bigger its red-shift (the faster it moves away)', any: ['further|farther bigger|more|greater|faster', 'further faster', 'distance bigger|more|greater'], mis: 'PH-REDSHIFT' }],
      good: ['Distant galaxies are red-shifted, so they are moving away; and the further away a galaxy is, the bigger its red-shift.'],
      bad: [['Galaxies are red.', 0], ['Galaxies are moving away.', 1]] },

    'PRZ-4a': { k: 'pick', q: 'Dots on a balloon all move apart as it is blown up. This models', o: [['space itself expanding, with no centre needed', true], ['galaxies exploding outwards from Earth', 'PH-EXPAND', 'Every dot moves away from every other'], ['galaxies getting bigger', 'PH-EXPAND', 'The space between them grows']] },
    'PRZ-4b': { k: 'pick', q: 'All distant galaxies are moving away from us. This means', o: [['the universe is expanding, but we need not be at the centre', true], ['the Earth is at the centre of the universe', 'PH-EXPAND', 'From any galaxy, the others would look like they move away'], ['the galaxies are shrinking', 'PH-EXPAND', 'Space between them is growing']] },

    'PRZ-5a': { k: 'text', q: 'What does the Big Bang theory say?', marks: 2,
      pts: [{ m: 'the universe began from a very small, extremely hot and dense region', any: ['small|tiny region|point', 'hot & dense', 'hot|dense'], mis: 'PH-BIGBANG', not: [['explosion|exploded'], 'PH-BIGBANG', 'It was not an explosion in space; space itself expanded', 'say'] },
        { m: 'and it has been expanding ever since', any: ['expanding|expanded|expands', 'expansion'], mis: 'PH-EXPAND' }],
      good: ['The universe began from a very small, extremely hot and dense region and has been expanding ever since.'],
      bad: [['Planets formed.', 0], ['It is expanding.', 1]] },
    'PRZ-5b': { k: 'pick', q: 'How does red-shift support the Big Bang theory?', o: [['galaxies are moving apart, so going back in time everything was closer together', true], ['it proves the universe is shrinking', 'PH-EXPAND', 'Galaxies are moving apart'], ['it proves the Big Bang happened', 'PH-BIGBANG', 'Evidence supports a theory; it does not prove it']] },

    'PRZ-6a': { k: 'pick', q: 'Since 1998, observations of supernovae suggest that distant galaxies are', o: [['receding faster and faster', true], ['slowing down', 'PH-DARK', 'The expansion is speeding up'], ['moving towards us', 'PH-REDSHIFT', 'They are red-shifted, so moving away']] },
    'PRZ-6b': { k: 'pick', q: 'Dark matter was suggested because', o: [['galaxies rotate too fast to be held together by the mass we can see', true], ['the expansion is speeding up', 'PH-DARK', 'That is why dark energy was suggested'], ['black holes are dark', 'PH-DARK', 'It is about galaxies rotating too fast']] },

    'PRZ-7a': { k: 'pick', q: 'Scientists respond to new evidence that does not fit a theory by', o: [['changing or replacing the theory', true], ['ignoring the evidence', 'PH-BIGBANG', 'Theories change when evidence does not fit'], ['proving the theory again', 'PH-BIGBANG', 'Theories are supported, not proved']] },
    'PRZ-7b': { k: 'pick', q: 'Dark energy and dark matter are', o: [['ideas suggested to explain observations, not yet understood', true], ['fully understood', 'PH-DARK', 'Neither is yet understood'], ['the same thing', 'PH-DARK', 'They explain different observations']] },
  },
  MIS: {
    'PH-REDSHIFT': { t: 'Misreads what red-shift shows', check: 'PRZ-2a',
      clash: 'The galaxy’s light arrives with a longer wavelength than it was sent with. Is it moving towards or away?',
      teach: ['Red-shift: observed wavelength increases, lines move towards red', 'The galaxy is moving away', 'Further away: bigger red-shift, moving away faster'],
      g: ['Red-shifted light: has its wavelength increased or decreased?', 'increased', 'Longer wavelength, towards red.', 'increase|longer|it increased'] },
    'PH-EXPAND': { t: 'Thinks Earth is at the centre of the expansion', check: 'PRZ-4b',
      clash: 'On a blowing-up balloon, which dot is the centre?',
      teach: ['Space itself is expanding', 'Every galaxy sees the others moving away', 'Further apart separate faster'],
      g: ['Does the universe’s expansion need us to be at its centre?', 'no', 'Every point sees the same.', 'not|it does not'] },
    'PH-BIGBANG': { t: 'Treats the Big Bang as an explosion, or as proved', check: 'PRZ-5b',
      clash: 'Evidence fits the theory. Does that mean nothing could ever change it?',
      teach: ['Big Bang: the universe began very small, extremely hot and dense, and has expanded since', 'Red-shift is evidence that supports it, not proof', 'Theories change when new evidence does not fit'],
      g: ['Does red-shift prove or support the Big Bang theory?', 'support', 'Evidence supports theories.', 'supports|it supports'] },
    'PH-DARK': { t: 'Mixes up dark matter and dark energy', check: 'PRZ-6b',
      clash: 'One explains spinning galaxies; one explains speeding-up expansion. Which is which?',
      teach: ['Dark energy: suggested to explain the speeding-up expansion', 'Dark matter: suggested because galaxies rotate too fast for the visible mass', 'Neither is yet understood'],
      g: ['Which was suggested to explain the expansion speeding up?', 'dark energy', 'Dark matter explains galaxy rotation.', 'energy'] },
  },
};
