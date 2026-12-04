/* Lesson: Constant acceleration (suvat) (Edexcel A level 9MA0, M7.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-suvat',
    subject: 'maths-a',
    title: 'Constant acceleration (suvat)',
    spec: ['M7.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The five formulae' },
      { id: 'a-1', type: 'p', lines: ['$s$ displacement, $u$ initial velocity, $v$ final velocity, $a$ acceleration (constant), $t$ time',
        'From the velocity–time graph, a straight line from $u$ to $v$ over time $t$',
        '>gradient: $a = \\dfrac{v - u}{t}$, so $v = u + at$',
        '>area of the trapezium: $s = \\tfrac{1}{2}(u + v)t$',
        '>substitute $v = u + at$: $s = ut + \\tfrac{1}{2}at^2$',
        '>substitute $u = v - at$: $s = vt - \\tfrac{1}{2}at^2$',
        '>eliminate $t$: $v^2 = u^2 + 2as$'] },
      { id: 'a-fig', type: 'fig', plot: { x: [0, 7], y: [0, 22], w: 360, h: 240, stepX: 1, gridX: 1, stepY: 4, gridY: 2, noTicks: true, xLabel: 't', yLabel: 'v', polylines: [{ pts: [[0, 0], [0, 4], [6, 19], [6, 0]], color: G, fill: 'greenSoft' }], lines: [{ from: [0, 4], to: [6, 4], color: M, dash: true }], labels: [{ at: [-0.1, 4], text: 'u', pos: 'w' }, { at: [6.1, 19], text: 'v', pos: 'e' }, { at: [3, -0.2], text: 't', pos: 's' }, { at: [3, 6], text: 's = area', color: B, pos: 'c' }, { at: [2.6, 15], text: 'gradient a', color: B, pos: 'c' }] }, alt: 'A straight-line velocity–time graph from u to v over time t: the gradient is a and the trapezium area underneath is s.' },
      { id: 'a-2', type: 'p', lines: ['Method: list the five letters, fill in the three you know, pick the formula without the one you neither know nor want',
        '>car at $4$ m s⁻¹ accelerating at $2.5$ m s⁻² for $6$ s: $v = 4 + 15 = 19$ m s⁻¹; $s = 24 + 45 = 69$ m',
        '>braking from $20$ m s⁻¹ to rest in $50$ m: $0 = 400 + 100a$, $a = -4$ m s⁻²; then $t = 5$ s'] },

      { id: 'b-h', type: 'h', text: 'Vertical motion under gravity' },
      { id: 'b-1', type: 'p', lines: ['Free fall: $a = g = 9.8$ m s⁻² downwards (ignoring air resistance)',
        '>choose up as positive: $a = -9.8$',
        '>at the highest point $v = 0$',
        '>ball thrown up at $14.7$ m s⁻¹: max height $0 = 14.7^2 - 19.6s$, $s = 11.0$ m; back to the start when $s = 0$: $t = 3$ s'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Thrown up from a cliff', lines: ['Up at $10$ m s⁻¹ from $25$ m above the sea; when does it hit the sea?',
        '>up positive: $s = -25$, $u = 10$, $a = -9.8$',
        '>$-25 = 10t - 4.9t^2$, so $4.9t^2 - 10t - 25 = 0$',
        '>$t = 3.50$ s (the negative root is rejected)',
        '>speed on impact: $v^2 = 100 + 2(9.8)(25) = 590$, $v = 24.3$ m s⁻¹'] },
      { id: 'b-2', type: 'p', lines: ['Two objects: write each displacement as a function of $t$ and set them equal (or use a shared distance)',
        '>car $A$ from rest at $2$ m s⁻², car $B$ passing at a constant $15$ m s⁻¹: $t^2 = 15t$, so $A$ catches $B$ after $15$ s, $225$ m on'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Only for <b>constant</b> acceleration',
        'Signs: choose a positive direction first',
        'Quadratics in $t$: check both roots make sense'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'A car travelling at $4$ m s⁻¹ accelerates uniformly at $2.5$ m s⁻² for $6$ s. Find its final speed and the distance travelled.', scheme: 'M1 v = u + at. A1 19 m s⁻¹. A1 s = 69 m.' },
      { id: 'q2', marks: 4, tex: 'A ball is thrown vertically upwards at $14.7$ m s⁻¹. Find the greatest height reached and the time taken to return to the point of projection.', scheme: 'M1 0 = 14.7² − 2(9.8)s. A1 11.0 m (11.025). M1 0 = 14.7t − 4.9t². A1 3 s.' },
      { id: 'q3', marks: 5, tex: 'A stone is thrown vertically upwards at $10$ m s⁻¹ from a point $25$ m above the sea. Find the time it takes to reach the sea and its speed as it hits the water.', scheme: 'M1 s = −25, u = 10, a = −9.8 in s = ut + ½at². A1 4.9t² − 10t − 25 = 0. A1 t = 3.50 s. M1 v² = 10² + 2(9.8)(25). A1 24.3 m s⁻¹.' },
      { id: 'q4', marks: 3, tex: 'A car braking uniformly comes to rest from $20$ m s⁻¹ in $50$ m. Find the deceleration and the time taken.', scheme: 'M1 0 = 20² + 2a(50). A1 deceleration 4 m s⁻². A1 t = 5 s.' },
      { id: 'q5', marks: 3, tex: 'Starting from $v = u + at$ and $s = \\tfrac{1}{2}(u + v)t$, show that $s = ut + \\tfrac{1}{2}at^2$.', scheme: 'M1 substitutes v = u + at. M1 s = ½(2u + at)t. A1 s = ut + ½at².' },
      { id: 'q6', marks: 4, tex: 'Car $A$ starts from rest at a junction with acceleration $2$ m s⁻². At the same moment car $B$ passes the junction at a constant $15$ m s⁻¹ in the same direction. Find when and where $A$ overtakes $B$.', scheme: 'M1 s_A = t². M1 s_B = 15t. M1 t² = 15t. A1 t = 15 s, 225 m from the junction.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
