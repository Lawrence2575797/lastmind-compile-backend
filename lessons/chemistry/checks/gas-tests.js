// Check: Tests for gases
module.exports = {
  lesson: 'gas-tests',
  plan: ['kgt.h2', 'kgt.o2', 'kgt.co2', 'kgt.cl2', 'kgt.where'],
  C: {
    'kgt.h2': { t: 'Hydrogen: burning splint, squeaky pop', main: 'KGT-1a', spare: 'KGT-1b', mis: 'CHM-GASTEST' },
    'kgt.o2': { t: 'Oxygen: glowing splint relights', main: 'KGT-2a', spare: 'KGT-2b', mis: 'CHM-GASTEST' },
    'kgt.co2': { t: 'Carbon dioxide: limewater turns milky', main: 'KGT-3a', spare: 'KGT-3b', mis: 'CHM-GASTEST' },
    'kgt.cl2': { t: 'Chlorine: damp litmus bleached', main: 'KGT-4a', spare: 'KGT-4b', mis: 'CHM-GASTEST' },
    'kgt.where': { t: 'Which reaction makes which gas', main: 'KGT-5a', spare: 'KGT-5b', mis: 'CHM-GASWHERE' },
  },
  Q: {
    'KGT-1a': { k: 'pick', q: 'Which test and result show hydrogen?', o: [['a burning splint gives a squeaky pop', true], ['a glowing splint relights', 'CHM-GASTEST', 'That is oxygen'], ['limewater turns milky', 'CHM-GASTEST', 'That is carbon dioxide']] },
    'KGT-1b': { k: 'pick', q: 'Why does hydrogen make a squeaky pop?', o: [['it burns rapidly with oxygen in the air', true], ['it puts the flame out', 'CHM-GASTEST', 'It burns'], ['it reacts with the wood', 'CHM-GASTEST', 'It reacts with oxygen: 2H₂ + O₂ → 2H₂O']] },

    'KGT-2a': { k: 'text', q: 'Describe the test for oxygen and its result.', marks: 2,
      pts: [{ m: 'put a glowing splint into the gas', any: ['glowing'], mis: 'CHM-GASTEST', not: [['burning|lit|lighted'], 'CHM-GASTEST', 'A burning splint is the hydrogen test', 'always'] },
        { m: 'it relights', any: ['relights|relight|reignites|flame|flames|lights'], mis: 'CHM-GASTEST' }],
      good: ['Put a glowing splint into the tube: it relights.'],
      bad: [['A lit splint gives a squeaky pop.', 0], ['Use a glowing splint.', 1]] },
    'KGT-2b': { k: 'pick', q: 'Why does a glowing splint relight in oxygen?', o: [['oxygen supports combustion', true], ['oxygen is flammable', 'CHM-GASTEST', 'Oxygen helps other things burn'], ['oxygen is hot', 'CHM-GASTEST', 'It supports combustion']] },

    'KGT-3a': { k: 'pick', q: 'A gas turns limewater milky. It is', o: [['carbon dioxide', true], ['oxygen', 'CHM-GASTEST', 'Oxygen relights a glowing splint'], ['chlorine', 'CHM-GASTEST', 'Chlorine bleaches litmus']] },
    'KGT-3b': { k: 'pick', q: 'Why does limewater go milky?', o: [['insoluble calcium carbonate forms', true], ['the limewater boils', 'CHM-GASTEST', 'A precipitate forms'], ['carbon dioxide is white', 'CHM-GASTEST', 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O']] },

    'KGT-4a': { k: 'pick', q: 'Which test and result show chlorine?', o: [['damp litmus paper is bleached white', true], ['dry litmus turns blue', 'CHM-GASTEST', 'It must be damp, and it bleaches'], ['limewater turns milky', 'CHM-GASTEST', 'That is carbon dioxide']] },
    'KGT-4b': { k: 'pick', q: 'Why must the litmus paper be damp for the chlorine test?', o: [['chlorine dissolves in the water to form a bleach', true], ['to stop it burning', 'CHM-GASTEST', 'Water dissolves the chlorine'], ['so it changes to red', 'CHM-GASTEST', 'It bleaches white']] },

    'KGT-5a': { k: 'pick', q: 'Zinc is added to dilute hydrochloric acid. Which test identifies the gas?', o: [['burning splint: squeaky pop', true], ['limewater: milky', 'CHM-GASWHERE', 'Metal + acid gives hydrogen'], ['glowing splint: relights', 'CHM-GASWHERE', 'Metal + acid gives hydrogen']] },
    'KGT-5b': { k: 'pick', q: 'Hydrogen peroxide decomposes with a catalyst. Which gas forms?', o: [['oxygen', true], ['hydrogen', 'CHM-GASWHERE', '2H₂O₂ → 2H₂O + O₂'], ['carbon dioxide', 'CHM-GASWHERE', 'No carbon']] },
  },
  MIS: {
    'CHM-GASWHERE': { t: 'Predicts the wrong gas from a reaction', check: 'KGT-5a',
      clash: 'There is no carbon in zinc or hydrochloric acid. Could carbon dioxide form?',
      teach: ['Metal + acid: hydrogen', 'Carbonate + acid: carbon dioxide', 'Hydrogen peroxide, or sulfate electrolysis: oxygen; chloride electrolysis: chlorine'],
      g: ['Calcium carbonate + acid: which gas?', 'carbon dioxide', 'Carbonate + acid.', 'carbon dioxide|co2|co₂'] },
  },
};
