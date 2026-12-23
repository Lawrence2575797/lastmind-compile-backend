// Check: Low-grade ores, life cycle assessment and recycling
module.exports = {
  lesson: 'lca-recycling',
  plan: ['klr.lowgrade', 'klr.phyto', 'klr.bio', 'klr.process', 'klr.lca', 'klr.limits', 'klr.recycle'],
  C: {
    'klr.lowgrade': { t: 'Why low-grade ores need new methods', main: 'KLR-1a', spare: 'KLR-1b', mis: 'CHM-PHYTOBIO' },
    'klr.phyto': { t: 'Phytomining: plants, then ash', main: 'KLR-2a', spare: 'KLR-2b', mis: 'CHM-PHYTOBIO' },
    'klr.bio': { t: 'Bioleaching: bacteria make leachate', main: 'KLR-3a', spare: 'KLR-3b', mis: 'CHM-PHYTOBIO' },
    'klr.process': { t: 'Getting copper: scrap iron or electrolysis', main: 'KLR-4a', spare: 'KLR-4b', mis: 'CHM-METDISP' },
    'klr.lca': { t: 'The four stages of an LCA', main: 'KLR-5a', spare: 'KLR-5b', mis: 'CHM-LCA' },
    'klr.limits': { t: 'LCAs need value judgements', main: 'KLR-6a', spare: 'KLR-6b', mis: 'CHM-LCA' },
    'klr.recycle': { t: 'Reduce, reuse, recycle', main: 'KLR-7a', spare: 'KLR-7b', mis: 'CHM-RECYCLE' },
  },
  Q: {
    'KLR-1a': { k: 'pick', q: 'Why are phytomining and bioleaching used for copper?', o: [['high-grade ores are running out, and low-grade ores would be costly to mine and smelt', true], ['they are faster than smelting', 'CHM-PHYTOBIO', 'Both are slow'], ['copper is very reactive', 'CHM-PHYTOBIO', 'It is about low-grade ores']] },
    'KLR-1b': { k: 'pick', q: 'What is an advantage of phytomining and bioleaching?', o: [['they avoid digging and disposing of large amounts of rock', true], ['they are very fast', 'CHM-PHYTOBIO', 'They are slow'], ['they produce pure copper directly', 'CHM-PHYTOBIO', 'The compounds still need processing']] },

    'KLR-2a': { k: 'text', q: 'Describe how phytomining is used to obtain copper compounds.', marks: 2,
      pts: [{ m: 'plants are grown on low-grade ore and absorb metal compounds', any: ['plants|plant', 'grow|grown', 'absorb|absorbs|take'], mis: 'CHM-PHYTOBIO', not: [['bacteria'], 'CHM-PHYTOBIO', 'Bacteria are used in bioleaching', 'always'] },
        { m: 'the plants are harvested and burned; the ash contains the metal compounds', any: ['burn|burned|burnt|burning', 'ash'], mis: 'CHM-PHYTOBIO', not: [['bacteria'], 'CHM-PHYTOBIO', 'Bacteria are used in bioleaching', 'always'] }],
      good: ['Plants are grown on low-grade ore and absorb copper compounds; they are harvested and burned, and the ash contains the copper compounds.'],
      bad: [['Bacteria produce a leachate.', 0], ['Plants absorb copper compounds.', 1]] },
    'KLR-2b': { k: 'pick', q: 'In phytomining, the metal compounds end up in', o: [['the ash of the burned plants', true], ['a leachate solution', 'CHM-PHYTOBIO', 'That is bioleaching'], ['the roots left in the soil', 'CHM-PHYTOBIO', 'The plants are harvested and burned']] },

    'KLR-3a': { k: 'pick', q: 'Bioleaching uses', o: [['bacteria to produce leachate solutions containing metal compounds', true], ['plants to absorb metals', 'CHM-PHYTOBIO', 'That is phytomining'], ['heat to melt the ore', 'CHM-PHYTOBIO', 'It uses bacteria']] },
    'KLR-3b': { k: 'pick', q: 'What is the product of bioleaching?', o: [['a leachate solution', true], ['ash', 'CHM-PHYTOBIO', 'Ash is from phytomining'], ['pure copper metal', 'CHM-PHYTOBIO', 'A solution of compounds']] },

    'KLR-4a': { k: 'pick', q: 'Scrap iron is added to copper sulfate solution. Why does copper form?', o: [['iron is more reactive, so it displaces copper', true], ['copper is more reactive', 'CHM-METDISP', 'Iron is above copper'], ['iron is a catalyst', 'CHM-METDISP', 'Iron is used up: Fe + CuSO₄ → FeSO₄ + Cu']] },
    'KLR-4b': { k: 'pick', q: 'Copper can also be obtained from the solution by', o: [['electrolysis', true], ['heating with carbon dioxide', 'CHM-EXTRACT', 'Electrolysis deposits copper at the cathode'], ['filtering', 'CHM-SEPMETH', 'The copper is dissolved as ions']] },

    'KLR-5a': { k: 'pick', q: 'Which is a stage of a life cycle assessment?', o: [['disposal at the end of its useful life', true], ['advertising the product', 'CHM-LCA', 'Raw materials, manufacture, use, disposal'], ['setting the price', 'CHM-LCA', 'It is about environmental impact']] },
    'KLR-5b': { k: 'pick', q: 'A paper bag uses more energy and water to make than a plastic bag. Which LCA stage is this?', o: [['manufacture', true], ['disposal', 'CHM-LCA', 'Making it is manufacture'], ['use', 'CHM-LCA', 'Making it is manufacture']] },

    'KLR-6a': { k: 'pick', q: 'Why is an LCA not completely objective?', o: [['giving numbers to pollution effects needs value judgements', true], ['energy cannot be measured', 'CHM-LCA', 'Energy can be measured'], ['all LCAs are the same', 'CHM-LCA', 'Value judgements differ']] },
    'KLR-6b': { k: 'pick', q: 'How might an LCA be misused in advertising?', o: [['a selective or shortened LCA can support a claim', true], ['LCAs cannot be published', 'CHM-LCA', 'They can be selective'], ['it always shows the worst stages', 'CHM-LCA', 'It may leave stages out']] },

    'KLR-7a': { k: 'text', q: 'Give two reasons why recycling metals is better than extracting them from ores.', marks: 2,
      pts: [{ m: 'uses much less energy', any: ['energy'], mis: 'CHM-RECYCLE' },
        { m: 'conserves limited ores / less mining and less waste', any: ['ore|ores|resources|resource', 'mining|quarrying', 'waste|landfill'], mis: 'CHM-RECYCLE' }],
      good: ['It uses much less energy, and it saves the limited ores and reduces mining and waste.'],
      bad: [['Recycled metal is stronger.', 0], ['It uses less energy.', 1]] },
    'KLR-7b': { k: 'pick', q: 'Glass bottles can be recycled by', o: [['crushing and melting them to make new glass', true], ['burning them', 'CHM-RECYCLE', 'Glass does not burn'], ['dissolving them in water', 'CHM-RECYCLE', 'They are crushed and melted']] },
  },
  MIS: {
    'CHM-PHYTOBIO': { t: 'Mixes up phytomining and bioleaching', check: 'KLR-2b',
      clash: '“Phyto” means plant. What do you get when you burn plants?',
      teach: ['Phytomining: plants absorb metal compounds; burned to ash', 'Bioleaching: bacteria make a leachate solution', 'Both slow, but avoid moving lots of rock'],
      g: ['Which method uses bacteria?', 'bioleaching', 'Bio- leachate.', 'bioleaching'] },
    'CHM-LCA': { t: 'Gets the stages or limits of an LCA wrong', check: 'KLR-6a',
      clash: 'How bad is a tonne of CO₂ compared with a tonne of plastic waste? Is there one right number?',
      teach: ['Stages: raw materials, manufacture, use, disposal', 'Water, resources, energy, waste, pollution', 'Value judgements; can be selective'],
      g: ['Name the first stage of an LCA.', 'extracting raw materials', 'Then manufacture, use, disposal.', 'raw|extract'] },
    'CHM-RECYCLE': { t: 'Misses why recycling helps', check: 'KLR-7a',
      clash: 'Melting scrap aluminium is far easier than electrolysing its ore. What does that save?',
      teach: ['Reduce, reuse, recycle', 'Saves limited resources and energy', 'Less mining, quarrying and landfill'],
      g: ['What is the main saving from recycling aluminium?', 'energy', 'No electrolysis needed.', 'energy|electricity'] },
  },
};
