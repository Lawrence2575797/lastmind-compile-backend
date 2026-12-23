// Check: The National Grid
module.exports = {
  lesson: 'national-grid',
  plan: ['png.what', 'png.up', 'png.down', 'png.chain', 'png.calc', 'png.ac'],
  C: {
    'png.what': { t: 'What the National Grid is', main: 'PNG-1a', spare: 'PNG-1b', mis: 'PH-GRID' },
    'png.up': { t: 'Step-up transformers', main: 'PNG-2a', spare: 'PNG-2b', mis: 'PH-GRID' },
    'png.down': { t: 'Step-down transformers', main: 'PNG-3a', spare: 'PNG-3b', mis: 'PH-GRID' },
    'png.chain': { t: 'Why a high p.d. wastes less energy', main: 'PNG-4a', spare: 'PNG-4b', mis: 'PH-HIGHV' },
    'png.calc': { t: 'Working out the energy wasted', main: 'PNG-5a', spare: 'PNG-5b', mis: 'PH-I2R' },
    'png.ac': { t: 'Transformers need a.c.', main: 'PNG-6a', spare: 'PNG-6b', mis: 'PH-ACDC' },
  },
  Q: {
    'PNG-1a': { k: 'pick', q: 'The National Grid is', o: [['a system of cables and transformers linking power stations to consumers', true], ['a single big power station', 'PH-GRID', 'It links many power stations to homes and factories'], ['the wiring inside a house', 'PH-GRID', 'It is the national network of cables and transformers']] },
    'PNG-1b': { k: 'pick', q: 'Which pair of devices is found in the National Grid?', o: [['step-up and step-down transformers', true], ['thermistors and LDRs', 'PH-THERM', 'Those are sensors'], ['diodes and fuses', 'PH-GRID', 'The grid changes the p.d. with transformers']] },

    'PNG-2a': { k: 'pick', q: 'A step-up transformer near a power station', o: [['increases the p.d. and decreases the current', true], ['increases the current', 'PH-HIGHV', 'For the same power, a higher p.d. means a smaller current'], ['increases the power', 'PH-HIGHV', 'A transformer does not create power']] },
    'PNG-2b': { k: 'text', q: 'What does a step-up transformer do, and where is it found?', marks: 2,
      pts: [{ m: 'increases the p.d.', any: ['increase|increases|raise|raises|higher pd|voltage|potential_difference', 'steps up pd|voltage'], mis: 'PH-GRID' },
        { m: 'between the power station and the transmission cables', any: ['power station', 'after|near|at station', 'before cables'] }],
      good: ['It increases the p.d., and is found between the power station and the transmission cables.'],
      bad: [['It makes electricity.', 0], ['It increases the voltage.', 1]] },

    'PNG-3a': { k: 'text', q: 'Why is the p.d. stepped down before it reaches homes?', marks: 2,
      pts: [{ m: 'a very high p.d. would be dangerous (cause shocks)', any: ['dangerous|danger|unsafe|safe|safety|shock|kill'], mis: 'PH-GRID' },
        { m: 'appliances are made for about 230 V', any: ['230', 'appliances|devices designed|made|work|need'] }],
      good: ['A very high p.d. would be dangerous, and appliances are made to work at about 230 V.'],
      bad: [['To save energy.', 0], ['For safety.', 1]] },
    'PNG-3b': { k: 'pick', q: 'A step-down transformer near homes', o: [['decreases the p.d. to about `230` V', true], ['increases the p.d.', 'PH-GRID', 'That is the step-up transformer'], ['turns a.c. into d.c.', 'PH-ACDC', 'Homes get a.c.']] },

    'PNG-4a': { k: 'text', q: 'Explain why electricity is transmitted at a very high p.d.', marks: 3,
      pts: [{ m: 'for the same power, a higher p.d. means a smaller current', any: ['high|higher pd|voltage => small|smaller|lower|low current', 'small|smaller|lower|low current', 'current small|smaller|lower|decrease|decreases|reduced|less'], mis: 'PH-HIGHV' },
        { m: 'a smaller current heats the cables less', any: ['less heating|heat', 'cables heat less', 'less energy wasted|lost|dissipated', 'less waste|wasted'], mis: 'PH-HIGHV', not: [['faster|quicker'], 'PH-HIGHV', 'It does not travel faster; less energy is wasted', 'say'] },
        { m: 'so the grid is more efficient', any: ['efficient|efficiency'] }],
      good: ['For the same power a higher p.d. means a smaller current, so the cables heat up less and less energy is wasted, which makes the grid more efficient.'],
      bad: [['So it travels faster.', 0], ['It makes the current smaller.', 1]] },
    'PNG-4b': { k: 'pick', q: 'Transmitting at high p.d. reduces energy losses because', o: [['the current is smaller, so less heating of the cables', true], ['electricity travels faster', 'PH-HIGHV', 'Speed is not the reason: the current is smaller'], ['the cables have no resistance', 'PH-HIGHV', 'Cables have resistance; the current is reduced']] },

    'PNG-5a': { k: 'num', q: 'A current of `200` A flows in cables of total resistance `10` Ω. Calculate the power wasted heating them.', unit: 'W', a: [400000], w: { '2000': ['PH-I2R', 'Did not square the current'], '4000000': ['PH-I2R', 'Squared the whole of I × R'] } },
    'PNG-5b': { k: 'pick', q: 'The p.d. is raised so the current in a cable falls from `400` A to `100` A. The power wasted heating it', o: [['falls to one-sixteenth', true], ['falls to a quarter', 'PH-I2R', 'P = I²R: a quarter of the current gives a sixteenth of the power'], ['stays the same', 'PH-I2R', 'The heating depends on I²']] },

    'PNG-6a': { k: 'pick', q: 'Transformers only work with', o: [['alternating current', true], ['direct current', 'PH-ACDC', 'They need a current that keeps changing direction'], ['batteries', 'PH-ACDC', 'Batteries give d.c.']] },
    'PNG-6b': { k: 'pick', q: 'In an ideal transformer, which stays the same?', o: [['the power', true], ['the p.d.', 'PH-GRID', 'The p.d. is what it changes'], ['the current', 'PH-HIGHV', 'The current changes the opposite way to the p.d.']] },
  },
  MIS: {
    'PH-GRID': { t: 'Mixes up step-up and step-down transformers', check: 'PNG-3b',
      clash: 'Which end of the grid needs a safe 230 V: the power station or the homes?',
      teach: ['National Grid: cables and transformers linking power stations to consumers', 'Step-up (at the power station): raises the p.d., lowers the current', 'Step-down (near homes): lowers the p.d. to about 230 V for safety'],
      g: ['Which transformer is near homes: step-up or step-down?', 'step-down', 'It lowers the p.d. to a safe value.', 'step down|stepdown|down'] },
    'PH-HIGHV': { t: 'Thinks high p.d. makes it faster, or misses the smaller current', check: 'PNG-4b',
      clash: 'P = VI. If V goes up and P stays the same, what happens to I?',
      teach: ['Same power, higher p.d. → smaller current (P = VI)', 'Smaller current → much less heating of the cables (P = I²R)', 'So less energy is wasted and the grid is more efficient'],
      g: ['The p.d. is made ten times bigger for the same power. Does the current go up or down?', 'down', 'P = VI, so I falls to a tenth.', 'goes down|decreases|smaller|falls'] },
  },
};
