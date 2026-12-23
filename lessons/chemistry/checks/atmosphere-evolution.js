// Check: The Earth's atmosphere and how it evolved
module.exports = {
  lesson: 'atmosphere-evolution',
  plan: ['kav.today', 'kav.early', 'kav.oceans', 'kav.co2', 'kav.rocks', 'kav.o2', 'kav.evidence'],
  C: {
    'kav.today': { t: 'Today: about 80% nitrogen, 20% oxygen', main: 'KAV-1a', spare: 'KAV-1b', mis: 'CHM-ATMOS' },
    'kav.early': { t: 'Early atmosphere: volcanoes, mainly CO₂', main: 'KAV-2a', spare: 'KAV-2b', mis: 'CHM-ATMOS' },
    'kav.oceans': { t: 'Oceans from condensing water vapour', main: 'KAV-3a', spare: 'KAV-3b', mis: 'CHM-ATMOS' },
    'kav.co2': { t: 'How carbon dioxide decreased', main: 'KAV-4a', spare: 'KAV-4b', mis: 'CHM-CO2FALL' },
    'kav.rocks': { t: 'Carbon locked in rocks and fossil fuels', main: 'KAV-5a', spare: 'KAV-5b', mis: 'CHM-CO2FALL' },
    'kav.o2': { t: 'Oxygen from photosynthesis by algae and plants', main: 'KAV-6a', spare: 'KAV-6b', mis: 'CHM-O2RISE' },
    'kav.evidence': { t: 'Limited evidence: theories change', main: 'KAV-7a', spare: 'KAV-7b', mis: 'CHM-ATMOS' },
  },
  Q: {
    'KAV-1a': { k: 'pick', q: 'What are the approximate proportions of nitrogen and oxygen in the air today?', o: [['`80`% nitrogen, `20`% oxygen', true], ['`20`% nitrogen, `80`% oxygen', 'CHM-ATMOS', 'Nitrogen is the main gas'], ['`50`% each', 'CHM-ATMOS', 'About four-fifths nitrogen']] },
    'KAV-1b': { k: 'pick', q: 'Which noble gas makes up most of the noble gases in air?', o: [['argon', true], ['helium', 'CHM-ATMOS', 'Argon is about 1% of air'], ['neon', 'CHM-ATMOS', 'Mostly argon']] },

    'KAV-2a': { k: 'pick', q: 'In one theory, the early atmosphere was mainly', o: [['carbon dioxide, from volcanoes', true], ['oxygen, from plants', 'CHM-O2RISE', 'There was little or no oxygen at first'], ['nitrogen, as today', 'CHM-ATMOS', 'Mainly carbon dioxide']] },
    'KAV-2b': { k: 'pick', q: 'Which planets have atmospheres like the early Earth’s today?', o: [['Mars and Venus', true], ['Jupiter and Saturn', 'CHM-ATMOS', 'Those are gas giants'], ['none', 'CHM-ATMOS', 'Mars and Venus are mostly CO₂']] },

    'KAV-3a': { k: 'pick', q: 'How did the oceans form?', o: [['water vapour condensed as the Earth cooled', true], ['ice melted from comets only', 'CHM-ATMOS', 'Volcanic water vapour condensed'], ['plants made water', 'CHM-ATMOS', 'It condensed as the Earth cooled']] },
    'KAV-3b': { k: 'pick', q: 'Which gas came out of volcanoes and later condensed?', o: [['water vapour', true], ['oxygen', 'CHM-O2RISE', 'Oxygen came from photosynthesis'], ['argon', 'CHM-ATMOS', 'Water vapour condensed to oceans']] },

    'KAV-4a': { k: 'text', q: 'Describe three ways the amount of carbon dioxide in the early atmosphere decreased.', marks: 3,
      pts: [{ m: 'it dissolved in the oceans (forming carbonates that precipitated)', any: ['dissolved|dissolve|dissolving oceans|water|sea', 'oceans|seas', 'carbonates|carbonate|precipitate|precipitated'], mis: 'CHM-CO2FALL' },
        { m: 'algae and plants used it in photosynthesis', any: ['photosynthesis|photosynthesise|photosynthesised', 'algae|plants'], mis: 'CHM-CO2FALL' },
        { m: 'it was locked into sedimentary rocks and fossil fuels', any: ['sedimentary|limestone|rocks|rock', 'fossil|coal|oil|fuels'], mis: 'CHM-CO2FALL' }],
      good: ['It dissolved in the oceans and formed carbonates, algae and plants used it in photosynthesis, and it was locked into sedimentary rocks and fossil fuels.'],
      bad: [['Animals breathed it in.', 0], ['It dissolved in the oceans.', 1]] },
    'KAV-4b': { k: 'pick', q: 'Carbon dioxide dissolved in the oceans and formed', o: [['carbonates that precipitated as sediments', true], ['oxygen', 'CHM-O2RISE', 'Oxygen came from photosynthesis'], ['nitrogen', 'CHM-CO2FALL', 'It formed carbonates']] },

    'KAV-5a': { k: 'pick', q: 'Limestone formed from', o: [['the shells and skeletons of marine organisms', true], ['plants buried in swamps', 'CHM-CO2FALL', 'That made coal'], ['plankton buried in mud', 'CHM-CO2FALL', 'That made crude oil and gas']] },
    'KAV-5b': { k: 'pick', q: 'Coal formed from', o: [['deposits of plants', true], ['plankton in mud', 'CHM-CO2FALL', 'That made crude oil'], ['volcanic lava', 'CHM-CO2FALL', 'It came from plants']] },

    'KAV-6a': { k: 'pick', q: 'Where did the oxygen in the atmosphere come from?', o: [['photosynthesis by algae and plants', true], ['volcanoes', 'CHM-O2RISE', 'Volcanoes gave little or no oxygen'], ['the oceans splitting water', 'CHM-O2RISE', 'Algae made it by photosynthesis']] },
    'KAV-6b': { k: 'pick', q: 'Why did nitrogen build up in the atmosphere?', o: [['it is unreactive, so little removed it', true], ['plants make it', 'CHM-ATMOS', 'Plants make oxygen'], ['it dissolves in the oceans', 'CHM-ATMOS', 'It is unreactive and stayed']] },

    'KAV-7a': { k: 'pick', q: 'Why are there different theories about the early atmosphere?', o: [['evidence is limited because it was billions of years ago', true], ['scientists cannot agree on what air is', 'CHM-ATMOS', 'The timescale is so long'], ['the atmosphere has never changed', 'CHM-ATMOS', 'It has changed a lot']] },
    'KAV-7b': { k: 'pick', q: 'About how old is the Earth?', o: [['`4.6` billion years', true], ['`200` million years', 'CHM-ATMOS', 'That is how long the air has been about the same'], ['`6000` years', 'CHM-ATMOS', 'About 4.6 billion']] },
  },
  MIS: {
    'CHM-ATMOS': { t: 'Gets the make-up or history of the atmosphere wrong', check: 'KAV-1a',
      clash: 'Each breath is mostly a gas you do not use. Is that oxygen or nitrogen?',
      teach: ['Today: ~80% nitrogen, ~20% oxygen, small amounts of others', 'Early: volcanoes, mainly CO₂, little oxygen', 'Water vapour condensed into oceans'],
      g: ['Main gas in the early atmosphere?', 'carbon dioxide', 'From volcanoes.', 'carbon dioxide|co2|co₂'] },
    'CHM-CO2FALL': { t: 'Gives only one way, or wrong ways, that CO₂ fell', check: 'KAV-4b',
      clash: 'Shells are made of calcium carbonate. Where did the carbon in them come from?',
      teach: ['Dissolved in oceans → carbonates → sediments', 'Photosynthesis by algae and plants', 'Locked in limestone (shells), coal (plants), oil and gas (plankton)'],
      g: ['Name the rock made from marine shells.', 'limestone', 'Calcium carbonate.', 'limestone'] },
    'CHM-O2RISE': { t: 'Thinks oxygen came from volcanoes or was always there', check: 'KAV-6a',
      clash: 'Volcanoes give out CO₂, water and nitrogen. Which living things give out oxygen?',
      teach: ['Algae began photosynthesis ~2.7 billion years ago', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', 'Oxygen rose slowly until animals could evolve'],
      g: ['Process that produced oxygen?', 'photosynthesis', 'By algae, then plants.', 'photosynthesis'] },
  },
};
