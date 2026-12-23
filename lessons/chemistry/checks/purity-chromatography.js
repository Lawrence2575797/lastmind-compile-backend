// Check: Purity, formulations and chromatography (RP6)
module.exports = {
  lesson: 'purity-chromatography',
  plan: ['kpc.pure', 'kpc.mp', 'kpc.form', 'kpc.phases', 'kpc.spots', 'kpc.rf', 'kpc.method'],
  C: {
    'kpc.pure': { t: 'Pure in chemistry: one element or compound', main: 'KPC-1a', spare: 'KPC-1b', mis: 'CHM-PURE' },
    'kpc.mp': { t: 'Pure substances melt at a fixed point', main: 'KPC-2a', spare: 'KPC-2b', mis: 'CHM-PURE' },
    'kpc.form': { t: 'Formulations: measured, useful mixtures', main: 'KPC-3a', spare: 'KPC-3b', mis: 'CHM-FORMULATION' },
    'kpc.phases': { t: 'Stationary and mobile phases', main: 'KPC-4a', spare: 'KPC-4b', mis: 'CHM-CHROMA' },
    'kpc.spots': { t: 'One spot: pure; several: mixture', main: 'KPC-5a', spare: 'KPC-5b', mis: 'CHM-CHROMA' },
    'kpc.rf': { t: 'Rf = substance distance ÷ solvent distance', main: 'KPC-6a', spare: 'KPC-6b', mis: 'CHM-RF' },
    'kpc.method': { t: 'Required practical 6: pencil, level, lid', main: 'KPC-7a', spare: 'KPC-7b', mis: 'CHM-CHROMA' },
  },
  Q: {
    'KPC-1a': { k: 'pick', q: 'In chemistry, a pure substance is', o: [['a single element or a single compound', true], ['something with nothing added, like pure orange juice', 'CHM-PURE', 'Orange juice is a mixture'], ['anything natural', 'CHM-PURE', 'Pure means one substance only']] },
    'KPC-1b': { k: 'pick', q: 'Which is pure in the chemical sense?', o: [['distilled water', true], ['sea water', 'CHM-PURE', 'It has salts dissolved'], ['air', 'CHM-PURE', 'Air is a mixture of gases']] },

    'KPC-2a': { k: 'pick', q: 'A solid melts over the range `118`–`124` °C. The pure substance melts at `128` °C. The sample is', o: [['impure', true], ['pure', 'CHM-PURE', 'Pure substances melt at a fixed point'], ['a compound that has decomposed', 'CHM-PURE', 'Impurities lower and spread the melting point']] },
    'KPC-2b': { k: 'pick', q: 'Adding salt to water makes its boiling point', o: [['higher', true], ['lower', 'CHM-PURE', 'Impurities raise the boiling point'], ['unchanged', 'CHM-PURE', 'Impurities change it']] },

    'KPC-3a': { k: 'text', q: 'What is a formulation?', marks: 2,
      pts: [{ m: 'a mixture designed as a useful product', any: ['mixture', 'useful|designed|purpose'], mis: 'CHM-FORMULATION' },
        { m: 'with each component in a measured quantity', any: ['measured|specific|exact|set|fixed amount|amounts|quantity|quantities|proportions', 'amounts|quantities|proportions'], mis: 'CHM-FORMULATION' }],
      good: ['A mixture designed as a useful product, with each component in a measured quantity.'],
      bad: [['A pure compound.', 0], ['A useful mixture.', 1]] },
    'KPC-3b': { k: 'pick', q: 'Which is a formulation?', o: [['paint', true], ['sodium chloride', 'CHM-FORMULATION', 'That is a single compound'], ['copper', 'CHM-FORMULATION', 'That is an element']] },

    'KPC-4a': { k: 'pick', q: 'In paper chromatography, the stationary phase is', o: [['the paper', true], ['the solvent', 'CHM-CHROMA', 'The solvent moves: mobile phase'], ['the ink', 'CHM-CHROMA', 'The ink is being separated']] },
    'KPC-4b': { k: 'pick', q: 'Why does one dye travel further up the paper than another?', o: [['it is more soluble in the solvent (less attracted to the paper)', true], ['it is heavier', 'CHM-CHROMA', 'It is about solubility and attraction'], ['it was put on first', 'CHM-CHROMA', 'It is about how it shares between the phases']] },

    'KPC-5a': { k: 'pick', q: 'An ink gives three spots. What does this show?', o: [['it is a mixture of at least three substances', true], ['it is pure', 'CHM-CHROMA', 'A pure substance gives one spot'], ['it contains exactly three elements', 'CHM-CHROMA', 'The spots are substances, not elements']] },
    'KPC-5b': { k: 'pick', q: 'A spot stays on the start line. The substance', o: [['is insoluble in that solvent', true], ['is very soluble in the solvent', 'CHM-CHROMA', 'It did not move'], ['is a pure element', 'CHM-CHROMA', 'It did not dissolve']] },

    'KPC-6a': { k: 'num', q: 'The solvent moves `8.0` cm and a spot moves `2.4` cm. Calculate the Rf value.', a: [0.3], w: { '3.33': ['CHM-RF', 'Substance distance ÷ solvent distance'], '3.3': ['CHM-RF', 'Substance distance ÷ solvent distance'], '5.6': ['CHM-RF', 'Divide, do not subtract'] } },
    'KPC-6b': { k: 'pick', q: 'Which could be a correct Rf value?', o: [['`0.62`', true], ['`1.6`', 'CHM-RF', 'The spot cannot pass the solvent front'], ['`6.2` cm', 'CHM-RF', 'Rf has no units and is below 1']] },

    'KPC-7a': { k: 'pick', q: 'Why is the start line drawn in pencil?', o: [['graphite is insoluble, so it will not run', true], ['pencil is easier to see', 'CHM-CHROMA', 'Ink would dissolve and run'], ['pencil is waterproof ink', 'CHM-CHROMA', 'Graphite does not dissolve']] },
    'KPC-7b': { k: 'pick', q: 'Why must the solvent be below the start line?', o: [['otherwise the samples dissolve into the solvent in the beaker', true], ['so the paper stays dry', 'CHM-CHROMA', 'The solvent must soak up the paper'], ['so it evaporates faster', 'CHM-CHROMA', 'It stops the samples washing off']] },
  },
  MIS: {
    'CHM-PURE': { t: 'Uses the everyday meaning of pure, or misreads melting points', check: 'KPC-2a',
      clash: 'Orange juice has water, sugar and acids in it. Can it be one single substance?',
      teach: ['Pure: one element or compound only', 'Pure: sharp, fixed melting and boiling point', 'Impurities lower the melting point and widen it; raise the boiling point'],
      g: ['Is “pure” milk pure in chemistry?', 'no', 'It is a mixture.', 'no'] },
    'CHM-FORMULATION': { t: 'Thinks a formulation is any mixture or a pure compound', check: 'KPC-3b',
      clash: 'Paint has pigment, binder and solvent, each in a set amount for a job. Is that an accident?',
      teach: ['Formulation: a mixture designed as a useful product', 'Each component in a measured quantity', 'Paints, medicines, fuels, alloys, foods'],
      g: ['Name one formulation.', 'paint', 'Or medicine, fuel, alloy...', 'paint|medicine|fuel|alloy|fertiliser|food|cleaning|detergent|shampoo'] },
    'CHM-CHROMA': { t: 'Misreads chromatography', check: 'KPC-5a',
      clash: 'Each substance travels its own distance. If one sample leaves three spots, how many substances were in it?',
      teach: ['Stationary: paper; mobile: solvent', 'More soluble in solvent: travels further', 'One spot: pure; more: mixture'],
      g: ['How many spots does a pure substance give?', '1', 'One substance, one spot.', '1|one'] },
    'CHM-RF': { t: 'Divides the wrong way round for Rf', check: 'KPC-6b',
      clash: 'The spot can never travel further than the solvent. So can Rf be more than 1?',
      teach: ['Rf = distance moved by substance ÷ distance moved by solvent', 'Always less than 1; no units', 'Measure from the start line to the centre of the spot'],
      g: ['Solvent `10` cm, spot `4` cm. Rf?', '0.4', '4 ÷ 10.'] },
  },
};
