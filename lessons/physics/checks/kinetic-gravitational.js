// Check: Kinetic and gravitational potential energy
module.exports = {
  lesson: 'kinetic-gravitational',
  plan: ['pkg.ek', 'pkg.square', 'pkg.speed', 'pkg.ep', 'pkg.height', 'pkg.equate', 'pkg.real'],
  C: {
    'pkg.ek': { t: 'Kinetic energy: Ek = ½mv²', main: 'PKG-1a', spare: 'PKG-1b', mis: 'PH-EKSQ' },
    'pkg.square': { t: 'Doubling the speed makes the kinetic energy four times as big', main: 'PKG-2a', spare: 'PKG-2b', mis: 'PH-EKSQ' },
    'pkg.speed': { t: 'Finding the speed from the kinetic energy', main: 'PKG-3a', spare: 'PKG-3b', mis: 'PH-ROOT' },
    'pkg.ep': { t: 'Gravitational potential energy: Ep = mgh', main: 'PKG-4a', spare: 'PKG-4b', mis: 'PH-UNITG' },
    'pkg.height': { t: 'Only the vertical height counts', main: 'PKG-5a', spare: 'PKG-5b', mis: 'PH-HEIGHT' },
    'pkg.equate': { t: 'Falling: the Ep lost becomes Ek', main: 'PKG-6a', spare: 'PKG-6b', mis: 'PH-ROOT' },
    'pkg.real': { t: 'Why the real speed is lower', main: 'PKG-7a', spare: 'PKG-7b', mis: 'PH-CONSERVE' },
  },
  Q: {
    'PKG-1a': { k: 'num', q: 'A `70` kg cyclist rides at `8` m/s. Calculate the kinetic energy.', unit: 'J', a: [2240], w: { '280': ['PH-EKSQ', 'Did not square the speed'], '4480': ['PH-EKSQ', 'Forgot the half'], '156800': ['PH-EKSQ', 'Squared the mass as well'] } },
    'PKG-1b': { k: 'num', q: 'A `0.20` kg ball moves at `15` m/s. Calculate its kinetic energy.', unit: 'J', a: [22.5], w: { '1.5': ['PH-EKSQ', 'Did not square the speed'], '45': ['PH-EKSQ', 'Forgot the half'], '4.5': ['PH-EKSQ', 'Squared after multiplying, not before'] } },
    'PKG-1c': { k: 'pick', q: 'In `E_k = ½mv²`, what is squared?', o: [['only the speed', true], ['the mass and the speed', 'PH-EKSQ', 'Only v is squared'], ['½m', 'PH-EKSQ', 'Square the speed first, then multiply']] },

    'PKG-2a': { k: 'pick', q: 'A car doubles its speed. Its kinetic energy', o: [['becomes four times as big', true], ['doubles', 'PH-EKSQ', 'The speed is squared, so 2² = 4'], ['stays the same', 'PH-EKSQ', 'A faster car has more kinetic energy']] },
    'PKG-2b': { k: 'text', q: 'Two lorries move at the same speed. One has twice the mass. Compare their kinetic energies.', marks: 1,
      pts: [{ m: 'the heavier one has twice the kinetic energy', any: ['twice|double|doubled|2_times', 'heavier|bigger more kinetic & twice|double'], mis: 'PH-EKSQ', not: [['four|4 times|quadruple'], 'PH-EKSQ', 'Only the speed is squared, not the mass'] }],
      good: ['The heavier lorry has twice the kinetic energy.'],
      bad: [['The heavier lorry has four times the kinetic energy.', 0]] },

    'PKG-3a': { k: 'num', q: 'A `2.0` kg ball has `64` J of kinetic energy. Calculate its speed.', unit: 'm/s', a: [8], w: { '64': ['PH-ROOT', 'Stopped at v² = 64: take the square root'], '32': ['PH-ROOT', 'Halved instead of finding v'], '16': ['PH-ROOT', 'Did not use the half properly'] } },
    'PKG-3b': { k: 'num', q: 'A `500` kg car has `100 000` J of kinetic energy. Calculate its speed.', unit: 'm/s', a: [20], w: { '400': ['PH-ROOT', 'That is v²: take the square root'], '14.14': ['PH-ROOT', 'Forgot the half'], '200': ['PH-ROOT', 'Divided by the mass only'] } },
    'PKG-3c': { k: 'pick', q: 'You have worked out `v² = 49`. The speed is', o: [['`7` m/s', true], ['`49` m/s', 'PH-ROOT', 'That is v²; take the square root'], ['`24.5` m/s', 'PH-ROOT', 'Halving is not undoing a square']] },

    'PKG-4a': { k: 'num', q: 'A `3.0` kg box is lifted `1.5` m. g = `9.8` N/kg. Calculate the gain in gravitational potential energy.', unit: 'J', a: [44.1], w: { '4.5': ['PH-UNITG', 'Left out g'], '22.05': ['PH-UNITG', 'Halved: Ep has no half'] } },
    'PKG-4b': { k: 'num', q: 'A `500` g book is lifted onto a shelf `2.0` m up. g = `9.8` N/kg. Calculate the gain in gravitational potential energy.', unit: 'J', a: [9.8], w: { '9800': ['PH-UNITG', 'Used 500 g, not 0.5 kg'], '1': ['PH-UNITG', 'Left out g'] } },
    'PKG-4c': { k: 'pick', q: 'Before using `E_p = mgh`, a mass of `250` g should be written as', o: [['`0.25` kg', true], ['`250` kg', 'PH-UNITG', 'Divide grams by 1000'], ['`2.5` kg', 'PH-UNITG', '1000 g = 1 kg']] },

    'PKG-5a': { k: 'pick', q: 'A walker climbs a winding `600` m path to a hilltop `80` m higher. Which height is used in `mgh`?', o: [['`80` m', true], ['`600` m', 'PH-HEIGHT', 'Only the change in vertical height matters'], ['`680` m', 'PH-HEIGHT', 'Use only the vertical rise']] },
    'PKG-5b': { k: 'num', q: 'A `50` kg skier is carried `400` m up a slope, rising `120` m. g = `9.8` N/kg. Calculate the gain in gravitational potential energy.', unit: 'J', a: [58800], w: { '196000': ['PH-HEIGHT', 'Used the length of the slope, not the vertical height'] } },

    'PKG-6a': { k: 'num', q: 'A stone is dropped from rest and falls `5.0` m. Ignore air resistance. g = `9.8` N/kg. Calculate its speed just before it lands.', unit: 'm/s', a: [9.9], tol: 0.05, w: { '98': ['PH-ROOT', 'That is v²: take the square root'], '49': ['PH-ROOT', 'Did not double gh'], '7': ['PH-ROOT', 'Left out the 2 in v = √(2gh)'] } },
    'PKG-6b': { k: 'pick', q: 'Two balls of different mass are dropped from the same height. Ignoring air resistance, they land', o: [['at the same speed', true], ['with the heavier one faster', 'PH-ROOT', 'The mass cancels: mgh = ½mv²'], ['with the lighter one faster', 'PH-ROOT', 'Mass does not change the speed reached']] },

    'PKG-7a': { k: 'text', q: 'A roller coaster’s measured speed at the bottom is lower than the calculated speed. Explain why.', marks: 2,
      pts: [{ m: 'friction or air resistance acts on it', any: ['friction|air_resistance|drag'], mis: 'PH-CONSERVE' },
        { m: 'so some energy is dissipated to thermal stores, so less becomes kinetic', any: ['energy dissipated|transferred|wasted|heat|thermal', 'thermal store', 'less kinetic|not all kinetic'], mis: 'PH-CONSERVE', not: [['energy destroyed|disappear|used_up'], 'PH-CONSERVE', 'Energy is not destroyed: it goes to thermal stores', 'always'] }],
      good: ['Friction and air resistance act on it, so some energy is dissipated to thermal stores and less is transferred to the kinetic store.'],
      bad: [['Because of friction.', 1], ['Energy is destroyed on the way down.', 0]] },
    'PKG-7b': { k: 'pick', q: 'A falling ball reaches a lower speed than `√(2gh)` predicts. Where did the missing energy go?', o: [['to the thermal store of the air and the ball', true], ['it was destroyed by air resistance', 'PH-CONSERVE', 'Energy is never destroyed'], ['into the ball’s gravitational store', 'PH-CONSERVE', 'That store falls as it drops']] },
  },
  MIS: {
    'PH-EKSQ': { t: 'Forgets to square the speed, or squares the wrong thing', check: 'PKG-1c',
      clash: 'Which letter has the little 2 on it in Ek = ½mv²?',
      teach: ['Ek = ½ × m × v²', 'Square the speed first, then multiply by the mass and by ½', 'Doubling v makes Ek four times as big; doubling m only doubles it'],
      g: ['A `2` kg object moves at `3` m/s. What is its kinetic energy in J?', '9', '`½ × 2 × 3² = 9` J.'] },
    'PH-ROOT': { t: 'Stops at v² or loses the half when finding a speed', check: 'PKG-3c',
      clash: 'You found v² = 100. Is the speed 100 m/s, or the number that squares to 100?',
      teach: ['Put the numbers in, then rearrange for v²', 'Divide by ½m (that is, multiply by 2 and divide by m)', 'Finish with the square root: v = √(v²)', 'Falling from rest: v = √(2gh)'],
      g: ['If `v² = 81`, what is v?', '9', 'The square root of 81 is 9.'] },
    'PH-UNITG': { t: 'Leaves out g or uses grams in mgh', check: 'PKG-4c',
      clash: 'Is a 500 g book really 500 kg?',
      teach: ['Ep = m × g × h, with m in kg, g = 9.8 N/kg, h in m', 'Change grams to kilograms: divide by 1000', 'There is no half in mgh'],
      g: ['A `2` kg mass is lifted `1` m. g = `9.8` N/kg. What is the gain in Ep in J?', '19.6', '`2 × 9.8 × 1 = 19.6` J.'] },
    'PH-HEIGHT': { t: 'Uses the distance moved instead of the vertical height', check: 'PKG-5a',
      clash: 'Does a zig-zag path to the same height take you any higher?',
      teach: ['Gravitational potential energy depends only on the change in vertical height', 'The path taken does not matter'],
      g: ['A ramp is `10` m long and rises `2` m. Which height goes in mgh?', '2', 'Only the vertical rise of 2 m.'] },
  },
};
