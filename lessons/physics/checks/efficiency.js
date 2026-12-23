// Check: Efficiency
module.exports = {
  lesson: 'efficiency',
  plan: ['pef.def', 'pef.calc', 'pef.power', 'pef.useful', 'pef.input', 'pef.max', 'pef.improve'],
  C: {
    'pef.def': { t: 'Efficiency: useful output ÷ total input', main: 'PEF-1a', spare: 'PEF-1b', mis: 'PH-EFFUP' },
    'pef.calc': { t: 'Working out an efficiency', main: 'PEF-2a', spare: 'PEF-2b', mis: 'PH-EFFUP' },
    'pef.power': { t: 'Efficiency from powers', main: 'PEF-3a', spare: 'PEF-3b', mis: 'PH-EFFUP' },
    'pef.useful': { t: 'Finding the useful output', main: 'PEF-4a', spare: 'PEF-4b', mis: 'PH-PCTDEC' },
    'pef.input': { t: 'Finding the input', main: 'PEF-5a', spare: 'PEF-5b', mis: 'PH-PCTDEC' },
    'pef.max': { t: 'Never more than 100%', main: 'PEF-6a', spare: 'PEF-6b', mis: 'PH-EFFUP' },
    'pef.improve': { t: 'Making a device more efficient', main: 'PEF-7a', spare: 'PEF-7b', mis: 'PH-IMPROVE' },
  },
  Q: {
    'PEF-1a': { k: 'pick', q: 'Efficiency is', o: [['useful output energy ÷ total input energy', true], ['total input energy ÷ useful output energy', 'PH-EFFUP', 'Useful goes on top: the answer can never be more than 1'], ['wasted energy ÷ useful energy', 'PH-EFFUP', 'Compare the useful output with the total input']] },
    'PEF-1b': { k: 'pick', q: 'The unit of efficiency is', o: [['it has no unit', true], ['joules', 'PH-EFFUP', 'It is joules divided by joules'], ['watts', 'PH-EFFUP', 'It is a fraction or a percentage']] },

    'PEF-2a': { k: 'num', q: 'A motor takes in `800` J and transfers `600` J usefully. Calculate its efficiency as a decimal.', unit: '', a: [0.75], w: { '1.33': ['PH-EFFUP', 'Divided the wrong way up'], '200': ['PH-EFFUP', 'That is the wasted energy'], '75': ['PH-PCTDEC', 'That is the percentage; a decimal was asked for'] } },
    'PEF-2b': { k: 'num', q: 'A lamp takes in `60` J and gives out `9` J of light. Calculate its efficiency as a percentage.', unit: '%', a: [15], w: { '0.15': ['PH-PCTDEC', 'That is the decimal: multiply by 100 for a percentage'], '666.7': ['PH-EFFUP', 'Divided the wrong way up'] } },

    'PEF-3a': { k: 'num', q: 'A heater has an input power of `2000` W and a useful output power of `1800` W. Calculate its efficiency as a percentage.', unit: '%', a: [90], w: { '111.1': ['PH-EFFUP', 'Divided the wrong way up'], '0.9': ['PH-PCTDEC', 'That is the decimal; multiply by 100'] } },
    'PEF-3b': { k: 'num', q: 'A motor’s input power is `1.5` kW and its useful output power is `1.2` kW. What is its efficiency as a decimal?', unit: '', a: [0.8], w: { '1.25': ['PH-EFFUP', 'Divided the wrong way up'], '80': ['PH-PCTDEC', 'That is the percentage; give the decimal'] } },

    'PEF-4a': { k: 'num', q: 'A motor is `40%` efficient. It takes in `5000` J. Calculate the useful energy output.', unit: 'J', a: [2000], w: { '200000': ['PH-PCTDEC', 'Used 40, not 0.40'], '3000': ['PH-PCTDEC', 'That is the wasted energy'], '12500': ['PH-PCTDEC', 'Divided instead of multiplying'] } },
    'PEF-4b': { k: 'num', q: 'A kettle is `0.85` efficient and takes in `200 000` J. How much energy is wasted?', unit: 'J', a: [30000], w: { '170000': ['PH-PCTDEC', 'That is the useful energy: subtract it from the input'] } },

    'PEF-5a': { k: 'num', q: 'A light bulb is `25%` efficient and gives out `15` J of light each second. Calculate its input power.', unit: 'W', a: [60], w: { '3.75': ['PH-PCTDEC', 'Multiplied instead of dividing'], '0.6': ['PH-PCTDEC', 'Used 25, not 0.25'] } },
    'PEF-5b': { k: 'pick', q: 'To find the input energy from the useful output and the efficiency, you', o: [['divide the useful output by the efficiency', true], ['multiply the useful output by the efficiency', 'PH-PCTDEC', 'That gives a smaller number, but the input must be bigger'], ['subtract the efficiency from the output', 'PH-PCTDEC', 'Efficiency is a fraction, not an energy']] },

    'PEF-6a': { k: 'text', q: 'Explain why no device can be more than 100% efficient.', marks: 2,
      pts: [{ m: 'energy cannot be created', any: ['energy not|cannot|cant|never created|made', 'conservation energy'], mis: 'PH-EFFUP' },
        { m: 'so the useful output cannot be more than the input', any: ['output|useful not|cannot|never more|greater|bigger|exceed|than input', 'output less|smaller than input'] }],
      good: ['Energy cannot be created, so the useful output can never be more than the total input.'],
      bad: [['Machines are not perfect.', 0], ['Energy cannot be created.', 1]] },
    'PEF-6b': { k: 'pick', q: 'A student calculates an efficiency of `1.6`. This means', o: [['they divided the wrong way up', true], ['the device creates energy', 'PH-EFFUP', 'Energy cannot be created'], ['it is a very good device', 'PH-EFFUP', 'Efficiency can never be more than 1']] },

    'PEF-7a': { k: 'text', q: 'Explain how oiling the axle of a bicycle wheel increases efficiency.', marks: 2,
      pts: [{ m: 'oil reduces friction', any: ['reduce|less|lower friction'], mis: 'PH-IMPROVE' },
        { m: 'so less energy is dissipated to thermal stores', any: ['less energy|heat dissipated|wasted|lost|transferred|thermal', 'less waste|wasted', 'less heating'], mis: 'PH-IMPROVE' }],
      good: ['Oil reduces friction, so less energy is dissipated to thermal stores and more is useful.'],
      bad: [['It makes it smoother.', 0], ['It reduces friction.', 1]] },
    'PEF-7b': { k: 'pick', q: 'Which change makes a car more efficient?', o: [['a more streamlined shape, so less air resistance', true], ['a bigger engine', 'PH-IMPROVE', 'More power is not less waste'], ['heavier tyres', 'PH-IMPROVE', 'That does not reduce the energy wasted']] },
  },
  MIS: {
    'PH-EFFUP': { t: 'Divides the wrong way up, or thinks efficiency can be over 100%', check: 'PEF-1a',
      clash: 'Can a machine give out more useful energy than it takes in?',
      teach: ['Efficiency = useful output ÷ total input (energy or power)', 'It has no unit and is never more than 1 (100%)', 'An answer above 1 means it was divided the wrong way up'],
      g: ['Input `50` J, useful output `10` J. What is the efficiency as a decimal?', '0.2', '`10 ÷ 50 = 0.2`.'] },
    'PH-PCTDEC': { t: 'Uses a percentage in place of a decimal, or multiplies when it should divide', check: 'PEF-5b',
      clash: 'Can the useful output ever be bigger than the input?',
      teach: ['Change a percentage to a decimal first: 40% = 0.40', 'Useful output = efficiency × input', 'Input = useful output ÷ efficiency', 'Wasted = input − useful'],
      g: ['A device is `50%` efficient and takes in `80` J. What is the useful output in J?', '40', '`0.50 × 80 = 40` J.'] },
    'PH-IMPROVE': { t: 'Gives a change without saying how it cuts wasted energy', check: 'PEF-7b',
      clash: 'Where does the wasted energy go, and what stops it going there?',
      teach: ['Name the change and how it works', 'Lubrication reduces friction → less energy dissipated as heating', 'Streamlining reduces air resistance; insulation reduces heating of the surroundings', 'Thicker wires lower resistance → less heating in the wires'],
      g: ['Ball bearings in a motor reduce what?', 'friction', 'Less friction, so less energy is dissipated.'] },
  },
};
