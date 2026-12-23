// Check: Acceleration and velocity–time graphs
module.exports = {
  lesson: 'acceleration',
  plan: ['pac.def', 'pac.calc', 'pac.decel', 'pac.suvat', 'pac.freefall', 'pac.gradient', 'pac.area'],
  C: {
    'pac.def': { t: 'Acceleration: rate of change of velocity', main: 'PAC-1a', spare: 'PAC-1b', mis: 'PH-ACCEL' },
    'pac.calc': { t: 'a = Δv/t', main: 'PAC-2a', spare: 'PAC-2b', mis: 'PH-ACCEL' },
    'pac.decel': { t: 'Deceleration', main: 'PAC-3a', spare: 'PAC-3b', mis: 'PH-ACCEL' },
    'pac.suvat': { t: 'v² − u² = 2as', main: 'PAC-4a', spare: 'PAC-4b', mis: 'PH-SUVAT' },
    'pac.freefall': { t: 'Free fall at 9.8 m/s²', main: 'PAC-5a', spare: 'PAC-5b', mis: 'PH-ACCEL' },
    'pac.gradient': { t: 'Velocity–time gradient', main: 'PAC-6a', spare: 'PAC-6b', mis: 'PH-VTGRAPH' },
    'pac.area': { t: 'Area under a velocity–time graph', main: 'PAC-7a', spare: 'PAC-7b', mis: 'PH-VTGRAPH' },
  },
  Q: {
    'PAC-1a': { k: 'pick', q: 'An acceleration of `2` m/s² means', o: [['the velocity increases by `2` m/s every second', true], ['the object moves `2` m every second', 'PH-ACCEL', 'That is a speed of 2 m/s'], ['the object takes `2` s to stop', 'PH-ACCEL', 'Acceleration is change in velocity per second']] },
    'PAC-1b': { k: 'pick', q: 'The unit of acceleration is', o: [['m/s²', true], ['m/s', 'PH-ACCEL', 'That is velocity'], ['N', 'PH-ACCEL', 'That is force']] },

    'PAC-2a': { k: 'num', q: 'A car goes from `12` m/s to `30` m/s in `6.0` s. Calculate its acceleration.', unit: 'm/s²', a: [3], w: { '5': ['PH-ACCEL', 'Used the final velocity only; use the change, 18 m/s'], '7': ['PH-ACCEL', 'Added the velocities; subtract them'], '108': ['PH-ACCEL', 'Multiplied instead of dividing'] } },
    'PAC-2b': { k: 'num', q: 'A runner accelerates at `2.5` m/s² for `4.0` s from rest. What is her final velocity?', unit: 'm/s', a: [10], w: { '0.625': ['PH-ACCEL', 'Divided instead of multiplying'], '1.6': ['PH-ACCEL', 'Divided time by acceleration'] } },

    'PAC-3a': { k: 'num', q: 'A cyclist slows from `20` m/s to rest in `8.0` s. Calculate the acceleration.', unit: 'm/s²', a: [-2.5], w: { '2.5': ['PH-ACCEL', 'Slowing down: final − initial is negative'], '160': ['PH-ACCEL', 'Multiplied instead of dividing'] } },
    'PAC-3b': { k: 'pick', q: 'A deceleration is', o: [['a negative acceleration: slowing down', true], ['a constant speed', 'PH-ACCEL', 'Constant speed means no acceleration'], ['a change of direction only', 'PH-ACCEL', 'It means slowing down']] },

    'PAC-4a': { k: 'num', q: 'A train accelerates uniformly from `10` m/s to `30` m/s at `0.50` m/s². Calculate the distance it travels.', unit: 'm', a: [800], w: { '400': ['PH-SUVAT', 'Forgot the 2 in 2as'], '20': ['PH-SUVAT', 'Did not square the velocities'], '1600': ['PH-SUVAT', 'Divide by 2a, which is 1.0'] } },
    'PAC-4b': { k: 'num', q: 'A ball is dropped from rest and falls `20` m (`a = 9.8` m/s²). Calculate its speed when it lands.', unit: 'm/s', a: [19.8], tol: 0.1, w: { '392': ['PH-SUVAT', 'That is v²: take the square root'], '14': ['PH-SUVAT', 'Remember the 2: v² = 2 × 9.8 × 20'] } },

    'PAC-5a': { k: 'pick', q: 'An object falling freely near the Earth, with no air resistance, accelerates at about', o: [['`9.8` m/s²', true], ['`9.8` m/s', 'PH-ACCEL', 'That is a velocity unit'], ['more if it is heavier', 'PH-ACCEL', 'All objects fall with the same acceleration']] },
    'PAC-5b': { k: 'pick', q: 'A typical car pulling away accelerates at about', o: [['`2` to `3` m/s²', true], ['`50` m/s²', 'PH-ACCEL', 'Far more than free fall'], ['`0.01` m/s²', 'PH-ACCEL', 'Far too small']] },

    'PAC-6a': { k: 'pick', q: 'On a velocity–time graph, a horizontal line means', o: [['constant velocity', true], ['stationary', 'PH-VTGRAPH', 'That would be on the time axis, at v = 0'], ['constant acceleration', 'PH-VTGRAPH', 'A sloping straight line is constant acceleration']] },
    'PAC-6b': { k: 'num', q: 'A velocity–time graph rises in a straight line from `0` to `20` m/s in `10` s. What is the acceleration?', unit: 'm/s²', a: [2], w: { '200': ['PH-VTGRAPH', 'That is the area; the gradient is v ÷ t'], '0.5': ['PH-VTGRAPH', 'Divided time by velocity'] } },

    'PAC-7a': { k: 'num', q: 'A car accelerates uniformly from rest to `20` m/s in `10` s. Use the area under its velocity–time graph to find the distance.', unit: 'm', a: [100], w: { '200': ['PH-VTGRAPH', 'It is a triangle: ½ × base × height'], '2': ['PH-VTGRAPH', 'That is the gradient (acceleration)'] } },
    'PAC-7b': { k: 'pick', q: 'The area under a velocity–time graph gives', o: [['the distance travelled', true], ['the acceleration', 'PH-VTGRAPH', 'Acceleration is the gradient'], ['the speed', 'PH-VTGRAPH', 'Velocity is read off the y-axis']] },
  },
  MIS: {
    'PH-ACCEL': { t: 'Uses final velocity instead of change, or drops the sign', check: 'PAC-1a',
      clash: 'A car already at 12 m/s speeds up to 30 m/s. By how much did it speed up?',
      teach: ['Acceleration = change in velocity ÷ time; a = (v − u) ÷ t, in m/s²', 'Slowing down gives a negative acceleration', 'Free fall ≈ 9.8 m/s²; a car ≈ 2–3 m/s²'],
      g: ['`5` m/s to `15` m/s in `5` s. Acceleration in m/s²?', '2', '`(15 − 5) ÷ 5`.'] },
    'PH-SUVAT': { t: 'Forgets to square, the 2, or the square root in v² − u² = 2as', check: 'PAC-4a',
      clash: 'The equation has squares and a 2. Did you use them all?',
      teach: ['v² − u² = 2as for uniform acceleration', 'Square the velocities first', 'Divide by 2a for s; take the square root for v'],
      g: ['From rest, a = `2` m/s², s = `9` m. What is v², in m²/s²?', '36', '`2 × 2 × 9`.'] },
    'PH-VTGRAPH': { t: 'Mixes up gradient and area on a velocity–time graph', check: 'PAC-7b',
      clash: 'Velocity × time gives what? And velocity ÷ time?',
      teach: ['Gradient = acceleration', 'Area under the line = distance travelled', 'Horizontal: constant velocity; sloping down: decelerating'],
      g: ['What does the gradient of a velocity–time graph show?', 'acceleration', 'Change in velocity ÷ time.', 'the acceleration'] },
  },
};
