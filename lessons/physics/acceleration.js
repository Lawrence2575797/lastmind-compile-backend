/* Lesson: Acceleration and velocity–time graphs (AQA GCSE Physics 8463, 4.5.6.1.5). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'acceleration',
    subject: 'physics',
    title: 'Acceleration and velocity–time graphs',
    spec: ['4.5.6.1.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Velocity is speed in a given direction, in m/s',
        'Gradient = change in y ÷ change in x',
        'Area of a rectangle = base × height; triangle = $\\tfrac{1}{2}$ base × height'] },

      { id: 'b-h', type: 'h', text: 'Acceleration' },
      { id: 'b-1', type: 'p', lines: ['<b>Acceleration</b>: the rate of change of velocity: how quickly velocity changes'] },
      { id: 'b-eq', type: 'eq', tex: 'a = \\frac{\\Delta v}{t}' },
      { id: 'b-2', type: 'p', lines: ['$a$ in m/s², $\\Delta v$ = change in velocity (final − initial) in m/s, $t$ in seconds',
        '>2 m/s² means the velocity goes up by 2 m/s every second',
        '<b>Deceleration</b>: slowing down, a <b>negative</b> acceleration'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A car goes from 12 m/s to 30 m/s in 6.0 s',
        '>$a = (30 - 12) \\div 6.0 =$ <b>3.0 m/s²</b>'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: deceleration', lines: ['20 m/s to rest in 8.0 s: $a = (0 - 20) \\div 8.0 =$ <b>−2.5 m/s²</b>'] },
      { id: 'b-3', type: 'p', lines: ['Estimate size: a walker starting off about 1 m/s²; a car 2 to 3 m/s²; a sports car 5 m/s²; free fall 9.8 m/s²'] },

      { id: 'c-h', type: 'h', text: 'Uniform acceleration' },
      { id: 'c-1', type: 'p', lines: ['Uniform (constant) acceleration, without time:'] },
      { id: 'c-eq', type: 'eq', tex: 'v^2 - u^2 = 2 a s' },
      { id: 'c-2', type: 'p', lines: ['$u$ = initial velocity, $v$ = final velocity, $a$ = acceleration, $s$ = distance'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A train accelerates uniformly from 10 m/s to 30 m/s at 0.50 m/s²',
        '>$30^2 - 10^2 = 2 \\times 0.50 \\times s$',
        '>$900 - 100 = 1.0 \\times s$, so $s =$ <b>800 m</b>'] },
      { id: 'c-3', type: 'p', lines: ['Falling freely near the Earth’s surface without air resistance: uniform acceleration of about <b>9.8 m/s²</b>'] },

      { id: 'd-h', type: 'h', text: 'Velocity–time graphs' },
      { id: 'd-1', type: 'p', lines: ['<b>Gradient = acceleration</b>',
        '><b>horizontal</b>: constant velocity',
        '><b>sloping up</b>: accelerating; <b>sloping down</b>: decelerating',
        '<b>Area under the graph = distance travelled</b> (or displacement)'] },
      { id: 'd-fig', type: 'fig', plot: { w: 500, h: 290, x: [0, 45], y: [0, 26], stepX: 5, stepY: 5, gridX: 5, gridY: 5, xLabel: 'time (s)', yLabel: 'velocity (m/s)', polylines: [{ pts: [[0, 0], [10, 20], [25, 20], [40, 0]], color: 'green' }], lines: [{ from: [10, 0], to: [10, 20], color: 'muted', dash: true }, { from: [25, 0], to: [25, 20], color: 'muted', dash: true }], labels: [{ at: [6.5, 5.5], text: 'A', color: 'ink', pos: 'c' }, { at: [17.5, 9], text: 'B', color: 'ink', pos: 'c' }, { at: [31, 5.5], text: 'C', color: 'ink', pos: 'c' }] }, alt: 'Velocity against time: speeds up from 0 to 20 metres per second over 10 seconds, constant to 25 seconds, then slows to rest at 40 seconds. Areas below: a triangle of 100 metres, a rectangle of 300 metres, a triangle of 150 metres.' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Finding values', lines: ['Acceleration at first: $20 \\div 10 =$ <b>2 m/s²</b>',
        'Distance = $\\tfrac{1}{2} \\times 10 \\times 20 + 15 \\times 20 + \\tfrac{1}{2} \\times 15 \\times 20 = 100 + 300 + 150 =$ <b>550 m</b>',
        'Deceleration at the end: $20 \\div 15 =$ <b>1.3 m/s²</b>'] },
      { id: 'd-2', type: 'p', lines: ['For a curved velocity–time graph the area is found by counting squares (Higher): each square is (width × height) in m'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['$a = \\Delta v \\div t$; unit m/s²',
        'Velocity–time graph: gradient = acceleration; area = distance',
        '$v^2 - u^2 = 2as$ (uniform acceleration)'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Put the sign in: final minus initial, negative if slowing',
        'Square the velocities first',
        'Counting squares: estimate, and say how many'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What does the gradient of a velocity–time graph show?', scheme: 'B1 acceleration.' },
      { id: 'q2', marks: 2, tex: 'A cyclist speeds up from 3.0 m/s to 9.0 m/s in 4.0 s. Calculate the acceleration.', scheme: 'M1 (9.0 − 3.0) ÷ 4.0. A1 1.5 m/s².' },
      { id: 'q3', marks: 2, tex: 'A car’s acceleration is 2.5 m/s² for 6.0 s from rest. Calculate its final speed.', scheme: 'M1 2.5 × 6.0. A1 15 m/s.' },
      { id: 'q4', marks: 3, tex: 'A velocity–time graph shows constant velocity of 12 m/s for 10 s, then uniform deceleration to rest in 5.0 s. Calculate the distance travelled.', scheme: 'M1 12 × 10 = 120 m. M1 ½ × 5.0 × 12 = 30 m. A1 150 m.' },
      { id: 'q5', marks: 2, tex: 'Explain what a negative gradient on a velocity–time graph shows.', scheme: 'B1 decreasing velocity. B1 deceleration (negative acceleration).' },
      { id: 'q6', marks: 3, tex: 'A car accelerates uniformly at 4.0 m/s² from rest over 50 m. Calculate its final speed.', scheme: 'M1 v² = 2 × 4.0 × 50. M1 v² = 400. A1 20 m/s.' },
      { id: 'q7', marks: 3, tex: 'A ball is dropped from a bridge and lands after falling 20 m, with negligible air resistance. Calculate its speed just before landing. (a = 9.8 m/s²)', scheme: 'M1 v² = 2 × 9.8 × 20. M1 v² = 392. A1 20 m/s (19.8).' },
      { id: 'q8', marks: 4, tex: 'A train brakes uniformly from 40 m/s to rest over 800 m. Calculate the deceleration and the time taken.', scheme: 'M1 0² − 40² = 2 × a × 800. A1 a = −1.0 m/s². M1 t = (0 − 40) ÷ (−1.0). A1 40 s.' },
      { id: 'q9', marks: 4, tex: 'Describe how you could use a velocity–time graph to find the distance travelled during the first 30 s of a journey in which the velocity increases unevenly.', scheme: 'B1 area under the curve between 0 and 30 s. B1 count the squares, estimating part squares. B1 multiply by the value (m) of one square, from velocity × time. B1 so the answer is an estimate (accept divide into strips / shapes).' },
      { id: 'q10', marks: 3, tex: 'A car accelerates uniformly from 8.0 m/s to 20 m/s over 84 m. Calculate its acceleration.', scheme: 'M1 20² − 8.0² = 2 × a × 84. M1 336 ÷ 168. A1 2.0 m/s².' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
