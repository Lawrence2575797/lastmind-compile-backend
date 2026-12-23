// Check: pH, neutralisation, and strong and weak acids
module.exports = {
  lesson: 'ph-strong-weak',
  plan: ['kph.ions', 'kph.scale', 'kph.neutral', 'kph.strong', 'kph.weak', 'kph.conc', 'kph.factor'],
  C: {
    'kph.ions': { t: 'Acids make H⁺ ions; alkalis make OH⁻ ions', main: 'KPH-1a', spare: 'KPH-1b', mis: 'CHM-ACIDION' },
    'kph.scale': { t: 'The pH scale and indicators', main: 'KPH-2a', spare: 'KPH-2b', mis: 'CHM-PHSCALE' },
    'kph.neutral': { t: 'Neutralisation: H⁺ + OH⁻ → H₂O', main: 'KPH-3a', spare: 'KPH-3b', mis: 'CHM-ACIDION' },
    'kph.strong': { t: 'Strong acids are completely ionised', main: 'KPH-4a', spare: 'KPH-4b', mis: 'CHM-STRONGCONC' },
    'kph.weak': { t: 'Weak acids are partially ionised', main: 'KPH-5a', spare: 'KPH-5b', mis: 'CHM-STRONGCONC' },
    'kph.conc': { t: 'Strength is not concentration', main: 'KPH-6a', spare: 'KPH-6b', mis: 'CHM-STRONGCONC' },
    'kph.factor': { t: 'One pH unit is a factor of 10 in H⁺', main: 'KPH-7a', spare: 'KPH-7b', mis: 'CHM-PHFACTOR' },
  },
  Q: {
    'KPH-1a': { k: 'pick', q: 'Which ions do all acids produce in water?', o: [['H⁺', true], ['OH⁻', 'CHM-ACIDION', 'Alkalis produce OH⁻'], ['Cl⁻', 'CHM-ACIDION', 'Only hydrochloric acid gives Cl⁻']] },
    'KPH-1b': { k: 'pick', q: 'An alkali is', o: [['a soluble base, which produces OH⁻ ions in water', true], ['any acid with a high pH', 'CHM-ACIDION', 'Alkalis are not acids'], ['a substance that produces H⁺ ions', 'CHM-ACIDION', 'That is an acid']] },

    'KPH-2a': { k: 'pick', q: 'A solution has pH `11`. It is', o: [['alkaline', true], ['acidic', 'CHM-PHSCALE', 'Below 7 is acidic'], ['neutral', 'CHM-PHSCALE', 'Neutral is 7']] },
    'KPH-2b': { k: 'pick', q: 'Why is a pH probe better than universal indicator?', o: [['it gives a more precise pH value', true], ['it changes colour more', 'CHM-PHSCALE', 'It gives a reading, not a colour'], ['it makes the solution neutral', 'CHM-PHSCALE', 'It only measures']] },

    'KPH-3a': { k: 'pick', q: 'Which ionic equation shows neutralisation?', o: [['H⁺ + OH⁻ → H₂O', true], ['Na⁺ + Cl⁻ → NaCl', 'CHM-ACIDION', 'Those ions stay in solution as the salt'], ['H⁺ + Cl⁻ → HCl', 'CHM-ACIDION', 'Neutralisation makes water']] },
    'KPH-3b': { k: 'pick', q: 'Exactly enough alkali is added to an acid. The pH of the solution is', o: [['`7`', true], ['`0`', 'CHM-PHSCALE', 'Neutralised means neutral'], ['`14`', 'CHM-PHSCALE', 'Only excess alkali makes it alkaline']] },

    'KPH-4a': { k: 'text', q: 'What is a strong acid?', marks: 1,
      pts: [{ m: 'an acid that is completely ionised in water', any: ['completely|fully|totally|all ionised|ionized|ionises|dissociated|dissociates', 'all molecules ions|split'], mis: 'CHM-STRONGCONC', not: [['concentrated', 'lots of acid'], 'CHM-STRONGCONC', 'Strong means fully ionised, not concentrated', 'always'] }],
      good: ['An acid that is completely ionised in aqueous solution.'],
      bad: [['A very concentrated acid.', 0]] },
    'KPH-4b': { k: 'pick', q: 'Which is a strong acid?', o: [['nitric acid', true], ['ethanoic acid', 'CHM-STRONGCONC', 'Ethanoic acid is weak: vinegar'], ['citric acid', 'CHM-STRONGCONC', 'Citric acid is weak']] },

    'KPH-5a': { k: 'pick', q: 'In a solution of a weak acid,', o: [['only some of the molecules are ionised', true], ['all the molecules are ionised', 'CHM-STRONGCONC', 'That is a strong acid'], ['there is very little acid', 'CHM-STRONGCONC', 'That is a dilute acid']] },
    'KPH-5b': { k: 'pick', q: 'Hydrochloric acid and ethanoic acid have the same concentration. Which reacts faster with magnesium?', o: [['hydrochloric acid: it has more H⁺ ions', true], ['ethanoic acid: it is weaker', 'CHM-STRONGCONC', 'A weak acid has fewer H⁺ ions'], ['they are the same', 'CHM-STRONGCONC', 'Same concentration, but different H⁺']] },

    'KPH-6a': { k: 'text', q: 'Explain the difference between a dilute acid and a weak acid.', marks: 2,
      pts: [{ m: 'dilute means a small amount of acid in a given volume (low concentration)', any: ['dilute little|small|less amount|acid', 'dilute low|concentration', 'concentration'], mis: 'CHM-STRONGCONC' },
        { m: 'weak means only partially ionised', any: ['weak partially|partly|not fully|some ionised|ionized|ionises|dissociated', 'partially|partly ionised|ionized', 'not fully|completely'], mis: 'CHM-STRONGCONC' }],
      good: ['A dilute acid has a small amount of acid in a given volume, but a weak acid is only partially ionised.'],
      bad: [['They are the same thing.', 0], ['A weak acid is only partially ionised.', 1]] },
    'KPH-6b': { k: 'pick', q: 'A concentrated weak acid and a dilute strong acid', o: [['can have similar pH values', true], ['always have the same pH as water', 'CHM-STRONGCONC', 'Both are acidic'], ['cannot both be acids', 'CHM-STRONGCONC', 'Strength and concentration are separate']] },

    'KPH-7a': { k: 'num', q: 'How many times greater is the H⁺ concentration at pH `2` than at pH `4`?', a: [100], w: { '2': ['CHM-PHFACTOR', 'Each pH unit is a factor of 10'], '20': ['CHM-PHFACTOR', 'Two steps: 10 × 10'] } },
    'KPH-7b': { k: 'pick', q: 'A strong acid at pH `1` is diluted by a factor of `10`. Its pH becomes', o: [['`2`', true], ['`10`', 'CHM-PHFACTOR', 'A factor of 10 changes pH by 1'], ['`0`', 'CHM-PHFACTOR', 'Diluting raises pH']] },
  },
  MIS: {
    'CHM-ACIDION': { t: 'Mixes up the ions in acids, alkalis and neutralisation', check: 'KPH-1a',
      clash: 'Hydrochloric, sulfuric and nitric acids all taste sour and turn indicator red. Which ion do they all share?',
      teach: ['Acids: H⁺ ions in water', 'Alkalis: OH⁻ ions in water', 'Neutralisation: H⁺ + OH⁻ → H₂O'],
      g: ['Which ion do alkalis produce in water?', 'OH⁻', 'Hydroxide ions.', 'oh|hydroxide'] },
    'CHM-PHSCALE': { t: 'Reads the pH scale the wrong way', check: 'KPH-2a',
      clash: 'Lemon juice is about pH 2, and oven cleaner about pH 13. Which end is acid?',
      teach: ['Below 7: acidic; 7: neutral; above 7: alkaline', 'Lower pH: more acidic', 'Universal indicator colours, or a pH probe'],
      g: ['Is pH `3` acidic or alkaline?', 'acidic', 'Below 7.', 'acid|acidic'] },
    'CHM-STRONGCONC': { t: 'Mixes up strong with concentrated', check: 'KPH-4b',
      clash: 'Squash can be strong or weak to drink; chemists use “concentrated” for that. What does “strong” mean for an acid?',
      teach: ['Strong: completely ionised; weak: partially ionised', 'Concentrated or dilute: how much acid per volume', 'Same concentration: strong acid has more H⁺, lower pH'],
      g: ['Ethanoic acid is only partly ionised. Strong or weak?', 'weak', 'Partly ionised.', 'weak'] },
    'CHM-PHFACTOR': { t: 'Treats pH as a simple scale instead of factors of 10', check: 'KPH-7a',
      clash: 'Going from pH 4 to pH 3 makes the H⁺ concentration 10 times bigger. What does going to pH 2 do?',
      teach: ['Down 1 pH unit: H⁺ concentration × 10', 'Down 2 units: × 100', 'Dilute a strong acid × 10: pH up 1'],
      g: ['How many times more H⁺ at pH `3` than pH `6`?', '1000', '10 × 10 × 10.'] },
  },
};
