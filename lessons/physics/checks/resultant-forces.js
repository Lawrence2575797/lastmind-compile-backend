// Check: Resultant forces
module.exports = {
  lesson: 'resultant-forces',
  plan: ['prf.def', 'prf.line', 'prf.balanced', 'prf.fbd', 'prf.resolve', 'prf.right', 'prf.eq'],
  C: {
    'prf.def': { t: 'What a resultant force is', main: 'PRF-1a', spare: 'PRF-1b', mis: 'PH-RESULT' },
    'prf.line': { t: 'Forces along a line', main: 'PRF-2a', spare: 'PRF-2b', mis: 'PH-RESULT' },
    'prf.balanced': { t: 'Balanced forces', main: 'PRF-3a', spare: 'PRF-3b', mis: 'PH-BALANCED' },
    'prf.fbd': { t: 'Free body diagrams', main: 'PRF-4a', spare: 'PRF-4b', mis: 'PH-RESULT' },
    'prf.resolve': { t: 'Resolving a force', main: 'PRF-5a', spare: 'PRF-5b', mis: 'PH-RIGHTANGLE' },
    'prf.right': { t: 'Two forces at right angles', main: 'PRF-6a', spare: 'PRF-6b', mis: 'PH-RIGHTANGLE' },
    'prf.eq': { t: 'Equilibrium', main: 'PRF-7a', spare: 'PRF-7b', mis: 'PH-BALANCED' },
  },
  Q: {
    'PRF-1a': { k: 'text', q: 'What is a resultant force?', marks: 1,
      pts: [{ m: 'the single force with the same effect as all the forces acting together', any: ['single|one force same effect', 'same effect all forces', 'single force'], mis: 'PH-RESULT' }],
      good: ['The single force that has the same effect as all the forces acting on the object together.'],
      bad: [['The biggest force.', 0]] },
    'PRF-1b': { k: 'pick', q: 'A non-zero resultant force on an object makes it', o: [['accelerate in the direction of the resultant', true], ['move at a steady speed', 'PH-BALANCED', 'That needs a zero resultant'], ['stop at once', 'PH-BALANCED', 'It changes the motion in the direction of the resultant']] },

    'PRF-2a': { k: 'num', q: 'A box is pushed right with `30` N and left with `12` N. What is the size of the resultant force?', unit: 'N', a: [18], w: { '42': ['PH-RESULT', 'Opposite directions: subtract'], '21': ['PH-RESULT', 'Took the mean; subtract instead'] } },
    'PRF-2b': { k: 'num', q: 'Two people push a car forwards with `250` N and `200` N. Friction is `300` N backwards. What is the resultant force?', unit: 'N', a: [150], w: { '750': ['PH-RESULT', 'Friction acts the other way: subtract it'], '450': ['PH-RESULT', 'Subtract the friction'] } },

    'PRF-3a': { k: 'pick', q: 'A car moves at a steady `30` m/s. The driving force is `2000` N. The resistive forces are', o: [['`2000` N', true], ['less than `2000` N', 'PH-BALANCED', 'Steady speed means balanced forces'], ['zero', 'PH-BALANCED', 'Forces still act; they balance']] },
    'PRF-3b': { k: 'text', q: 'The forces on a moving cyclist are balanced. Describe their motion.', marks: 1,
      pts: [{ m: 'steady speed in a straight line (velocity does not change)', any: ['steady|constant|same speed|velocity', 'not change speed|velocity'], mis: 'PH-BALANCED', not: [['stop|stops|stationary|still'], 'PH-BALANCED', 'Balanced forces do not stop a moving object', 'always'] }],
      good: ['They keep moving at a steady speed in a straight line.'],
      bad: [['They stop.', 0]] },

    'PRF-4a': { k: 'pick', q: 'A free body diagram shows', o: [['all the forces acting on one object', true], ['the forces the object exerts on others', 'PH-PAIRS', 'Only forces acting on that object'], ['the path the object takes', 'PH-RESULT', 'It shows forces as arrows from the object']] },
    'PRF-4b': { k: 'pick', q: 'On a free body diagram, the lengths of the arrows are', o: [['in proportion to the sizes of the forces', true], ['all the same', 'PH-VECTOR', 'Length shows magnitude'], ['in proportion to the speed', 'PH-VECTOR', 'They are forces, so length shows force']] },

    'PRF-5a': { k: 'pick', q: 'Resolving a force means', o: [['replacing it with two forces at right angles that have the same effect', true], ['adding it to the other forces', 'PH-RIGHTANGLE', 'That is finding a resultant'], ['making it zero', 'PH-RIGHTANGLE', 'It is split into components']] },
    'PRF-5b': { k: 'pick', q: 'A force pulls a sledge along at an angle. Which part moves it forwards?', o: [['the horizontal component', true], ['the vertical component', 'PH-RIGHTANGLE', 'The vertical part lifts; it does not pull forward'], ['neither', 'PH-RIGHTANGLE', 'The horizontal component pulls it along']] },

    'PRF-6a': { k: 'num', q: 'Forces of `6` N east and `8` N north act on an object. Calculate the size of the resultant.', unit: 'N', a: [10], w: { '14': ['PH-RIGHTANGLE', 'At right angles, use Pythagoras, not adding'], '2': ['PH-RIGHTANGLE', 'They are not opposite: use Pythagoras'] } },
    'PRF-6b': { k: 'pick', q: 'In a scale drawing of two forces at right angles, the resultant is', o: [['the line from the start of the first to the end of the second', true], ['the longer of the two forces', 'PH-RIGHTANGLE', 'Draw them tip to tail and join start to end'], ['the two lengths added', 'PH-RIGHTANGLE', 'At right angles they do not simply add']] },

    'PRF-7a': { k: 'pick', q: 'Three forces on an object in equilibrium, drawn tip to tail, form', o: [['a closed triangle', true], ['a straight line', 'PH-BALANCED', 'Forces in equilibrium close up'], ['an open shape with a gap', 'PH-BALANCED', 'A gap would be a resultant force']] },
    'PRF-7b': { k: 'pick', q: 'A picture hangs still from two strings. The resultant force on it is', o: [['zero', true], ['equal to its weight, downwards', 'PH-BALANCED', 'The tensions balance the weight'], ['upwards', 'PH-BALANCED', 'It is not moving, so the forces balance']] },
  },
  MIS: {
    'PH-RESULT': { t: 'Adds forces that act in opposite directions', check: 'PRF-2a',
      clash: 'A tug of war, 300 N against 280 N: which side wins, and by how much?',
      teach: ['Resultant: the single force with the same effect as all of them', 'Same direction: add. Opposite: subtract', 'Give the direction of the resultant too'],
      g: ['`10` N left and `4` N right. What is the size of the resultant, in N?', '6', '`10 − 4`, to the left.'] },
    'PH-BALANCED': { t: 'Thinks balanced forces mean no motion', check: 'PRF-3a',
      clash: 'A car cruising at a steady 70 mph: is there still a driving force?',
      teach: ['Balanced: resultant zero', 'The object stays still, or keeps moving at a steady velocity', 'Equilibrium: forces tip to tail make a closed shape'],
      g: ['A plane flies at a steady speed. Is the resultant force zero?', 'yes', 'Steady velocity means balanced forces.', 'it is zero|zero|0'] },
    'PH-RIGHTANGLE': { t: 'Adds forces at right angles as if in a line', check: 'PRF-6b',
      clash: 'Walk 3 m east then 4 m north. Are you 7 m from the start?',
      teach: ['At right angles: draw tip to tail, or use Pythagoras', 'Resultant = √(a² + b²); give the angle too', 'Resolving: one force → two at right angles with the same effect'],
      g: ['`3` N and `4` N at right angles. Resultant in N?', '5', '`√(9 + 16) = 5`.'] },
  },
};
