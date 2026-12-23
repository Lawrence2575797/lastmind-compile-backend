// Check: Electrolysis of molten compounds and extracting aluminium
module.exports = {
  lesson: 'electrolysis-molten',
  plan: ['kel.electrolyte', 'kel.electrodes', 'kel.molten', 'kel.halfm', 'kel.cryolite', 'kel.anodes', 'kel.cost'],
  C: {
    'kel.electrolyte': { t: 'The electrolyte must be molten or dissolved', main: 'KEL-1a', spare: 'KEL-1b', mis: 'CHM-ELECTRODE' },
    'kel.electrodes': { t: 'Positive ions to the cathode, negative to the anode', main: 'KEL-2a', spare: 'KEL-2b', mis: 'CHM-ELECTRODE' },
    'kel.molten': { t: 'A molten binary compound: metal at cathode, non-metal at anode', main: 'KEL-3a', spare: 'KEL-3b', mis: 'CHM-ELECTRODE' },
    'kel.halfm': { t: 'Half equations at each electrode', main: 'KEL-4a', spare: 'KEL-4b', mis: 'CHM-OILRIG' },
    'kel.cryolite': { t: 'Aluminium oxide dissolved in cryolite', main: 'KEL-5a', spare: 'KEL-5b', mis: 'CHM-ALUMINIUM' },
    'kel.anodes': { t: 'Carbon anodes burn away', main: 'KEL-6a', spare: 'KEL-6b', mis: 'CHM-ALUMINIUM' },
    'kel.cost': { t: 'Why aluminium is expensive to extract', main: 'KEL-7a', spare: 'KEL-7b', mis: 'CHM-ALUMINIUM' },
  },
  Q: {
    'KEL-1a': { k: 'text', q: 'Why must an ionic compound be molten or dissolved for electrolysis?', marks: 1,
      pts: [{ m: 'so the ions are free to move', any: ['ions free|move|moving|mobile', 'ions can move'], mis: 'CHM-IONCOND', not: [['electrons move|free'], 'CHM-IONCOND', 'It is the ions that must move', 'always'] }],
      good: ['So that the ions are free to move to the electrodes.'],
      bad: [['So the electrons can move.', 0]] },
    'KEL-1b': { k: 'pick', q: 'What is the electrolyte?', o: [['the molten or dissolved ionic compound', true], ['the negative electrode', 'CHM-ELECTRODE', 'That is the cathode'], ['the power supply', 'CHM-ELECTRODE', 'The electrolyte is the liquid with ions']] },

    'KEL-2a': { k: 'pick', q: 'Which electrode do positive ions move to?', o: [['the cathode (negative)', true], ['the anode (positive)', 'CHM-ELECTRODE', 'Opposite charges attract'], ['neither', 'CHM-ELECTRODE', 'Ions move to the opposite charge']] },
    'KEL-2b': { k: 'pick', q: 'At the anode, negative ions', o: [['lose electrons', true], ['gain electrons', 'CHM-OILRIG', 'Positive ions gain electrons at the cathode'], ['become positive ions', 'CHM-ELECTRODE', 'They lose electrons and become atoms or molecules']] },

    'KEL-3a': { k: 'pick', q: 'Molten lead bromide is electrolysed. What forms at the cathode?', o: [['lead', true], ['bromine', 'CHM-ELECTRODE', 'Bromide ions are negative: they go to the anode'], ['hydrogen', 'CHM-ELECTRODE', 'There is no water in a molten compound']] },
    'KEL-3b': { k: 'pick', q: 'Why are graphite electrodes used?', o: [['they are inert, so they do not react', true], ['they are magnetic', 'CHM-ELECTRODE', 'They must not take part'], ['they dissolve to help', 'CHM-ELECTRODE', 'Inert means they do not react']] },

    'KEL-4a': { k: 'pick', q: 'Which half equation happens at the anode in molten lead bromide?', o: [['2Br⁻ → Br₂ + 2e⁻', true], ['Pb²⁺ + 2e⁻ → Pb', 'CHM-ELECTRODE', 'That is at the cathode'], ['Br₂ + 2e⁻ → 2Br⁻', 'CHM-OILRIG', 'At the anode electrons are lost']] },
    'KEL-4b': { k: 'pick', q: 'Al³⁺ + 3e⁻ → Al. This is', o: [['reduction at the cathode', true], ['oxidation at the anode', 'CHM-OILRIG', 'Electrons are gained: reduction'], ['oxidation at the cathode', 'CHM-OILRIG', 'Reduction Is Gain']] },

    'KEL-5a': { k: 'text', q: 'Why is aluminium oxide dissolved in molten cryolite?', marks: 2,
      pts: [{ m: 'it lowers the operating (melting) temperature', any: ['lower|lowers|reduces|reduce temperature|melting', 'lower melting point', 'lower temperature'], mis: 'CHM-ALUMINIUM' },
        { m: 'so less energy is needed (saves money)', any: ['less|saves energy|money|cost', 'cheaper'] }],
      good: ['It lowers the temperature needed, so less energy is used and money is saved.'],
      bad: [['It is a catalyst.', 0], ['It lowers the melting temperature.', 1]] },
    'KEL-5b': { k: 'pick', q: 'In aluminium extraction, what forms at the cathode?', o: [['aluminium', true], ['oxygen', 'CHM-ELECTRODE', 'Oxygen forms at the anode'], ['carbon dioxide', 'CHM-ALUMINIUM', 'That forms at the anode']] },

    'KEL-6a': { k: 'text', q: 'Explain why the anodes must be replaced regularly in aluminium extraction.', marks: 2,
      pts: [{ m: 'oxygen forms at the anode', any: ['oxygen'] },
        { m: 'it reacts with the carbon anode to make carbon dioxide, so the anode burns away', any: ['carbon dioxide|co2|co₂', 'react|reacts carbon', 'burn|burns|burnt away', 'wear|wears away'], mis: 'CHM-ALUMINIUM' }],
      good: ['Oxygen forms at the anode and reacts with the hot carbon to make carbon dioxide, so the anode burns away.'],
      bad: [['They get dirty.', 0], ['Oxygen forms at the anode.', 1]] },
    'KEL-6b': { k: 'pick', q: 'What are the anodes made of in aluminium extraction?', o: [['carbon', true], ['aluminium', 'CHM-ALUMINIUM', 'They are carbon, which burns away'], ['iron', 'CHM-ALUMINIUM', 'They are carbon']] },

    'KEL-7a': { k: 'pick', q: 'Why is extracting aluminium expensive?', o: [['it needs large amounts of electricity', true], ['cryolite is rare and is used up', 'CHM-ALUMINIUM', 'The main cost is electricity'], ['aluminium oxide is very rare', 'CHM-ALUMINIUM', 'Bauxite is common; the cost is energy']] },
    'KEL-7b': { k: 'pick', q: 'Why is aluminium extracted by electrolysis and not with carbon?', o: [['it is more reactive than carbon', true], ['it is less reactive than carbon', 'CHM-EXTRACT', 'Then carbon would work'], ['it has no oxide', 'CHM-EXTRACT', 'Its ore is aluminium oxide']] },
  },
  MIS: {
    'CHM-ELECTRODE': { t: 'Sends ions to the wrong electrode', check: 'KEL-2a',
      clash: 'Opposite charges attract. Which electrode would a positive lead ion be pulled towards?',
      teach: ['Cathode is negative; anode is positive', 'Positive ions (metals, H⁺) go to the cathode', 'Negative ions (non-metals) go to the anode'],
      g: ['In molten sodium chloride, what forms at the anode?', 'chlorine', 'Chloride ions are negative.', 'chlorine'] },
    'CHM-ALUMINIUM': { t: 'Gets the aluminium extraction details wrong', check: 'KEL-6b',
      clash: 'Oxygen is made at a red-hot carbon electrode. What happens to carbon in hot oxygen?',
      teach: ['Al₂O₃ dissolved in molten cryolite: lower temperature, less energy', 'Cathode: aluminium; anode: oxygen', 'Carbon anodes react to CO₂ and are replaced; lots of electricity needed'],
      g: ['What gas forms when the oxygen reacts with the anodes?', 'carbon dioxide', 'C + O₂ → CO₂.', 'carbon dioxide|co2|co₂'] },
  },
};
