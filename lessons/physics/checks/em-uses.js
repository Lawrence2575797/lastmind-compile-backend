// Check: Uses and hazards of electromagnetic waves
module.exports = {
  lesson: 'em-uses',
  plan: ['peu.radio', 'peu.micro', 'peu.ir', 'peu.fibre', 'peu.uv', 'peu.xray', 'peu.hazard', 'peu.safety'],
  C: {
    'peu.radio': { t: 'Radio waves for broadcasting', main: 'PEU-1a', spare: 'PEU-1b', mis: 'PH-EMUSE' },
    'peu.micro': { t: 'Microwaves: satellites and cooking', main: 'PEU-2a', spare: 'PEU-2b', mis: 'PH-EMUSE' },
    'peu.ir': { t: 'Infrared: heaters and cameras', main: 'PEU-3a', spare: 'PEU-3b', mis: 'PH-EMUSE' },
    'peu.fibre': { t: 'Visible light in optical fibres', main: 'PEU-4a', spare: 'PEU-4b', mis: 'PH-EMUSE' },
    'peu.uv': { t: 'Ultraviolet and fluorescence', main: 'PEU-5a', spare: 'PEU-5b', mis: 'PH-EMUSE' },
    'peu.xray': { t: 'X-rays and gamma in medicine', main: 'PEU-6a', spare: 'PEU-6b', mis: 'PH-EMUSE' },
    'peu.hazard': { t: 'Hazards of EM waves', main: 'PEU-7a', spare: 'PEU-7b', mis: 'PH-EMORDER' },
    'peu.safety': { t: 'Risk, dose and protection', main: 'PEU-8a', spare: 'PEU-8b', mis: 'PH-DOSE' },
  },
  Q: {
    'PEU-1a': { k: 'pick', q: 'Radio waves are used for broadcasting because', o: [['their long wavelengths bend round hills and reflect off the atmosphere', true], ['they are ionising', 'PH-EMUSE', 'Radio waves are not ionising'], ['they are absorbed by water', 'PH-EMUSE', 'That is why microwaves cook food']] },
    'PEU-1b': { k: 'pick', q: 'Which use goes with radio waves?', o: [['television and radio', true], ['sterilising equipment', 'PH-EMUSE', 'That uses gamma rays'], ['detecting forged bank notes', 'PH-EMUSE', 'That uses ultraviolet']] },

    'PEU-2a': { k: 'text', q: 'Explain why microwaves can cook food.', marks: 2,
      pts: [{ m: 'some wavelengths are absorbed by water molecules in the food', any: ['absorbed|absorb water', 'water molecules', 'water'], mis: 'PH-EMUSE' },
        { m: 'they penetrate a few cm, heating the food inside', any: ['penetrate|penetrates|pass into|inside', 'few cm|centimetres', 'heat|heats|heating inside'], mis: 'PH-EMUSE' }],
      good: ['They are absorbed by water molecules in the food, and they penetrate a few centimetres, heating the food inside.'],
      bad: [['They are hot.', 0], ['Water absorbs them.', 1]] },
    'PEU-2b': { k: 'pick', q: 'Microwaves are used to communicate with satellites because they', o: [['pass through the atmosphere', true], ['reflect off the atmosphere', 'PH-EMUSE', 'That is long radio waves'], ['are visible', 'PH-EMUSE', 'Microwaves are invisible']] },

    'PEU-3a': { k: 'pick', q: 'Infrared cameras work because', o: [['warm objects emit infrared', true], ['infrared is ionising', 'PH-EMUSE', 'Infrared is not ionising'], ['infrared passes through walls', 'PH-EMUSE', 'They detect the infrared emitted by warm surfaces']] },
    'PEU-3b': { k: 'pick', q: 'A grill cooks with infrared. How does the inside of the food get hot?', o: [['infrared heats the surface; conduction carries energy inwards', true], ['infrared penetrates to the centre', 'PH-EMUSE', 'That is how microwaves work'], ['infrared is absorbed by water deep inside', 'PH-EMUSE', 'Infrared is absorbed at the surface']] },

    'PEU-4a': { k: 'text', q: 'Why is visible light used in optical fibres for communication?', marks: 2,
      pts: [{ m: 'it reflects along the inside of the fibre (little energy lost)', any: ['reflect|reflects|reflected inside|along|walls|sides', 'reflect|reflects|reflected', 'little energy lost'], mis: 'PH-EMUSE' },
        { m: 'it travels fast and carries a lot of data', any: ['fast|quickly|quick', 'lot|lots|large data|information', 'data|information'], mis: 'PH-EMUSE' }],
      good: ['Light reflects along the inside of the fibre with little energy lost, and it travels fast and carries a lot of data.'],
      bad: [['It is bright.', 0], ['It reflects along the fibre.', 1]] },
    'PEU-4b': { k: 'pick', q: 'Optical fibres carry signals using', o: [['visible light (or infrared)', true], ['radio waves', 'PH-EMUSE', 'Fibres carry light'], ['gamma rays', 'PH-EMUSE', 'Gamma would pass straight out']] },

    'PEU-5a': { k: 'pick', q: 'Ultraviolet is used to detect forged bank notes because', o: [['special inks absorb ultraviolet and glow with visible light', true], ['ultraviolet passes through paper', 'PH-EMUSE', 'It makes security marks fluoresce'], ['ultraviolet is reflected by fake notes only', 'PH-EMUSE', 'Real notes have inks that fluoresce']] },
    'PEU-5b': { k: 'pick', q: 'Which is a use of ultraviolet?', o: [['energy-efficient lamps', true], ['cooking food', 'PH-EMUSE', 'That uses microwaves or infrared'], ['medical imaging of bones', 'PH-EMUSE', 'That uses X-rays']] },

    'PEU-6a': { k: 'text', q: 'Why can X-rays be used to see broken bones?', marks: 2,
      pts: [{ m: 'X-rays pass through soft tissue', any: ['pass|passes|through soft tissue|flesh|skin|muscle', 'soft tissue|flesh'], mis: 'PH-EMUSE' },
        { m: 'but are absorbed by bone', any: ['absorbed|stopped|blocked bone|bones', 'bone|bones absorb'], mis: 'PH-EMUSE' }],
      good: ['X-rays pass through soft tissue but are absorbed by bone, so the bones show up.'],
      bad: [['They light up the bones.', 0], ['They are absorbed by bone.', 1]] },
    'PEU-6b': { k: 'pick', q: 'Gamma rays are used to sterilise surgical instruments because they', o: [['penetrate packaging and kill microbes', true], ['heat the instruments', 'PH-EMUSE', 'They kill microbes by ionising'], ['make the instruments glow', 'PH-EMUSE', 'They kill microbes']] },

    'PEU-7a': { k: 'pick', q: 'Too much infrared radiation can cause', o: [['skin burns', true], ['skin cancer from ionisation', 'PH-EMORDER', 'Infrared is not ionising'], ['mutations in DNA', 'PH-EMORDER', 'Infrared is not ionising']] },
    'PEU-7b': { k: 'text', q: 'Why are X-rays and gamma rays more hazardous than visible light?', marks: 2,
      pts: [{ m: 'they are ionising', any: ['ionising|ionizing|ionise|ionize'], mis: 'PH-EMORDER' },
        { m: 'they can damage DNA, causing mutations and cancer (or kill cells)', any: ['dna', 'mutation|mutations', 'cancer', 'kill cells'], mis: 'PH-INOUT' }],
      good: ['They are ionising, so they can damage DNA in cells, causing mutations and cancer.'],
      bad: [['They are brighter.', 0], ['They are ionising.', 1]] },

    'PEU-8a': { k: 'num', q: 'A chest X-ray gives `0.1` mSv. A year’s background dose is `2.4` mSv. What percentage of a year’s background is the X-ray, to the nearest whole number?', unit: '%', a: [4], tol: 0.2, w: { '24': ['PH-DOSE', 'Divide 0.1 by 2.4, then × 100'], '0.04': ['PH-DOSE', 'Multiply by 100 for a percentage'] } },
    'PEU-8b': { k: 'pick', q: 'A radiographer stands behind a lead screen because', o: [['they take many X-rays a day, and lead absorbs X-rays', true], ['X-rays are harmless to patients', 'PH-DOSE', 'The patient accepts a small risk for the benefit'], ['the screen makes the image clearer', 'PH-DOSE', 'It is to reduce their dose']] },
  },
  MIS: {
    'PH-EMUSE': { t: 'Gives a use without the reason the wave suits it', check: 'PEU-3b',
      clash: 'Why can’t an X-ray machine use radio waves instead?',
      teach: ['Radio: TV and radio (bend round hills). Microwave: satellites, cooking (absorbed by water)', 'Infrared: heaters, cameras. Visible: optical fibres', 'Ultraviolet: lamps, forged notes (fluorescence). X-ray: imaging (absorbed by bone). Gamma: sterilising, radiotherapy'],
      g: ['Which EM wave is used in optical fibres?', 'visible light', 'Reflected along the fibre.', 'light|visible|infrared'] },
  },
};
