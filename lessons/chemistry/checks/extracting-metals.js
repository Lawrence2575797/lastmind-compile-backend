// Check: Extracting metals, oxidation and reduction
module.exports = {
  lesson: 'extracting-metals',
  plan: ['kxm.ore', 'kxm.carbon', 'kxm.carbonwhy', 'kxm.electro', 'kxm.oilrig', 'kxm.half', 'kxm.redox'],
  C: {
    'kxm.ore': { t: 'Ores; gold found native', main: 'KXM-1a', spare: 'KXM-1b', mis: 'CHM-EXTRACT' },
    'kxm.carbon': { t: 'Below carbon: reduce the oxide with carbon', main: 'KXM-2a', spare: 'KXM-2b', mis: 'CHM-EXTRACT' },
    'kxm.carbonwhy': { t: 'Why carbon can reduce iron oxide', main: 'KXM-3a', spare: 'KXM-3b', mis: 'CHM-OXRED' },
    'kxm.electro': { t: 'Above carbon: electrolysis, which is expensive', main: 'KXM-4a', spare: 'KXM-4b', mis: 'CHM-EXTRACT' },
    'kxm.oilrig': { t: 'OIL RIG: oxidation is loss of electrons', main: 'KXM-5a', spare: 'KXM-5b', mis: 'CHM-OILRIG' },
    'kxm.half': { t: 'Half equations and spectator ions', main: 'KXM-6a', spare: 'KXM-6b', mis: 'CHM-OILRIG' },
    'kxm.redox': { t: 'Oxidation and reduction together: redox', main: 'KXM-7a', spare: 'KXM-7b', mis: 'CHM-OILRIG' },
  },
  Q: {
    'KXM-1a': { k: 'pick', q: 'Why is gold found in the Earth as the metal itself?', o: [['it is very unreactive', true], ['it is very reactive', 'CHM-EXTRACT', 'Reactive metals are found as compounds'], ['it is magnetic', 'CHM-EXTRACT', 'It is about reactivity']] },
    'KXM-1b': { k: 'pick', q: 'What is an ore?', o: [['a rock with enough metal compound to make extraction worthwhile', true], ['a pure metal found in the ground', 'CHM-EXTRACT', 'Ores contain compounds'], ['any rock at all', 'CHM-EXTRACT', 'It must be worth extracting']] },

    'KXM-2a': { k: 'pick', q: 'Which metal can be extracted by heating its oxide with carbon?', o: [['iron', true], ['aluminium', 'CHM-EXTRACT', 'Aluminium is more reactive than carbon'], ['sodium', 'CHM-EXTRACT', 'Sodium is more reactive than carbon']] },
    'KXM-2b': { k: 'pick', q: '2CuO + C → 2Cu + CO₂. Which substance is oxidised?', o: [['carbon', true], ['copper oxide', 'CHM-OXRED', 'Copper oxide loses oxygen: reduced'], ['copper', 'CHM-OXRED', 'Copper is made, from the oxide being reduced']] },

    'KXM-3a': { k: 'text', q: 'Explain why iron can be extracted from iron oxide using carbon.', marks: 2,
      pts: [{ m: 'carbon is more reactive than iron', any: ['carbon more reactive', 'iron less reactive', 'carbon above|higher'], mis: 'CHM-EXTRACT' },
        { m: 'so carbon removes (takes) the oxygen: iron oxide is reduced', any: ['removes|takes oxygen', 'reduced|reduces', 'displaces'], mis: 'CHM-OXRED' }],
      good: ['Carbon is more reactive than iron, so it takes the oxygen from the iron oxide and reduces it.'],
      bad: [['Iron is more reactive than carbon.', 0], ['Carbon is more reactive than iron.', 1]] },
    'KXM-3b': { k: 'pick', q: 'In 2Fe₂O₃ + 3C → 4Fe + 3CO₂, the iron oxide is', o: [['reduced', true], ['oxidised', 'CHM-OXRED', 'It loses its oxygen'], ['a catalyst', 'CHM-OXRED', 'It is used up']] },

    'KXM-4a': { k: 'pick', q: 'Why is aluminium extracted by electrolysis, not with carbon?', o: [['aluminium is more reactive than carbon', true], ['aluminium is less reactive than carbon', 'CHM-EXTRACT', 'Then carbon would work'], ['carbon is too expensive', 'CHM-EXTRACT', 'Carbon cannot take the oxygen from aluminium']] },
    'KXM-4b': { k: 'pick', q: 'Why is extracting metals by electrolysis expensive?', o: [['it needs large amounts of electricity', true], ['it uses gold electrodes', 'CHM-EXTRACT', 'Electrodes are usually carbon'], ['the metal is found native', 'CHM-EXTRACT', 'It is the energy cost']] },

    'KXM-5a': { k: 'pick', q: 'In terms of electrons, oxidation is', o: [['loss of electrons', true], ['gain of electrons', 'CHM-OILRIG', 'Gain of electrons is reduction'], ['loss of protons', 'CHM-OILRIG', 'It is about electrons']] },
    'KXM-5b': { k: 'pick', q: 'Cu²⁺ + 2e⁻ → Cu. The copper ions are', o: [['reduced: they gain electrons', true], ['oxidised: they gain electrons', 'CHM-OILRIG', 'Reduction Is Gain'], ['oxidised: they lose electrons', 'CHM-OILRIG', 'Electrons are added on the left']] },

    'KXM-6a': { k: 'pick', q: 'Mg + CuSO₄ → MgSO₄ + Cu. Which is the ionic equation?', o: [['Mg + Cu²⁺ → Mg²⁺ + Cu', true], ['Mg + SO₄²⁻ → MgSO₄', 'CHM-OILRIG', 'The sulfate is a spectator ion'], ['Cu + Mg²⁺ → Cu²⁺ + Mg', 'CHM-METDISP', 'That is backwards']] },
    'KXM-6b': { k: 'pick', q: 'Which half equation shows magnesium being oxidised?', o: [['Mg → Mg²⁺ + 2e⁻', true], ['Mg + 2e⁻ → Mg²⁺', 'CHM-OILRIG', 'Charges do not balance; electrons are lost'], ['Mg²⁺ + 2e⁻ → Mg', 'CHM-OILRIG', 'That is reduction']] },

    'KXM-7a': { k: 'pick', q: 'Zn + Cu²⁺ → Zn²⁺ + Cu. Which is right?', o: [['zinc atoms are oxidised and copper ions are reduced', true], ['zinc atoms are reduced and copper ions are oxidised', 'CHM-OILRIG', 'Zinc loses electrons: Oxidation Is Loss'], ['only the zinc changes', 'CHM-OILRIG', 'Copper ions gain the electrons zinc loses']] },
    'KXM-7b': { k: 'pick', q: 'Why are oxidation and reduction always found together?', o: [['electrons lost by one particle are gained by another', true], ['they are the same thing', 'CHM-OILRIG', 'They are opposites'], ['oxygen is always present', 'CHM-OILRIG', 'It is about electrons passing across']] },
  },
  MIS: {
    'CHM-EXTRACT': { t: 'Picks the wrong extraction method', check: 'KXM-2a',
      clash: 'Carbon can only take oxygen from a metal less reactive than itself. Is aluminium below carbon?',
      teach: ['Below carbon (Zn, Fe, Cu): heat the oxide with carbon', 'Above carbon (Al, Mg, Na): electrolysis of the molten compound', 'Unreactive (gold): found native'],
      g: ['Which method extracts zinc?', 'carbon', 'Zinc is below carbon.', 'carbon|reduction'] },
    'CHM-OILRIG': { t: 'Mixes up oxidation and reduction in terms of electrons', check: 'KXM-5a',
      clash: 'Mg → Mg²⁺ + 2e⁻: the electrons appear on the right. Has magnesium gained them or lost them?',
      teach: ['OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons)', 'Leave out spectator ions', 'Every redox reaction has both'],
      g: ['Fe²⁺ → Fe³⁺ + e⁻. Oxidised or reduced?', 'oxidised', 'It loses an electron.', 'oxidised|oxidized|oxidation'] },
  },
};
