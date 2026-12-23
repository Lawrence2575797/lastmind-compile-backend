// Check: Metal oxides and the reactivity series
module.exports = {
  lesson: 'reactivity-series',
  plan: ['krs.oxide', 'krs.redox', 'krs.order', 'krs.acid', 'krs.ions', 'krs.displace', 'krs.place'],
  C: {
    'krs.oxide': { t: 'Metals react with oxygen to form oxides', main: 'KRS-1a', spare: 'KRS-1b', mis: 'CHM-OXRED' },
    'krs.redox': { t: 'Oxidation is gain of oxygen; reduction is loss', main: 'KRS-2a', spare: 'KRS-2b', mis: 'CHM-OXRED' },
    'krs.order': { t: 'The reactivity series', main: 'KRS-3a', spare: 'KRS-3b', mis: 'CHM-REACTORD' },
    'krs.acid': { t: 'Reactions with water and dilute acid', main: 'KRS-4a', spare: 'KRS-4b', mis: 'CHM-REACTORD' },
    'krs.ions': { t: 'Reactivity: how easily a metal forms its positive ion', main: 'KRS-5a', spare: 'KRS-5b', mis: 'CHM-GAINLOSE' },
    'krs.displace': { t: 'A more reactive metal displaces a less reactive one', main: 'KRS-6a', spare: 'KRS-6b', mis: 'CHM-METDISP' },
    'krs.place': { t: 'Placing an unfamiliar metal from results', main: 'KRS-7a', spare: 'KRS-7b', mis: 'CHM-METDISP' },
  },
  Q: {
    'KRS-1a': { k: 'pick', q: 'Complete: magnesium + oxygen →', o: [['magnesium oxide', true], ['magnesium hydroxide', 'CHM-OXRED', 'Hydroxides come from water'], ['magnesium + oxide', 'CHM-OXRED', 'They combine into one compound']] },
    'KRS-1b': { k: 'pick', q: 'Rust is a hydrated form of', o: [['iron oxide', true], ['iron sulfate', 'CHM-OXRED', 'Rust forms with oxygen and water'], ['iron carbonate', 'CHM-OXRED', 'Iron reacts with oxygen']] },

    'KRS-2a': { k: 'pick', q: 'CuO + H₂ → Cu + H₂O. What happens to the copper oxide?', o: [['it is reduced: it loses oxygen', true], ['it is oxidised: it gains oxygen', 'CHM-OXRED', 'The oxygen goes from copper to hydrogen'], ['nothing: it is a catalyst', 'CHM-OXRED', 'It turns into copper']] },
    'KRS-2b': { k: 'text', q: 'What is oxidation, in terms of oxygen?', marks: 1,
      pts: [{ m: 'gain of oxygen', any: ['gain|gains|gaining|add|adding|added oxygen', 'oxygen gained|added'], mis: 'CHM-OXRED', not: [['loss|lose|loses|losing oxygen'], 'CHM-OXRED', 'Losing oxygen is reduction', 'always'] }],
      good: ['Oxidation is the gain of oxygen.'],
      bad: [['Oxidation is the loss of oxygen.', 0]] },

    'KRS-3a': { k: 'pick', q: 'Which list is in order of reactivity, most reactive first?', o: [['potassium, magnesium, zinc, copper', true], ['copper, zinc, magnesium, potassium', 'CHM-REACTORD', 'That is least reactive first'], ['magnesium, potassium, copper, zinc', 'CHM-REACTORD', 'Potassium is the most reactive of these']] },
    'KRS-3b': { k: 'pick', q: 'Which non-metal sits between magnesium and zinc in the reactivity series?', o: [['carbon', true], ['hydrogen', 'CHM-REACTORD', 'Hydrogen sits between iron and copper'], ['oxygen', 'CHM-REACTORD', 'Carbon and hydrogen are the reference points']] },

    'KRS-4a': { k: 'pick', q: 'Copper is added to dilute hydrochloric acid. What happens?', o: [['no reaction', true], ['it fizzes and makes hydrogen', 'CHM-REACTORD', 'Copper is below hydrogen'], ['it explodes', 'CHM-REACTORD', 'Copper is unreactive']] },
    'KRS-4b': { k: 'pick', q: 'Which metal reacts with cold water, fizzing and giving hydrogen?', o: [['sodium', true], ['iron', 'CHM-REACTORD', 'Iron barely reacts with water'], ['copper', 'CHM-REACTORD', 'Copper does not react with water']] },

    'KRS-5a': { k: 'text', q: 'Why is potassium more reactive than magnesium?', marks: 1,
      pts: [{ m: 'it loses its outer electron(s) more easily to form a positive ion', any: ['loses|lose|lost electron|electrons more easily', 'loses|lose electron|electrons easier', 'forms|form positive ion|ions more easily', 'more easily'], mis: 'CHM-GAINLOSE', not: [['gains|gain electron|electrons'], 'CHM-GAINLOSE', 'Metals lose electrons', 'always'] }],
      good: ['Potassium loses its outer electron more easily to form a positive ion.'],
      bad: [['Potassium gains electrons more easily.', 0]] },
    'KRS-5b': { k: 'pick', q: 'A metal high in the reactivity series', o: [['forms positive ions easily', true], ['forms negative ions easily', 'CHM-GAINLOSE', 'Metals form positive ions'], ['never forms ions', 'CHM-GAINLOSE', 'Reacting means forming ions']] },

    'KRS-6a': { k: 'pick', q: 'Magnesium is added to copper sulfate solution. What do you see?', o: [['the blue colour fades and a brown solid forms', true], ['no change', 'CHM-METDISP', 'Magnesium is more reactive than copper'], ['the solution turns blue', 'CHM-METDISP', 'Copper ions are taken out: the blue fades']] },
    'KRS-6b': { k: 'pick', q: 'Copper is added to magnesium sulfate solution. What happens?', o: [['no reaction', true], ['magnesium is displaced', 'CHM-METDISP', 'Copper is less reactive than magnesium'], ['copper sulfate forms', 'CHM-METDISP', 'Only a more reactive metal displaces']] },

    'KRS-7a': { k: 'pick', q: 'Metal X displaces zinc but not magnesium. Where is X?', o: [['between magnesium and zinc', true], ['above magnesium', 'CHM-METDISP', 'It could not displace magnesium'], ['below zinc', 'CHM-METDISP', 'It displaced zinc, so it is more reactive']] },
    'KRS-7b': { k: 'text', q: 'Three metals are added to dilute acid. Give two things you must keep the same for a fair test.', marks: 2,
      pts: [{ m: 'the mass or surface area of metal', any: ['mass|size|amount|surface metal', 'same mass|size|amount|surface', 'surface area'] }, { m: 'the concentration of acid', any: ['concentration|strength'] }, { m: 'the volume of acid', any: ['volume|amount acid'] }, { m: 'the temperature', any: ['temperature'] }],
      good: ['The mass of each metal and the concentration of the acid.', 'The volume of acid and the temperature.'],
      bad: [['The colour of the metal.', 0], ['The concentration of the acid.', 1]] },
  },
  MIS: {
    'CHM-OXRED': { t: 'Mixes up oxidation and reduction', check: 'KRS-2a',
      clash: 'CuO becomes Cu: the copper has lost its oxygen. Is losing oxygen oxidation?',
      teach: ['Oxidation: gain of oxygen', 'Reduction: loss of oxygen', 'Metal + oxygen → metal oxide: the metal is oxidised'],
      g: ['Iron oxide loses oxygen to become iron. Oxidised or reduced?', 'reduced', 'Loss of oxygen.', 'reduced|reduction'] },
    'CHM-REACTORD': { t: 'Gets the order of the reactivity series wrong', check: 'KRS-3a',
      clash: 'Copper is used for water pipes and potassium is kept under oil. Which is more reactive?',
      teach: ['K, Na, Li, Ca, Mg, C, Zn, Fe, H, Cu', 'Above hydrogen: react with acids to give hydrogen', 'Copper: no reaction with water or dilute acid'],
      g: ['Which is more reactive: zinc or iron?', 'zinc', 'Zn comes before Fe.', 'zinc'] },
    'CHM-METDISP': { t: 'Gets metal displacement the wrong way round', check: 'KRS-6b',
      clash: 'A metal can only take the place of a weaker one. Can copper push magnesium out of its compound?',
      teach: ['A more reactive metal displaces a less reactive one from its compound', 'Otherwise: no reaction', 'Displaces more others: more reactive'],
      g: ['Does zinc displace copper from copper sulfate?', 'yes', 'Zinc is more reactive.', 'yes'] },
  },
};
