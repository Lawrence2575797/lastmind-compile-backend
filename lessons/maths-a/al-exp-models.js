/* Lesson: Exponential models (Edexcel A level 9MA0, P6.8). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-exp-models',
    subject: 'maths-a',
    title: 'Exponential models',
    spec: ['P6.8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'When a model is exponential' },
      { id: 'a-1', type: 'p', lines: ['Use $N = Ae^{kt}$ when the rate of change is proportional to the amount present',
        '>bacteria: more bacteria, more divisions per hour',
        '>radioactive decay: more atoms, more decays per second ($k < 0$)',
        '>$A$ is the value at $t = 0$; $k$ is the growth or decay constant',
        '>rate of change: $\\dfrac{dN}{dt} = kAe^{kt} = kN$'] },

      { id: 'b-h', type: 'h', text: 'Working with a model' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Growth', lines: ['$N = 200e^{0.3t}$ bacteria after $t$ hours',
        '>initial number: $200$',
        '>when does $N$ reach $1000$? $e^{0.3t} = 5$, $t = \\dfrac{\\ln 5}{0.3} = 5.36$ hours',
        '>rate of growth at $t = 5$: $\\dfrac{dN}{dt} = 60e^{1.5} = 269$ bacteria per hour'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Finding k from data', lines: ['A mass decays as $m = 100e^{-kt}$ grams; after $5$ days $m = 80$',
        '>$80 = 100e^{-5k}$, so $e^{-5k} = 0.8$, $k = \\dfrac{\\ln 1.25}{5} = 0.0446$',
        '>half-life: $e^{-kt} = 0.5$, $t = \\dfrac{\\ln 2}{k} = 15.5$ days'] },
      { id: 'b-fig', type: 'fig', plot: { x: [0, 80], y: [0, 100], w: 420, h: 280, stepX: 10, gridX: 10, stepY: 20, gridY: 10, xLabel: 't (minutes)', yLabel: 'T (°C)', curves: [{ fn: function (t) { return 20 + 70 * Math.exp(-0.05 * t); }, color: G }], lines: [{ from: [0, 20], to: [80, 20], color: M, dash: true }], dots: [{ at: [0, 90], label: '(0, 90)', pos: 'e' }], labels: [{ at: [60, 25], text: 'room temperature 20 °C', color: M, pos: 'c' }] }, alt: 'Cooling curve T = 20 + 70e^(−0.05t) starting at 90 °C and levelling towards the dashed line at 20 °C.' },
      { id: 'b-1', type: 'p', lines: ['Models with a constant added: cooling tea, $T = 20 + 70e^{-0.05t}$',
        '>starts at $90$ °C; as $t \\to \\infty$, $T \\to 20$ (room temperature)',
        '>reaches $50$ °C when $e^{-0.05t} = \\tfrac{3}{7}$, $t = 16.9$ minutes'] },

      { id: 'c-h', type: 'h', text: 'Limitations and refinement' },
      { id: 'c-1', type: 'p', lines: ['Exponential growth goes on forever; real populations run out of food or space',
        '>the model may fit early data but over-predict later',
        '>refinement: cap the growth, change $k$ over time, or add a constant',
        'Small numbers: a model predicting $2.7$ animals must be interpreted (whole animals)',
        'Comment using the context: name the resource or factor the model ignores'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Initial value: put $t = 0$',
        'Rate of change means differentiate, not substitute',
        'Long-term value: let $e^{-kt} \\to 0$'] },
    ],
    questions: [
      { id: 'q1', marks: 5, tex: 'The number of bacteria, $N$, after $t$ hours is modelled by $N = 200e^{0.3t}$. (a) State the initial number. (b) Find the time taken for $N$ to reach $1000$. (c) Find the rate of increase when $t = 5$.', scheme: '(a) B1 200. (b) M1 e^(0.3t) = 5. A1 t = 5.36 hours. (c) M1 dN/dt = 60e^(0.3t). A1 269 bacteria per hour.' },
      { id: 'q2', marks: 4, tex: 'A radioactive mass is modelled by $m = 100e^{-kt}$ grams after $t$ days. After $5$ days the mass is $80$ g. Find $k$, and the half-life of the substance.', scheme: 'M1 e^(−5k) = 0.8. A1 k = 0.0446. M1 e^(−kt) = 1/2, t = ln 2/k. A1 15.5 days.' },
      { id: 'q3', marks: 5, tex: 'The temperature of a cup of tea is $T = 20 + 70e^{-0.05t}$ °C, $t$ minutes after it is made. (a) Find the initial temperature. (b) Find when the temperature is $50$ °C. (c) Find the rate of cooling when $t = 10$. (d) State the long-term temperature.', scheme: '(a) B1 90 °C. (b) M1 70e^(−0.05t) = 30. A1 t = 16.9 min. (c) A1 dT/dt = −3.5e^(−0.5) = −2.12 °C per minute (cooling at 2.12 °C/min). (d) B1 20 °C.' },
      { id: 'q4', marks: 2, tex: 'Give one reason why $N = 200e^{0.3t}$ is unlikely to model the bacteria well for large $t$, and suggest a refinement.', scheme: 'B1 predicts unlimited growth; food or space runs out. B1 e.g. a model whose growth slows to a maximum (limiting) value.' },
      { id: 'q5', marks: 3, tex: 'The value of a car is modelled by $V = 18\\,000e^{-0.15t}$ pounds, $t$ years after purchase. Find the age at which the car is first worth less than £$5000$.', scheme: 'M1 e^(−0.15t) < 5/18. M1 t > ln(18/5)/0.15 = 8.54. A1 during the 9th year, about 8.5 years.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
