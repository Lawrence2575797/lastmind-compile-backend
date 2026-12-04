/* Lesson: Motion graphs (Edexcel A level 9MA0, M7.1, M7.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-motion-graphs',
    subject: 'maths-a',
    title: 'Motion graphs',
    spec: ['M7.1', 'M7.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Describing motion' },
      { id: 'a-1', type: 'p', lines: ['<b>Position</b>: where the object is, measured from a fixed origin',
        '<b>Displacement</b>: change in position, with direction; <b>distance</b>: total length travelled',
        '>walk $5$ m forward and $3$ m back: displacement $2$ m, distance $8$ m',
        '<b>Velocity</b>: rate of change of displacement; <b>speed</b>: its size',
        '<b>Acceleration</b>: rate of change of velocity',
        'Average speed $= \\dfrac{\\text{total distance}}{\\text{total time}}$; average velocity $= \\dfrac{\\text{displacement}}{\\text{time}}$'] },

      { id: 'b-h', type: 'h', text: 'Displacement–time graphs' },
      { id: 'b-1', type: 'p', lines: ['Gradient = velocity',
        '>straight line: constant velocity; horizontal line: at rest',
        '>negative gradient: moving back towards the origin',
        '>a curve: changing velocity (gradient of the tangent at a moment)'] },

      { id: 'c-h', type: 'h', text: 'Velocity–time graphs' },
      { id: 'c-1', type: 'p', lines: ['Gradient = acceleration; area between the graph and the time axis = displacement',
        '>area below the axis means moving backwards: subtract it for displacement, add its size for distance'] },
      { id: 'c-fig', type: 'fig', plot: { x: [0, 55], y: [0, 15], w: 420, h: 250, stepX: 10, gridX: 5, stepY: 4, gridY: 2, xLabel: 't (s)', yLabel: 'v (m s⁻¹)', polylines: [{ pts: [[0, 0], [10, 12], [40, 12], [50, 0], [0, 0]], color: G, fill: 'greenSoft' }], labels: [{ at: [6, 9], text: 'a = 1.2', color: B, pos: 'c' }, { at: [25, 6], text: 'area = 480 m', color: B, pos: 'c' }, { at: [48, 9], text: 'a = −1.2', color: B, pos: 'c' }] }, alt: 'Velocity–time graph: accelerate from 0 to 12 m/s in 10 s, constant for 30 s, then decelerate to rest in 10 s. The trapezium area is 480 m.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'A train between stations', lines: ['From rest to $12$ m s⁻¹ in $10$ s, steady for $30$ s, to rest in $10$ s',
        '>acceleration $= \\dfrac{12}{10} = 1.2$ m s⁻²',
        '>distance = trapezium area $= \\tfrac{1}{2}(30 + 50) \\times 12 = 480$ m',
        'Unknown time $T$ at top speed with a known total distance: write the area in terms of $T$ and solve'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Label axes with quantities and units when sketching',
        'Area for displacement; gradient for acceleration',
        'A v–t graph says nothing about where the object started'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A train starts from rest and accelerates uniformly to $12$ m s⁻¹ in $10$ s, travels at this speed for $30$ s, then decelerates uniformly to rest in $10$ s. Sketch the velocity–time graph and find the total distance travelled.', scheme: 'B1 trapezium shape with values marked. M1 area of trapezium. A1 ½(30 + 50) × 12. A1 480 m.' },
      { id: 'q2', marks: 2, tex: 'For the train in the previous question, find the acceleration in the first $10$ s and the deceleration in the last $10$ s.', scheme: 'B1 1.2 m s⁻². B1 1.2 m s⁻² (acceleration −1.2).' },
      { id: 'q3', marks: 4, tex: 'A car accelerates from rest to $V$ m s⁻¹ in $8$ s, stays at $V$ for $20$ s, then decelerates to rest in $12$ s. The total distance is $660$ m. Find $V$.', scheme: 'M1 area as a trapezium or three parts. A1 ½(20 + 40)V or 4V + 20V + 6V. M1 30V = 660. A1 V = 22.' },
      { id: 'q4', marks: 2, tex: 'A person walks $5$ m north then $3$ m south in $4$ s. Find the average speed and the average velocity.', scheme: 'B1 average speed 8/4 = 2 m s⁻¹. B1 average velocity 2/4 = 0.5 m s⁻¹ north.' },
      { id: 'q5', marks: 2, tex: 'Explain what the gradient of a displacement–time graph represents, and what a horizontal section means.', scheme: 'B1 gradient is velocity. B1 horizontal: velocity zero, at rest.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
