// Check: Our solar system
module.exports = {
  lesson: 'solar-system',
  plan: ['pso.contents', 'pso.order', 'pso.galaxy', 'pso.nebula', 'pso.fusion', 'pso.stable'],
  C: {
    'pso.contents': { t: 'What is in the solar system', main: 'PSO-1a', spare: 'PSO-1b', mis: 'PH-ORBITS' },
    'pso.order': { t: 'The order of the planets', main: 'PSO-2a', spare: 'PSO-2b', mis: 'PH-ORBITS' },
    'pso.galaxy': { t: 'The Milky Way and sizes', main: 'PSO-3a', spare: 'PSO-3b', mis: 'PH-SCALE' },
    'pso.nebula': { t: 'From nebula to protostar', main: 'PSO-4a', spare: 'PSO-4b', mis: 'PH-STARFORM' },
    'pso.fusion': { t: 'Fusion starts', main: 'PSO-5a', spare: 'PSO-5b', mis: 'PH-STARFORM' },
    'pso.stable': { t: 'Why a star is stable', main: 'PSO-6a', spare: 'PSO-6b', mis: 'PH-STARBALANCE' },
  },
  Q: {
    'PSO-1a': { k: 'pick', q: 'A moon is', o: [['a natural satellite that orbits a planet', true], ['a small planet that orbits the Sun', 'PH-ORBITS', 'That is a dwarf planet'], ['a satellite made by people', 'PH-ORBITS', 'That is an artificial satellite']] },
    'PSO-1b': { k: 'pick', q: 'Pluto is', o: [['a dwarf planet that orbits the Sun', true], ['a moon of Neptune', 'PH-ORBITS', 'It orbits the Sun'], ['the ninth planet', 'PH-ORBITS', 'It is classed as a dwarf planet']] },

    'PSO-2a': { k: 'pick', q: 'Which planet is closest to the Sun?', o: [['Mercury', true], ['Venus', 'PH-ORBITS', 'Venus is second'], ['Earth', 'PH-ORBITS', 'Earth is third']] },
    'PSO-2b': { k: 'pick', q: 'Which is in order from the Sun?', o: [['Mars, Jupiter, Saturn, Uranus', true], ['Jupiter, Mars, Saturn, Uranus', 'PH-ORBITS', 'Mars comes before Jupiter'], ['Mars, Saturn, Jupiter, Neptune', 'PH-ORBITS', 'Jupiter comes before Saturn']] },

    'PSO-3a': { k: 'pick', q: 'Our solar system is part of', o: [['the Milky Way galaxy', true], ['the Sun', 'PH-SCALE', 'The Sun is part of the solar system'], ['a planet', 'PH-SCALE', 'A galaxy is much larger']] },
    'PSO-3b': { k: 'pick', q: 'Which is in order of increasing size?', o: [['moon, planet, star, solar system, galaxy, universe', true], ['planet, moon, star, galaxy, solar system', 'PH-SCALE', 'Moons are smaller than planets; galaxies bigger than solar systems'], ['star, solar system, planet, galaxy', 'PH-SCALE', 'A planet is smaller than a star']] },

    'PSO-4a': { k: 'text', q: 'Describe how a protostar forms from a nebula.', marks: 2,
      pts: [{ m: 'gravity pulls the dust and gas together', any: ['gravity pulls|pull|collapses|attracts', 'gravity'], mis: 'PH-STARFORM' },
        { m: 'as it collapses the temperature and density rise', any: ['temperature|hotter|heats increase|rises|up', 'hotter|denser', 'density increases'], mis: 'PH-STARFORM' }],
      good: ['Gravity pulls the dust and gas together; as it collapses, the particles speed up and collide, so the temperature and density rise.'],
      bad: [['It explodes.', 0], ['Gravity pulls the gas together.', 1]] },
    'PSO-4b': { k: 'pick', q: 'A nebula is', o: [['a cloud of dust and gas', true], ['a dead star', 'PH-STARFORM', 'It is where stars form'], ['a small star', 'PH-STARFORM', 'It is a cloud of dust and gas']] },

    'PSO-5a': { k: 'pick', q: 'A protostar becomes a star when', o: [['it is hot and dense enough for hydrogen nuclei to fuse into helium', true], ['it starts to burn', 'PH-STARFORM', 'Stars do not burn; they fuse nuclei'], ['uranium nuclei start to split', 'PH-FISFUS', 'Stars use fusion, not fission']] },
    'PSO-5b': { k: 'pick', q: 'The planets formed from', o: [['dust and gas left over from forming the Sun', true], ['pieces broken off the Sun', 'PH-STARFORM', 'They formed from leftover material'], ['other stars', 'PH-STARFORM', 'They formed from leftover dust and gas']] },

    'PSO-6a': { k: 'text', q: 'Why is a main sequence star stable?', marks: 2,
      pts: [{ m: 'gravity pulls inwards', any: ['gravity inwards|inward|in', 'gravity'], mis: 'PH-STARBALANCE' },
        { m: 'balanced by the outward force from the energy released by fusion', any: ['outward|outwards force|pressure', 'balanced|balance|equal', 'fusion outward|outwards'], mis: 'PH-STARBALANCE' }],
      good: ['The inward pull of gravity is balanced by the outward force from the energy released by fusion.'],
      bad: [['It has a lot of fuel.', 0], ['Gravity pulls inwards.', 1]] },
    'PSO-6b': { k: 'pick', q: 'In a stable star, the outward force comes from', o: [['the energy released by fusion', true], ['gravity', 'PH-STARBALANCE', 'Gravity is the inward force'], ['the star spinning', 'PH-STARBALANCE', 'It comes from fusion energy']] },
  },
  MIS: {
    'PH-ORBITS': { t: 'Mixes up what orbits what', check: 'PSO-1a',
      clash: 'The Moon goes round the Earth; the Earth goes round the Sun. Which is a planet and which a moon?',
      teach: ['One star: the Sun. Eight planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune', 'Dwarf planets (Pluto) orbit the Sun', 'Moons are natural satellites of planets'],
      g: ['What does a moon orbit?', 'a planet', 'Moons are natural satellites of planets.', 'planet|planets'] },
    'PH-SCALE': { t: 'Gets the sizes of space objects in the wrong order', check: 'PSO-3b',
      clash: 'The solar system is inside the Milky Way. Which must be bigger?',
      teach: ['moon < planet < star < solar system < galaxy < universe', 'Galaxy: a huge group of stars held by gravity; ours is the Milky Way'],
      g: ['Which is bigger: a galaxy or a solar system?', 'galaxy', 'Galaxies hold billions of stars.', 'a galaxy'] },
    'PH-STARFORM': { t: 'Unsure how a star forms', check: 'PSO-5a',
      clash: 'There is no oxygen in space. Can a star be burning?',
      teach: ['Nebula pulled together by gravity → hotter and denser → protostar', 'Hot and dense enough: hydrogen fuses into helium', 'Leftover dust and gas formed the planets'],
      g: ['What process starts in a protostar to make it a star?', 'fusion', 'Hydrogen fuses into helium.', 'nuclear fusion'] },
    'PH-STARBALANCE': { t: 'Cannot explain a star’s stability', check: 'PSO-6b',
      clash: 'Gravity is pulling the whole star inwards. Why doesn’t it collapse?',
      teach: ['Inward: gravity', 'Outward: force from the energy released by fusion', 'Balanced: the star is stable (main sequence)'],
      g: ['Which force pulls a star inwards?', 'gravity', 'It is balanced by the force from fusion.', 'gravitational|its gravity'] },
  },
};
