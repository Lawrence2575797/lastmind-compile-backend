/* Lesson: Friction (Edexcel A level 9MA0, M8.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-friction',
    subject: 'maths-a',
    title: 'Friction',
    spec: ['M8.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The friction model' },
      { id: 'a-1', type: 'p', lines: ['On a rough surface, friction acts along the surface, opposing motion (or the tendency to move)',
        '>it only grows as large as needed, up to a maximum: $F \\leq \\mu R$',
        '>$\\mu$ is the <b>coefficient of friction</b>, depending on the two surfaces',
        '><b>limiting</b> friction $F = \\mu R$ when the object is moving, or on the point of moving',
        'Check before assuming it moves: $10$ kg on rough ground with $\\mu = 0.4$ pushed by $30$ N',
        '>$F_{\\max} = 0.4 \\times 10g = 39.2$ N $> 30$ N: it stays put, and friction is just $30$ N'] },

      { id: 'b-h', type: 'h', text: 'Horizontal surfaces' },
      { id: 'b-1', type: 'p', lines: ['$5$ kg pulled by $30$ N horizontally, $\\mu = 0.3$',
        '>$R = 5g = 49$, $F = 0.3 \\times 49 = 14.7$ N',
        '>$30 - 14.7 = 5a$, $a = 3.06$ m s⁻²',
        'Pulled at $30°$ above the horizontal instead',
        '>vertically: $R + 30\\sin 30° = 5g$, so $R = 34$ N: the upward pull <b>reduces</b> the reaction',
        '>$F = 0.3 \\times 34 = 10.2$; $30\\cos 30° - 10.2 = 5a$, $a = 3.16$ m s⁻²'] },

      { id: 'c-h', type: 'h', text: 'Rough slopes' },
      { id: 'c-1', type: 'p', lines: ['Friction acts up the slope if the object slides (or would slide) down, and down the slope if it moves up',
        '>sliding down: $mg\\sin\\alpha - \\mu mg\\cos\\alpha = ma$, so $a = g(\\sin\\alpha - \\mu\\cos\\alpha)$',
        '>on the point of slipping with no other force: $\\mu = \\tan\\alpha$'] },
      { id: 'c-fig', type: 'fig', geo: { w: 360, h: 240, view: [-0.5, 7, -0.6, 4.2], items: [
        { t: 'poly', pts: [[0, 0], [6.5, 0], [6.5, 6.5 * Math.tan(Math.PI / 6)]], color: M, w: 2 },
        { t: 'poly', pts: [[3.3, 1.905], [4.339, 2.505], [3.739, 3.544], [2.7, 2.944]], color: B, fill: 'navySoft' },
        { t: 'vec', a: [3.52, 2.72], b: [3.52, 0.6], color: R, label: 'mg', pos: 'e' },
        { t: 'vec', a: [3.52, 2.72], b: [2.62, 4.28], color: G, label: 'R', pos: 'w' },
        { t: 'vec', a: [4.0, 3.0], b: [5.6, 3.92], color: B, label: 'F (up the slope)', pos: 'n' }] },
        alt: 'A block sliding down a rough slope: weight mg down, normal reaction R perpendicular to the slope, and friction F acting up the slope, against the motion.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Projected up a rough slope', lines: ['$8$ m s⁻¹ up a $30°$ slope, $\\mu = 0.25$',
        '>moving up, so friction acts down: deceleration $g(\\sin 30° + 0.25\\cos 30°) = 7.02$ m s⁻²',
        '>distance before stopping: $0 = 64 - 2(7.02)s$, $s = 4.56$ m',
        '>does it slide back? Weight component $mg\\sin 30°$ vs maximum friction $0.25mg\\cos 30°$: $0.5 > 0.217$, so yes'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Find $R$ first, by resolving perpendicular to the surface',
        'Friction direction flips when the motion does',
        '$F = \\mu R$ only when moving or about to move'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A $5$ kg box is pulled across rough horizontal ground ($\\mu = 0.3$) by a rope at $30°$ above the horizontal with tension $30$ N. Find the acceleration.', scheme: 'M1 R + 30 sin 30 = 5g. A1 R = 34. M1 30 cos 30 − 0.3R = 5a. A1 a = 3.16 m s⁻².' },
      { id: 'q2', marks: 3, tex: 'A $10$ kg crate rests on rough horizontal ground with $\\mu = 0.4$. A horizontal force of $30$ N is applied. Determine whether the crate moves, and find the friction force.', scheme: 'M1 F_max = 0.4 × 10g = 39.2. A1 30 < 39.2 so it does not move. A1 friction = 30 N.' },
      { id: 'q3', marks: 3, tex: 'A particle slides down a rough plane inclined at $20°$, with $\\mu = 0.2$. Find its acceleration.', scheme: 'M1 R = mg cos 20. M1 mg sin 20 − 0.2mg cos 20 = ma. A1 1.51 m s⁻².' },
      { id: 'q4', marks: 2, tex: 'A block is on the point of slipping down a rough plane inclined at $25°$. Show that $\\mu = \\tan 25°$ and evaluate it.', scheme: 'M1 mg sin 25 = μ mg cos 25. A1 μ = tan 25 = 0.466.' },
      { id: 'q5', marks: 5, tex: 'A particle is projected up a rough plane inclined at $30°$ at $8$ m s⁻¹, with $\\mu = 0.25$. Find how far up the plane it travels, and determine whether it then slides back down.', scheme: 'M1 friction acts down the plane. A1 deceleration g(sin 30 + 0.25 cos 30) = 7.02. A1 s = 4.56 m. M1 compares mg sin 30 with 0.25mg cos 30. A1 0.5 > 0.217, so it slides back.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
