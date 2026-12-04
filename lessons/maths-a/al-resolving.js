/* Lesson: Resolving forces and inclined planes (Edexcel A level 9MA0, M8.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var c = Math.cos(Math.PI / 6), s = Math.sin(Math.PI / 6);
  function rot(p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  var P0 = rot([4.4, 0]), C0 = add(P0, rot([0, 0.6]));
  var LESSON = {
    id: 'al-resolving',
    subject: 'maths-a',
    title: 'Resolving forces and inclined planes',
    spec: ['M8.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Components of a force' },
      { id: 'a-1', type: 'p', lines: ['A force $F$ at angle $\\theta$ to a direction has component $F\\cos\\theta$ along it and $F\\sin\\theta$ perpendicular to it',
        '>“resolving” means adding the components of all the forces in one chosen direction',
        'Resultant of several forces: resolve horizontally and vertically, then combine',
        '>$10$ N at $30°$ and $6$ N at $120°$ to the horizontal: $X = 10\\cos 30° + 6\\cos 120° = 5.66$, $Y = 10\\sin 30° + 6\\sin 120° = 10.20$',
        '>resultant $\\sqrt{X^2 + Y^2} = 11.7$ N at $\\tan^{-1}\\dfrac{Y}{X} = 61.0°$'] },

      { id: 'b-h', type: 'h', text: 'Equilibrium' },
      { id: 'b-1', type: 'p', lines: ['In equilibrium the components balance in <b>every</b> direction: resolve in two perpendicular directions',
        '>$4$ kg hanging from two strings at $30°$ and $60°$ to the vertical',
        '>horizontally: $T_1\\sin 30° = T_2\\sin 60°$',
        '>vertically: $T_1\\cos 30° + T_2\\cos 60° = 4g$',
        '>$T_1 = 33.9$ N, $T_2 = 19.6$ N'] },

      { id: 'c-h', type: 'h', text: 'Inclined planes' },
      { id: 'c-1', type: 'p', lines: ['Resolve parallel and perpendicular to the slope; only the weight needs splitting',
        '>component of weight down the slope: $mg\\sin\\alpha$',
        '>component into the slope: $mg\\cos\\alpha$, balanced by the normal reaction (no motion off the surface)',
        '>the angle between the weight and the perpendicular to the slope equals the slope angle $\\alpha$'] },
      { id: 'c-fig', type: 'fig', geo: { w: 380, h: 270, view: [-0.5, 7, -0.6, 4.4], items: [
        { t: 'poly', pts: [[0, 0], [6.5, 0], [6.5, 6.5 * Math.tan(Math.PI / 6)]], color: M, w: 2 },
        { t: 'poly', pts: [rot([3.8, 0]), rot([5, 0]), rot([5, 1.2]), rot([3.8, 1.2])], color: B, fill: 'navySoft' },
        { t: 'vec', a: C0, b: [C0[0], C0[1] - 2.2], color: R, label: 'mg', pos: 'e' },
        { t: 'vec', a: C0, b: add(C0, rot([0, 1.8])), color: G, label: 'R', pos: 'w' },
        { t: 'vec', a: C0, b: add(C0, rot([-1.9, 0])), color: B, label: 'mg sin α', pos: 'nw' },
        { t: 'arc', c: [0, 0], r: 1.1, from: 0, to: 30, color: R, w: 1.6 }, { t: 'text', at: [1.2, 0.3], text: 'α', color: R, pos: 'e' }] },
        alt: 'A block on a slope of angle α: weight mg straight down, normal reaction R perpendicular to the slope, and the component mg sin α acting down the slope.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Smooth slope', lines: ['$3$ kg released on a smooth slope at $30°$',
        '>down the slope: $3g\\sin 30° = 3a$, $a = 4.9$ m s⁻²',
        '>perpendicular: $R = 3g\\cos 30° = 25.5$ N'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Held by a horizontal force', lines: ['$2$ kg on a smooth $30°$ slope, held by a horizontal force $P$',
        '>along the slope: $P\\cos 30° = 2g\\sin 30°$, $P = 11.3$ N',
        '>perpendicular: $R = 2g\\cos 30° + P\\sin 30° = 22.6$ N (both press it into the slope)'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Choose directions that leave the fewest forces to split',
        'Every force must appear in each resolution (with $0$ if perpendicular)',
        '$\\sin$ along the slope, $\\cos$ into it, for the weight'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Two forces act on a particle: $10$ N at $30°$ above the horizontal and $6$ N at $120°$ to the horizontal (measured the same way). Find the magnitude and direction of the resultant.', scheme: 'M1 resolves both. A1 X = 5.66, Y = 10.20. A1 11.7 N. A1 61.0° above the horizontal.' },
      { id: 'q2', marks: 5, tex: 'A particle of mass $4$ kg hangs in equilibrium from two light strings, which make angles of $30°$ and $60°$ with the vertical. Find the tension in each string.', scheme: 'M1 resolves horizontally. M1 resolves vertically. A1 T₁ sin 30 = T₂ sin 60 and T₁ cos 30 + T₂ cos 60 = 4g. A1 T₁ = 33.9 N. A1 T₂ = 19.6 N.' },
      { id: 'q3', marks: 4, tex: 'A particle of mass $3$ kg is released from rest on a smooth plane inclined at $30°$ to the horizontal. Find its acceleration, the normal reaction, and its speed after travelling $2$ m.', scheme: 'M1 3g sin 30 = 3a. A1 4.9 m s⁻². B1 R = 25.5 N. A1 v = √(2 × 4.9 × 2) = 4.43 m s⁻¹.' },
      { id: 'q4', marks: 4, tex: 'A particle of mass $2$ kg rests in equilibrium on a smooth plane inclined at $30°$, held by a horizontal force of magnitude $P$ N. Find $P$ and the normal reaction.', scheme: 'M1 resolves along the plane: P cos 30 = 2g sin 30. A1 P = 11.3. M1 resolves perpendicular: R = 2g cos 30 + P sin 30. A1 R = 22.6 N.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
