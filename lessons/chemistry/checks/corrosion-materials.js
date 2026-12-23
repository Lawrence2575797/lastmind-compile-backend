// Check: Corrosion, alloys, ceramics, polymers and composites
module.exports = {
  lesson: 'corrosion-materials',
  plan: ['kru.rust', 'kru.expt', 'kru.barrier', 'kru.sacrifice', 'kru.alloys', 'kru.carat', 'kru.glass', 'kru.polymer', 'kru.composite'],
  C: {
    'kru.rust': { t: 'Rusting needs air and water', main: 'KRU-1a', spare: 'KRU-1b', mis: 'CHM-RUST' },
    'kru.expt': { t: 'The rusting experiment', main: 'KRU-2a', spare: 'KRU-2b', mis: 'CHM-RUST' },
    'kru.barrier': { t: 'Barrier methods', main: 'KRU-3a', spare: 'KRU-3b', mis: 'CHM-RUST' },
    'kru.sacrifice': { t: 'Sacrificial protection and galvanising', main: 'KRU-4a', spare: 'KRU-4b', mis: 'CHM-SACRIFICE' },
    'kru.alloys': { t: 'Bronze, brass, steels, aluminium alloys', main: 'KRU-5a', spare: 'KRU-5b', mis: 'CHM-ALLOY' },
    'kru.carat': { t: 'Gold purity in carats', main: 'KRU-6a', spare: 'KRU-6b', mis: 'CHM-CARAT' },
    'kru.glass': { t: 'Glass and clay ceramics', main: 'KRU-7a', spare: 'KRU-7b', mis: 'CHM-MATERIALS' },
    'kru.polymer': { t: 'Thermosoftening and thermosetting polymers', main: 'KRU-8a', spare: 'KRU-8b', mis: 'CHM-THERMOSET' },
    'kru.composite': { t: 'Composites: reinforcement in a matrix', main: 'KRU-9a', spare: 'KRU-9b', mis: 'CHM-MATERIALS' },
  },
  Q: {
    'KRU-1a': { k: 'pick', q: 'What does iron need in order to rust?', o: [['both oxygen and water', true], ['oxygen only', 'CHM-RUST', 'Water is needed too'], ['water only', 'CHM-RUST', 'Air is needed too']] },
    'KRU-1b': { k: 'pick', q: 'Why does rusting keep going once it has started?', o: [['rust flakes off, exposing fresh iron', true], ['rust is a catalyst', 'CHM-RUST', 'It flakes off'], ['rust attracts water', 'CHM-RUST', 'It flakes off and exposes iron']] },

    'KRU-2a': { k: 'pick', q: 'In the rusting experiment, why is the water boiled and covered with oil?', o: [['boiling removes dissolved air; the oil stops air dissolving back in', true], ['to make the nail rust faster', 'CHM-RUST', 'It removes air'], ['to remove the water', 'CHM-RUST', 'It removes air, not water']] },
    'KRU-2b': { k: 'pick', q: 'What does anhydrous calcium chloride do in the rusting experiment?', o: [['removes water vapour from the air', true], ['removes oxygen', 'CHM-RUST', 'It is a drying agent'], ['speeds up rusting', 'CHM-RUST', 'It removes water']] },

    'KRU-3a': { k: 'pick', q: 'How does painting stop iron rusting?', o: [['it keeps out air and water', true], ['it reacts instead of the iron', 'CHM-SACRIFICE', 'That is sacrificial protection'], ['it makes the iron more reactive', 'CHM-RUST', 'It is a barrier']] },
    'KRU-3b': { k: 'pick', q: 'Which is a barrier method?', o: [['electroplating with another metal', true], ['attaching magnesium blocks', 'CHM-SACRIFICE', 'That is sacrificial'], ['putting it in salt water', 'CHM-RUST', 'That speeds rusting']] },

    'KRU-4a': { k: 'text', q: 'Explain how blocks of zinc on a ship’s hull stop the iron rusting.', marks: 2,
      pts: [{ m: 'zinc is more reactive than iron', any: ['zinc more reactive', 'more reactive', 'iron less reactive'], mis: 'CHM-SACRIFICE' },
        { m: 'so zinc oxidises (loses electrons, corrodes) instead of the iron', any: ['instead', 'corrodes|oxidises|oxidised|reacts|loses electrons'], mis: 'CHM-SACRIFICE' }],
      good: ['Zinc is more reactive than iron, so it oxidises instead of the iron.'],
      bad: [['Zinc keeps out the water.', 0], ['Zinc is more reactive than iron.', 1]] },
    'KRU-4b': { k: 'pick', q: 'Why does galvanised iron not rust even when scratched?', o: [['the zinc still corrodes instead of the iron', true], ['the scratch fills with paint', 'CHM-SACRIFICE', 'Zinc gives sacrificial protection'], ['iron is more reactive than zinc', 'CHM-SACRIFICE', 'Zinc is more reactive']] },

    'KRU-5a': { k: 'pick', q: 'Brass is an alloy of', o: [['copper and zinc', true], ['copper and tin', 'CHM-ALLOY', 'That is bronze'], ['iron and carbon', 'CHM-ALLOY', 'That is steel']] },
    'KRU-5b': { k: 'pick', q: 'Why is stainless steel used for cutlery?', o: [['it is hard and resists corrosion', true], ['it is soft and easily shaped', 'CHM-ALLOY', 'That is low carbon steel'], ['it has a low density', 'CHM-ALLOY', 'That is aluminium alloys']] },

    'KRU-6a': { k: 'num', q: 'What percentage of a `9` carat gold ring is gold?', unit: '%', a: [37.5], w: { '9': ['CHM-CARAT', '24 carat is 100%: 9 ÷ 24'], '0.375': ['CHM-CARAT', 'Times 100 for a percentage'] } },
    'KRU-6b': { k: 'pick', q: 'Why is gold for jewellery alloyed with silver and copper?', o: [['to make it harder', true], ['to make it purer', 'CHM-CARAT', 'Alloying lowers purity'], ['to make it softer', 'CHM-ALLOY', 'Alloys are harder']] },

    'KRU-7a': { k: 'pick', q: 'Why is borosilicate glass used for ovenware?', o: [['it melts at a higher temperature than soda-lime glass', true], ['it is made from clay', 'CHM-MATERIALS', 'It is sand and boron trioxide'], ['it is a polymer', 'CHM-MATERIALS', 'It is a glass']] },
    'KRU-7b': { k: 'pick', q: 'How are clay ceramics such as bricks made?', o: [['wet clay is shaped and heated in a furnace', true], ['sand is melted with sodium carbonate', 'CHM-MATERIALS', 'That is glass'], ['monomers are joined', 'CHM-MATERIALS', 'That is a polymer']] },

    'KRU-8a': { k: 'pick', q: 'A plastic does not melt when heated. It is', o: [['thermosetting: its chains are cross-linked', true], ['thermosoftening: no cross-links', 'CHM-THERMOSET', 'Thermosoftening ones melt'], ['a metal', 'CHM-THERMOSET', 'It is a polymer with cross-links']] },
    'KRU-8b': { k: 'pick', q: 'LD and HD poly(ethene) are different because', o: [['they are made under different conditions', true], ['they use different monomers', 'CHM-THERMOSET', 'Same monomer, ethene'], ['one is a composite', 'CHM-MATERIALS', 'Different catalyst, temperature, pressure']] },

    'KRU-9a': { k: 'pick', q: 'What is a composite?', o: [['one material (reinforcement) embedded in another (matrix)', true], ['a mixture of two metals', 'CHM-ALLOY', 'That is an alloy'], ['a polymer with cross-links', 'CHM-THERMOSET', 'That is thermosetting']] },
    'KRU-9b': { k: 'pick', q: 'Which is a composite?', o: [['concrete', true], ['brass', 'CHM-ALLOY', 'Brass is an alloy'], ['poly(ethene)', 'CHM-THERMOSET', 'That is a polymer']] },
  },
  MIS: {
    'CHM-RUST': { t: 'Gets the conditions for rusting wrong', check: 'KRU-1a',
      clash: 'Iron in dry air stays shiny, and iron in boiled water under oil stays shiny too. What does rusting need?',
      teach: ['Rusting needs oxygen and water', 'Rust flakes off, exposing more iron', 'Barriers: paint, grease, plastic, plating'],
      g: ['Name a barrier method for preventing rust.', 'painting', 'Or greasing, plastic coating.', 'paint|grease|oil|plastic|plating|electroplat|coat'] },
    'CHM-SACRIFICE': { t: 'Misunderstands sacrificial protection', check: 'KRU-4b',
      clash: 'A scratch lets air and water reach the iron, yet it does not rust. What is corroding instead?',
      teach: ['Attach a more reactive metal (Mg, Zn)', 'It loses electrons more easily, so it corrodes instead', 'Galvanising: barrier and sacrificial'],
      g: ['Which metal could protect iron sacrificially?', 'magnesium', 'More reactive than iron.', 'magnesium|zinc'] },
    'CHM-CARAT': { t: 'Gets carat purity wrong', check: 'KRU-6a',
      clash: '24 carat is pure gold. What fraction of 24 is 12 carat?',
      teach: ['24 carat = 100% gold', 'Percentage = carats ÷ 24 × 100', 'Alloyed gold is harder'],
      g: ['Percentage gold in `18` carat?', '75', '18 ÷ 24 × 100.'] },
    'CHM-MATERIALS': { t: 'Mixes up glass, ceramics and composites', check: 'KRU-9a',
      clash: 'Fibreglass has glass fibres set in a resin. Is that one material, or one in another?',
      teach: ['Glass: soda-lime (sand, Na₂CO₃, limestone) or borosilicate', 'Clay ceramics: shaped wet clay heated in a furnace', 'Composites: reinforcement in a matrix'],
      g: ['In concrete, what is the reinforcement?', 'aggregate', 'In a cement matrix.', 'aggregate|stones|gravel'] },
    'CHM-THERMOSET': { t: 'Mixes up thermosoftening and thermosetting polymers', check: 'KRU-8a',
      clash: 'Cross-links tie the chains together. Could the chains slide apart when heated?',
      teach: ['Thermosoftening: no cross-links, melts', 'Thermosetting: cross-links, does not melt', 'Same monomer, different conditions: LD and HD poly(ethene)'],
      g: ['Does a thermosoftening polymer melt?', 'yes', 'No cross-links.', 'yes'] },
  },
};
