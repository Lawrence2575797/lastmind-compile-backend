// Check: Making soluble salts (RP1)
module.exports = {
  lesson: 'making-salts',
  plan: ['kms2.idea', 'kms2.excess', 'kms2.warm', 'kms2.filter', 'kms2.crystal', 'kms2.method', 'kms2.safety'],
  C: {
    'kms2.idea': { t: 'Acid + an insoluble base, then filter and crystallise', main: 'KSA-1a', spare: 'KSA-1b', mis: 'CHM-SALTPREP' },
    'kms2.excess': { t: 'Why the solid is added in excess', main: 'KSA-2a', spare: 'KSA-2b', mis: 'CHM-SALTPREP' },
    'kms2.warm': { t: 'Warming the acid', main: 'KSA-3a', spare: 'KSA-3b', mis: 'CHM-SALTPREP' },
    'kms2.filter': { t: 'Filtering off the excess', main: 'KSA-4a', spare: 'KSA-4b', mis: 'CHM-SALTPREP' },
    'kms2.crystal': { t: 'Crystallising, not boiling dry', main: 'KSA-5a', spare: 'KSA-5b', mis: 'CHM-SEPMETH' },
    'kms2.method': { t: 'The whole method in order', main: 'KSA-6a', spare: 'KSA-6b', mis: 'CHM-SALTPREP' },
    'kms2.safety': { t: 'Hazards and safety', main: 'KSA-7a', spare: 'KSA-7b', mis: 'CHM-SALTPREP' },
  },
  Q: {
    'KSA-1a': { k: 'pick', q: 'To make copper sulfate crystals, which reactants do you use?', o: [['copper(II) oxide and sulfuric acid', true], ['copper and hydrochloric acid', 'CHM-REACTORD', 'Copper does not react with dilute acid, and that would give a chloride'], ['copper oxide and nitric acid', 'CHM-SALTNAME', 'Nitric acid makes nitrates']] },
    'KSA-1b': { k: 'pick', q: 'Which solid could be used to make zinc chloride with hydrochloric acid?', o: [['zinc carbonate', true], ['zinc sulfate', 'CHM-SALTPREP', 'That is already a salt'], ['sodium carbonate', 'CHM-SALTNAME', 'That gives sodium chloride']] },

    'KSA-2a': { k: 'text', q: 'Why is the copper oxide added in excess?', marks: 1,
      pts: [{ m: 'so that all the acid reacts (none left in the product)', any: ['all acid reacts|reacted|used|neutralised', 'no acid left|remaining', 'acid used up', 'all acid'], mis: 'CHM-SALTPREP' }],
      good: ['So that all of the acid reacts and none is left in the salt solution.'],
      bad: [['To make it go faster.', 0]] },
    'KSA-2b': { k: 'pick', q: 'How do you know the copper oxide is in excess?', o: [['black solid stays at the bottom and will not dissolve', true], ['the solution turns colourless', 'CHM-SALTPREP', 'It turns blue as copper sulfate forms'], ['it starts to fizz', 'CHM-ACIDPROD', 'Oxides do not give a gas']] },

    'KSA-3a': { k: 'pick', q: 'Why is the acid warmed in a water bath?', o: [['to make the reaction faster', true], ['to evaporate the acid', 'CHM-SALTPREP', 'It is warmed gently, not boiled'], ['to make more salt in total', 'CHM-SALTPREP', 'Warming only speeds it up']] },
    'KSA-3b': { k: 'pick', q: 'Why use a water bath rather than heating the acid directly over a flame?', o: [['so the acid does not boil and spit', true], ['so the acid becomes stronger', 'CHM-SALTPREP', 'It is about safe, gentle heating'], ['because a flame would make hydrogen', 'CHM-SALTPREP', 'It is about not boiling']] },

    'KSA-4a': { k: 'pick', q: 'Why is the mixture filtered?', o: [['to remove the excess, insoluble copper oxide', true], ['to remove the copper sulfate', 'CHM-SALTPREP', 'The salt is dissolved: it passes through'], ['to remove the water', 'CHM-SEPMETH', 'Water passes through filter paper']] },
    'KSA-4b': { k: 'pick', q: 'After filtering, the blue liquid in the flask is the', o: [['filtrate', true], ['residue', 'CHM-SEPMETH', 'The residue stays on the paper'], ['distillate', 'CHM-SEPMETH', 'Nothing was distilled']] },

    'KSA-5a': { k: 'text', q: 'Why is the copper sulfate solution not heated until all the water has gone?', marks: 1,
      pts: [{ m: 'slow cooling gives bigger, purer crystals (and heating dry can decompose the salt or remove its water of crystallisation)', any: ['bigger|larger|purer crystals', 'decompose|decomposes', 'break down', 'water crystallisation', 'spit|spits'], mis: 'CHM-SEPMETH' }],
      good: ['Leaving it to cool slowly gives larger, purer crystals.', 'Heating to dryness could decompose the salt.'],
      bad: [['It takes too long.', 0]] },
    'KSA-5b': { k: 'pick', q: 'How are the crystals dried at the end?', o: [['patted dry between filter papers', true], ['boiled in the evaporating basin', 'CHM-SEPMETH', 'That could decompose them'], ['washed with acid', 'CHM-SALTPREP', 'That would add acid back']] },

    'KSA-6a': { k: 'text', q: 'Describe how to make pure, dry crystals of copper sulfate from copper(II) oxide and dilute sulfuric acid.', marks: 4,
      pts: [{ m: 'warm the acid and add copper oxide until some is left over (excess)', any: ['excess', 'until no more dissolves', 'left over', 'undissolved'] },
        { m: 'filter off the excess copper oxide', any: ['filter|filtration'] },
        { m: 'heat the filtrate to evaporate some water', any: ['evaporate|evaporating|evaporated', 'heat filtrate', 'evaporating basin', 'half water'] },
        { m: 'leave to cool and crystallise, then dry the crystals', any: ['cool|crystallise|crystallize|crystals', 'dry|pat'] }],
      good: ['Warm the acid and add copper oxide until it is in excess, filter off the excess, heat the filtrate to evaporate some water, then leave it to cool and crystallise and pat the crystals dry.'],
      bad: [['Mix them and filter.', 1], ['Add excess copper oxide, filter, then evaporate some water.', 3]] },
    'KSA-6b': { k: 'pick', q: 'Which is the right order?', o: [['react with excess → filter → evaporate some water → crystallise → dry', true], ['filter → react → crystallise → evaporate', 'CHM-SALTPREP', 'React first; you filter off the excess'], ['react → evaporate to dryness → filter', 'CHM-SALTPREP', 'Filter before evaporating, and do not boil dry']] },

    'KSA-7a': { k: 'pick', q: 'What is the main hazard from dilute sulfuric acid, and the control?', o: [['irritant to eyes and skin: wear eye protection', true], ['flammable: keep away from flames', 'CHM-SALTPREP', 'Dilute sulfuric acid does not burn'], ['toxic gas: use a fume cupboard', 'CHM-SALTPREP', 'It gives off no gas here']] },
    'KSA-7b': { k: 'pick', q: 'Why should you let the evaporating basin cool before touching it?', o: [['hot apparatus can burn you', true], ['the salt is radioactive', 'CHM-SALTPREP', 'It is about heat'], ['the crystals will dissolve', 'CHM-SALTPREP', 'It is about burns']] },
  },
  MIS: {
    'CHM-SALTPREP': { t: 'Gets the soluble salt method wrong or out of order', check: 'KSA-4a',
      clash: 'Copper sulfate is soluble and copper oxide is not. Which one is left on the filter paper?',
      teach: ['React the acid with excess insoluble solid so all the acid is used', 'Filter off the excess solid', 'Evaporate some water, cool to crystallise, dry'],
      g: ['What is removed by filtering when making a salt?', 'the excess solid', 'The unreacted, insoluble base.', 'excess|oxide|carbonate|unreacted|solid'] },
  },
};
