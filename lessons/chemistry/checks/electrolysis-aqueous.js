// Check: Electrolysis of aqueous solutions (RP3)
module.exports = {
  lesson: 'electrolysis-aqueous',
  plan: ['kea.water', 'kea.cathode', 'kea.anode', 'kea.predict', 'kea.halfa', 'kea.practical', 'kea.tests'],
  C: {
    'kea.water': { t: 'Water adds H⁺ and OH⁻ ions', main: 'KEA-1a', spare: 'KEA-1b', mis: 'CHM-AQRULES' },
    'kea.cathode': { t: 'Cathode: hydrogen unless the metal is below hydrogen', main: 'KEA-2a', spare: 'KEA-2b', mis: 'CHM-AQRULES' },
    'kea.anode': { t: 'Anode: halogen if halide ions, otherwise oxygen', main: 'KEA-3a', spare: 'KEA-3b', mis: 'CHM-AQRULES' },
    'kea.predict': { t: 'Predicting both products', main: 'KEA-4a', spare: 'KEA-4b', mis: 'CHM-AQRULES' },
    'kea.halfa': { t: 'Half equations for solutions', main: 'KEA-5a', spare: 'KEA-5b', mis: 'CHM-OILRIG' },
    'kea.practical': { t: 'Required practical 3', main: 'KEA-6a', spare: 'KEA-6b', mis: 'CHM-AQRULES' },
    'kea.tests': { t: 'Testing the gases', main: 'KEA-7a', spare: 'KEA-7b', mis: 'CHM-GASTEST' },
  },
  Q: {
    'KEA-1a': { k: 'pick', q: 'Which extra ions are in an aqueous solution, compared with the molten compound?', o: [['H⁺ and OH⁻ from water', true], ['Na⁺ and Cl⁻', 'CHM-AQRULES', 'Those come from salt, not water'], ['none', 'CHM-AQRULES', 'Water is slightly ionised']] },
    'KEA-1b': { k: 'pick', q: 'At each electrode in a solution,', o: [['two kinds of ion arrive, and only one is discharged', true], ['every ion is discharged', 'CHM-AQRULES', 'Only one product forms at each'], ['no ions are discharged', 'CHM-AQRULES', 'One kind is discharged at each']] },

    'KEA-2a': { k: 'pick', q: 'Sodium chloride solution is electrolysed. What forms at the cathode?', o: [['hydrogen', true], ['sodium', 'CHM-AQRULES', 'Sodium is more reactive than hydrogen, so it stays as ions'], ['chlorine', 'CHM-ELECTRODE', 'Chlorine forms at the anode']] },
    'KEA-2b': { k: 'text', q: 'Copper sulfate solution is electrolysed. Explain why copper, not hydrogen, forms at the cathode.', marks: 1,
      pts: [{ m: 'copper is less reactive than hydrogen', any: ['copper less reactive', 'hydrogen more reactive', 'copper below hydrogen'], mis: 'CHM-AQRULES', not: [['copper more reactive'], 'CHM-AQRULES', 'Copper is below hydrogen', 'always'] }],
      good: ['Copper is less reactive than hydrogen, so copper is discharged.'],
      bad: [['Copper is more reactive than hydrogen.', 0]] },

    'KEA-3a': { k: 'pick', q: 'Potassium sulfate solution is electrolysed. What forms at the anode?', o: [['oxygen', true], ['sulfur', 'CHM-AQRULES', 'No halide: oxygen from hydroxide ions'], ['hydrogen', 'CHM-ELECTRODE', 'Hydrogen forms at the cathode']] },
    'KEA-3b': { k: 'pick', q: 'Potassium bromide solution is electrolysed. What forms at the anode?', o: [['bromine', true], ['oxygen', 'CHM-AQRULES', 'Halide ions present: the halogen forms'], ['potassium', 'CHM-ELECTRODE', 'Potassium ions go to the cathode']] },

    'KEA-4a': { k: 'pick', q: 'What forms at each electrode when copper chloride solution is electrolysed?', o: [['copper at the cathode, chlorine at the anode', true], ['hydrogen at the cathode, oxygen at the anode', 'CHM-AQRULES', 'Copper is below H; chloride is a halide'], ['chlorine at the cathode, copper at the anode', 'CHM-ELECTRODE', 'Positive ions go to the cathode']] },
    'KEA-4b': { k: 'pick', q: 'Electrolysing sodium chloride solution leaves which substance in solution?', o: [['sodium hydroxide', true], ['sodium metal', 'CHM-AQRULES', 'Sodium stays as Na⁺ ions'], ['pure water', 'CHM-AQRULES', 'Na⁺ and OH⁻ are left']] },

    'KEA-5a': { k: 'pick', q: 'Which half equation shows oxygen forming at the anode?', o: [['4OH⁻ → O₂ + 2H₂O + 4e⁻', true], ['O₂ + 4e⁻ → 2O²⁻', 'CHM-OILRIG', 'At the anode electrons are lost'], ['2H⁺ + 2e⁻ → H₂', 'CHM-ELECTRODE', 'That makes hydrogen at the cathode']] },
    'KEA-5b': { k: 'pick', q: 'Which half equation happens at the cathode in sodium chloride solution?', o: [['2H⁺ + 2e⁻ → H₂', true], ['Na⁺ + e⁻ → Na', 'CHM-AQRULES', 'Sodium is more reactive than hydrogen'], ['2Cl⁻ → Cl₂ + 2e⁻', 'CHM-ELECTRODE', 'That is at the anode']] },

    'KEA-6a': { k: 'pick', q: 'In required practical 3, why are the electrodes made of graphite?', o: [['they are inert', true], ['they are magnetic', 'CHM-AQRULES', 'Inert: they do not react'], ['they dissolve to give ions', 'CHM-AQRULES', 'They must not react']] },
    'KEA-6b': { k: 'pick', q: 'Why is the electrolysis of sodium chloride solution only run for a few minutes in a ventilated room?', o: [['chlorine is toxic', true], ['hydrogen is toxic', 'CHM-AQRULES', 'Hydrogen is flammable, not toxic'], ['the solution gets too cold', 'CHM-AQRULES', 'It is the chlorine']] },

    'KEA-7a': { k: 'pick', q: 'A gas from the anode bleaches damp blue litmus paper. It is', o: [['chlorine', true], ['oxygen', 'CHM-GASTEST', 'Oxygen relights a glowing splint'], ['hydrogen', 'CHM-GASTEST', 'Hydrogen gives a squeaky pop']] },
    'KEA-7b': { k: 'text', q: 'Describe the test for hydrogen and its result.', marks: 2,
      pts: [{ m: 'hold a lit (burning) splint at the mouth of the tube', any: ['lit|lighted|burning splint|flame', 'splint'], mis: 'CHM-GASTEST', not: [['glowing'], 'CHM-GASTEST', 'A glowing splint is the oxygen test', 'always'] },
        { m: 'squeaky pop', any: ['squeaky|pop|pops'] }],
      good: ['Hold a lit splint at the mouth of the tube: it burns with a squeaky pop.'],
      bad: [['A glowing splint relights.', 0], ['It gives a squeaky pop.', 1]] },
  },
  MIS: {
    'CHM-AQRULES': { t: 'Gets the products of electrolysing a solution wrong', check: 'KEA-2a',
      clash: 'Sodium reacts violently with water. Could sodium metal sit on an electrode in water?',
      teach: ['Cathode: hydrogen, unless the metal is less reactive than hydrogen (copper, silver)', 'Anode: the halogen if halide ions are present, otherwise oxygen', 'Ions not discharged stay in solution'],
      g: ['Magnesium sulfate solution: what forms at the cathode?', 'hydrogen', 'Magnesium is above hydrogen.', 'hydrogen'] },
    'CHM-GASTEST': { t: 'Mixes up the gas tests', check: 'KEA-7a',
      clash: 'Oxygen helps things burn. What would it do to a glowing splint?',
      teach: ['Hydrogen: lit splint, squeaky pop', 'Oxygen: glowing splint relights', 'Chlorine: bleaches damp litmus paper; carbon dioxide: limewater milky'],
      g: ['Which gas relights a glowing splint?', 'oxygen', 'It supports burning.', 'oxygen'] },
  },
};
