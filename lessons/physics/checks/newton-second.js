// Check: Newton's second law and Required practical 7
module.exports = {
  lesson: 'newton-second',
  plan: ['pn2.law', 'pn2.calc', 'pn2.resultant', 'pn2.steps', 'pn2.rp7', 'pn2.mass', 'pn2.friction'],
  C: {
    'pn2.law': { t: 'Acceleration, force and mass', main: 'PN2-1a', spare: 'PN2-1b', mis: 'PH-FMA' },
    'pn2.calc': { t: 'F = ma', main: 'PN2-2a', spare: 'PN2-2b', mis: 'PH-FMA' },
    'pn2.resultant': { t: 'Use the resultant force', main: 'PN2-3a', spare: 'PN2-3b', mis: 'PH-RESULT' },
    'pn2.steps': { t: 'Acceleration first, then force', main: 'PN2-4a', spare: 'PN2-4b', mis: 'PH-ACCEL' },
    'pn2.rp7': { t: 'Required practical 7: force', main: 'PN2-5a', spare: 'PN2-5b', mis: 'PH-RP7' },
    'pn2.mass': { t: 'Required practical 7: mass', main: 'PN2-6a', spare: 'PN2-6b', mis: 'PH-RP7' },
    'pn2.friction': { t: 'Why compensate for friction', main: 'PN2-7a', spare: 'PN2-7b', mis: 'PH-RP7' },
  },
  Q: {
    'PN2-1a': { k: 'pick', q: 'For the same mass, doubling the resultant force makes the acceleration', o: [['double', true], ['halve', 'PH-FMA', 'Acceleration is directly proportional to force'], ['stay the same', 'PH-FMA', 'More force, more acceleration']] },
    'PN2-1b': { k: 'pick', q: 'For the same force, doubling the mass makes the acceleration', o: [['halve', true], ['double', 'PH-FMA', 'Acceleration is inversely proportional to mass'], ['stay the same', 'PH-FMA', 'More mass, less acceleration']] },

    'PN2-2a': { k: 'num', q: 'A `1500` kg car accelerates at `2.0` m/s². Calculate the resultant force.', unit: 'N', a: [3000], w: { '750': ['PH-FMA', 'Divided instead of multiplying'], '1502': ['PH-FMA', 'Added instead of multiplying'] } },
    'PN2-2b': { k: 'num', q: 'A resultant force of `12` N acts on a `0.40` kg ball. Calculate its acceleration.', unit: 'm/s²', a: [30], w: { '4.8': ['PH-FMA', 'Multiplied instead of dividing'], '0.033': ['PH-FMA', 'Divided m by F'] } },

    'PN2-3a': { k: 'num', q: 'A `1500` kg car has an engine force of `4200` N and resistive forces of `600` N. Calculate its acceleration.', unit: 'm/s²', a: [2.4], w: { '2.8': ['PH-RESULT', 'Use the resultant force: 4200 − 600'], '3.2': ['PH-RESULT', 'Subtract the resistive forces, do not add'] } },
    'PN2-3b': { k: 'pick', q: 'In `F = ma`, F is', o: [['the resultant force', true], ['the largest force acting', 'PH-RESULT', 'Subtract opposing forces first'], ['the weight', 'PH-WEIGHT', 'It is the resultant of all the forces']] },

    'PN2-4a': { k: 'num', q: 'A `1000` kg car goes from rest to `12` m/s in `8.0` s. Calculate the resultant force.', unit: 'N', a: [1500], w: { '12000': ['PH-ACCEL', 'Find the acceleration first: 12 ÷ 8.0'], '96000': ['PH-ACCEL', 'Acceleration is Δv ÷ t, not × t'] } },
    'PN2-4b': { k: 'num', q: 'A `60` kg sprinter reaches `9.0` m/s from rest in `3.0` s. Calculate the resultant force.', unit: 'N', a: [180], w: { '540': ['PH-ACCEL', 'Find the acceleration first: 9.0 ÷ 3.0'], '1620': ['PH-ACCEL', 'Acceleration is Δv ÷ t'] } },

    'PN2-5a': { k: 'text', q: 'In Required practical 7, Part 1, why are masses moved from the trolley to the hanging holder, rather than new masses added?', marks: 2,
      pts: [{ m: 'so the total mass being accelerated stays the same', any: ['total mass same|constant|unchanged', 'mass same|constant', 'keep mass'], mis: 'PH-RP7' },
        { m: 'while the force increases (only one variable changes)', any: ['force increases|changes|bigger', 'only force', 'one variable', 'fair test'], mis: 'PH-RP7' }],
      good: ['So the total mass being accelerated stays the same while only the force increases.'],
      bad: [['To make it heavier.', 0], ['To keep the mass the same.', 1]] },
    'PN2-5b': { k: 'pick', q: 'In Part 1, a graph of acceleration against force is a straight line through the origin. This shows', o: [['acceleration is directly proportional to force', true], ['acceleration is inversely proportional to force', 'PH-FMA', 'A straight line through the origin is direct proportion'], ['force does not affect acceleration', 'PH-FMA', 'Acceleration rises with force']] },

    'PN2-6a': { k: 'pick', q: 'In Part 2, the force is kept the same and the trolley’s mass is increased. The acceleration', o: [['decreases', true], ['increases', 'PH-FMA', 'More mass, less acceleration for the same force'], ['stays the same', 'PH-FMA', 'a = F ÷ m']] },
    'PN2-6b': { k: 'pick', q: 'Light gates are used in Required practical 7 because', o: [['they time automatically, with no reaction time', true], ['they push the trolley', 'PH-RP7', 'They only measure'], ['they reduce friction', 'PH-RP7', 'They measure the time the card blocks the beam']] },

    'PN2-7a': { k: 'text', q: 'Why is the track tilted slightly to compensate for friction?', marks: 2,
      pts: [{ m: 'otherwise friction makes the resultant force smaller than the hanging weight', any: ['resultant force smaller|less', 'friction', 'force less|smaller than weight'], mis: 'PH-RP7' },
        { m: 'so the graph would not go through the origin', any: ['origin', 'not proportional', 'not through'], mis: 'PH-RP7' }],
      good: ['Otherwise friction makes the resultant force smaller than the hanging weight, so the graph would not go through the origin.'],
      bad: [['To make it faster.', 0], ['To cancel out friction.', 1]] },
    'PN2-7b': { k: 'pick', q: 'How do you know friction has been compensated for?', o: [['the trolley runs at a constant speed after a gentle push', true], ['the trolley does not move at all', 'PH-RP7', 'It should keep moving steadily'], ['the trolley accelerates down the slope on its own', 'PH-RP7', 'That is too steep a slope']] },
  },
  MIS: {
    'PH-FMA': { t: 'Rearranges F = ma wrongly or mixes up the proportions', check: 'PN2-1b',
      clash: 'Push an empty trolley and a full one equally hard. Which speeds up more?',
      teach: ['F = m × a (resultant force, in N)', 'a ∝ F (same mass); a ∝ 1/m (same force)', 'a = F ÷ m; m = F ÷ a'],
      g: ['`20` N on a `4` kg mass. Acceleration in m/s²?', '5', '`20 ÷ 4`.'] },
    'PH-RP7': { t: 'Unsure of the method or variables in Required practical 7', check: 'PN2-7b',
      clash: 'If you add new masses to the hanging holder, what else changes besides the force?',
      teach: ['Part 1: change force, keep total mass constant by moving masses from trolley to holder', 'Part 2: change trolley mass, keep force constant', 'Compensate for friction: constant speed after a gentle push', 'Light gates give the velocities with no reaction time'],
      g: ['In Part 2, which variable is kept the same?', 'force', 'The hanging mass is unchanged.', 'the force|hanging mass|pulling force'] },
  },
};
