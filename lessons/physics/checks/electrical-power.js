// Check: Electrical power and energy transferred
module.exports = {
  lesson: 'electrical-power',
  plan: ['pep.vi', 'pep.i2r', 'pep.fuse', 'pep.ept', 'pep.eqv', 'pep.chain', 'pep.transfer'],
  C: {
    'pep.vi': { t: 'P = VI', main: 'PEP-1a', spare: 'PEP-1b', mis: 'PH-PVI' },
    'pep.i2r': { t: 'P = I²R', main: 'PEP-2a', spare: 'PEP-2b', mis: 'PH-I2R' },
    'pep.fuse': { t: 'Choosing a fuse from the power', main: 'PEP-3a', spare: 'PEP-3b', mis: 'PH-PVI' },
    'pep.ept': { t: 'E = Pt', main: 'PEP-4a', spare: 'PEP-4b', mis: 'PH-SECONDS' },
    'pep.eqv': { t: 'E = QV', main: 'PEP-5a', spare: 'PEP-5b', mis: 'PH-PD' },
    'pep.chain': { t: 'Several steps: energy, then charge', main: 'PEP-6a', spare: 'PEP-6b', mis: 'PH-SECONDS' },
    'pep.transfer': { t: 'What appliances transfer energy to', main: 'PEP-7a', spare: 'PEP-7b', mis: 'PH-STORE' },
  },
  Q: {
    'PEP-1a': { k: 'num', q: 'A lamp works at `12` V with a current of `2.5` A. Calculate its power.', unit: 'W', a: [30], w: { '4.8': ['PH-PVI', 'Divided instead of multiplying'], '0.21': ['PH-PVI', 'Divided I by V'] } },
    'PEP-1b': { k: 'pick', q: 'Why does `P = VI`?', o: [['each coulomb transfers `V` joules, and `I` coulombs pass each second', true], ['the voltage and current are the same thing', 'PH-PD', 'p.d. is energy per coulomb; current is coulombs per second'], ['the resistance is always `1` Ω', 'PH-PVI', 'P = VI works for any resistance']] },

    'PEP-2a': { k: 'num', q: 'A current of `3.0` A flows through a `20` Ω resistor. Calculate the power.', unit: 'W', a: [180], w: { '60': ['PH-I2R', 'Did not square the current'], '3600': ['PH-I2R', 'Squared the whole of I × R'], '0.45': ['PH-I2R', 'Divided instead of multiplying'] } },
    'PEP-2b': { k: 'pick', q: 'The current in a cable doubles. The power wasted heating the cable', o: [['becomes four times as big', true], ['doubles', 'PH-I2R', 'P = I²R: the current is squared'], ['halves', 'PH-I2R', 'More current means more heating']] },

    'PEP-3a': { k: 'num', q: 'A `3.0` kW kettle works on `230` V. Calculate the current it takes.', unit: 'A', a: [13], tol: 0.1, w: { '0.013': ['PH-PVI', 'Used 3.0 W, not 3000 W'], '690000': ['PH-PVI', 'Multiplied instead of dividing'], '0.077': ['PH-PVI', 'Divided V by P'] } },
    'PEP-3b': { k: 'pick', q: 'A `920` W toaster on `230` V takes `4` A. Fuses come in `3` A, `5` A and `13` A. Which should it have?', o: [['`5` A', true], ['`3` A', 'PH-EARTH', 'It would melt every time; choose one a little above 4 A'], ['`13` A', 'PH-EARTH', 'Too far above the normal current to protect it well']] },

    'PEP-4a': { k: 'num', q: 'A `2.0` kW heater is on for `5` minutes. Calculate the energy transferred.', unit: 'J', a: [600000], w: { '10': ['PH-SECONDS', 'Used kW and minutes: change to W and s'], '10000': ['PH-SECONDS', 'Used 5 minutes, not 300 s'], '600': ['PH-SECONDS', 'Used 2.0 W, not 2000 W'] } },
    'PEP-4b': { k: 'num', q: 'A `60` W lamp transfers `36 000` J. For how many seconds was it on?', unit: 's', a: [600], w: { '2160000': ['PH-SECONDS', 'Multiplied instead of dividing'], '10': ['PH-SECONDS', 'That is in minutes; the unit asked for is seconds'] } },

    'PEP-5a': { k: 'num', q: 'A `9.0` V battery moves `200` C of charge round a circuit. Calculate the energy transferred.', unit: 'J', a: [1800], w: { '22.2': ['PH-PD', 'Divided instead of multiplying'], '0.045': ['PH-PD', 'Divided V by Q'] } },
    'PEP-5b': { k: 'pick', q: '`E = QV` works because', o: [['each coulomb transfers `V` joules', true], ['`V` coulombs flow each second', 'PH-PD', 'That would be a current'], ['charge is a kind of energy', 'PH-PD', 'p.d. is energy per coulomb']] },

    'PEP-6a': { k: 'num', q: 'A `1.15` kW kettle on `230` V is on for `2` minutes. Calculate the charge that flows. (First find the energy.)', unit: 'C', a: [600], w: { '1': ['PH-SECONDS', 'Used kW and minutes: change to W and s'], '10': ['PH-SECONDS', 'Used 2 minutes, not 120 s'], '0.6': ['PH-SECONDS', 'Used 1.15 W, not 1150 W'] } },
    'PEP-6b': { k: 'num', q: 'A `2.3` kW heater on `230` V is on for `100` s. Calculate the charge that flows.', unit: 'C', a: [1000], w: { '230000': ['PH-SECONDS', 'That is the energy; divide by the p.d. for charge'], '1': ['PH-SECONDS', 'Used 2.3 W, not 2300 W'] } },

    'PEP-7a': { k: 'text', q: 'Describe the energy transfers in a battery-powered hand-held fan.', marks: 2,
      pts: [{ m: 'from the chemical store of the battery, electrically', any: ['chemical store|energy battery', 'chemical'], mis: 'PH-STORE' },
        { m: 'to the kinetic store of the blades (and thermal store of the surroundings)', any: ['kinetic store|energy blade|blades|fan', 'kinetic'], mis: 'PH-STORE' }],
      good: ['Energy is transferred electrically from the chemical store of the battery to the kinetic store of the blades, and some to the thermal store of the surroundings.'],
      bad: [['Electricity makes it spin.', 0], ['Chemical energy to kinetic.', 2]] },
    'PEP-7b': { k: 'pick', q: 'A power rating of `60` W means', o: [['`60` J of energy is transferred each second', true], ['`60` C of charge flows each second', 'PH-PVI', 'That would be a current of 60 A'], ['it uses `60` J in total', 'PH-POWER', 'Power is energy per second']] },
  },
  MIS: {
    'PH-PVI': { t: 'Rearranges P = VI wrongly, or misses kW', check: 'PEP-1b',
      clash: 'A kettle has a big power. Should its current on the same mains be big or small?',
      teach: ['P = V × I; I = P ÷ V; V = P ÷ I', 'Change kW to W first', 'Choose the fuse just above the normal current'],
      g: ['A `460` W device on `230` V. What current does it take, in A?', '2', '`460 ÷ 230 = 2` A.'] },
    'PH-I2R': { t: 'Forgets to square only the current in P = I²R', check: 'PEP-2b',
      clash: 'In I²R, which letter has the little 2 on it?',
      teach: ['P = I² × R: square the current, then multiply by R', 'Double the current → four times the power', 'It comes from putting V = IR into P = VI'],
      g: ['`2` A through `5` Ω. What is the power, in W?', '20', '`2² × 5 = 4 × 5 = 20` W.'] },
  },
};
