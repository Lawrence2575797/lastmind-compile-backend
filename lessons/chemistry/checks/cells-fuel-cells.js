// Check: Chemical cells and fuel cells
module.exports = {
  lesson: 'cells-fuel-cells',
  plan: ['kcf.cell', 'kcf.voltage', 'kcf.recharge', 'kcf.fuel', 'kcf.half', 'kcf.compare'],
  C: {
    'kcf.cell': { t: 'A cell: two different metals in an electrolyte', main: 'KCF-1a', spare: 'KCF-1b', mis: 'CHM-CELL' },
    'kcf.voltage': { t: 'Bigger reactivity difference, bigger voltage', main: 'KCF-2a', spare: 'KCF-2b', mis: 'CHM-CELL' },
    'kcf.recharge': { t: 'Non-rechargeable and rechargeable cells', main: 'KCF-3a', spare: 'KCF-3b', mis: 'CHM-CELL' },
    'kcf.fuel': { t: 'Hydrogen fuel cells: hydrogen + oxygen → water', main: 'KCF-4a', spare: 'KCF-4b', mis: 'CHM-FUELCELL' },
    'kcf.half': { t: 'Fuel cell half equations', main: 'KCF-5a', spare: 'KCF-5b', mis: 'CHM-OILRIG' },
    'kcf.compare': { t: 'Fuel cells against rechargeable batteries', main: 'KCF-6a', spare: 'KCF-6b', mis: 'CHM-FUELCELL' },
  },
  Q: {
    'KCF-1a': { k: 'pick', q: 'What is needed to make a simple cell?', o: [['two different metals in an electrolyte', true], ['two identical metals in water', 'CHM-CELL', 'Identical metals give no voltage'], ['one metal on its own', 'CHM-CELL', 'You need two different metals']] },
    'KCF-1b': { k: 'pick', q: 'In a cell, which energy transfer happens?', o: [['chemical to electrical', true], ['electrical to chemical', 'CHM-CELL', 'That is recharging or electrolysis'], ['light to electrical', 'CHM-CELL', 'A chemical reaction drives the current']] },

    'KCF-2a': { k: 'pick', q: 'Which pair of metals would give the biggest voltage?', o: [['magnesium and copper', true], ['zinc and iron', 'CHM-CELL', 'They are close in the reactivity series'], ['copper and copper', 'CHM-CELL', 'Identical metals give no voltage']] },
    'KCF-2b': { k: 'text', q: 'Give two things that affect the voltage of a cell.', marks: 2,
      pts: [{ m: 'the metals used (their difference in reactivity)', any: ['metal|metals', 'reactivity|reactive'] }, { m: 'the electrolyte (or its concentration)', any: ['electrolyte|concentration|solution'] }],
      good: ['The difference in reactivity of the two metals, and the electrolyte used.'],
      bad: [['The size of the wire.', 0], ['The metals used.', 1]] },

    'KCF-3a': { k: 'pick', q: 'Why does a non-rechargeable cell stop working?', o: [['one of the reactants is used up', true], ['the electrolyte boils', 'CHM-CELL', 'The reaction stops when a reactant runs out'], ['the metals become identical', 'CHM-CELL', 'A reactant runs out']] },
    'KCF-3b': { k: 'pick', q: 'How is a rechargeable cell recharged?', o: [['an external current reverses the reaction', true], ['new metals are added', 'CHM-CELL', 'The reaction is reversed'], ['it is left to cool', 'CHM-CELL', 'It needs a current']] },

    'KCF-4a': { k: 'pick', q: 'What is the only product of a hydrogen fuel cell?', o: [['water', true], ['carbon dioxide', 'CHM-FUELCELL', 'There is no carbon in hydrogen'], ['hydrogen', 'CHM-FUELCELL', 'Hydrogen is the fuel']] },
    'KCF-4b': { k: 'pick', q: 'Why does a fuel cell never need recharging?', o: [['it keeps working as long as fuel is supplied', true], ['it never makes a current', 'CHM-FUELCELL', 'It makes a current'], ['it contains no electrolyte', 'CHM-FUELCELL', 'It does have one']] },

    'KCF-5a': { k: 'pick', q: 'At the negative electrode of a hydrogen fuel cell: H₂ → 2H⁺ + 2e⁻. The hydrogen is', o: [['oxidised', true], ['reduced', 'CHM-OILRIG', 'It loses electrons'], ['neither', 'CHM-OILRIG', 'It loses electrons: oxidation']] },
    'KCF-5b': { k: 'pick', q: 'At the positive electrode: O₂ + 4H⁺ + 4e⁻ → 2H₂O. The oxygen is', o: [['reduced', true], ['oxidised', 'CHM-OILRIG', 'It gains electrons'], ['a catalyst', 'CHM-OILRIG', 'It is used up']] },

    'KCF-6a': { k: 'text', q: 'Give one advantage and one disadvantage of hydrogen fuel cells compared with rechargeable batteries.', marks: 2,
      pts: [{ m: 'advantage: only water made / no recharging / no toxic metals to dispose of / last longer', any: ['water', 'no recharge|recharging', 'not need|needs recharging', 'toxic', 'last longer', 'no pollutants|pollution'] },
        { m: 'disadvantage: hydrogen hard to store / flammable / often made using fossil fuels', any: ['store|storage|stored', 'flammable|explosive', 'fossil|fuels', 'pressure'], mis: 'CHM-FUELCELL' }],
      good: ['They only produce water, but hydrogen is a flammable gas that is hard to store.'],
      bad: [['They are completely clean.', 0], ['They only produce water.', 1]] },
    'KCF-6b': { k: 'pick', q: 'Why is a hydrogen fuel cell car not completely pollution-free?', o: [['the hydrogen is often made using fossil fuels', true], ['it gives out carbon dioxide from its exhaust', 'CHM-FUELCELL', 'Its only product is water'], ['it burns petrol as well', 'CHM-FUELCELL', 'It is about how the hydrogen is made']] },
  },
  MIS: {
    'CHM-CELL': { t: 'Gets how a cell works wrong', check: 'KCF-2a',
      clash: 'Two copper strips in salt water give 0 V. Copper and magnesium give over 2 V. What is different?',
      teach: ['Two different metals in an electrolyte', 'Bigger difference in reactivity: bigger voltage', 'Non-rechargeable: stops when a reactant runs out; rechargeable: reversed by a current'],
      g: ['Do two zinc strips in an electrolyte give a voltage?', 'no', 'Identical metals give none.', 'no'] },
    'CHM-FUELCELL': { t: 'Gets fuel cells wrong or calls them totally clean', check: 'KCF-4a',
      clash: 'The car only gives out water. Where did its hydrogen come from?',
      teach: ['Hydrogen + oxygen → water, producing a voltage', 'Works while fuel is supplied', 'Hydrogen is hard to store, flammable, and often made using fossil fuels'],
      g: ['Name the fuel in a hydrogen fuel cell.', 'hydrogen', 'It is oxidised to water.', 'hydrogen'] },
  },
};
