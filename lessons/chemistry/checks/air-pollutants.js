// Check: Atmospheric pollutants from fuels
module.exports = {
  lesson: 'air-pollutants',
  plan: ['kap.products', 'kap.incomplete', 'kap.co', 'kap.soot', 'kap.so2', 'kap.nox', 'kap.acid', 'kap.reduce'],
  C: {
    'kap.products': { t: 'What burning fuels releases', main: 'KAP-1a', spare: 'KAP-1b', mis: 'CHM-POLLUTANT' },
    'kap.incomplete': { t: 'Incomplete combustion gives CO and soot', main: 'KAP-2a', spare: 'KAP-2b', mis: 'CHM-COMBUST' },
    'kap.co': { t: 'Carbon monoxide: toxic, colourless, odourless', main: 'KAP-3a', spare: 'KAP-3b', mis: 'CHM-POLLUTANT' },
    'kap.soot': { t: 'Particulates: global dimming and lungs', main: 'KAP-4a', spare: 'KAP-4b', mis: 'CHM-POLLUTANT' },
    'kap.so2': { t: 'Sulfur dioxide from sulfur in fuels', main: 'KAP-5a', spare: 'KAP-5b', mis: 'CHM-NOXSOURCE' },
    'kap.nox': { t: 'Nitrogen oxides from air at high temperature', main: 'KAP-6a', spare: 'KAP-6b', mis: 'CHM-NOXSOURCE' },
    'kap.acid': { t: 'Acid rain and breathing problems', main: 'KAP-7a', spare: 'KAP-7b', mis: 'CHM-POLLUTANT' },
    'kap.reduce': { t: 'Reducing pollutants', main: 'KAP-8a', spare: 'KAP-8b', mis: 'CHM-POLLUTANT' },
  },
  Q: {
    'KAP-1a': { k: 'pick', q: 'Which pollutant comes from sulfur impurities in a fuel?', o: [['sulfur dioxide', true], ['carbon monoxide', 'CHM-POLLUTANT', 'That comes from incomplete combustion'], ['nitrogen oxides', 'CHM-NOXSOURCE', 'Those come from nitrogen in the air']] },
    'KAP-1b': { k: 'pick', q: 'Which elements do most fuels contain?', o: [['carbon and/or hydrogen, sometimes some sulfur', true], ['nitrogen and oxygen', 'CHM-NOXSOURCE', 'Those are in the air'], ['only carbon', 'CHM-POLLUTANT', 'Hydrocarbons have hydrogen too']] },

    'KAP-2a': { k: 'pick', q: 'Methane burns in too little oxygen. Which products may form?', o: [['carbon monoxide, soot and water', true], ['only carbon dioxide and water', 'CHM-COMBUST', 'That needs plenty of oxygen'], ['hydrogen and carbon dioxide', 'CHM-COMBUST', 'Hydrogen is oxidised to water']] },
    'KAP-2b': { k: 'pick', q: 'Which equation shows incomplete combustion?', o: [['2CH₄ + 3O₂ → 2CO + 4H₂O', true], ['CH₄ + 2O₂ → CO₂ + 2H₂O', 'CHM-COMBUST', 'That is complete combustion'], ['S + O₂ → SO₂', 'CHM-POLLUTANT', 'That is sulfur burning']] },

    'KAP-3a': { k: 'text', q: 'Why is carbon monoxide dangerous?', marks: 2,
      pts: [{ m: 'it is toxic: it binds to haemoglobin so the blood carries less oxygen', any: ['haemoglobin|hemoglobin', 'less oxygen', 'toxic|poisonous', 'carry oxygen'], mis: 'CHM-POLLUTANT' },
        { m: 'it is colourless and odourless, so hard to detect', any: ['colourless|odourless', 'no colour|smell', 'cannot see|smell', 'detect|detected'], mis: 'CHM-POLLUTANT' }],
      good: ['It is toxic because it binds to haemoglobin so less oxygen is carried, and it is colourless and odourless so it cannot be detected.'],
      bad: [['It causes acid rain.', 0], ['It is toxic.', 1]] },
    'KAP-3b': { k: 'pick', q: 'Why are carbon monoxide detectors fitted near gas boilers?', o: [['faulty boilers can make CO, which cannot be seen or smelled', true], ['boilers make sulfur dioxide', 'CHM-POLLUTANT', 'Incomplete combustion gives CO'], ['CO is flammable', 'CHM-POLLUTANT', 'It is toxic and undetectable']] },

    'KAP-4a': { k: 'pick', q: 'What are two effects of soot and particulates?', o: [['global dimming and lung damage', true], ['acid rain and global dimming', 'CHM-POLLUTANT', 'Acid rain is from SO₂ and NOₓ'], ['ozone depletion and acid rain', 'CHM-POLLUTANT', 'Dimming and lungs']] },
    'KAP-4b': { k: 'pick', q: 'Global dimming happens because particulates', o: [['block sunlight', true], ['absorb infrared from the Earth', 'CHM-GREENHOUSE', 'That is the greenhouse effect'], ['make rain acidic', 'CHM-POLLUTANT', 'They block sunlight']] },

    'KAP-5a': { k: 'pick', q: 'Which fuel is the biggest source of sulfur dioxide?', o: [['coal', true], ['hydrogen', 'CHM-POLLUTANT', 'Hydrogen contains no sulfur'], ['natural gas', 'CHM-POLLUTANT', 'Coal has the most sulfur impurity']] },
    'KAP-5b': { k: 'pick', q: 'How is sulfur dioxide made?', o: [['sulfur in the fuel is oxidised: S + O₂ → SO₂', true], ['nitrogen reacts with oxygen', 'CHM-NOXSOURCE', 'That makes nitrogen oxides'], ['carbon reacts with sulfur', 'CHM-POLLUTANT', 'Sulfur burns in oxygen']] },

    'KAP-6a': { k: 'text', q: 'Where does the nitrogen in oxides of nitrogen come from, and how do they form?', marks: 2,
      pts: [{ m: 'nitrogen from the air', any: ['air|atmosphere'], mis: 'CHM-NOXSOURCE', not: [['from fuel', 'in fuel', 'fuel contains'], 'CHM-NOXSOURCE', 'The nitrogen comes from the air, not the fuel', 'always'] },
        { m: 'reacts with oxygen at high temperatures (in engines and furnaces)', any: ['high temperature|temperatures', 'hot|heat', 'engine|engines|furnace|furnaces'], mis: 'CHM-NOXSOURCE', not: [['from fuel', 'in fuel', 'fuel contains'], 'CHM-NOXSOURCE', 'The nitrogen comes from the air, not the fuel', 'always'] }],
      good: ['Nitrogen from the air reacts with oxygen at the high temperatures in engines.'],
      bad: [['Nitrogen in the fuel burns.', 0], ['Nitrogen comes from the air.', 1]] },
    'KAP-6b': { k: 'pick', q: 'Why do oxides of nitrogen form inside car engines?', o: [['the high temperature makes nitrogen and oxygen in the air react', true], ['petrol contains nitrogen', 'CHM-NOXSOURCE', 'The nitrogen is from the air'], ['there is not enough oxygen', 'CHM-COMBUST', 'That makes CO']] },

    'KAP-7a': { k: 'pick', q: 'Which pollutants cause acid rain?', o: [['sulfur dioxide and oxides of nitrogen', true], ['carbon monoxide and soot', 'CHM-POLLUTANT', 'Those are toxic and cause dimming'], ['carbon dioxide and water', 'CHM-POLLUTANT', 'SO₂ and NOₓ']] },
    'KAP-7b': { k: 'pick', q: 'Which is an effect of acid rain?', o: [['damages limestone buildings and kills aquatic life in lakes', true], ['global dimming', 'CHM-POLLUTANT', 'That is particulates'], ['less oxygen carried by blood', 'CHM-POLLUTANT', 'That is carbon monoxide']] },

    'KAP-8a': { k: 'pick', q: 'What does a catalytic converter do?', o: [['converts CO and NOₓ to CO₂ and N₂', true], ['removes sulfur from petrol', 'CHM-POLLUTANT', 'That is done at the refinery'], ['turns CO₂ into oxygen', 'CHM-POLLUTANT', 'It converts CO and NOₓ']] },
    'KAP-8b': { k: 'pick', q: 'How can sulfur dioxide emissions from power stations be reduced?', o: [['remove sulfur from the fuel, or scrub SO₂ from the chimney gases', true], ['fit catalytic converters', 'CHM-POLLUTANT', 'Those are for cars'], ['burn with less oxygen', 'CHM-COMBUST', 'That would make CO']] },
  },
  MIS: {
    'CHM-POLLUTANT': { t: 'Mixes up pollutants, their sources and effects', check: 'KAP-7a',
      clash: 'Acid rain needs a non-metal oxide that dissolves to make an acid. Does soot do that?',
      teach: ['CO: incomplete combustion; toxic, undetectable', 'Soot/particulates: global dimming, lungs', 'SO₂ and NOₓ: acid rain, breathing problems'],
      g: ['Which pollutant causes global dimming?', 'particulates', 'Soot blocks sunlight.', 'particulate|soot|particles|carbon'] },
    'CHM-NOXSOURCE': { t: 'Thinks the nitrogen in NOₓ comes from the fuel', check: 'KAP-6b',
      clash: 'Petrol is a hydrocarbon. Where else in an engine is there nitrogen?',
      teach: ['NOₓ: nitrogen and oxygen from the air', 'They react at the high temperatures in engines', 'SO₂: sulfur impurities in the fuel'],
      g: ['Where does the nitrogen in NOₓ come from?', 'the air', 'Not the fuel.', 'air|atmosphere'] },
  },
};
