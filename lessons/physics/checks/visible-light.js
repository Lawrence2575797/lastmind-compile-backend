// Check: Visible light and colour
module.exports = {
  lesson: 'visible-light',
  plan: ['pvl.colour', 'pvl.whiteblack', 'pvl.filter', 'pvl.combine', 'pvl.trans'],
  C: {
    'pvl.colour': { t: 'Why an opaque object has a colour', main: 'PVL-1a', spare: 'PVL-1b', mis: 'PH-COLOUR' },
    'pvl.whiteblack': { t: 'White and black objects', main: 'PVL-2a', spare: 'PVL-2b', mis: 'PH-COLOUR' },
    'pvl.filter': { t: 'Colour filters', main: 'PVL-3a', spare: 'PVL-3b', mis: 'PH-FILTER' },
    'pvl.combine': { t: 'Objects seen through filters or in coloured light', main: 'PVL-4a', spare: 'PVL-4b', mis: 'PH-FILTER' },
    'pvl.trans': { t: 'Transparent, translucent and opaque', main: 'PVL-5a', spare: 'PVL-5b', mis: 'PH-TRANSLUCENT' },
  },
  Q: {
    'PVL-1a': { k: 'text', q: 'Explain why a red apple looks red in white light.', marks: 2,
      pts: [{ m: 'it reflects red light', any: ['reflects|reflect|reflected red'], mis: 'PH-COLOUR', not: [['gives|makes|emits red'], 'PH-COLOUR', 'The apple does not make light; it reflects red', 'say'] },
        { m: 'it absorbs the other colours (wavelengths)', any: ['absorbs|absorb|absorbed other|all|rest', 'other colours absorbed'], mis: 'PH-COLOUR' }],
      good: ['It reflects red light and absorbs all the other colours.'],
      bad: [['It is red.', 0], ['It reflects red light.', 1]] },
    'PVL-1b': { k: 'pick', q: 'The colour of an opaque object depends on', o: [['the wavelengths it reflects', true], ['the wavelengths it absorbs', 'PH-COLOUR', 'We see what is reflected'], ['the light it makes itself', 'PH-COLOUR', 'Most objects do not make light']] },

    'PVL-2a': { k: 'pick', q: 'A white object', o: [['reflects all visible wavelengths equally', true], ['absorbs all visible wavelengths', 'PH-COLOUR', 'That is a black object'], ['transmits all light', 'PH-TRANSLUCENT', 'That would be transparent']] },
    'PVL-2b': { k: 'pick', q: 'A black object looks black because it', o: [['absorbs all visible wavelengths', true], ['reflects black light', 'PH-COLOUR', 'There is no black light: it reflects none'], ['reflects all wavelengths', 'PH-COLOUR', 'That is white']] },

    'PVL-3a': { k: 'pick', q: 'A red filter', o: [['transmits red light and absorbs the other colours', true], ['adds red to the light', 'PH-FILTER', 'Filters only take colours away'], ['reflects red light back', 'PH-FILTER', 'A filter transmits its colour']] },
    'PVL-3b': { k: 'pick', q: 'White light passes through a green filter. The light that comes out is', o: [['green', true], ['white', 'PH-FILTER', 'The other colours are absorbed'], ['red and blue', 'PH-FILTER', 'Only green is transmitted']] },

    'PVL-4a': { k: 'pick', q: 'A blue book is looked at through a red filter. It looks', o: [['black', true], ['purple', 'PH-FILTER', 'The filter absorbs the blue light'], ['red', 'PH-FILTER', 'The book reflects no red light']] },
    'PVL-4b': { k: 'text', q: 'A green shirt is lit only by red light. Explain what colour it looks.', marks: 2,
      pts: [{ m: 'black', any: ['black'], mis: 'PH-FILTER' },
        { m: 'it absorbs the red light; there is no green light to reflect', any: ['absorbs|absorb|absorbed red', 'no green', 'reflects no|nothing'], mis: 'PH-FILTER' }],
      good: ['Black, because it absorbs the red light and there is no green light for it to reflect.'],
      bad: [['Green.', 0], ['Black.', 1]] },

    'PVL-5a': { k: 'pick', q: 'Frosted glass in a bathroom window is', o: [['translucent: light passes through but is scattered', true], ['transparent: you can see clearly through it', 'PH-TRANSLUCENT', 'Frosted glass scatters the light'], ['opaque: no light passes through', 'PH-TRANSLUCENT', 'Some light gets through']] },
    'PVL-5b': { k: 'pick', q: 'A transparent material', o: [['lets light pass through in straight lines, so you see clearly', true], ['lets no light through', 'PH-TRANSLUCENT', 'That is opaque'], ['scatters all light', 'PH-TRANSLUCENT', 'That is translucent']] },
  },
  MIS: {
    'PH-COLOUR': { t: 'Thinks objects make their own colour', check: 'PVL-1b',
      clash: 'In a dark room, is a red apple still glowing red?',
      teach: ['Opaque objects reflect some wavelengths and absorb the rest', 'The colour we see is the light reflected', 'White reflects all; black absorbs all'],
      g: ['Which wavelengths does a white object reflect?', 'all', 'All visible wavelengths, equally.', 'all of them|every|all colours'] },
    'PH-FILTER': { t: 'Thinks filters add colour', check: 'PVL-3a',
      clash: 'Can a red filter turn blue light into red light?',
      teach: ['A filter transmits its own colour and absorbs the rest', 'Filters never add colour; they take it away', 'If no light of its colour reaches an object, it looks black'],
      g: ['A blue filter is put in front of a red light. What comes through?', 'nothing', 'The filter absorbs red.', 'no light|none|black|darkness'] },
    'PH-TRANSLUCENT': { t: 'Mixes up transparent and translucent', check: 'PVL-5a',
      clash: 'Through frosted glass, can you see shapes clearly?',
      teach: ['Transparent: light passes straight through, clear view', 'Translucent: light passes but is scattered', 'Opaque: no light through'],
      g: ['Clear window glass is transparent or translucent?', 'transparent', 'Light passes straight through.', 'it is transparent'] },
  },
};
