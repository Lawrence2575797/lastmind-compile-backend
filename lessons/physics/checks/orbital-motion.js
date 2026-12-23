// Check: Orbital motion
module.exports = {
  lesson: 'orbital-motion',
  plan: ['por.gravity', 'por.types', 'por.velocity', 'por.radius', 'por.calc', 'por.height'],
  C: {
    'por.gravity': { t: 'Gravity keeps things in orbit', main: 'POR-1a', spare: 'POR-1b', mis: 'PH-ORBITFORCE' },
    'por.types': { t: 'Planets, moons and artificial satellites', main: 'POR-2a', spare: 'POR-2b', mis: 'PH-ORBITS' },
    'por.velocity': { t: 'Constant speed, changing velocity', main: 'POR-3a', spare: 'POR-3b', mis: 'PH-CIRCLE' },
    'por.radius': { t: 'Radius and speed', main: 'POR-4a', spare: 'POR-4b', mis: 'PH-ORBITRADIUS' },
    'por.calc': { t: 'v = 2πr/T', main: 'POR-5a', spare: 'POR-5b', mis: 'PH-ORBITCALC' },
    'por.height': { t: 'Radius from the centre', main: 'POR-6a', spare: 'POR-6b', mis: 'PH-ORBITCALC' },
  },
  Q: {
    'POR-1a': { k: 'pick', q: 'The force that keeps the Moon in orbit around the Earth is', o: [['gravity, acting towards the centre of the orbit', true], ['a force outwards from the Earth', 'PH-ORBITFORCE', 'The force acts towards the centre'], ['no force at all', 'PH-ORBITFORCE', 'Without a force it would go in a straight line']] },
    'POR-1b': { k: 'pick', q: 'If gravity suddenly stopped, an orbiting satellite would', o: [['carry on in a straight line', true], ['fall to Earth', 'PH-ORBITFORCE', 'Gravity is what pulls it in'], ['keep orbiting', 'PH-FIRSTLAW', 'A force is needed to keep changing direction']] },

    'POR-2a': { k: 'pick', q: 'An artificial satellite is', o: [['made by people and orbits the Earth', true], ['a moon', 'PH-ORBITS', 'Moons are natural satellites'], ['a planet', 'PH-ORBITS', 'Planets orbit the Sun']] },
    'POR-2b': { k: 'pick', q: 'Which is a similarity between the Moon and an artificial satellite?', o: [['both are held in orbit around the Earth by gravity', true], ['both were made by people', 'PH-ORBITS', 'The Moon is natural'], ['both orbit the Sun directly', 'PH-ORBITS', 'Both orbit the Earth']] },

    'POR-3a': { k: 'text', q: 'A satellite moves in a circular orbit at a constant speed. Explain why it is accelerating.', marks: 3,
      pts: [{ m: 'its direction is changing all the time', any: ['direction changes|changing', 'changes|changing direction'], mis: 'PH-CIRCLE' },
        { m: 'so its velocity is changing (velocity includes direction)', any: ['velocity changes|changing', 'changing velocity'], mis: 'PH-CIRCLE' },
        { m: 'a changing velocity is an acceleration (towards the centre)', any: ['changing velocity acceleration|accelerating', 'acceleration|accelerates|accelerating'], mis: 'PH-CIRCLE' }],
      good: ['Its direction changes all the time, so its velocity is changing, and a changing velocity is an acceleration.'],
      bad: [['It speeds up.', 0], ['Its direction keeps changing.', 1]] },
    'POR-3b': { k: 'pick', q: 'Gravity does not change the speed of a satellite in a circular orbit because', o: [['it acts at right angles to the motion', true], ['gravity is zero in orbit', 'PH-ORBITFORCE', 'Gravity is what keeps it in orbit'], ['the satellite has no mass', 'PH-ORBITFORCE', 'It acts at right angles, so changes only direction']] },

    'POR-4a': { k: 'pick', q: 'For a stable orbit, a satellite closer to the Earth must move', o: [['faster', true], ['slower', 'PH-ORBITRADIUS', 'Gravity is stronger closer in, so it needs more speed'], ['at the same speed', 'PH-ORBITRADIUS', 'Speed and radius are linked']] },
    'POR-4b': { k: 'pick', q: 'A satellite in a stable orbit slows down. Its orbit radius must', o: [['change, to a larger radius for a stable orbit at lower speed', true], ['stay the same', 'PH-ORBITRADIUS', 'If the speed changes, the radius must change'], ['become zero', 'PH-ORBITRADIUS', 'A stable orbit at lower speed has a larger radius']] },

    'POR-5a': { k: 'num', q: 'A satellite orbits at radius `4.2 × 10^7` m, taking `86 400` s per orbit. Calculate its speed to 2 significant figures.', unit: 'm/s', a: [3100], tol: 50, w: { '486': ['PH-ORBITCALC', 'Multiply r by 2π first'], '1528': ['PH-ORBITCALC', 'Use 2πr, not πr'] } },
    'POR-5b': { k: 'pick', q: 'In `v = 2πr ÷ T`, `2πr` is', o: [['the distance round one orbit', true], ['the area of the orbit', 'PH-ORBITCALC', 'Area is πr²'], ['the time for one orbit', 'PH-ORBITCALC', 'T is the time']] },

    'POR-6a': { k: 'num', q: 'A satellite orbits `400` km above the Earth’s surface. The Earth’s radius is `6400` km. What is the orbit radius in km?', unit: 'km', a: [6800], w: { '400': ['PH-ORBITCALC', 'Add the Earth’s radius to the height'], '6000': ['PH-ORBITCALC', 'Add, do not subtract'] } },
    'POR-6b': { k: 'pick', q: 'The time for one orbit must be in seconds when using `v = 2πr ÷ T` because', o: [['speed is in metres per second', true], ['orbits are measured in seconds', 'PH-ORBITCALC', 'It is because v is in m/s'], ['it makes the answer bigger', 'PH-SECONDS', 'Units must match: m and s']] },
  },
  MIS: {
    'PH-ORBITFORCE': { t: 'Thinks there is no force, or an outward force, in orbit', check: 'POR-1a',
      clash: 'Swing a ball on a string. Which way does the string pull the ball?',
      teach: ['Gravity provides the force that keeps objects in orbit', 'It acts towards the centre of the orbit', 'Without it, the object would carry on in a straight line'],
      g: ['Which way does gravity act on an orbiting satellite?', 'towards the centre', 'Towards the Earth’s centre.', 'inwards|centre|towards earth|to the centre'] },
    'PH-ORBITRADIUS': { t: 'Gets the speed–radius link backwards', check: 'POR-4a',
      clash: 'Closer to the Earth, gravity is stronger. Does the satellite need more speed or less to avoid falling in?',
      teach: ['For a stable orbit, change of speed means change of radius', 'Smaller radius: stronger gravity, higher speed', 'Larger radius: lower speed'],
      g: ['Smaller orbit radius: higher or lower speed?', 'higher', 'Gravity is stronger closer in.', 'faster|higher speed'] },
    'PH-ORBITCALC': { t: 'Makes errors in v = 2πr/T', check: 'POR-5b',
      clash: 'Is the orbit radius measured from the ground or from the Earth’s centre?',
      teach: ['v = 2πr ÷ T', 'r from the centre: planet radius + height, in metres', 'T in seconds'],
      g: ['Height `300` km, Earth radius `6400` km. Orbit radius in km?', '6700', 'Add them.'] },
  },
};
