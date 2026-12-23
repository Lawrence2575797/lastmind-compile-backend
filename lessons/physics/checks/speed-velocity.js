// Check: Speed, velocity and distance–time graphs
module.exports = {
  lesson: 'speed-velocity',
  plan: ['psd.speedvel', 'psd.typical', 'psd.svt', 'psd.convert', 'psd.circle', 'psd.dtgraph', 'psd.gradient'],
  C: {
    'psd.speedvel': { t: 'Speed and velocity', main: 'PSD-1a', spare: 'PSD-1b', mis: 'PH-VECTOR' },
    'psd.typical': { t: 'Typical speeds', main: 'PSD-2a', spare: 'PSD-2b', mis: 'PH-TYPICAL' },
    'psd.svt': { t: 's = vt', main: 'PSD-3a', spare: 'PSD-3b', mis: 'PH-SVT' },
    'psd.convert': { t: 'Minutes, hours and km/h', main: 'PSD-4a', spare: 'PSD-4b', mis: 'PH-SECONDS' },
    'psd.circle': { t: 'Moving in a circle', main: 'PSD-5a', spare: 'PSD-5b', mis: 'PH-CIRCLE' },
    'psd.dtgraph': { t: 'Shapes on a distance–time graph', main: 'PSD-6a', spare: 'PSD-6b', mis: 'PH-DTGRAPH' },
    'psd.gradient': { t: 'Speed from the gradient', main: 'PSD-7a', spare: 'PSD-7b', mis: 'PH-DTGRAPH' },
  },
  Q: {
    'PSD-1a': { k: 'pick', q: 'Velocity is', o: [['speed in a given direction', true], ['the same as speed', 'PH-VECTOR', 'Velocity also has a direction'], ['distance travelled', 'PH-VECTOR', 'Velocity is a rate, with direction']] },
    'PSD-1b': { k: 'pick', q: 'Which tells you a velocity?', o: [['`20` m/s north', true], ['`20` m/s', 'PH-VECTOR', 'No direction: that is a speed'], ['`20` m north', 'PH-VECTOR', 'That is a displacement']] },

    'PSD-2a': { k: 'pick', q: 'A typical walking speed is about', o: [['`1.5` m/s', true], ['`15` m/s', 'PH-TYPICAL', 'That is car speed in town'], ['`0.1` m/s', 'PH-TYPICAL', 'Far too slow']] },
    'PSD-2b': { k: 'pick', q: 'The speed of sound in air is about', o: [['`330` m/s', true], ['`3` m/s', 'PH-TYPICAL', 'That is running speed'], ['`300 000 000` m/s', 'PH-TYPICAL', 'That is the speed of light']] },

    'PSD-3a': { k: 'num', q: 'A cyclist travels `900` m in `150` s. Calculate the average speed.', unit: 'm/s', a: [6], w: { '135000': ['PH-SVT', 'Multiplied instead of dividing'], '0.17': ['PH-SVT', 'Divided time by distance'] } },
    'PSD-3b': { k: 'num', q: 'A car travels at `25` m/s for `40` s. How far does it go?', unit: 'm', a: [1000], w: { '0.625': ['PH-SVT', 'Divided instead of multiplying'], '1.6': ['PH-SVT', 'Divided time by speed'] } },

    'PSD-4a': { k: 'num', q: 'A cyclist covers `900` m in `2.5` minutes. Calculate the speed in m/s.', unit: 'm/s', a: [6], w: { '360': ['PH-SECONDS', 'Used 2.5 minutes, not 150 s'] } },
    'PSD-4b': { k: 'num', q: 'Convert `90` km/h into m/s.', unit: 'm/s', a: [25], w: { '1.5': ['PH-SECONDS', '90 km is 90 000 m and an hour is 3600 s'], '324': ['PH-SECONDS', 'Divide by 3.6, do not multiply'] } },

    'PSD-5a': { k: 'text', q: 'A car drives round a roundabout at a constant speed. Explain why it is accelerating.', marks: 2,
      pts: [{ m: 'its direction is changing, so its velocity is changing', any: ['direction change|changes|changing', 'velocity change|changes|changing'], mis: 'PH-CIRCLE' },
        { m: 'acceleration is a change in velocity', any: ['acceleration change velocity', 'velocity changing => accelerating', 'changing velocity'], mis: 'PH-CIRCLE' }],
      good: ['Its direction is changing, so its velocity is changing, and a change in velocity is an acceleration.'],
      bad: [['It is speeding up.', 0], ['Its direction is changing.', 1]] },
    'PSD-5b': { k: 'pick', q: 'An object moves in a circle at constant speed. Its velocity is', o: [['changing, because its direction changes', true], ['constant, because its speed is constant', 'PH-CIRCLE', 'Velocity includes direction'], ['zero', 'PH-CIRCLE', 'It is moving']] },

    'PSD-6a': { k: 'pick', q: 'On a distance–time graph, a horizontal line means the object is', o: [['stationary', true], ['moving at a constant speed', 'PH-DTGRAPH', 'A sloping straight line is constant speed'], ['accelerating', 'PH-DTGRAPH', 'Distance is not changing at all']] },
    'PSD-6b': { k: 'pick', q: 'A distance–time graph curves upwards, getting steeper. The object is', o: [['speeding up', true], ['slowing down', 'PH-DTGRAPH', 'Steeper means faster'], ['stationary', 'PH-DTGRAPH', 'The distance is changing']] },

    'PSD-7a': { k: 'num', q: 'A straight line on a distance–time graph goes from `0` m at `0` s to `60` m at `20` s. Calculate the speed.', unit: 'm/s', a: [3], w: { '1200': ['PH-DTGRAPH', 'Gradient is distance ÷ time'], '0.33': ['PH-DTGRAPH', 'Divided time by distance'] } },
    'PSD-7b': { k: 'pick', q: 'To find the speed at one instant on a curved distance–time graph, you', o: [['draw a tangent there and find its gradient', true], ['divide the distance by the time at that point', 'PH-DTGRAPH', 'That gives the average from the start'], ['read the distance', 'PH-DTGRAPH', 'Speed is a gradient']] },
  },
  MIS: {
    'PH-TYPICAL': { t: 'Does not know typical speeds', check: 'PSD-2a',
      clash: 'Could a person walk 15 metres every second?',
      teach: ['Walking ~1.5 m/s; running ~3 m/s; cycling ~6 m/s', 'Car in town ~13 m/s; sound in air ~330 m/s'],
      g: ['About how fast is a typical cyclist, in m/s?', '6', 'About 6 m/s.'] },
    'PH-SVT': { t: 'Rearranges s = vt wrongly', check: 'PSD-3a',
      clash: 'Going further in the same time: faster or slower?',
      teach: ['Distance = speed × time; s = v t', 'Speed = distance ÷ time; time = distance ÷ speed', 'Average speed = total distance ÷ total time'],
      g: ['`100` m in `20` s. Speed in m/s?', '5', '`100 ÷ 20`.'] },
    'PH-CIRCLE': { t: 'Thinks constant speed means no acceleration', check: 'PSD-5b',
      clash: 'A car going round a bend at 30 mph: is its direction staying the same?',
      teach: ['Velocity has direction', 'In a circle the direction keeps changing, so velocity changes', 'Changing velocity = acceleration'],
      g: ['Is an object moving in a circle at steady speed accelerating?', 'yes', 'Its velocity changes direction.', 'it is|accelerating'] },
    'PH-DTGRAPH': { t: 'Misreads distance–time graphs', check: 'PSD-6a',
      clash: 'If the distance stays the same as time goes on, is it moving?',
      teach: ['Gradient = speed', 'Flat: stationary. Straight slope: constant speed. Getting steeper: speeding up', 'Curve: tangent gradient gives the speed at that instant'],
      g: ['On a distance–time graph, what does the gradient show?', 'speed', 'Change in distance ÷ change in time.', 'the speed|velocity'] },
  },
};
