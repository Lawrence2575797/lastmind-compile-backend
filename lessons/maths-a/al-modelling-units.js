/* Lesson: Modelling in mechanics, quantities and units (Edexcel A level 9MA0, M6). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-modelling-units',
    subject: 'maths-a',
    title: 'Modelling in mechanics, quantities and units',
    spec: ['M6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'SI units' },
      { id: 'a-1', type: 'p', lines: ['Base units: length in metres (m), time in seconds (s), mass in kilograms (kg)',
        'Derived units are built from these',
        '>velocity: m s⁻¹; acceleration: m s⁻²',
        '>force: newton (N), $1$ N $= 1$ kg m s⁻² (from $F = ma$)',
        '>weight is a force: $W = mg$, with $g = 9.8$ m s⁻² unless told otherwise',
        '>moment of a force: newton metre (N m)',
        'Convert before calculating: $72$ km h⁻¹ $= \\dfrac{72\\,000}{3600} = 20$ m s⁻¹'] },

      { id: 'b-h', type: 'h', text: 'Scalars and vectors' },
      { id: 'b-1', type: 'p', lines: ['<b>Scalar</b> (size only): distance, speed, mass, time',
        '<b>Vector</b> (size and direction): displacement, velocity, acceleration, force',
        '>in one dimension, the sign gives the direction: choose a positive direction and stick to it'] },

      { id: 'c-h', type: 'h', text: 'Modelling assumptions' },
      { id: 'c-1', type: 'p', lines: ['A mathematical model simplifies the real situation so it can be calculated; each word has a precise meaning',
        '><b>particle</b>: the object’s size is ignored; its mass acts at a single point (no rotation, no air resistance from its shape)',
        '><b>light</b> (string, rod): its mass is ignored, so the tension is the same throughout',
        '><b>inextensible</b> string: it does not stretch, so connected objects share the same speed and acceleration',
        '><b>smooth</b> surface or pulley: no friction',
        '><b>rough</b> surface: friction acts',
        '><b>rigid</b> rod: does not bend; <b>uniform</b>: mass evenly spread, so its weight acts at the centre',
        '><b>lamina</b>: a flat object with area but negligible thickness',
        '>air resistance is usually ignored, and $g$ taken as constant'] },
      { id: 'c-2', type: 'p', lines: ['Refining a model: add back what was ignored (air resistance, friction, the object’s size) and compare predictions with real data',
        '>a model that ignores air resistance predicts a falling ball lands sooner and faster than it really does'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Give answers in SI units, with units written',
        'Use $g = 9.8$ and give answers to $2$ or $3$ significant figures (more is not justified)',
        'When asked about an assumption, say what it means <b>and</b> its effect in context'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Convert $72$ km h⁻¹ into m s⁻¹.', scheme: 'M1 72 × 1000 ÷ 3600. A1 20 m s⁻¹.' },
      { id: 'q2', marks: 2, tex: 'Express the newton in terms of the SI base units, explaining where the expression comes from.', scheme: 'B1 kg m s⁻². B1 from F = ma: mass (kg) × acceleration (m s⁻²).' },
      { id: 'q3', marks: 4, tex: 'Two boxes are joined by a string passing over a pulley. State what is meant by modelling (a) the boxes as particles (b) the string as light and inextensible (c) the pulley as smooth.', scheme: '(a) B1 their dimensions are ignored; mass acts at a point. (b) B1 light: tension is the same throughout. B1 inextensible: both boxes have the same acceleration. (c) B1 no friction at the pulley.' },
      { id: 'q4', marks: 2, tex: 'Find the weight of a $5$ kg mass and state its units.', scheme: 'M1 5 × 9.8. A1 49 N.' },
      { id: 'q5', marks: 2, tex: 'A tennis ball is modelled as a particle moving freely under gravity. State one limitation of this model and its effect on predicted times of flight.', scheme: 'B1 ignores air resistance (or spin, or size). B1 the model will predict a different (usually shorter) time of flight than in reality, e.g. air resistance slows the ball.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
