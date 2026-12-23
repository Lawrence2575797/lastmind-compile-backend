// Check: Changes in momentum and safety
module.exports = {
  lesson: 'changes-in-momentum',
  plan: ['pcm.rate', 'pcm.calc', 'pcm.time', 'pcm.rebound', 'pcm.safety', 'pcm.compare'],
  C: {
    'pcm.rate': { t: 'Force = rate of change of momentum', main: 'PCM-1a', spare: 'PCM-1b', mis: 'PH-IMPULSE' },
    'pcm.calc': { t: 'F = mΔv/Δt', main: 'PCM-2a', spare: 'PCM-2b', mis: 'PH-IMPULSE' },
    'pcm.time': { t: 'Longer time, smaller force', main: 'PCM-3a', spare: 'PCM-3b', mis: 'PH-SAFETY' },
    'pcm.rebound': { t: 'Rebounds change momentum more', main: 'PCM-4a', spare: 'PCM-4b', mis: 'PH-MOMSIGN' },
    'pcm.safety': { t: 'Safety features', main: 'PCM-5a', spare: 'PCM-5b', mis: 'PH-SAFETY' },
    'pcm.compare': { t: 'Comparing stopping times', main: 'PCM-6a', spare: 'PCM-6b', mis: 'PH-SAFETY' },
  },
  Q: {
    'PCM-1a': { k: 'pick', q: 'Force is equal to', o: [['the rate of change of momentum', true], ['momentum × time', 'PH-IMPULSE', 'Divide the change in momentum by the time'], ['the total momentum', 'PH-IMPULSE', 'It is how fast momentum changes']] },
    'PCM-1b': { k: 'pick', q: '`F = mΔv/Δt` comes from putting which into `F = ma`?', o: [['`a = Δv/Δt`', true], ['`p = mv`', 'PH-IMPULSE', 'It uses a = change in velocity ÷ time'], ['`s = vt`', 'PH-IMPULSE', 'It uses the definition of acceleration']] },

    'PCM-2a': { k: 'num', q: 'A `0.40` kg ball moving at `20` m/s is stopped in `0.10` s. Calculate the average force on it.', unit: 'N', a: [80], w: { '0.8': ['PH-IMPULSE', 'Divide by the time, do not multiply'], '8': ['PH-IMPULSE', 'That is the change in momentum; divide by 0.10 s'] } },
    'PCM-2b': { k: 'num', q: 'A `70` kg person moving at `8.0` m/s is stopped by a force of `2800` N. How long does the stop take?', unit: 's', a: [0.2], w: { '5': ['PH-IMPULSE', 'Time = change in momentum ÷ force'], '0.0029': ['PH-IMPULSE', 'Use the change in momentum, 560 kg m/s'] } },

    'PCM-3a': { k: 'pick', q: 'The same change in momentum happens over a longer time. The force is', o: [['smaller', true], ['bigger', 'PH-SAFETY', 'Spreading the change over more time reduces the force'], ['the same', 'PH-SAFETY', 'F = change in momentum ÷ time']] },
    'PCM-3b': { k: 'text', q: 'Why does bending your knees when you land from a jump reduce the force on your legs?', marks: 2,
      pts: [{ m: 'it increases the time taken to stop', any: ['increase|increases|longer|more time', 'time longer|increases', 'take|takes longer', 'longer stop|stopping'], mis: 'PH-SAFETY' },
        { m: 'for the same change in momentum, so the force is smaller (rate of change of momentum smaller)', any: ['force smaller|less|decreases|reduced|lower', 'smaller|less force', 'rate change momentum smaller|less'], mis: 'PH-SAFETY' }],
      good: ['It increases the time taken to stop for the same change in momentum, so the force is smaller.'],
      bad: [['Knees are strong.', 0], ['It takes longer to stop.', 1]] },

    'PCM-4a': { k: 'num', q: 'A `0.060` kg tennis ball hits a racket at `25` m/s to the left and leaves at `35` m/s to the right. Calculate its change in momentum.', unit: 'kg m/s', a: [3.6], w: { '0.6': ['PH-MOMSIGN', 'Directions are opposite: change in velocity is 35 − (−25) = 60'], '2.1': ['PH-MOMSIGN', 'Include the momentum it arrived with'] } },
    'PCM-4b': { k: 'pick', q: 'A ball that bounces back from a wall has a bigger change in momentum than one that stops because', o: [['its velocity changes direction as well as falling to zero', true], ['it is moving faster', 'PH-MOMSIGN', 'Even at the same speed, reversing changes momentum more'], ['the wall is harder', 'PH-MOMSIGN', 'It is about the change in velocity']] },

    'PCM-5a': { k: 'text', q: 'Explain how a car’s crumple zone reduces injuries in a crash.', marks: 3,
      pts: [{ m: 'the front of the car crumples, so the car takes longer to stop', any: ['crumple|crumples|crush|folds', 'longer time|stop', 'increase|increases time', 'take|takes longer'], mis: 'PH-SAFETY' },
        { m: 'the change in momentum is the same', any: ['same change momentum', 'change momentum same', 'momentum change same'], mis: 'PH-SAFETY' },
        { m: 'so the force on the passengers is smaller', any: ['force smaller|less|decreases|reduced|lower', 'smaller|less force'], mis: 'PH-SAFETY' }],
      good: ['The front crumples so the car takes longer to stop. The change in momentum is the same, so the force on the passengers is smaller.'],
      bad: [['It protects the car.', 0], ['It makes the stop take longer.', 1]] },
    'PCM-5b': { k: 'pick', q: 'Which safety feature works by increasing the time taken to stop?', o: [['all of seat belts, air bags and cycle helmets', true], ['only air bags', 'PH-SAFETY', 'Seat belts stretch and helmet foam crushes too'], ['none: they all stop you faster', 'PH-SAFETY', 'Stopping faster would mean a bigger force']] },

    'PCM-6a': { k: 'num', q: 'A `60` kg person stops from `12` m/s in `0.50` s. Calculate the force.', unit: 'N', a: [1440], w: { '360': ['PH-IMPULSE', 'Divide by the time, do not multiply'], '720': ['PH-IMPULSE', 'That is the change in momentum'] } },
    'PCM-6b': { k: 'pick', q: 'The same person stops in `0.10` s instead of `0.50` s. The force is', o: [['five times bigger', true], ['five times smaller', 'PH-SAFETY', 'Less time, bigger force'], ['the same', 'PH-SAFETY', 'F = change in momentum ÷ time']] },
  },
  MIS: {
    'PH-IMPULSE': { t: 'Rearranges F = mΔv/Δt wrongly', check: 'PCM-1a',
      clash: 'Force is how quickly momentum changes. Should you divide or multiply by the time?',
      teach: ['F = m Δv ÷ Δt: force = change in momentum ÷ time', 'Change in momentum = force × time', 'Time = change in momentum ÷ force'],
      g: ['Change in momentum `10` kg m/s in `2` s. Force in N?', '5', '`10 ÷ 2`.'] },
    'PH-SAFETY': { t: 'Says safety features stop you faster or absorb force', check: 'PCM-3a',
      clash: 'Landing on a mat or on concrete: is the change in momentum the same?',
      teach: ['Same change in momentum, longer time → smaller force', 'Crumple zones, seat belts, air bags, helmets, mats all lengthen the stopping time'],
      g: ['A mat makes a landing take longer. Is the force bigger or smaller?', 'smaller', 'Same momentum change over more time.', 'less|lower|reduced'] },
  },
};
