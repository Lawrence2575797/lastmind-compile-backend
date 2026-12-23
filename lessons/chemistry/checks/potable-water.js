// Check: Resources, potable water and waste water (RP8)
module.exports = {
  lesson: 'potable-water',
  plan: ['kpw.sustain', 'kpw.potable', 'kpw.uk', 'kpw.desal', 'kpw.sewage', 'kpw.solids', 'kpw.distil'],
  C: {
    'kpw.sustain': { t: 'Finite resources and sustainable development', main: 'KPW-1a', spare: 'KPW-1b', mis: 'CHM-SUSTAIN' },
    'kpw.potable': { t: 'Potable water: safe to drink, not pure', main: 'KPW-2a', spare: 'KPW-2b', mis: 'CHM-POTABLE' },
    'kpw.uk': { t: 'UK: source, filter, sterilise', main: 'KPW-3a', spare: 'KPW-3b', mis: 'CHM-POTABLE' },
    'kpw.desal': { t: 'Desalination needs a lot of energy', main: 'KPW-4a', spare: 'KPW-4b', mis: 'CHM-POTABLE' },
    'kpw.sewage': { t: 'Sewage treatment', main: 'KPW-5a', spare: 'KPW-5b', mis: 'CHM-SEWAGE' },
    'kpw.solids': { t: 'RP8: pH and mass of dissolved solids', main: 'KPW-6a', spare: 'KPW-6b', mis: 'CHM-POTABLE' },
    'kpw.distil': { t: 'RP8: distilling salty water', main: 'KPW-7a', spare: 'KPW-7b', mis: 'CHM-SEPMETH' },
  },
  Q: {
    'KPW-1a': { k: 'text', q: 'What is sustainable development?', marks: 1,
      pts: [{ m: 'meeting the needs of the present without compromising the ability of future generations to meet theirs', any: ['future generations', 'future', 'present|current needs|now'], mis: 'CHM-SUSTAIN' }],
      good: ['Meeting the needs of present generations without compromising the ability of future generations to meet their own needs.'],
      bad: [['Using as many resources as possible.', 0]] },
    'KPW-1b': { k: 'pick', q: 'Which is a finite resource?', o: [['crude oil', true], ['timber from managed forests', 'CHM-SUSTAIN', 'Trees can be regrown'], ['cotton', 'CHM-SUSTAIN', 'Crops are renewable']] },

    'KPW-2a': { k: 'pick', q: 'Is potable water pure?', o: [['no: it is safe to drink but contains dissolved substances', true], ['yes: it has nothing in it', 'CHM-POTABLE', 'It has dissolved salts'], ['yes: it boils at exactly `100` °C', 'CHM-PURE', 'Dissolved substances change that']] },
    'KPW-2b': { k: 'pick', q: 'Potable water must have', o: [['low levels of dissolved salts and microbes', true], ['no dissolved substances at all', 'CHM-POTABLE', 'That is pure water'], ['added sugar', 'CHM-POTABLE', 'It must be safe to drink']] },

    'KPW-3a': { k: 'text', q: 'Describe how potable water is produced from fresh water in the UK.', marks: 2,
      pts: [{ m: 'filter it through filter beds (sand and gravel) to remove solids', any: ['filter|filtered|filtering|filtration|filters', 'sand|gravel|mesh'], mis: 'CHM-POTABLE' },
        { m: 'sterilise it with chlorine, ozone or UV to kill microbes', any: ['sterilise|sterilize|sterilised|sterilised', 'chlorine|ozone|uv|ultraviolet'], mis: 'CHM-POTABLE' }],
      good: ['Pass it through filter beds to remove solids, then sterilise it with chlorine, ozone or UV light to kill microbes.'],
      bad: [['Distil it.', 0], ['Filter it.', 1]] },
    'KPW-3b': { k: 'pick', q: 'Why is chlorine added to drinking water?', o: [['to kill microbes', true], ['to remove solids', 'CHM-POTABLE', 'Filtering removes solids'], ['to remove salt', 'CHM-POTABLE', 'It sterilises']] },

    'KPW-4a': { k: 'pick', q: 'Why is desalination not used much in the UK?', o: [['it needs large amounts of energy, so it is expensive', true], ['it does not work', 'CHM-POTABLE', 'It works but is costly'], ['seawater is already potable', 'CHM-POTABLE', 'It is too salty']] },
    'KPW-4b': { k: 'pick', q: 'Which is a method of desalination?', o: [['reverse osmosis using membranes', true], ['chlorination', 'CHM-POTABLE', 'That kills microbes, not salt'], ['filtration through sand', 'CHM-POTABLE', 'Salt is dissolved: it passes through']] },

    'KPW-5a': { k: 'pick', q: 'In sewage treatment, what happens to the sludge?', o: [['it is broken down by anaerobic digestion', true], ['it is treated with air bubbled through', 'CHM-SEWAGE', 'That is the effluent'], ['it is drunk', 'CHM-SEWAGE', 'It is digested anaerobically']] },
    'KPW-5b': { k: 'pick', q: 'What is aerobic biological treatment used for?', o: [['breaking down organic matter in the effluent', true], ['treating the sludge', 'CHM-SEWAGE', 'Sludge is digested anaerobically'], ['removing grit', 'CHM-SEWAGE', 'Screening removes grit']] },

    'KPW-6a': { k: 'num', q: 'An empty basin is `41.20` g. After evaporating `25.0` cm³ of a water sample it is `41.29` g. Calculate the mass of dissolved solids.', unit: 'g', a: [0.09], tol: 0.001, w: { '82.49': ['CHM-POTABLE', 'Subtract: final − empty'] } },
    'KPW-6b': { k: 'pick', q: 'How is the pH of a water sample measured?', o: [['universal indicator paper or a pH meter', true], ['limewater', 'CHM-GASTEST', 'That tests for CO₂'], ['a thermometer', 'CHM-POTABLE', 'Use indicator or a pH meter']] },

    'KPW-7a': { k: 'pick', q: 'How can you show the distillate from salty water is pure water?', o: [['it boils at `100` °C and leaves no solid when evaporated', true], ['it looks clear', 'CHM-PURE', 'Salty water also looks clear'], ['it tastes of nothing', 'CHM-POTABLE', 'Never taste lab samples']] },
    'KPW-7b': { k: 'pick', q: 'Why are anti-bumping granules added to the flask?', o: [['for smooth boiling', true], ['to remove the salt', 'CHM-SEPMETH', 'Distillation does that'], ['to cool the steam', 'CHM-SEPMETH', 'The condenser cools it']] },
  },
  MIS: {
    'CHM-SUSTAIN': { t: 'Misunderstands finite resources or sustainable development', check: 'KPW-1b',
      clash: 'Trees can be replanted; oil takes millions of years. Which runs out?',
      teach: ['Finite: will run out (oil, ores)', 'Renewable: can be replaced (timber, crops)', 'Sustainable: meet present needs without harming future generations'],
      g: ['Is coal finite or renewable?', 'finite', 'It took millions of years to form.', 'finite'] },
    'CHM-POTABLE': { t: 'Thinks potable water is pure, or mixes up filter and sterilise', check: 'KPW-2a',
      clash: 'Tap water leaves white marks on a kettle. Could it have nothing dissolved in it?',
      teach: ['Potable: safe to drink, not pure', 'Filter: removes solids; sterilise: kills microbes', 'Desalination: distillation or reverse osmosis, lots of energy'],
      g: ['What does sterilising water do?', 'kills microbes', 'Chlorine, ozone or UV.', 'microbes|bacteria|kill|germs'] },
    'CHM-SEWAGE': { t: 'Gets the stages of sewage treatment wrong', check: 'KPW-5a',
      clash: 'Sludge settles at the bottom in a sealed tank. Is there air there?',
      teach: ['Screening and grit removal', 'Sedimentation: sludge and effluent', 'Sludge: anaerobic digestion; effluent: aerobic treatment'],
      g: ['What gas does anaerobic digestion of sludge make?', 'biogas', 'Mainly methane.', 'biogas|methane'] },
  },
};
