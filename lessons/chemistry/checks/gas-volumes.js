// Check: Volumes of gases (Higher)
module.exports = {
  lesson: 'gas-volumes',
  plan: ['kgv.same', 'kgv.24', 'kgv.mass', 'kgv.back', 'kgv.ratio', 'kgv.solid'],
  C: {
    'kgv.same': { t: 'Equal moles of any gas, equal volume', main: 'KGV-1a', spare: 'KGV-1b', mis: 'CHM-MOLVOL' },
    'kgv.24': { t: 'One mole of gas is 24 dm³ at RTP', main: 'KGV-2a', spare: 'KGV-2b', mis: 'CHM-MOLVOL' },
    'kgv.mass': { t: 'Volume from a mass of gas', main: 'KGV-3a', spare: 'KGV-3b', mis: 'CHM-MOLVOL' },
    'kgv.back': { t: 'Mass from a volume of gas', main: 'KGV-4a', spare: 'KGV-4b', mis: 'CHM-MOLVOL' },
    'kgv.ratio': { t: 'Gases react in the mole ratio by volume', main: 'KGV-5a', spare: 'KGV-5b', mis: 'CHM-MOLRATIO' },
    'kgv.solid': { t: 'Gas volume from a solid reactant', main: 'KGV-6a', spare: 'KGV-6b', mis: 'CHM-MOLVOL' },
  },
  Q: {
    'KGV-1a': { k: 'text', q: 'Why does one mole of any gas take up the same volume at the same temperature and pressure?', marks: 1,
      pts: [{ m: 'gas particles are so far apart that their own size hardly matters', any: ['far apart', 'size not|doesnt|hardly matter|matters', 'empty space', 'mostly space'], mis: 'CHM-MOLVOL' }],
      good: ['The particles in a gas are so far apart that the size of the particles hardly matters.'],
      bad: [['All gases weigh the same.', 0]] },
    'KGV-1b': { k: 'pick', q: 'At RTP, which takes up the largest volume?', o: [['`2` mol of hydrogen', true], ['`1` mol of carbon dioxide', 'CHM-MOLVOL', 'Volume depends on moles, not on which gas'], ['`1` mol of oxygen', 'CHM-MOLVOL', 'More moles, more volume']] },

    'KGV-2a': { k: 'num', q: 'What is the volume of `0.25` mol of hydrogen at RTP?', unit: 'dm³', a: [6], w: { '96': ['CHM-MOLVOL', 'Multiply by 24, do not divide'], '0.0104': ['CHM-MOLVOL', 'volume = moles × 24'] } },
    'KGV-2b': { k: 'num', q: 'How many moles are in `48` dm³ of nitrogen at RTP?', unit: 'mol', a: [2], w: { '1152': ['CHM-MOLVOL', 'moles = volume ÷ 24'] } },

    'KGV-3a': { k: 'num', q: 'What is the volume of `4.4` g of carbon dioxide (Mr `44`) at RTP?', unit: 'dm³', a: [2.4], w: { '105.6': ['CHM-MOLVOL', 'Turn the mass into moles first'], '0.1': ['CHM-MOLVOL', 'That is the moles: × 24'] } },
    'KGV-3b': { k: 'num', q: 'What is the volume of `8.0` g of oxygen (Mr `32`) at RTP?', unit: 'dm³', a: [6], w: { '192': ['CHM-MOLVOL', 'Change grams to moles first'], '0.25': ['CHM-MOLVOL', 'That is moles: × 24'] } },

    'KGV-4a': { k: 'num', q: 'What is the mass of `1.2` dm³ of oxygen (Mr `32`) at RTP?', unit: 'g', a: [1.6], w: { '0.05': ['CHM-MOLVOL', 'That is the moles: × 32'], '38.4': ['CHM-MOLVOL', 'Divide the volume by 24 first'] } },
    'KGV-4b': { k: 'pick', q: '`24 000` cm³ of a gas at RTP is', o: [['`1` mol', true], ['`1000` mol', 'CHM-MOLVOL', '24 000 cm³ = 24 dm³'], ['`0.001` mol', 'CHM-MOLVOL', '24 dm³ is one mole']] },

    'KGV-5a': { k: 'num', q: '2H₂ + O₂ → 2H₂O. What volume of oxygen reacts with `100` cm³ of hydrogen?', unit: 'cm³', a: [50], w: { '200': ['CHM-MOLRATIO', 'Oxygen is half the hydrogen'], '100': ['CHM-MOLRATIO', 'Ratio H₂ : O₂ is 2 : 1'] } },
    'KGV-5b': { k: 'num', q: 'N₂ + 3H₂ → 2NH₃. What volume of ammonia forms from `30` cm³ of nitrogen?', unit: 'cm³', a: [60], w: { '30': ['CHM-MOLRATIO', '1 N₂ gives 2 NH₃'], '90': ['CHM-MOLRATIO', 'That is the hydrogen used'] } },

    'KGV-6a': { k: 'num', q: 'Mg + 2HCl → MgCl₂ + H₂. What volume of hydrogen at RTP comes from `2.4` g of magnesium (A_r `24`)?', unit: 'dm³', a: [2.4], w: { '4.8': ['CHM-MOLRATIO', 'Mg : H₂ is 1 : 1'], '0.1': ['CHM-MOLVOL', 'That is moles: × 24'] } },
    'KGV-6b': { k: 'pick', q: 'Why can you not use `24` dm³ per mole for water at RTP?', o: [['water is a liquid at RTP', true], ['water is not a compound', 'CHM-MOLVOL', 'It is, but that is not why'], ['water has no Mr', 'CHM-MOLVOL', 'Its Mr is 18; it is a liquid']] },
  },
  MIS: {
    'CHM-MOLVOL': { t: 'Misuses the molar volume', check: 'KGV-2a',
      clash: 'One mole of gas is 24 dm³. Half a mole: more or less than 24?',
      teach: ['One mole of any gas: 24 dm³ at RTP', 'volume = moles × 24; moles = volume ÷ 24', 'Grams → moles first; only for gases'],
      g: ['Volume of `2` mol of gas at RTP?', '48', '2 × 24.'] },
  },
};
