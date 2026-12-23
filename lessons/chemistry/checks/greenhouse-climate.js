// Check: Greenhouse gases and climate change
module.exports = {
  lesson: 'greenhouse-climate',
  plan: ['kgh.gases', 'kgh.mechanism', 'kgh.co2', 'kgh.methane', 'kgh.uncertain', 'kgh.effects', 'kgh.footprint', 'kgh.reduce'],
  C: {
    'kgh.gases': { t: 'Greenhouse gases: water vapour, CO₂, methane', main: 'KGH-1a', spare: 'KGH-1b', mis: 'CHM-GREENHOUSE' },
    'kgh.mechanism': { t: 'Absorb and re-emit infrared from the Earth', main: 'KGH-2a', spare: 'KGH-2b', mis: 'CHM-GREENHOUSE' },
    'kgh.co2': { t: 'CO₂ from fossil fuels and deforestation', main: 'KGH-3a', spare: 'KGH-3b', mis: 'CHM-GHSOURCE' },
    'kgh.methane': { t: 'Methane from cattle, rice and landfill', main: 'KGH-4a', spare: 'KGH-4b', mis: 'CHM-GHSOURCE' },
    'kgh.uncertain': { t: 'Peer review and uncertainty in models', main: 'KGH-5a', spare: 'KGH-5b', mis: 'CHM-GREENHOUSE' },
    'kgh.effects': { t: 'Effects of climate change', main: 'KGH-6a', spare: 'KGH-6b', mis: 'CHM-GREENHOUSE' },
    'kgh.footprint': { t: 'Carbon footprint over the full life cycle', main: 'KGH-7a', spare: 'KGH-7b', mis: 'CHM-FOOTPRINT' },
    'kgh.reduce': { t: 'Reducing a carbon footprint, and the problems', main: 'KGH-8a', spare: 'KGH-8b', mis: 'CHM-FOOTPRINT' },
  },
  Q: {
    'KGH-1a': { k: 'pick', q: 'Which is a greenhouse gas?', o: [['methane', true], ['nitrogen', 'CHM-GREENHOUSE', 'Nitrogen does not absorb infrared'], ['oxygen', 'CHM-GREENHOUSE', 'Water vapour, CO₂ and methane are greenhouse gases']] },
    'KGH-1b': { k: 'pick', q: 'Without greenhouse gases, the Earth would be', o: [['too cold for most life', true], ['much hotter', 'CHM-GREENHOUSE', 'They keep the Earth warm'], ['the same', 'CHM-GREENHOUSE', 'About −18 °C without them']] },

    'KGH-2a': { k: 'text', q: 'Explain how greenhouse gases keep the Earth warm.', marks: 3,
      pts: [{ m: 'short-wavelength radiation from the Sun passes through and warms the surface', any: ['short wavelength|wave', 'sun|sunlight', 'passes through|absorbed surface', 'surface warms|absorbs'] },
        { m: 'the Earth emits longer-wavelength infrared', any: ['infrared|ir', 'long|longer wavelength'], mis: 'CHM-GREENHOUSE' },
        { m: 'greenhouse gases absorb it and re-emit some back, so less escapes to space', any: ['absorb|absorbs|absorbed|trap|traps', 're-emit|reemit|emit back|radiate back', 'less escapes|escape'], mis: 'CHM-GREENHOUSE', not: [['ozone', 'hole'], 'CHM-GREENHOUSE', 'The ozone layer is a different issue', 'always'] }],
      good: ['Short-wavelength radiation from the Sun passes through and warms the surface, which emits longer-wavelength infrared. Greenhouse gases absorb this and re-emit some back towards the Earth, so less escapes to space.'],
      bad: [['They make a hole in the ozone layer.', 0], ['The Earth gives out infrared radiation.', 1]] },
    'KGH-2b': { k: 'pick', q: 'Greenhouse gases mainly absorb', o: [['infrared emitted by the Earth', true], ['visible light from the Sun', 'CHM-GREENHOUSE', 'Short wavelengths pass through'], ['ultraviolet in the ozone layer', 'CHM-GREENHOUSE', 'That is a different issue']] },

    'KGH-3a': { k: 'pick', q: 'Which human activity increases carbon dioxide in the atmosphere?', o: [['burning fossil fuels', true], ['rice farming', 'CHM-GHSOURCE', 'That releases methane'], ['planting trees', 'CHM-GHSOURCE', 'That removes CO₂']] },
    'KGH-3b': { k: 'text', q: 'Explain two ways deforestation increases carbon dioxide in the atmosphere.', marks: 2,
      pts: [{ m: 'fewer trees to remove CO₂ by photosynthesis', any: ['photosynthesis', 'fewer|less trees', 'absorb|remove|take'], mis: 'CHM-GHSOURCE' },
        { m: 'burning the wood releases CO₂', any: ['burn|burning|burnt|burned', 'combustion'], mis: 'CHM-GHSOURCE' }],
      good: ['Fewer trees take in carbon dioxide for photosynthesis, and burning the wood releases carbon dioxide.'],
      bad: [['Trees give out carbon dioxide.', 0], ['Fewer trees photosynthesise.', 1]] },

    'KGH-4a': { k: 'pick', q: 'Which activity releases methane?', o: [['cattle farming', true], ['nuclear power', 'CHM-GHSOURCE', 'No methane'], ['wind turbines', 'CHM-GHSOURCE', 'No methane']] },
    'KGH-4b': { k: 'pick', q: 'Waste in landfill sites releases methane because', o: [['it decomposes', true], ['it is burned', 'CHM-GHSOURCE', 'Burning gives CO₂'], ['it is recycled', 'CHM-GHSOURCE', 'Decomposition gives methane']] },

    'KGH-5a': { k: 'pick', q: 'Why is there uncertainty about future climate change?', o: [['climate is complex, so models are simplified', true], ['no scientists have studied it', 'CHM-GREENHOUSE', 'It is widely studied'], ['greenhouse gases have no effect', 'CHM-GREENHOUSE', 'Models are simplified']] },
    'KGH-5b': { k: 'pick', q: 'What is peer review?', o: [['scientists checking each other’s work before it is published', true], ['a newspaper report', 'CHM-GREENHOUSE', 'Media reports can be selective'], ['a vote by the public', 'CHM-GREENHOUSE', 'Other scientists check it']] },

    'KGH-6a': { k: 'pick', q: 'Why does global warming make sea levels rise?', o: [['ice melts and water expands as it warms', true], ['more rain falls on the sea', 'CHM-GREENHOUSE', 'Melting ice and expansion'], ['the sea floor sinks', 'CHM-GREENHOUSE', 'Melting ice and expansion']] },
    'KGH-6b': { k: 'pick', q: 'Which is an effect of climate change?', o: [['more frequent and severe storms', true], ['a bigger ozone hole', 'CHM-GREENHOUSE', 'A different issue'], ['more oxygen in the air', 'CHM-GREENHOUSE', 'Storms, sea level, rainfall, food']] },

    'KGH-7a': { k: 'pick', q: 'What is a carbon footprint?', o: [['the total greenhouse gases emitted over the full life cycle of a product, service or event', true], ['the CO₂ released when a product is used only', 'CHM-FOOTPRINT', 'It is the whole life cycle'], ['the carbon in a product', 'CHM-FOOTPRINT', 'It is the emissions']] },
    'KGH-7b': { k: 'pick', q: 'A carbon neutral fuel is one where', o: [['the plants take in as much CO₂ as is released when it burns', true], ['no CO₂ is released at all', 'CHM-FOOTPRINT', 'CO₂ is released but balanced'], ['it contains no carbon', 'CHM-FOOTPRINT', 'It balances CO₂ in and out']] },

    'KGH-8a': { k: 'pick', q: 'How does carbon capture and storage reduce emissions?', o: [['CO₂ from power stations is stored underground', true], ['it turns CO₂ into oxygen', 'CHM-FOOTPRINT', 'The CO₂ is stored'], ['it stops burning fossil fuels', 'CHM-FOOTPRINT', 'It captures the CO₂ they make']] },
    'KGH-8b': { k: 'pick', q: 'Which is a problem with reducing carbon footprints?', o: [['economic costs and countries not willing to act', true], ['there are no ways to do it', 'CHM-FOOTPRINT', 'There are many ways'], ['trees release too much oxygen', 'CHM-FOOTPRINT', 'Cost, disagreement, lifestyle']] },
  },
  MIS: {
    'CHM-GREENHOUSE': { t: 'Gets the greenhouse effect wrong or mixes it with the ozone layer', check: 'KGH-2b',
      clash: 'Sunlight gets through the air to warm the ground. If the gases blocked it, would the ground warm?',
      teach: ['Short-wavelength sunlight passes through and warms the surface', 'The surface emits longer-wavelength infrared', 'Greenhouse gases absorb and re-emit it: less escapes'],
      g: ['What radiation does the Earth’s surface emit?', 'infrared', 'Longer wavelength.', 'infrared|ir'] },
    'CHM-GHSOURCE': { t: 'Gets the sources of CO₂ and methane mixed up', check: 'KGH-4a',
      clash: 'Cows digest grass with microbes that give off gas. Is that carbon dioxide or methane?',
      teach: ['CO₂: burning fossil fuels, deforestation', 'Methane: cattle, rice paddies, landfill', 'Both are greenhouse gases'],
      g: ['Name a source of methane.', 'landfill', 'Or cattle, rice fields.', 'landfill|cattle|cows|rice|farming|waste'] },
    'CHM-FOOTPRINT': { t: 'Misunderstands carbon footprints or how to cut them', check: 'KGH-7a',
      clash: 'A phone’s emissions include mining, making, shipping, using and disposing. Do they all count?',
      teach: ['Footprint: all greenhouse gases over the full life cycle', 'Cut it: alternative energy, conservation, carbon capture, taxes, offsetting', 'Problems: cost, disagreement, information, lifestyle, politics'],
      g: ['Name one way to reduce a carbon footprint.', 'renewable energy', 'Or insulation, carbon capture, planting trees.', 'renewable|wind|solar|nuclear|insulation|capture|tax|offset|trees|conservation|neutral'] },
  },
};
