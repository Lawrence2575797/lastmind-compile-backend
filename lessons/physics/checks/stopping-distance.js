// Check: Stopping distances
module.exports = {
  lesson: 'stopping-distance',
  plan: ['pss.sum', 'pss.thinking', 'pss.braking', 'pss.reaction', 'pss.energy', 'pss.double', 'pss.decel'],
  C: {
    'pss.sum': { t: 'Thinking + braking', main: 'PSS-1a', spare: 'PSS-1b', mis: 'PH-STOPPING' },
    'pss.thinking': { t: 'What affects thinking distance', main: 'PSS-2a', spare: 'PSS-2b', mis: 'PH-STOPPING' },
    'pss.braking': { t: 'What affects braking distance', main: 'PSS-3a', spare: 'PSS-3b', mis: 'PH-STOPPING' },
    'pss.reaction': { t: 'Reaction time', main: 'PSS-4a', spare: 'PSS-4b', mis: 'PH-REACTION' },
    'pss.energy': { t: 'Braking distance from energy', main: 'PSS-5a', spare: 'PSS-5b', mis: 'PH-EKSQ' },
    'pss.double': { t: 'Double the speed', main: 'PSS-6a', spare: 'PSS-6b', mis: 'PH-EKSQ' },
    'pss.decel': { t: 'Dangers of large decelerations', main: 'PSS-7a', spare: 'PSS-7b', mis: 'PH-STOPPING' },
  },
  Q: {
    'PSS-1a': { k: 'num', q: 'A car’s thinking distance is `12` m and its braking distance is `25` m. What is its stopping distance?', unit: 'm', a: [37], w: { '13': ['PH-STOPPING', 'Add them: stopping = thinking + braking'], '300': ['PH-STOPPING', 'Add, do not multiply'] } },
    'PSS-1b': { k: 'pick', q: 'Thinking distance is the distance travelled', o: [['during the driver’s reaction time', true], ['while the brakes are on', 'PH-STOPPING', 'That is braking distance'], ['from start to finish of a journey', 'PH-STOPPING', 'It is during the reaction time']] },

    'PSS-2a': { k: 'pick', q: 'Which increases thinking distance?', o: [['the driver being tired', true], ['an icy road', 'PH-STOPPING', 'Icy roads affect braking distance'], ['worn brakes', 'PH-STOPPING', 'Worn brakes affect braking distance']] },
    'PSS-2b': { k: 'num', q: 'A car travels at `20` m/s. The driver’s reaction time is `0.60` s. Calculate the thinking distance.', unit: 'm', a: [12], w: { '33.3': ['PH-STOPPING', 'Thinking distance = speed × reaction time'], '0.03': ['PH-STOPPING', 'Multiply speed by reaction time'] } },

    'PSS-3a': { k: 'text', q: 'Give two factors that increase a car’s braking distance, other than speed.', marks: 2,
      pts: [{ m: 'road condition (wet or icy)', any: ['wet|icy|ice|rain|snow|oil|slippery', 'road'], mis: 'PH-STOPPING' },
        { m: 'vehicle condition (worn tyres or brakes, more mass)', any: ['worn|bald tyres|brakes|tyre|tread', 'tyres|brakes', 'mass|heavier|load'], mis: 'PH-STOPPING', not: [['tired|tiredness|alcohol|drugs|phone|distracted'], 'PH-STOPPING', 'Those affect reaction time, so thinking distance', 'say'] }],
      good: ['An icy road and worn tyres.', 'A wet road and worn brakes.'],
      bad: [['Being tired.', 0], ['A wet road.', 1]] },
    'PSS-3b': { k: 'pick', q: 'Drinking alcohol mainly affects', o: [['thinking distance', true], ['braking distance', 'PH-STOPPING', 'Alcohol slows reactions: thinking distance'], ['neither', 'PH-STOPPING', 'It increases reaction time']] },

    'PSS-4a': { k: 'pick', q: 'A typical reaction time is', o: [['`0.2` to `0.9` s', true], ['`2` to `9` s', 'PH-REACTION', 'Far too long'], ['`0.002` s', 'PH-REACTION', 'Far too short']] },
    'PSS-4b': { k: 'text', q: 'Describe how to measure reaction time using a ruler.', marks: 2,
      pts: [{ m: 'someone drops a ruler without warning and you catch it', any: ['drop|drops|dropped ruler', 'catch|catches|caught'], mis: 'PH-REACTION' },
        { m: 'measure the distance it falls and convert it to a time using a table (repeat and average)', any: ['distance|far fallen|falls|fell', 'table|convert|conversion', 'repeat|mean|average'], mis: 'PH-REACTION' }],
      good: ['Someone drops a ruler between your fingers without warning and you catch it; the distance it fell is turned into a time using a table, repeated and averaged.'],
      bad: [['Use a stopwatch.', 0], ['Drop a ruler and catch it.', 1]] },

    'PSS-5a': { k: 'num', q: 'A `1000` kg car moves at `20` m/s. Its braking force is `8000` N. Calculate the braking distance.', unit: 'm', a: [25], w: { '2.5': ['PH-EKSQ', 'Square the speed: ½ × 1000 × 20²'], '50': ['PH-EKSQ', 'Remember the ½ in ½mv²'] } },
    'PSS-5b': { k: 'pick', q: 'When a car brakes, its kinetic energy is transferred to', o: [['the thermal store of the brakes', true], ['the chemical store of the fuel', 'PH-STORE', 'Braking heats the brakes'], ['the gravitational store', 'PH-STORE', 'The car stays at the same height']] },

    'PSS-6a': { k: 'pick', q: 'A car’s speed doubles. With the same braking force, its braking distance becomes about', o: [['four times as long', true], ['twice as long', 'PH-EKSQ', 'Kinetic energy goes up with speed squared'], ['the same', 'PH-EKSQ', 'More kinetic energy needs more work to remove']] },
    'PSS-6b': { k: 'pick', q: 'A car’s speed doubles. Its thinking distance becomes', o: [['twice as long', true], ['four times as long', 'PH-EKSQ', 'Thinking distance = speed × reaction time: it doubles'], ['the same', 'PH-STOPPING', 'More speed, more distance in the same reaction time']] },

    'PSS-7a': { k: 'text', q: 'Why is braking very hard at high speed dangerous?', marks: 2,
      pts: [{ m: 'a large braking force gives a large deceleration', any: ['large|big|huge deceleration', 'large|big braking force'], mis: 'PH-STOPPING' },
        { m: 'brakes can overheat, or the car can skid (lose control)', any: ['overheat|overheating|hot', 'skid|skidding|control'], mis: 'PH-STOPPING' }],
      good: ['The large braking force gives a large deceleration, which can make the brakes overheat or the car skid out of control.'],
      bad: [['It is loud.', 0], ['The car might skid.', 1]] },
    'PSS-7b': { k: 'pick', q: 'Seat belts and air bags reduce injuries because they', o: [['make the stop take longer, so the force is smaller', true], ['make the car stop sooner', 'PH-STOPPING', 'A longer stopping time means a smaller force'], ['reduce the car’s speed before a crash', 'PH-STOPPING', 'They act during the crash']] },
  },
  MIS: {
    'PH-STOPPING': { t: 'Mixes up what affects thinking and braking distance', check: 'PSS-2a',
      clash: 'Does a wet road change how quickly a driver reacts?',
      teach: ['Stopping = thinking + braking', 'Thinking: speed and reaction time (tiredness, alcohol, drugs, distraction)', 'Braking: speed, road (wet, icy) and car (tyres, brakes, mass)', 'Large decelerations: overheating brakes, skidding'],
      g: ['Does an icy road affect thinking or braking distance?', 'braking', 'It reduces friction.', 'braking distance'] },
    'PH-REACTION': { t: 'Unsure of reaction times or how to measure them', check: 'PSS-4a',
      clash: 'Could you react to a hazard in a thousandth of a second?',
      teach: ['Typical reaction time: 0.2 to 0.9 s', 'Ruler drop: catch it, convert the distance fallen into a time, repeat and average'],
      g: ['Roughly what is a typical reaction time, in seconds?', '0.5', 'Between 0.2 and 0.9 s.', '0.2|0.3|0.4|0.6|0.7|0.8|0.9'] },
  },
};
