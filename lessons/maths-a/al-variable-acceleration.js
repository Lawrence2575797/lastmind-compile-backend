/* Lesson: Variable acceleration and motion in two dimensions (Edexcel A level 9MA0, M7.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-variable-acceleration',
    subject: 'maths-a',
    title: 'Variable acceleration and motion in two dimensions',
    spec: ['M7.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Calculus for motion' },
      { id: 'a-1', type: 'p', lines: ['When acceleration changes, suvat no longer applies: use calculus',
        '>$v = \\dfrac{dr}{dt}$, $a = \\dfrac{dv}{dt} = \\dfrac{d^2r}{dt^2}$',
        '>going the other way: $r = \\displaystyle\\int v\\,dt$, $v = \\displaystyle\\int a\\,dt$, with a constant fixed by the starting conditions',
        'Differentiate to go from displacement towards acceleration; integrate to go back'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Turning back', lines: ['$v = 3t^2 - 12t + 9$ m s⁻¹, starting at the origin',
        '>at rest when $3(t - 1)(t - 3) = 0$: $t = 1$ and $t = 3$',
        '>$a = 6t - 12$; at $t = 1$, $a = -6$ m s⁻²',
        '>$s = t^3 - 6t^2 + 9t$ (constant $0$ since $s = 0$ at $t = 0$)',
        '>$s(1) = 4$, $s(3) = 0$: distance in the first $3$ s is $4 + 4 = 8$ m, although the displacement is $0$'] },
      { id: 'a-fig', type: 'fig', plot: { x: [0, 4], y: [-4, 10], w: 380, h: 250, stepX: 1, gridX: 1, stepY: 2, gridY: 2, xLabel: 't (s)', yLabel: 'v', curves: [{ fn: function (t) { return 3 * t * t - 12 * t + 9; }, color: G }], polylines: [{ pts: (function () { var p = [[1, 0]]; for (var i = 0; i <= 20; i++) { var t = 1 + 2 * i / 20; p.push([t, 3 * t * t - 12 * t + 9]); } return p; })(), color: 'none', fill: 'redSoft' }, { pts: (function () { var p = [[0, 0]]; for (var i = 0; i <= 20; i++) { var t = i / 20; p.push([t, 3 * t * t - 12 * t + 9]); } p.push([1, 0]); return p; })(), color: 'none', fill: 'greenSoft' }], labels: [{ at: [0.35, 2], text: '+4', color: G, pos: 'c' }, { at: [2, -1.4], text: '−4', color: R, pos: 'c' }] }, alt: 'Graph of v = 3t² − 12t + 9: positive from 0 to 1 (area 4) and negative from 1 to 3 (area −4), so the particle returns to its start at t = 3.' },
      { id: 'a-2', type: 'p', lines: ['Finding $v$ from $a$: $a = 4 - 2t$, at rest at $t = 0$',
        '>$v = 4t - t^2 + c$, $c = 0$',
        '>greatest velocity when $a = 0$: $t = 2$, $v = 4$ m s⁻¹'] },

      { id: 'b-h', type: 'h', text: 'Two dimensions' },
      { id: 'b-1', type: 'p', lines: ['Position as a vector: differentiate and integrate the $\\mathbf{i}$ and $\\mathbf{j}$ parts separately',
        '>$\\mathbf{r} = (t^2 - 4t)\\mathbf{i} + (3t + 1)\\mathbf{j}$',
        '>$\\mathbf{v} = (2t - 4)\\mathbf{i} + 3\\mathbf{j}$; speed at $t = 1$: $|-2\\mathbf{i} + 3\\mathbf{j}| = \\sqrt{13} = 3.61$ m s⁻¹',
        '>moving parallel to $\\mathbf{j}$ when the $\\mathbf{i}$ part is $0$: $t = 2$',
        '>$\\mathbf{a} = 2\\mathbf{i}$, constant'] },
      { id: 'b-2', type: 'p', lines: ['Constant acceleration vectors: the suvat formulae hold with vectors',
        '>$\\mathbf{v} = \\mathbf{u} + \\mathbf{a}t$, $\\mathbf{r} = \\mathbf{r}_0 + \\mathbf{u}t + \\tfrac{1}{2}\\mathbf{a}t^2$',
        '>$\\mathbf{u} = 2\\mathbf{i} - 3\\mathbf{j}$, $\\mathbf{a} = \\mathbf{i} + 2\\mathbf{j}$, $t = 4$: $\\mathbf{v} = 6\\mathbf{i} + 5\\mathbf{j}$, speed $\\sqrt{61} = 7.81$ m s⁻¹'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Use the starting conditions to find each constant of integration',
        'Distance: check for a change of direction (where $v = 0$) and add the parts',
        '“Parallel to $\\mathbf{i}$” means the $\\mathbf{j}$ part of the velocity is $0$'] },
    ],
    questions: [
      { id: 'q1', marks: 6, tex: 'A particle moves in a straight line from the origin $O$ with velocity $v = 3t^2 - 12t + 9$ m s⁻¹ at time $t$ s. (a) Find the times when it is at rest. (b) Find its acceleration at $t = 1$. (c) Find the total distance travelled in the first $3$ s.', scheme: '(a) M1 3t² − 12t + 9 = 0. A1 t = 1, 3. (b) A1 a = 6t − 12 = −6 m s⁻². (c) M1 s = t³ − 6t² + 9t. M1 s(1) = 4, s(3) = 0. A1 8 m.' },
      { id: 'q2', marks: 4, tex: 'A particle starts from rest with acceleration $a = 4 - 2t$ m s⁻². Find its maximum velocity.', scheme: 'M1 integrates: v = 4t − t² + c. A1 c = 0. M1 a = 0 at t = 2. A1 4 m s⁻¹.' },
      { id: 'q3', marks: 5, tex: 'A particle has position vector $\\mathbf{r} = (t^2 - 4t)\\mathbf{i} + (3t + 1)\\mathbf{j}$ m. (a) Find its speed when $t = 1$. (b) Find the time at which it is moving parallel to $\\mathbf{j}$.', scheme: '(a) M1 differentiates. A1 v = (2t − 4)i + 3j. M1 |−2i + 3j|. A1 √13 = 3.61 m s⁻¹. (b) B1 2t − 4 = 0, t = 2.' },
      { id: 'q4', marks: 3, tex: 'A particle has initial velocity $(2\\mathbf{i} - 3\\mathbf{j})$ m s⁻¹ and constant acceleration $(\\mathbf{i} + 2\\mathbf{j})$ m s⁻². Find its speed after $4$ s.', scheme: 'M1 v = u + at. A1 6i + 5j. A1 √61 = 7.81 m s⁻¹.' },
      { id: 'q5', marks: 3, tex: 'A particle’s velocity is $v = 6t - t^2$ m s⁻¹. Find its displacement from its starting point after $6$ s.', scheme: 'M1 ∫(6t − t²) dt = 3t² − t³/3. M1 limits 0 to 6. A1 36 m.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
