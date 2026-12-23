// Check: Power
module.exports = {
  lesson: 'power',
  plan: ['ppw.def', 'ppw.watt', 'ppw.calc', 'ppw.units', 'ppw.energy', 'ppw.compare', 'ppw.stairs'],
  C: {
    'ppw.def': { t: 'Power is the rate of energy transfer', main: 'PPW-1a', spare: 'PPW-1b', mis: 'PH-POWER' },
    'ppw.watt': { t: 'One watt is one joule per second', main: 'PPW-2a', spare: 'PPW-2b', mis: 'PH-POWER' },
    'ppw.calc': { t: 'P = E/t and P = W/t', main: 'PPW-3a', spare: 'PPW-3b', mis: 'PH-SECONDS' },
    'ppw.units': { t: 'Seconds and watts first', main: 'PPW-4a', spare: 'PPW-4b', mis: 'PH-SECONDS' },
    'ppw.energy': { t: 'Energy or time from power', main: 'PPW-5a', spare: 'PPW-5b', mis: 'PH-SECONDS' },
    'ppw.compare': { t: 'More powerful: faster, not more energy', main: 'PPW-6a', spare: 'PPW-6b', mis: 'PH-POWER' },
    'ppw.stairs': { t: 'Measuring your power on the stairs', main: 'PPW-7a', spare: 'PPW-7b', mis: 'PH-UNITG' },
  },
  Q: {
    'PPW-1a': { k: 'text', q: 'Define power.', marks: 1,
      pts: [{ m: 'the rate at which energy is transferred (or work is done)', any: ['rate energy|work transferred|transfer|done', 'energy|work transferred|done per|each|every second|time'], mis: 'PH-POWER', not: [['amount|total energy'], 'PH-POWER', 'Power is how fast, not how much'] }],
      good: ['Power is the rate at which energy is transferred.', 'The energy transferred per second.'],
      bad: [['The amount of energy.', 0]] },
    'PPW-1b': { k: 'pick', q: 'Power tells you', o: [['how much energy is transferred each second', true], ['the total energy transferred', 'PH-POWER', 'That is energy; power is the rate'], ['how long a device is on', 'PH-POWER', 'That is time']] },

    'PPW-2a': { k: 'pick', q: 'A `40` W lamp transfers', o: [['`40` J every second', true], ['`40` J every hour', 'PH-POWER', '1 W is 1 J each second'], ['`40` J in total', 'PH-POWER', 'Watts are joules per second']] },
    'PPW-2b': { k: 'num', q: 'A heater transfers `1500` J every second. What is its power?', unit: 'W', a: [1500], w: { '25': ['PH-POWER', 'Divided by 60: it is already per second'] } },

    'PPW-3a': { k: 'num', q: 'A motor transfers `6000` J in `30` s. Calculate its power.', unit: 'W', a: [200], w: { '180000': ['PH-SECONDS', 'Multiplied instead of dividing'], '0.005': ['PH-SECONDS', 'Divided the wrong way round'] } },
    'PPW-3b': { k: 'num', q: 'A crane lifts a `200` kg load `15` m in `25` s. g = `9.8` N/kg. Calculate its useful power.', unit: 'W', a: [1176], w: { '120': ['PH-UNITG', 'Left out g'], '29400': ['PH-SECONDS', 'That is the work done: divide by the time'] } },

    'PPW-4a': { k: 'num', q: 'A `500` W blender runs for `2` minutes. Calculate the energy transferred.', unit: 'J', a: [60000], w: { '1000': ['PH-SECONDS', 'Used 2 minutes, not 120 seconds'], '250': ['PH-SECONDS', 'Divided instead of multiplying'] } },
    'PPW-4b': { k: 'pick', q: 'Before using `E = Pt`, a `3` kW oven running for `5` minutes should be written as', o: [['`P = 3000` W, `t = 300` s', true], ['`P = 3` W, `t = 5` s', 'PH-SECONDS', 'Change kW to W and minutes to seconds'], ['`P = 3000` W, `t = 5` s', 'PH-SECONDS', '5 minutes is 300 s']] },

    'PPW-5a': { k: 'num', q: 'A `2.5` kW kettle is on for `4` minutes. Calculate the energy transferred.', unit: 'J', a: [600000], w: { '10': ['PH-SECONDS', 'Used kW and minutes'], '10000': ['PH-SECONDS', 'Used 4 minutes, not 240 s'], '600': ['PH-SECONDS', 'Used 2.5 W, not 2500 W'] } },
    'PPW-5b': { k: 'num', q: 'How long does a `25` W lamp take to transfer `5000` J?', unit: 's', a: [200], w: { '125000': ['PH-SECONDS', 'Multiplied instead of dividing'], '0.005': ['PH-SECONDS', 'Divided the wrong way round'] } },

    'PPW-6a': { k: 'text', q: 'Two lifts carry the same load to the same floor. The red lift takes `20` s, the blue lift `30` s. Which is more powerful? Explain.', marks: 2,
      pts: [{ m: 'the red lift', any: ['red'], mis: 'PH-POWER', not: [['blue'], 'PH-POWER', 'The same energy in less time is more power'] },
        { m: 'it transfers the same energy in less time', any: ['same energy|work less|shorter|faster|quicker', 'same work less time', 'less time'] }],
      good: ['The red lift, because it does the same work in less time.'],
      bad: [['The blue lift, because it takes longer.', 0], ['The red lift.', 1]] },
    'PPW-6b': { k: 'pick', q: 'A more powerful motor', o: [['transfers energy faster', true], ['always transfers more energy in total', 'PH-POWER', 'It depends how long it runs'], ['uses less energy', 'PH-POWER', 'Power is the rate of transfer']] },

    'PPW-7a': { k: 'num', q: 'A `60` kg student runs up stairs `3.0` m high in `4.0` s. g = `9.8` N/kg. Calculate their power.', unit: 'W', a: [441], w: { '45': ['PH-UNITG', 'Left out g'], '1764': ['PH-SECONDS', 'That is the work done: divide by the time'] } },
    'PPW-7b': { k: 'text', q: 'In the stairs experiment, what must be measured to find a student’s power?', marks: 3,
      pts: [{ m: 'their mass (or weight)', any: ['mass|weight|weigh'] },
        { m: 'the vertical height of the stairs', any: ['height|high|tall'], mis: 'PH-HEIGHT' },
        { m: 'the time taken', any: ['time|stopwatch|long|timer'] }],
      good: ['Their mass, the vertical height of the stairs, and the time taken to climb them.'],
      bad: [['The time taken.', 1], ['Their mass and the time.', 2]] },
  },
  MIS: {
    'PH-POWER': { t: 'Mixes up power with energy', check: 'PPW-1b',
      clash: 'Two kettles boil the same water. One boils it sooner. Did it transfer more energy, or the same energy faster?',
      teach: ['Power is the rate of energy transfer: energy each second', 'P = E ÷ t; 1 W = 1 J/s', 'More powerful means faster, not more energy in total'],
      g: ['Device X transfers `100` J in `10` s. Device Y transfers `100` J in `20` s. Which is more powerful?', 'X', 'Same energy, less time.', 'device x|x is'] },
    'PH-SECONDS': { t: 'Forgets to change minutes to seconds or kW to W', check: 'PPW-4b',
      clash: 'A watt is a joule per second. So which unit must the time be in?',
      teach: ['Time in seconds: 1 minute = 60 s', 'Power in watts: 1 kW = 1000 W', 'E = P × t; t = E ÷ P'],
      g: ['How many seconds are in `3` minutes?', '180', '`3 × 60 = 180` s.'] },
  },
};
