// Check: Momentum and its conservation
module.exports = {
  lesson: 'momentum',
  plan: ['pmm.def', 'pmm.calc', 'pmm.conserve', 'pmm.stick', 'pmm.opposite', 'pmm.explode', 'pmm.why'],
  C: {
    'pmm.def': { t: 'Momentum is a vector', main: 'PMM-1a', spare: 'PMM-1b', mis: 'PH-MOMSIGN' },
    'pmm.calc': { t: 'p = mv', main: 'PMM-2a', spare: 'PMM-2b', mis: 'PH-MOMSIGN' },
    'pmm.conserve': { t: 'Conservation of momentum', main: 'PMM-3a', spare: 'PMM-3b', mis: 'PH-MOMCONS' },
    'pmm.stick': { t: 'Objects that stick together', main: 'PMM-4a', spare: 'PMM-4b', mis: 'PH-MOMCONS' },
    'pmm.opposite': { t: 'Opposite directions', main: 'PMM-5a', spare: 'PMM-5b', mis: 'PH-MOMSIGN' },
    'pmm.explode': { t: 'Explosions and recoil', main: 'PMM-6a', spare: 'PMM-6b', mis: 'PH-MOMCONS' },
    'pmm.why': { t: 'Why momentum is conserved', main: 'PMM-7a', spare: 'PMM-7b', mis: 'PH-PAIRS' },
  },
  Q: {
    'PMM-1a': { k: 'pick', q: 'Momentum is', o: [['a vector, in the direction of the velocity', true], ['a scalar', 'PH-MOMSIGN', 'It has direction, like velocity'], ['the same as kinetic energy', 'PH-MOMSIGN', 'Momentum is mv, a vector']] },
    'PMM-1b': { k: 'pick', q: 'The unit of momentum is', o: [['kg m/s', true], ['N', 'PH-MOMSIGN', 'That is force'], ['J', 'PH-MOMSIGN', 'That is energy']] },

    'PMM-2a': { k: 'num', q: 'Calculate the momentum of a `1500` kg car moving at `20` m/s.', unit: 'kg m/s', a: [30000], w: { '75': ['PH-MOMSIGN', 'Multiply, do not divide'], '300000': ['PH-EKSQ', 'That is the kinetic energy; momentum is m × v'] } },
    'PMM-2b': { k: 'num', q: 'A `0.16` kg ball has a momentum of `4.0` kg m/s. Calculate its velocity.', unit: 'm/s', a: [25], w: { '0.64': ['PH-MOMSIGN', 'Divide momentum by mass'], '0.04': ['PH-MOMSIGN', 'Divided mass by momentum'] } },

    'PMM-3a': { k: 'text', q: 'State the law of conservation of momentum.', marks: 2,
      pts: [{ m: 'in a closed system', any: ['closed|isolated system', 'no external forces', 'closed'], mis: 'PH-MOMCONS' },
        { m: 'total momentum before = total momentum after', any: ['total momentum before & after', 'momentum before equals|equal|same after', 'before after'], mis: 'PH-MOMCONS' }],
      good: ['In a closed system, the total momentum before an event equals the total momentum after it.'],
      bad: [['Momentum is lost in a crash.', 0], ['Momentum before equals momentum after.', 1]] },
    'PMM-3b': { k: 'pick', q: 'In a collision in a closed system, the total momentum', o: [['stays the same', true], ['decreases', 'PH-MOMCONS', 'Momentum is conserved'], ['increases', 'PH-MOMCONS', 'Momentum is conserved']] },

    'PMM-4a': { k: 'num', q: 'A `4.0` kg trolley at `2.0` m/s hits a stationary `6.0` kg trolley. They stick together. Calculate their velocity afterwards.', unit: 'm/s', a: [0.8], w: { '2': ['PH-MOMCONS', 'Share the momentum over both masses: 10 kg'], '1.33': ['PH-MOMCONS', 'Divide by the total mass, 10 kg'] } },
    'PMM-4b': { k: 'num', q: 'A `4.0` kg trolley at `2.0` m/s hits a `6.0` kg trolley moving at `1.0` m/s the same way. They stick. Calculate their velocity.', unit: 'm/s', a: [1.4], w: { '0.2': ['PH-MOMSIGN', 'Same direction: add the momenta'], '0.8': ['PH-MOMCONS', 'Include the second trolley’s momentum'] } },

    'PMM-5a': { k: 'num', q: 'A `3.0` kg ball at `4.0` m/s to the right meets a `2.0` kg ball at `3.0` m/s to the left. They stick. Calculate their velocity (right is positive).', unit: 'm/s', a: [1.2], w: { '3.6': ['PH-MOMSIGN', 'The left-moving ball has negative momentum'], '6': ['PH-MOMCONS', 'That is the total momentum; divide by 5.0 kg'] } },
    'PMM-5b': { k: 'pick', q: 'Two objects move towards each other with equal and opposite momentum. Their total momentum is', o: [['zero', true], ['double one of them', 'PH-MOMSIGN', 'Opposite directions have opposite signs'], ['impossible to say', 'PH-MOMSIGN', '+p and −p add to zero']] },

    'PMM-6a': { k: 'num', q: 'A `500` kg cannon at rest fires a `10` kg ball at `100` m/s. Calculate the speed of the cannon’s recoil.', unit: 'm/s', a: [2], w: { '50000': ['PH-MOMCONS', 'Divide the ball’s momentum by the cannon’s mass'], '0': ['PH-MOMCONS', 'Total is zero, so the cannon must move backwards'] } },
    'PMM-6b': { k: 'pick', q: 'Before an explosion, an object is at rest. Afterwards the total momentum of the pieces is', o: [['zero', true], ['greater than zero', 'PH-MOMCONS', 'Momentum is conserved: it was zero'], ['equal to the energy released', 'PH-MOMCONS', 'Energy and momentum are different']] },

    'PMM-7a': { k: 'text', q: 'Use Newton’s third law to explain why momentum is conserved in a collision.', marks: 2,
      pts: [{ m: 'the objects exert equal and opposite forces on each other', any: ['equal & opposite', 'equal opposite forces'], mis: 'PH-PAIRS' },
        { m: 'for the same time, so their changes in momentum are equal and opposite', any: ['same time', 'changes momentum equal|opposite|cancel', 'cancel|cancels'], mis: 'PH-MOMCONS' }],
      good: ['They exert equal and opposite forces on each other for the same time, so their changes in momentum are equal and opposite and cancel.'],
      bad: [['Momentum is never lost.', 0], ['The forces are equal and opposite.', 1]] },
    'PMM-7b': { k: 'pick', q: 'In a collision, trolley A gains `6` kg m/s of momentum. Trolley B', o: [['loses `6` kg m/s', true], ['gains `6` kg m/s', 'PH-MOMCONS', 'The total must stay the same'], ['loses `3` kg m/s', 'PH-MOMCONS', 'The changes are equal and opposite']] },
  },
  MIS: {
    'PH-MOMSIGN': { t: 'Forgets momentum is a vector with a sign', check: 'PMM-5b',
      clash: 'Two trolleys moving towards each other: can both momenta be positive?',
      teach: ['p = m × v, in kg m/s; a vector', 'Choose a positive direction; motion the other way is negative', 'Add momenta with their signs'],
      g: ['`2` kg at `3` m/s to the left (right is positive). Momentum in kg m/s?', '-6', 'Left is negative.'] },
    'PH-MOMCONS': { t: 'Forgets to share momentum over the total mass, or thinks it is lost', check: 'PMM-3b',
      clash: 'After they stick together, how much mass is moving?',
      teach: ['Closed system: total momentum before = total after', 'Stuck together: one combined mass after', 'Explosion from rest: total is zero, so pieces move in opposite directions'],
      g: ['`10` kg m/s total shared by a combined `5` kg. Velocity in m/s?', '2', '`10 ÷ 5`.'] },
  },
};
