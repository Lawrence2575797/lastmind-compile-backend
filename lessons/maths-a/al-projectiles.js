/* Lesson: Projectiles (Edexcel A level 9MA0, M7.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var ux = 20 * Math.cos(Math.PI / 6), uy = 10;
  var LESSON = {
    id: 'al-projectiles',
    subject: 'maths-a',
    title: 'Projectiles',
    spec: ['M7.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Split the motion' },
      { id: 'a-1', type: 'p', lines: ['A projectile moves freely under gravity (no air resistance, modelled as a particle)',
        '>horizontally: no force, so constant velocity $u\\cos\\alpha$',
        '>vertically: acceleration $g$ downwards, starting at $u\\sin\\alpha$; use suvat',
        '>the two directions share the same time $t$: that links them'] },
      { id: 'a-fig', type: 'fig', plot: { x: [0, 38], y: [0, 7], w: 440, h: 230, stepX: 5, gridX: 5, stepY: 1, gridY: 1, xLabel: 'x (m)', yLabel: 'y (m)', curves: [{ fn: function (x) { var t = x / ux; var y = uy * t - 4.9 * t * t; return y < -0.05 ? NaN : y; }, color: G }], dots: [{ at: [17.67, 5.10], label: 'max height 5.10 m', pos: 'n' }, { at: [35.35, 0], label: 'range 35.3 m', pos: 'nw' }], lines: [{ from: [0, 0], to: [6, 6 * Math.tan(Math.PI / 6)], color: B, arrow: true }] }, alt: 'Path of a ball projected at 20 m/s at 30° above the horizontal: a parabola reaching 5.10 m high and landing 35.3 m away.' },
      { id: 'a-ex', type: 'box', kind: 'example', title: '20 m s⁻¹ at 30° from level ground', lines: ['$u_x = 20\\cos 30° = 17.3$, $u_y = 20\\sin 30° = 10$',
        '>time of flight: $0 = 10t - 4.9t^2$, $t = \\dfrac{10}{4.9} = 2.04$ s',
        '>range: $17.3 \\times 2.04 = 35.3$ m',
        '>greatest height (vertical velocity $0$): $0 = 10^2 - 19.6h$, $h = 5.10$ m'] },

      { id: 'b-h', type: 'h', text: 'Other starting points' },
      { id: 'b-1', type: 'p', lines: ['Thrown horizontally at $15$ m s⁻¹ from $20$ m: $u_y = 0$',
        '>$20 = 4.9t^2$, $t = 2.02$ s; lands $15 \\times 2.02 = 30.3$ m away',
        '>at impact $v_x = 15$, $v_y = 19.8$: speed $24.8$ m s⁻¹ at $52.9°$ below the horizontal',
        'Projected at $25$ m s⁻¹ with $\\tan\\alpha = \\tfrac{3}{4}$ from $2$ m above the ground',
        '>$\\cos\\alpha = 0.8$, $\\sin\\alpha = 0.6$: $u_x = 20$, $u_y = 15$',
        '>$-2 = 15t - 4.9t^2$, $t = 3.19$ s, so it lands $63.8$ m away'] },

      { id: 'c-h', type: 'h', text: 'General results' },
      { id: 'c-1', type: 'p', lines: ['Eliminate $t$ using $t = \\dfrac{x}{u\\cos\\alpha}$ to get the path',
        '>$y = x\\tan\\alpha - \\dfrac{gx^2}{2u^2\\cos^2\\alpha}$: a parabola',
        'From level ground: time of flight $\\dfrac{2u\\sin\\alpha}{g}$, range $\\dfrac{u^2\\sin 2\\alpha}{g}$',
        '>so for a fixed speed the range is greatest at $\\alpha = 45°$',
        'Clearing a wall: put the wall’s $x$ into the path equation and compare $y$ with its height',
        '>$20$ m s⁻¹ at $30°$ at $x = 20$: $y = 5.01$ m, so it clears a $3$ m wall'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Vertical: sign convention and $a = -9.8$ (up positive)',
        'Speed at a point: combine $v_x$ and $v_y$ by Pythagoras; direction by $\\tan^{-1}\\dfrac{v_y}{v_x}$',
        'State the model’s assumptions when asked (particle, no air resistance)'] },
    ],
    questions: [
      { id: 'q1', marks: 6, tex: 'A ball is projected from level ground at $20$ m s⁻¹ at $30°$ above the horizontal. Find (a) the time of flight (b) the range (c) the greatest height.', scheme: 'B1 components 17.3 and 10. (a) M1 0 = 10t − 4.9t². A1 2.04 s. (b) A1 35.3 m. (c) M1 0 = 10² − 2(9.8)h. A1 5.10 m.' },
      { id: 'q2', marks: 5, tex: 'A stone is thrown horizontally at $15$ m s⁻¹ from the top of a cliff $20$ m high. Find how far from the base of the cliff it lands, and its speed and direction as it lands.', scheme: 'M1 20 = 4.9t². A1 t = 2.02 s, distance 30.3 m. M1 v_y = 9.8 × 2.02 = 19.8. A1 speed 24.8 m s⁻¹. A1 52.9° below the horizontal.' },
      { id: 'q3', marks: 5, tex: 'A particle is projected at $25$ m s⁻¹ at angle $\\alpha$ above the horizontal, where $\\tan\\alpha = \\tfrac{3}{4}$, from a point $2$ m above horizontal ground. Find the horizontal distance travelled before it hits the ground.', scheme: 'B1 u_x = 20, u_y = 15. M1 −2 = 15t − 4.9t². A1 4.9t² − 15t − 2 = 0. A1 t = 3.19. A1 63.8 m.' },
      { id: 'q4', marks: 4, tex: 'Show that the range on level ground of a projectile launched at speed $u$ and angle $\\alpha$ is $\\dfrac{u^2\\sin 2\\alpha}{g}$, and state the angle giving the greatest range.', scheme: 'M1 time 2u sin α/g. M1 range u cos α × time. A1 2u² sin α cos α/g = u² sin 2α/g. B1 α = 45°.' },
      { id: 'q5', marks: 3, tex: 'A ball is projected at $20$ m s⁻¹ at $30°$ from level ground towards a wall $3$ m high and $20$ m away. Determine whether it clears the wall.', scheme: 'M1 t = 20/17.32 = 1.155 s. M1 y = 10(1.155) − 4.9(1.155)². A1 5.01 m > 3 m, so it clears.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
