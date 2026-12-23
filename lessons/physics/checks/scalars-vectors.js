// Check: Scalars, vectors and types of force
module.exports = {
  lesson: 'scalars-vectors',
  plan: ['psv.def', 'psv.sort', 'psv.disp', 'psv.contact', 'psv.normal', 'psv.pairs'],
  C: {
    'psv.def': { t: 'Scalars and vectors', main: 'PSV-1a', spare: 'PSV-1b', mis: 'PH-VECTOR' },
    'psv.sort': { t: 'Sorting quantities', main: 'PSV-2a', spare: 'PSV-2b', mis: 'PH-VECTOR' },
    'psv.disp': { t: 'Distance and displacement', main: 'PSV-3a', spare: 'PSV-3b', mis: 'PH-VECTOR' },
    'psv.contact': { t: 'Contact and non-contact forces', main: 'PSV-4a', spare: 'PSV-4b', mis: 'PH-CONTACT' },
    'psv.normal': { t: 'What each contact force is', main: 'PSV-5a', spare: 'PSV-5b', mis: 'PH-CONTACT' },
    'psv.pairs': { t: 'Interaction pairs', main: 'PSV-6a', spare: 'PSV-6b', mis: 'PH-PAIRS' },
  },
  Q: {
    'PSV-1a': { k: 'text', q: 'What is the difference between a scalar and a vector?', marks: 2,
      pts: [{ m: 'a scalar has magnitude (size) only', any: ['scalar magnitude|size only', 'scalar no direction', 'scalar magnitude|size'], mis: 'PH-VECTOR' },
        { m: 'a vector has magnitude and direction', any: ['vector magnitude|size & direction', 'vector direction'], mis: 'PH-VECTOR' }],
      good: ['A scalar has magnitude only; a vector has magnitude and direction.'],
      bad: [['A vector is bigger.', 0], ['A vector has a direction.', 1]] },
    'PSV-1b': { k: 'pick', q: 'A vector is drawn as an arrow. The length of the arrow shows', o: [['the magnitude', true], ['the direction', 'PH-VECTOR', 'The way it points shows direction'], ['the time', 'PH-VECTOR', 'Length shows size']] },

    'PSV-2a': { k: 'pick', q: 'Which is a vector?', o: [['velocity', true], ['speed', 'PH-VECTOR', 'Speed has no direction'], ['mass', 'PH-VECTOR', 'Mass has no direction']] },
    'PSV-2b': { k: 'pick', q: 'Which list contains only scalars?', o: [['distance, mass, energy', true], ['force, speed, time', 'PH-VECTOR', 'Force is a vector'], ['weight, temperature, distance', 'PH-VECTOR', 'Weight is a force: a vector']] },

    'PSV-3a': { k: 'num', q: 'A runner does one full lap of a `400` m track and finishes where they started. What is their displacement?', unit: 'm', a: [0], w: { '400': ['PH-VECTOR', 'That is the distance; displacement is start to finish'], '200': ['PH-VECTOR', 'Start and finish are the same point'] } },
    'PSV-3b': { k: 'pick', q: 'A car drives `3` km east then `3` km west. Its displacement is', o: [['`0` km', true], ['`6` km', 'PH-VECTOR', 'That is the distance travelled'], ['`6` km east', 'PH-VECTOR', 'The two parts are in opposite directions']] },

    'PSV-4a': { k: 'pick', q: 'Which is a non-contact force?', o: [['magnetic force', true], ['friction', 'PH-CONTACT', 'Friction needs touching surfaces'], ['tension', 'PH-CONTACT', 'Tension needs a rope that is touching']] },
    'PSV-4b': { k: 'pick', q: 'Which list contains only contact forces?', o: [['friction, air resistance, tension', true], ['gravity, friction, upthrust', 'PH-CONTACT', 'Gravity acts without touching'], ['electrostatic, magnetic, tension', 'PH-CONTACT', 'Electrostatic and magnetic are non-contact']] },

    'PSV-5a': { k: 'pick', q: 'The normal contact force on a book resting on a table', o: [['pushes up at right angles to the table', true], ['pulls the book down', 'PH-CONTACT', 'That is weight, a non-contact force'], ['acts along the table', 'PH-CONTACT', 'That would be friction']] },
    'PSV-5b': { k: 'pick', q: 'The upward push of water on a floating boat is', o: [['upthrust', true], ['tension', 'PH-CONTACT', 'Tension is in a rope'], ['friction', 'PH-CONTACT', 'Friction opposes motion between surfaces']] },

    'PSV-6a': { k: 'text', q: 'A book rests on a table. Describe the interaction pair between the book and the table.', marks: 2,
      pts: [{ m: 'the book pushes down on the table', any: ['book pushes|push|force down table', 'book table down'], mis: 'PH-PAIRS' },
        { m: 'the table pushes up on the book (equal and opposite)', any: ['table pushes|push|force up book', 'table book up', 'equal opposite'], mis: 'PH-PAIRS' }],
      good: ['The book pushes down on the table, and the table pushes up on the book with an equal force.'],
      bad: [['Gravity pulls the book down.', 0], ['The table pushes up on the book.', 1]] },
    'PSV-6b': { k: 'pick', q: 'Two magnets attract each other. Which is true?', o: [['each magnet pulls on the other', true], ['only the stronger magnet pulls', 'PH-PAIRS', 'Forces come in pairs: both feel a force'], ['the forces act on the same magnet', 'PH-PAIRS', 'The two forces act on different objects']] },
  },
  MIS: {
    'PH-VECTOR': { t: 'Mixes up scalars and vectors', check: 'PSV-2a',
      clash: 'Does “50 km/h” tell you where you are going?',
      teach: ['Scalar: magnitude only (distance, speed, mass, time, energy, temperature)', 'Vector: magnitude and direction (displacement, velocity, acceleration, force, weight, momentum)', 'Displacement is the straight line from start to finish'],
      g: ['Is weight a scalar or a vector?', 'vector', 'Weight is a force with a direction: down.', 'a vector'] },
    'PH-CONTACT': { t: 'Mixes up contact and non-contact forces', check: 'PSV-4a',
      clash: 'Does the Earth need to touch the Moon to pull it?',
      teach: ['Contact (touching): friction, air resistance, tension, normal contact force, upthrust', 'Non-contact: gravitational, electrostatic, magnetic'],
      g: ['Is gravity a contact or a non-contact force?', 'non-contact', 'It acts at a distance.', 'non contact|noncontact'] },
    'PH-PAIRS': { t: 'Thinks a force acts on only one object', check: 'PSV-6b',
      clash: 'When you push a wall, do you feel the wall push back?',
      teach: ['A force comes from two objects interacting: both feel a force', 'The pair: same size, same type, opposite directions, on different objects'],
      g: ['You push on a wall. In which direction does the wall push on you?', 'back', 'Opposite to your push.', 'backwards|opposite|towards you'] },
  },
};
