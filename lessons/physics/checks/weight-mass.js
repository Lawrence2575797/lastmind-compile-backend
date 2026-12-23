// Check: Weight, mass and gravitational field strength
module.exports = {
  lesson: 'weight-mass',
  plan: ['pwm.diff', 'pwm.calc', 'pwm.mass', 'pwm.moon', 'pwm.com', 'pwm.find', 'pwm.measure'],
  C: {
    'pwm.diff': { t: 'Mass and weight are different', main: 'PWM-1a', spare: 'PWM-1b', mis: 'PH-WEIGHT' },
    'pwm.calc': { t: 'W = mg', main: 'PWM-2a', spare: 'PWM-2b', mis: 'PH-WEIGHT' },
    'pwm.mass': { t: 'Mass from weight', main: 'PWM-3a', spare: 'PWM-3b', mis: 'PH-WEIGHT' },
    'pwm.moon': { t: 'On the Moon', main: 'PWM-4a', spare: 'PWM-4b', mis: 'PH-WEIGHT' },
    'pwm.com': { t: 'Centre of mass', main: 'PWM-5a', spare: 'PWM-5b', mis: 'PH-COM' },
    'pwm.find': { t: 'Finding the centre of mass', main: 'PWM-6a', spare: 'PWM-6b', mis: 'PH-COM' },
    'pwm.measure': { t: 'Newtonmeters and balances', main: 'PWM-7a', spare: 'PWM-7b', mis: 'PH-WEIGHT' },
  },
  Q: {
    'PWM-1a': { k: 'text', q: 'What is the difference between mass and weight?', marks: 2,
      pts: [{ m: 'mass is the amount of matter, in kg', any: ['mass amount|matter|stuff', 'mass kg|kilograms'], mis: 'PH-WEIGHT' },
        { m: 'weight is the force of gravity on it, in N', any: ['weight force', 'weight gravity', 'weight n|newtons'], mis: 'PH-WEIGHT' }],
      good: ['Mass is the amount of matter in an object, in kg; weight is the force of gravity on it, in newtons.'],
      bad: [['They are the same.', 0], ['Weight is a force.', 1]] },
    'PWM-1b': { k: 'pick', q: 'Weight is measured in', o: [['newtons', true], ['kilograms', 'PH-WEIGHT', 'Kilograms measure mass'], ['N/kg', 'PH-WEIGHT', 'That is gravitational field strength']] },

    'PWM-2a': { k: 'num', q: 'Calculate the weight of a `70` kg astronaut on Earth (`g = 9.8` N/kg).', unit: 'N', a: [686], w: { '7.14': ['PH-WEIGHT', 'Divided instead of multiplying'], '70': ['PH-WEIGHT', 'That is the mass in kg'] } },
    'PWM-2b': { k: 'pick', q: 'Gravitational field strength on Earth is about', o: [['`9.8` N/kg', true], ['`9.8` kg', 'PH-WEIGHT', 'It is newtons for each kilogram'], ['`1.6` N/kg', 'PH-WEIGHT', 'That is on the Moon']] },

    'PWM-3a': { k: 'num', q: 'A suitcase weighs `245` N on Earth (`g = 9.8` N/kg). Calculate its mass.', unit: 'kg', a: [25], w: { '2401': ['PH-WEIGHT', 'Multiplied instead of dividing'], '245': ['PH-WEIGHT', 'That is the weight in newtons'] } },
    'PWM-3b': { k: 'num', q: 'A box weighs `49` N on Earth (`g = 9.8` N/kg). What is its mass?', unit: 'kg', a: [5], w: { '480.2': ['PH-WEIGHT', 'Multiplied instead of dividing'], '0.2': ['PH-WEIGHT', 'Divided g by W'] } },

    'PWM-4a': { k: 'pick', q: 'A `70` kg astronaut goes to the Moon. Their mass there is', o: [['`70` kg', true], ['less than `70` kg', 'PH-WEIGHT', 'Mass is the same everywhere; weight changes'], ['`0` kg', 'PH-WEIGHT', 'The amount of matter does not change']] },
    'PWM-4b': { k: 'num', q: 'Calculate the weight of a `70` kg astronaut on the Moon (`g = 1.6` N/kg).', unit: 'N', a: [112], w: { '686': ['PH-WEIGHT', 'Used Earth’s g'], '43.75': ['PH-WEIGHT', 'Divided instead of multiplying'] } },

    'PWM-5a': { k: 'text', q: 'What is the centre of mass of an object?', marks: 1,
      pts: [{ m: 'the point at which its weight can be considered to act', any: ['point weight act|acts', 'weight acts', 'where weight'], mis: 'PH-COM' }],
      good: ['The point at which the weight of the object can be considered to act.'],
      bad: [['The middle of the object.', 0]] },
    'PWM-5b': { k: 'pick', q: 'Where is the centre of mass of a uniform rectangular sheet?', o: [['where its lines of symmetry cross', true], ['at one corner', 'PH-COM', 'For a symmetrical shape it is at the middle'], ['at the bottom edge', 'PH-COM', 'It is on the axes of symmetry']] },

    'PWM-6a': { k: 'text', q: 'Describe how to find the centre of mass of a flat irregular card.', marks: 3,
      pts: [{ m: 'hang it from a pin so it swings freely', any: ['hang|suspend|pin', 'swing freely'], mis: 'PH-COM' },
        { m: 'hang a plumb line from the pin and mark the line on the card', any: ['plumb line', 'mark|draw line'], mis: 'PH-COM' },
        { m: 'repeat from another point: the lines cross at the centre of mass', any: ['repeat|another|different point|hole', 'lines cross|meet|intersect'], mis: 'PH-COM' }],
      good: ['Hang the card from a pin so it swings freely, hang a plumb line from the pin and mark its line, then repeat from another point; the lines cross at the centre of mass.'],
      bad: [['Measure the middle.', 0], ['Hang it up and use a plumb line.', 2]] },
    'PWM-6b': { k: 'pick', q: 'A card hanging freely comes to rest with its centre of mass', o: [['directly below the point of suspension', true], ['directly above the pin', 'PH-COM', 'It swings until it is below the pin'], ['at the edge of the card', 'PH-COM', 'It hangs below the pin']] },

    'PWM-7a': { k: 'pick', q: 'A newtonmeter measures', o: [['weight (a force)', true], ['mass', 'PH-WEIGHT', 'A balance measures mass'], ['density', 'PH-WEIGHT', 'It is a calibrated spring balance for force']] },
    'PWM-7b': { k: 'pick', q: 'Weight is directly proportional to mass. A `2` kg mass weighs `19.6` N. A `6` kg mass weighs', o: [['`58.8` N', true], ['`19.6` N', 'PH-WEIGHT', 'Three times the mass, three times the weight'], ['`6` N', 'PH-WEIGHT', 'Multiply by g']] },
  },
  MIS: {
    'PH-WEIGHT': { t: 'Mixes up mass and weight', check: 'PWM-4a',
      clash: 'On the Moon you could lift a heavier rock. Has the rock lost matter?',
      teach: ['Mass: amount of matter, in kg, the same everywhere', 'Weight: force of gravity, in N, depends on g', 'W = m × g; m = W ÷ g; g ≈ 9.8 N/kg on Earth, 1.6 N/kg on the Moon'],
      g: ['What is the weight of a `10` kg mass where `g = 9.8` N/kg, in N?', '98', '`10 × 9.8`.'] },
    'PH-COM': { t: 'Unsure what centre of mass is or how to find it', check: 'PWM-6b',
      clash: 'A hanging card swings and stops. Where must its weight be acting?',
      teach: ['Centre of mass: where the weight appears to act', 'Symmetrical: where the lines of symmetry cross', 'Irregular card: hang from two points with a plumb line; the lines cross at the centre of mass'],
      g: ['A freely hanging card stops with its centre of mass where, compared with the pin?', 'below', 'Directly below the point of suspension.', 'directly below|under|underneath'] },
  },
};
