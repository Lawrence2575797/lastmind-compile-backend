// Check: The life cycle of a star
module.exports = {
  lesson: 'star-life-cycle',
  plan: ['psl.main', 'psl.small', 'psl.redgiant', 'psl.big', 'psl.supernova', 'psl.elements'],
  C: {
    'psl.main': { t: 'The main sequence', main: 'PSL-1a', spare: 'PSL-1b', mis: 'PH-STARBALANCE' },
    'psl.small': { t: 'A star like the Sun', main: 'PSL-2a', spare: 'PSL-2b', mis: 'PH-LIFECYCLE' },
    'psl.redgiant': { t: 'Why it becomes a red giant', main: 'PSL-3a', spare: 'PSL-3b', mis: 'PH-LIFECYCLE' },
    'psl.big': { t: 'A star much bigger than the Sun', main: 'PSL-4a', spare: 'PSL-4b', mis: 'PH-LIFECYCLE' },
    'psl.supernova': { t: 'Supernova, neutron star, black hole', main: 'PSL-5a', spare: 'PSL-5b', mis: 'PH-LIFECYCLE' },
    'psl.elements': { t: 'Where the elements come from', main: 'PSL-6a', spare: 'PSL-6b', mis: 'PH-ELEMENTS' },
  },
  Q: {
    'PSL-1a': { k: 'pick', q: 'During the main sequence, a star', o: [['fuses hydrogen into helium with its forces balanced', true], ['fuses iron into heavier elements', 'PH-ELEMENTS', 'Main sequence stars fuse hydrogen'], ['is collapsing', 'PH-STARBALANCE', 'The forces are balanced, so it is stable']] },
    'PSL-1b': { k: 'pick', q: 'The longest stage of a star’s life is', o: [['the main sequence', true], ['the red giant', 'PH-LIFECYCLE', 'The main sequence lasts longest'], ['the protostar', 'PH-LIFECYCLE', 'The main sequence lasts longest']] },

    'PSL-2a': { k: 'pick', q: 'After the main sequence, a star about the size of the Sun becomes', o: [['a red giant, then a white dwarf, then a black dwarf', true], ['a red super giant, then a supernova', 'PH-LIFECYCLE', 'That is for much bigger stars'], ['a black hole', 'PH-LIFECYCLE', 'Only very massive stars become black holes']] },
    'PSL-2b': { k: 'pick', q: 'A white dwarf becomes a black dwarf because', o: [['with no fusion, it cools and fades', true], ['it explodes', 'PH-LIFECYCLE', 'Sun-sized stars do not explode'], ['it collapses into a black hole', 'PH-LIFECYCLE', 'It just cools']] },

    'PSL-3a': { k: 'text', q: 'Explain why a star like the Sun becomes a red giant.', marks: 3,
      pts: [{ m: 'the hydrogen in the core runs out, so there is less fusion', any: ['hydrogen runs|running out', 'runs out|out of hydrogen', 'less fusion'], mis: 'PH-LIFECYCLE' },
        { m: 'gravity makes the core contract and get hotter, so helium fuses', any: ['core contracts|shrinks|collapses', 'hotter', 'helium fuses|fusion'], mis: 'PH-LIFECYCLE' },
        { m: 'the outer layers expand and cool, so it looks red', any: ['outer layers expand|cool', 'expands|expand', 'cool|cooler'], mis: 'PH-LIFECYCLE' }],
      good: ['The hydrogen in the core runs out, so gravity makes the core contract and get hotter until helium fuses, while the outer layers expand and cool, so it looks red.'],
      bad: [['It gets older.', 0], ['The hydrogen runs out.', 1]] },
    'PSL-3b': { k: 'pick', q: 'A red giant looks red because', o: [['its outer layers have expanded and cooled', true], ['it is very hot', 'PH-PEAK', 'Cooler surfaces peak at longer wavelengths'], ['it is made of iron', 'PH-LIFECYCLE', 'It is about surface temperature']] },

    'PSL-4a': { k: 'pick', q: 'After the main sequence, a star much bigger than the Sun becomes', o: [['a red super giant', true], ['a white dwarf', 'PH-LIFECYCLE', 'That is for Sun-sized stars'], ['a black dwarf', 'PH-LIFECYCLE', 'That is the end of a Sun-sized star']] },
    'PSL-4b': { k: 'pick', q: 'What decides which life cycle a star follows?', o: [['its mass', true], ['its colour', 'PH-LIFECYCLE', 'Mass decides the path'], ['its distance from Earth', 'PH-LIFECYCLE', 'Mass decides the path']] },

    'PSL-5a': { k: 'text', q: 'Describe what happens to a massive star after the red super giant stage.', marks: 3,
      pts: [{ m: 'fusion stops once the core is iron', any: ['iron', 'fusion stops'], mis: 'PH-ELEMENTS' },
        { m: 'the core collapses and the outer layers explode: a supernova', any: ['supernova', 'explodes|explosion'], mis: 'PH-LIFECYCLE' },
        { m: 'leaving a neutron star or a black hole', any: ['neutron star', 'black hole'], mis: 'PH-LIFECYCLE' }],
      good: ['When the core is iron, fusion stops; the core collapses and the outer layers explode as a supernova, leaving a neutron star or a black hole.'],
      bad: [['It cools down.', 0], ['It explodes as a supernova.', 1]] },
    'PSL-5b': { k: 'pick', q: 'A black hole is', o: [['what may remain after a supernova, with gravity so strong that not even light escapes', true], ['an empty hole in space', 'PH-LIFECYCLE', 'It is a very dense remnant of a star'], ['the end of every star', 'PH-LIFECYCLE', 'Only very massive stars form black holes']] },

    'PSL-6a': { k: 'pick', q: 'Elements heavier than iron are produced', o: [['in a supernova', true], ['in main sequence stars', 'PH-ELEMENTS', 'They fuse hydrogen to helium'], ['in red giants', 'PH-ELEMENTS', 'Fusion in stars only goes up to iron']] },
    'PSL-6b': { k: 'text', q: 'Explain why the Earth contains heavy elements such as gold.', marks: 2,
      pts: [{ m: 'they were made in supernovae of earlier stars', any: ['supernova|supernovae|supernovas', 'exploding stars'], mis: 'PH-ELEMENTS' },
        { m: 'which spread them through space, into the nebula that formed the Earth', any: ['spread|distributed|scattered', 'nebula|cloud', 'formed earth|planets'], mis: 'PH-ELEMENTS' }],
      good: ['They were made in supernovae of earlier stars, which spread them through space into the nebula that formed the solar system.'],
      bad: [['They were made in the Sun.', 0], ['They were made in a supernova.', 1]] },
  },
  MIS: {
    'PH-LIFECYCLE': { t: 'Mixes up the two life cycles', check: 'PSL-2a',
      clash: 'Which has enough mass for gravity to crush its core into a black hole: the Sun or a star 20 times bigger?',
      teach: ['All: nebula → protostar → main sequence', 'Sun-sized: red giant → white dwarf → black dwarf', 'Much bigger: red super giant → supernova → neutron star or black hole', 'Mass decides the path'],
      g: ['What comes after a red giant for a Sun-sized star?', 'white dwarf', 'Then it cools to a black dwarf.', 'a white dwarf'] },
    'PH-ELEMENTS': { t: 'Unsure where heavy elements are made', check: 'PSL-6a',
      clash: 'Fusing past iron takes in energy rather than releasing it. Can a calm star do that?',
      teach: ['Fusion in stars makes elements up to iron', 'Heavier elements are made in supernovae', 'Supernovae spread them, forming new stars and planets'],
      g: ['Up to which element can fusion in stars make?', 'iron', 'Heavier ones need a supernova.', 'fe'] },
  },
};
