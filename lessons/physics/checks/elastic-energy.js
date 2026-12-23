// Check: Elastic potential energy
module.exports = {
  lesson: 'elastic-energy',
  plan: ['pel.ext', 'pel.work', 'pel.ee', 'pel.cm', 'pel.find', 'pel.chain', 'pel.limit'],
  C: {
    'pel.ext': { t: 'Extension is the increase in length', main: 'PEL-1a', spare: 'PEL-1b', mis: 'PH-EXT' },
    'pel.work': { t: 'Stretching a spring stores energy', main: 'PEL-2a', spare: 'PEL-2b', mis: 'PH-STORE' },
    'pel.ee': { t: 'Elastic potential energy: Ee = ½ke²', main: 'PEL-3a', spare: 'PEL-3b', mis: 'PH-EESQ' },
    'pel.cm': { t: 'Centimetres to metres before squaring', main: 'PEL-4a', spare: 'PEL-4b', mis: 'PH-CM' },
    'pel.find': { t: 'Finding the extension or spring constant', main: 'PEL-5a', spare: 'PEL-5b', mis: 'PH-ROOT' },
    'pel.chain': { t: 'Elastic to kinetic to gravitational', main: 'PEL-6a', spare: 'PEL-6b', mis: 'PH-ROOT' },
    'pel.limit': { t: 'Only below the limit of proportionality', main: 'PEL-7a', spare: 'PEL-7b', mis: 'PH-LIMIT' },
  },
  Q: {
    'PEL-1a': { k: 'num', q: 'A spring is `8.0` cm long. With a load it is `11.5` cm long. What is its extension?', unit: 'cm', a: [3.5], w: { '11.5': ['PH-EXT', 'That is the stretched length, not the extension'], '19.5': ['PH-EXT', 'Added the lengths'] } },
    'PEL-1b': { k: 'pick', q: 'The extension of a spring is', o: [['how much longer it gets', true], ['its total stretched length', 'PH-EXT', 'Subtract the original length'], ['how stiff it is', 'PH-EXT', 'That is the spring constant']] },

    'PEL-2a': { k: 'text', q: 'A spring is stretched by hand. Describe the energy transfer.', marks: 2,
      pts: [{ m: 'work is done by the force: energy is transferred mechanically', any: ['work done|work', 'mechanically|force'], mis: 'PH-STORE' },
        { m: 'to the elastic potential store of the spring', any: ['elastic store|potential|energy'], mis: 'PH-STORE', not: [['kinetic store increase|rise'], 'PH-STORE', 'A spring held stretched is not moving'] }],
      good: ['The force does work on the spring, transferring energy mechanically to its elastic potential store.'],
      bad: [['It gains elastic potential energy.', 1]] },
    'PEL-2b': { k: 'pick', q: 'A stretched catapult is released and fires a stone. Which store falls?', o: [['the elastic potential store of the catapult', true], ['the kinetic store of the stone', 'PH-STORE', 'The stone speeds up, so its kinetic store rises'], ['the chemical store of the stone', 'PH-STORE', 'The stone is not a fuel']] },

    'PEL-3a': { k: 'num', q: 'A spring with spring constant `40` N/m is stretched by `0.10` m. Calculate the elastic potential energy stored.', unit: 'J', a: [0.2], w: { '2': ['PH-EESQ', 'Did not square the extension'], '0.4': ['PH-EESQ', 'Forgot the half'], '8': ['PH-EESQ', 'Squared the spring constant instead'] } },
    'PEL-3b': { k: 'num', q: 'A spring has k = `300` N/m and is compressed by `0.20` m. Calculate the energy stored.', unit: 'J', a: [6], w: { '30': ['PH-EESQ', 'Did not square the compression'], '12': ['PH-EESQ', 'Forgot the half'] } },
    'PEL-3c': { k: 'pick', q: 'The extension of a spring is doubled (below its limit). The energy stored', o: [['becomes four times as big', true], ['doubles', 'PH-EESQ', 'The extension is squared'], ['halves', 'PH-EESQ', 'More stretch stores more energy']] },

    'PEL-4a': { k: 'num', q: 'A spring with k = `200` N/m is stretched by `5.0` cm. Calculate the energy stored.', unit: 'J', a: [0.25], w: { '2500': ['PH-CM', 'Used 5.0 cm instead of 0.050 m'], '5': ['PH-CM', 'Did not square, and left it in cm'] } },
    'PEL-4b': { k: 'pick', q: '`3.0` cm in metres is', o: [['`0.030` m', true], ['`0.30` m', 'PH-CM', 'Divide by 100, not 10'], ['`300` m', 'PH-CM', 'Metres are bigger than centimetres, so the number gets smaller']] },

    'PEL-5a': { k: 'num', q: 'A spring with k = `800` N/m stores `4.0` J. Calculate its extension.', unit: 'm', a: [0.1], w: { '0.01': ['PH-ROOT', 'That is e²: take the square root'], '0.005': ['PH-ROOT', 'Divided by k without the half, and did not root'], '0.0707': ['PH-ROOT', 'Forgot the half'] } },
    'PEL-5b': { k: 'num', q: 'A spring stretched by `0.50` m stores `25` J. Calculate the spring constant.', unit: 'N/m', a: [200], w: { '100': ['PH-ROOT', 'Forgot the half'], '50': ['PH-ROOT', 'Did not square the extension'] } },

    'PEL-6a': { k: 'num', q: 'A compressed spring stores `0.90` J. It launches a `0.050` kg ball. Ignoring losses, calculate the launch speed.', unit: 'm/s', a: [6], w: { '36': ['PH-ROOT', 'That is v²: take the square root'], '4.24': ['PH-ROOT', 'Forgot the half'] } },
    'PEL-6b': { k: 'num', q: 'A spring stores `2.0` J and fires a `0.10` kg ball straight up. Ignoring losses, how high does it rise? g = `9.8` N/kg.', unit: 'm', a: [2.04], tol: 0.01, w: { '20': ['PH-UNITG', 'Left out g'], '0.196': ['PH-UNITG', 'Multiplied instead of dividing'] } },

    'PEL-7a': { k: 'text', q: 'Why can `E_e = ½ke²` not be used for a spring stretched a very long way?', marks: 1,
      pts: [{ m: 'it only works below the limit of proportionality', any: ['limit proportionality', 'past|beyond|over limit', 'no longer|not proportional'], mis: 'PH-LIMIT' }],
      good: ['It only works up to the limit of proportionality; beyond it the extension is no longer proportional to the force.'],
      bad: [['Because it breaks.', 0]] },
    'PEL-7b': { k: 'pick', q: '`E_e = ½ke²` works', o: [['while the extension is proportional to the force', true], ['for any stretch at all', 'PH-LIMIT', 'Past the limit of proportionality k is no longer constant'], ['only for compressed springs', 'PH-LIMIT', 'It works for stretching and squashing']] },
  },
  MIS: {
    'PH-EXT': { t: 'Uses the total length instead of the extension', check: 'PEL-1b',
      clash: 'A 10 cm spring is stretched to 12 cm. Did it stretch 12 cm?',
      teach: ['Extension = stretched length − original length', 'It is how much longer the spring got'],
      g: ['A `20` cm spring stretches to `26` cm. What is the extension in cm?', '6', '`26 − 20 = 6` cm.'] },
    'PH-EESQ': { t: 'Forgets to square the extension, or the half', check: 'PEL-3c',
      clash: 'Which letter carries the little 2 in Ee = ½ke²?',
      teach: ['Ee = ½ × k × e²', 'Square the extension first', 'Then multiply by k and by ½'],
      g: ['k = `100` N/m, e = `0.2` m. What is Ee in J?', '2', '`½ × 100 × 0.2² = 50 × 0.04 = 2` J.'] },
    'PH-CM': { t: 'Leaves the extension in centimetres', check: 'PEL-4b',
      clash: 'k is in newtons per metre. So which unit must e be in?',
      teach: ['Change cm to m: divide by 100 (4.0 cm = 0.040 m)', 'Do this before squaring'],
      g: ['What is `12` cm in metres?', '0.12', 'Divide by 100.'] },
    'PH-LIMIT': { t: 'Uses ½ke² past the limit of proportionality', check: 'PEL-7b',
      clash: 'If the spring has been stretched out of shape, is it still as stiff?',
      teach: ['Below the limit of proportionality, force ∝ extension and k is constant', 'Past it, ½ke² no longer gives the energy stored'],
      g: ['Can ½ke² be used past the limit of proportionality?', 'no', 'The extension is no longer proportional to the force.', 'it cannot|cannot|not'] },
  },
};
