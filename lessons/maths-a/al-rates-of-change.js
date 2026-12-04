/* Lesson: Connected rates of change and forming differential equations (Edexcel A level 9MA0, P7.5, P7.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-rates-of-change',
    subject: 'maths-a',
    title: 'Connected rates of change and forming differential equations',
    spec: ['P7.5', 'P7.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Connected rates of change' },
      { id: 'a-1', type: 'p', lines: ['When two quantities are linked, their rates of change are linked by the chain rule',
        '>a balloon’s volume $V$ depends on its radius $r$; both change with time $t$',
        '>$\\dfrac{dV}{dt} = \\dfrac{dV}{dr} \\times \\dfrac{dr}{dt}$',
        'Method: write the rate you know and the rate you want; find the link derivative from a formula; multiply or divide'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'Inflating a balloon', lines: ['Air enters at $50$ cm³/s; find how fast $r$ grows when $r = 10$ cm',
        '>$V = \\tfrac{4}{3}\\pi r^3$, so $\\dfrac{dV}{dr} = 4\\pi r^2 = 400\\pi$',
        '>$\\dfrac{dr}{dt} = \\dfrac{dV/dt}{dV/dr} = \\dfrac{50}{400\\pi} = \\dfrac{1}{8\\pi} \\approx 0.0398$ cm/s',
        '>the bigger the balloon, the slower the radius grows for the same air flow'] },
      { id: 'a-fig', type: 'fig', geo: { w: 300, h: 260, view: [-6, 6, -1, 11], items: [
        { t: 'poly', pts: [[-5, 10], [5, 10], [0, 0]], color: B, w: 2 },
        { t: 'poly', pts: [[-2, 4], [2, 4], [0, 0]], fill: 'greenSoft', color: G, w: 1.6 },
        { t: 'seg', a: [0, 0], b: [0, 10], color: M, dash: true },
        { t: 'text', at: [2.6, 10], text: '5', pos: 'n' }, { t: 'text', at: [0.2, 7], text: '10', pos: 'e' },
        { t: 'text', at: [1, 4], text: 'r', color: G, pos: 'n' }, { t: 'text', at: [0.15, 2], text: 'h', color: G, pos: 'e' }] },
        alt: 'An inverted cone of radius 5 and height 10 holding water to depth h, with water-surface radius r; similar triangles give r = h/2.' },
      { id: 'a-ex2', type: 'box', kind: 'example', title: 'Filling a cone', lines: ['Inverted cone, radius $5$, height $10$; water in at $3$ cm³/s',
        '>similar triangles: $r = \\tfrac{h}{2}$, so $V = \\tfrac{1}{3}\\pi r^2 h = \\dfrac{\\pi h^3}{12}$',
        '>$\\dfrac{dV}{dh} = \\dfrac{\\pi h^2}{4}$; at $h = 4$, $4\\pi$',
        '>$\\dfrac{dh}{dt} = \\dfrac{3}{4\\pi} \\approx 0.239$ cm/s'] },

      { id: 'b-h', type: 'h', text: 'Forming differential equations' },
      { id: 'b-1', type: 'p', lines: ['A <b>differential equation</b> links a rate of change to the quantity itself',
        '>“the rate of change of $P$” is $\\dfrac{dP}{dt}$',
        '>“proportional to” brings in a constant $k$',
        '>“decreasing” gives a minus sign, keeping $k > 0$'] },
      { id: 'b-2', type: 'p', lines: ['Translating',
        '>population grows at a rate proportional to its size: $\\dfrac{dP}{dt} = kP$',
        '>a body cools at a rate proportional to the difference between its temperature and the room’s $20$ °C: $\\dfrac{d\\theta}{dt} = -k(\\theta - 20)$',
        '>a tank gains $20$ cm³/s and leaks at $0.5V$ cm³/s: $\\dfrac{dV}{dt} = 20 - 0.5V$',
        '>radius increases at a rate inversely proportional to the radius: $\\dfrac{dr}{dt} = \\dfrac{k}{r}$',
        'Solving them is in the Integration topic'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Units of the answer: cm/s, cm³/s and so on',
        'Substitute the specific value only after differentiating',
        'Decide the sign of each term from the words before writing $k$'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Air is pumped into a spherical balloon at $50$ cm³ s⁻¹. Find the rate at which the radius is increasing when the radius is $10$ cm.', scheme: 'B1 dV/dr = 4πr². M1 dr/dt = (dV/dt)/(dV/dr). A1 50/(400π). A1 0.0398 cm s⁻¹ (1/(8π)).' },
      { id: 'q2', marks: 5, tex: 'Water is poured at $3$ cm³ s⁻¹ into an inverted cone of radius $5$ cm and height $10$ cm. (a) Show that when the depth is $h$ cm, the volume is $V = \\dfrac{\\pi h^3}{12}$. (b) Find the rate at which the depth is increasing when $h = 4$.', scheme: '(a) M1 r = h/2 by similar triangles. A1 V = ⅓π(h/2)²h = πh³/12. (b) B1 dV/dh = πh²/4. M1 dh/dt = 3 ÷ 4π. A1 0.239 cm s⁻¹.' },
      { id: 'q3', marks: 2, tex: 'The temperature $\\theta$ °C of a cup of coffee falls at a rate proportional to the difference between its temperature and the room temperature of $20$ °C. Write down a differential equation for $\\theta$.', scheme: 'M1 dθ/dt proportional to (θ − 20). A1 dθ/dt = −k(θ − 20), k > 0.' },
      { id: 'q4', marks: 2, tex: 'Water flows into a tank at $20$ cm³ s⁻¹ and leaks out at a rate of $0.5V$ cm³ s⁻¹, where $V$ cm³ is the volume in the tank. Form a differential equation for $V$ and find the volume at which it stops changing.', scheme: 'B1 dV/dt = 20 − 0.5V. B1 dV/dt = 0 when V = 40 cm³.' },
      { id: 'q5', marks: 3, tex: 'Oil spreads in a circle whose radius $r$ increases at a rate inversely proportional to $r$. Show that the area of the circle increases at a constant rate.', scheme: 'B1 dr/dt = k/r. M1 dA/dt = 2πr × dr/dt. A1 = 2πk, constant.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
