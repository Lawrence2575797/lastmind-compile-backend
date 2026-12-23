// Check: Work done and energy transfer
module.exports = {
  lesson: 'work-done',
  plan: ['pwd.def', 'pwd.calc', 'pwd.unit', 'pwd.lift', 'pwd.friction', 'pwd.nomove', 'pwd.brake'],
  C: {
    'pwd.def': { t: 'Work done is energy transferred', main: 'PWD-1a', spare: 'PWD-1b', mis: 'PH-WORK' },
    'pwd.calc': { t: 'W = Fs', main: 'PWD-2a', spare: 'PWD-2b', mis: 'PH-WORK' },
    'pwd.unit': { t: 'Joules and newton-metres', main: 'PWD-3a', spare: 'PWD-3b', mis: 'PH-WORK' },
    'pwd.lift': { t: 'Lifting: force = weight', main: 'PWD-4a', spare: 'PWD-4b', mis: 'PH-WEIGHT' },
    'pwd.friction': { t: 'Work against friction heats things', main: 'PWD-5a', spare: 'PWD-5b', mis: 'PH-WORK' },
    'pwd.nomove': { t: 'No movement, no work', main: 'PWD-6a', spare: 'PWD-6b', mis: 'PH-WORK' },
    'pwd.brake': { t: 'Braking distances from work done', main: 'PWD-7a', spare: 'PWD-7b', mis: 'PH-WORK' },
  },
  Q: {
    'PWD-1a': { k: 'pick', q: 'When a force moves an object, the work done is equal to', o: [['the energy transferred', true], ['the power', 'PH-POWER', 'Power is the rate of doing work'], ['the force', 'PH-WORK', 'Work also depends on the distance']] },
    'PWD-1b': { k: 'pick', q: 'Work is done when', o: [['a force moves an object in the direction of the force', true], ['a force acts, even if nothing moves', 'PH-WORK', 'Without movement, no work is done'], ['an object is moving with no force on it', 'PH-WORK', 'Work needs a force that moves something']] },

    'PWD-2a': { k: 'num', q: 'A force of `25` N pushes a trolley `8.0` m. Calculate the work done.', unit: 'J', a: [200], w: { '3.125': ['PH-WORK', 'Divided instead of multiplying'], '33': ['PH-WORK', 'Added instead of multiplying'] } },
    'PWD-2b': { k: 'num', q: '`1500` J of work is done pushing a box with a force of `300` N. How far does it move?', unit: 'm', a: [5], w: { '450000': ['PH-WORK', 'Multiplied instead of dividing'], '0.2': ['PH-WORK', 'Divided F by W'] } },

    'PWD-3a': { k: 'pick', q: '`1` joule is the work done when', o: [['a force of `1` N moves an object `1` m', true], ['a force of `1` N acts for `1` s', 'PH-WORK', 'Work uses distance, not time'], ['a mass of `1` kg moves `1` m', 'PH-WORK', 'Work uses force, in newtons']] },
    'PWD-3b': { k: 'pick', q: 'Which unit is the same as a joule?', o: [['N m', true], ['N/m', 'PH-WORK', 'That is a spring constant'], ['W s⁻¹', 'PH-POWER', 'A joule is a watt × a second']] },

    'PWD-4a': { k: 'num', q: 'A `12` kg bag is lifted `1.5` m (`g = 9.8` N/kg). Calculate the work done.', unit: 'J', a: [176.4], tol: 0.5, w: { '18': ['PH-WEIGHT', 'Used the mass, not the weight (12 × 9.8)'], '8': ['PH-WEIGHT', 'Divided; use weight × height'] } },
    'PWD-4b': { k: 'pick', q: 'To find the work done lifting a mass, the force to use is', o: [['its weight, `mg`', true], ['its mass in kg', 'PH-WEIGHT', 'Force must be in newtons: weight'], ['its speed', 'PH-WORK', 'Work = force × distance']] },

    'PWD-5a': { k: 'text', q: 'A box is pushed across a rough floor. Where does the work done against friction go?', marks: 1,
      pts: [{ m: 'to the thermal store of the box and floor (they heat up)', any: ['thermal store|energy', 'heat|heats|warm|warms|hotter', 'thermal'], mis: 'PH-WORK', not: [['destroyed|lost forever|disappears'], 'PH-CONSERVE', 'Energy is never destroyed', 'always'] }],
      good: ['It goes to the thermal store of the box and the floor, which heat up.'],
      bad: [['It is destroyed.', 0]] },
    'PWD-5b': { k: 'pick', q: 'A sledge is pulled at a steady speed across level snow. The work done by the pull goes', o: [['all to thermal stores, through friction', true], ['to the kinetic store, increasing its speed', 'PH-WORK', 'At steady speed the kinetic store does not change'], ['to the gravitational store', 'PH-HEIGHT', 'It is level, so no height is gained']] },

    'PWD-6a': { k: 'pick', q: 'A person pushes hard against a wall that does not move. The work done on the wall is', o: [['zero', true], ['equal to the force', 'PH-WORK', 'No distance moved, so no work'], ['very large', 'PH-WORK', 'Work needs movement along the force']] },
    'PWD-6b': { k: 'pick', q: 'A waiter carries a tray horizontally at a steady height. The work done by the upward force on the tray is', o: [['zero, as the tray moves at right angles to that force', true], ['the weight × the distance walked', 'PH-WORK', 'Use the distance moved along the force'], ['negative', 'PH-WORK', 'It does no work: the motion is sideways']] },

    'PWD-7a': { k: 'num', q: 'A car stops over `40` m with a braking force of `6000` N. Calculate the work done by the brakes.', unit: 'J', a: [240000], w: { '150': ['PH-WORK', 'Divided instead of multiplying'] } },
    'PWD-7b': { k: 'text', q: 'When a car brakes to a stop, describe the energy transfer.', marks: 2,
      pts: [{ m: 'from the kinetic store of the car', any: ['kinetic store|energy', 'kinetic'], mis: 'PH-STORE' },
        { m: 'to the thermal store of the brakes (by work done by friction)', any: ['thermal store|energy', 'heat|heats|hot|warm', 'thermal'], mis: 'PH-STORE' }],
      good: ['Work done by friction transfers energy from the kinetic store of the car to the thermal store of the brakes.'],
      bad: [['The brakes stop the energy.', 0], ['The brakes get hot.', 1]] },
  },
  MIS: {
    'PH-WORK': { t: 'Unsure when work is done or how to calculate it', check: 'PWD-6a',
      clash: 'You hold a heavy bag still for an hour. Has the bag gained any energy?',
      teach: ['Work done = force × distance moved along the force; W = F s', 'Work done = energy transferred; 1 J = 1 N m', 'No movement along the force → no work', 'Against friction: energy goes to thermal stores'],
      g: ['`10` N moves an object `3` m. Work done in J?', '30', '`10 × 3`.'] },
  },
};
