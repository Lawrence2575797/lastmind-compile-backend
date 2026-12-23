// Check: Concentration of solutions
module.exports = {
  lesson: 'concentration',
  plan: ['kco.meaning', 'kco.dm3', 'kco.gdm3', 'kco.mass', 'kco.moldm3', 'kco.moles', 'kco.convert'],
  C: {
    'kco.meaning': { t: 'Concentration: solute per unit volume', main: 'KCO-1a', spare: 'KCO-1b', mis: 'CHM-CONC' },
    'kco.dm3': { t: 'cm³ to dm³: divide by 1000', main: 'KCO-2a', spare: 'KCO-2b', mis: 'CHM-DM3' },
    'kco.gdm3': { t: 'Concentration in g/dm³', main: 'KCO-3a', spare: 'KCO-3b', mis: 'CHM-DM3' },
    'kco.mass': { t: 'Mass of solute = concentration × volume', main: 'KCO-4a', spare: 'KCO-4b', mis: 'CHM-CONC' },
    'kco.moldm3': { t: 'Concentration in mol/dm³', main: 'KCO-5a', spare: 'KCO-5b', mis: 'CHM-DM3' },
    'kco.moles': { t: 'Moles = concentration × volume', main: 'KCO-6a', spare: 'KCO-6b', mis: 'CHM-DM3' },
    'kco.convert': { t: 'Converting mol/dm³ and g/dm³', main: 'KCO-7a', spare: 'KCO-7b', mis: 'CHM-CONC' },
  },
  Q: {
    'KCO-1a': { k: 'pick', q: 'Which solution is the most concentrated?', o: [['`10` g dissolved in `100` cm³', true], ['`10` g dissolved in `500` cm³', 'CHM-CONC', 'Same mass in more volume is more dilute'], ['`5` g dissolved in `100` cm³', 'CHM-CONC', 'Less solute in the same volume']] },
    'KCO-1b': { k: 'pick', q: 'Water is added to a solution. Its concentration', o: [['decreases', true], ['increases', 'CHM-CONC', 'The same solute in more volume'], ['stays the same', 'CHM-CONC', 'The volume has grown']] },

    'KCO-2a': { k: 'num', q: 'Convert `250` cm³ to dm³.', unit: 'dm³', a: [0.25], w: { '250000': ['CHM-DM3', 'Divide by 1000'], '2.5': ['CHM-DM3', '1 dm³ = 1000 cm³'] } },
    'KCO-2b': { k: 'num', q: 'Convert `25.0` cm³ to dm³.', unit: 'dm³', a: [0.025], w: { '0.25': ['CHM-DM3', 'Divide by 1000, not 100'], '25000': ['CHM-DM3', 'Divide by 1000'] } },

    'KCO-3a': { k: 'num', q: '`5.0` g of salt is dissolved to make `250` cm³ of solution. Calculate the concentration in g/dm³.', unit: 'g/dm³', a: [20], w: { '0.02': ['CHM-DM3', 'Change 250 cm³ to 0.25 dm³'], '1250': ['CHM-CONC', 'Divide the mass by the volume'], '0.05': ['CHM-CONC', 'Divide the mass by the volume in dm³'] } },
    'KCO-3b': { k: 'num', q: '`8.0` g is dissolved to make `2.0` dm³ of solution. Calculate the concentration in g/dm³.', unit: 'g/dm³', a: [4], w: { '16': ['CHM-CONC', 'Divide the mass by the volume'], '0.25': ['CHM-CONC', 'mass ÷ volume, not volume ÷ mass'] } },

    'KCO-4a': { k: 'num', q: 'What mass of solute is in `50` cm³ of a `40` g/dm³ solution?', unit: 'g', a: [2], w: { '2000': ['CHM-DM3', '50 cm³ is 0.050 dm³'], '0.8': ['CHM-CONC', 'mass = concentration × volume'] } },
    'KCO-4b': { k: 'num', q: 'What mass of solute is in `0.5` dm³ of a `30` g/dm³ solution?', unit: 'g', a: [15], w: { '60': ['CHM-CONC', 'Multiply, do not divide'] } },

    'KCO-5a': { k: 'num', q: '`0.10` mol is dissolved to make `500` cm³ of solution. Calculate the concentration in mol/dm³.', unit: 'mol/dm³', a: [0.2], w: { '0.0002': ['CHM-DM3', '500 cm³ is 0.5 dm³'], '5': ['CHM-CONC', 'moles ÷ volume'] } },
    'KCO-5b': { k: 'num', q: '`0.020` mol is dissolved to make `200` cm³ of solution. Calculate the concentration in mol/dm³.', unit: 'mol/dm³', a: [0.1], w: { '0.0001': ['CHM-DM3', '200 cm³ is 0.2 dm³'], '10': ['CHM-CONC', 'moles ÷ volume'] } },

    'KCO-6a': { k: 'num', q: 'How many moles of NaOH are in `25.0` cm³ of `0.100` mol/dm³ solution?', unit: 'mol', a: [0.0025], w: { '2.5': ['CHM-DM3', 'Change 25.0 cm³ to 0.0250 dm³'], '0.004': ['CHM-CONC', 'moles = concentration × volume'] } },
    'KCO-6b': { k: 'num', q: 'How many moles of HCl are in `2.0` dm³ of `0.5` mol/dm³ acid?', unit: 'mol', a: [1], w: { '0.25': ['CHM-CONC', 'Multiply, do not divide'], '4': ['CHM-CONC', 'concentration × volume'] } },

    'KCO-7a': { k: 'num', q: 'Convert `0.50` mol/dm³ NaOH (Mr `40`) into g/dm³.', unit: 'g/dm³', a: [20], w: { '0.0125': ['CHM-CONC', 'g/dm³ = mol/dm³ × Mr'], '80': ['CHM-CONC', 'Multiply 0.50 by 40'] } },
    'KCO-7b': { k: 'num', q: 'A solution of HCl (Mr `36.5`) has a concentration of `73` g/dm³. What is it in mol/dm³?', unit: 'mol/dm³', a: [2], w: { '2664.5': ['CHM-CONC', 'mol/dm³ = g/dm³ ÷ Mr'], '0.5': ['CHM-CONC', 'Divide 73 by 36.5'] } },
  },
  MIS: {
    'CHM-CONC': { t: 'Gets the concentration equation the wrong way round', check: 'KCO-1a',
      clash: 'Squash with more water tastes weaker. More volume for the same squash: up or down in concentration?',
      teach: ['concentration = amount of solute ÷ volume', 'amount = concentration × volume', 'g/dm³ = mol/dm³ × Mr'],
      g: ['`6` g in `2` dm³. Concentration in g/dm³?', '3', '6 ÷ 2.'] },
    'CHM-DM3': { t: 'Leaves the volume in cm³', check: 'KCO-2a',
      clash: '1 dm³ is a litre, 1000 cm³. Is 250 cm³ a quarter of a litre or 250 litres?',
      teach: ['Concentrations use dm³', 'cm³ → dm³: divide by 1000', 'Then divide (or multiply) as usual'],
      g: ['Convert `500` cm³ to dm³.', '0.5', '500 ÷ 1000.'] },
  },
};
