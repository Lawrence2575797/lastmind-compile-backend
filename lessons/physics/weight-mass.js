/* Lesson: Gravity, weight and mass (AQA GCSE Physics 8463, 4.5.1.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'weight-mass',
    subject: 'physics',
    title: 'Gravity, weight and mass',
    spec: ['4.5.1.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Mass: how much matter is in an object, in kilograms (kg)',
        'A force is measured in newtons (N)',
        'Directly proportional: straight line through the origin'] },

      { id: 'b-h', type: 'h', text: 'Mass and weight' },
      { id: 'b-1', type: 'p', lines: ['<b>Mass</b>: the amount of matter; it is the <b>same everywhere</b>; a scalar',
        '<b>Weight</b>: the <b>force</b> acting on an object because of <b>gravity</b>; a vector',
        '>depends on the strength of the gravitational field: less on the Moon',
        'All objects with mass attract each other; the Earth is so big that its pull is strong',
        '><b>gravitational field strength</b> $g$: the force on each kilogram, in N/kg',
        '>about <b>9.8 N/kg</b> on Earth, 1.6 N/kg on the Moon'] },
      { id: 'b-eq', type: 'eq', tex: 'W = m g' },
      { id: 'b-2', type: 'p', lines: ['Weight is <b>directly proportional</b> to mass'] },
      { id: 'b-fig', type: 'fig', plot: { w: 480, h: 280, x: [0, 10], y: [0, 100], stepX: 2, stepY: 20, gridX: 1, gridY: 10, xLabel: 'mass (kg)', yLabel: 'weight (N)', polylines: [{ pts: [[0, 0], [10, 98]], color: 'green' }, { pts: [[0, 0], [10, 16]], color: 'navy' }], labels: [{ at: [6.3, 74], text: 'Earth: 9.8 N/kg', color: 'green', pos: 'w' }, { at: [7, 19], text: 'Moon: 1.6 N/kg', color: 'navy', pos: 'n' }] }, alt: 'Graph of weight against mass: two straight lines through the origin, steep for Earth and gentle for the Moon. Gradient is the gravitational field strength.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A 70 kg astronaut: on Earth $W = 70 \\times 9.8 =$ <b>686 N</b>',
        'On the Moon $W = 70 \\times 1.6 =$ <b>112 N</b>; the mass is still 70 kg'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: mass from weight', lines: ['A suitcase weighs 245 N on Earth: $m = 245 \\div 9.8 =$ <b>25 kg</b>'] },

      { id: 'c-h', type: 'h', text: 'Centre of mass' },
      { id: 'c-1', type: 'p', lines: ['<b>Centre of mass</b>: the point at which the weight of an object can be considered to act',
        '>for a uniform, symmetrical shape it is at the middle, on the axes of symmetry',
        'A suspended object comes to rest with its centre of mass <b>directly below</b> the point of suspension'] },
      { id: 'c-fig', type: 'fig', geo: { w: 500, h: 296, view: [0, 10, 0, 5.6], items: [{ t: 'poly', pts: [[2, 4.5], [3.5, 4.9], [4.7, 3.8], [4.3, 2], [2.5, 1.4], [1.5, 2.8]], color: 'ink', fill: 'greenSoft' }, { t: 'dot', at: [2.95, 4.6], color: 'red' }, { t: 'seg', a: [2.95, 4.6], b: [2.95, 0.5], color: 'navy', dash: true }, { t: 'rect', x0: 2.8, y0: 0.2, x1: 3.1, y1: 0.5, fill: 'navySoft', color: 'navy' }, { t: 'text', at: [2.95, 5.3], text: 'pin', color: 'red' }, { t: 'text', at: [3.2, 0.8], text: 'plumb line', color: 'navy', pos: 'e' }, { t: 'poly', pts: [[6.6, 4.5], [8.1, 4.9], [9.3, 3.8], [8.9, 2], [7.1, 1.4], [6.1, 2.8]], color: 'ink', fill: 'greenSoft' }, { t: 'seg', a: [7.55, 4.6], b: [7.55, 1.6], color: 'navy', dash: true }, { t: 'seg', a: [9.1, 3.65], b: [6.3, 2.65], color: 'navy', dash: true }, { t: 'dot', at: [7.55, 3.1], color: 'ink' }, { t: 'text', at: [7.6, 0.6], text: 'lines cross at the centre of mass', color: 'muted' }] }, alt: 'A flat irregular card hung from a pin, with a plumb line drawn down. The centre of mass is where two such lines cross.' },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Finding the centre of mass of a flat card', lines: ['Pin the card so that it hangs freely; wait for it to stop',
        'Hang a plumb line (a mass on a string) from the same pin and mark the line down the card',
        'Repeat from another point on the edge',
        'The lines cross at the centre of mass; balance it on a finger to check'] },

      { id: 'd-h', type: 'h', text: 'Measuring' },
      { id: 'd-1', type: 'p', lines: ['A <b>newtonmeter</b> (a calibrated spring balance) measures weight (force)',
        'A top-pan balance measures mass in grams or kg'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['$W = m g$; mass is measured in kg, weight in N',
        '<b>Centre of mass</b>: the point where the weight appears to act'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Weight” is a force: never answer in kg',
        'Moving to the Moon changes weight, not mass',
        'g is given in the paper; use its value'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is the unit of weight?', scheme: 'B1 newton (N).' },
      { id: 'q2', marks: 2, tex: 'Give two differences between mass and weight.', scheme: 'B1 mass is the amount of matter, weight is a force due to gravity. B1 mass is the same everywhere, weight changes with gravitational field strength (accept scalar/vector, kg/N).' },
      { id: 'q3', marks: 2, tex: 'Calculate the weight of a 4.0 kg cat on Earth. (g = 9.8 N/kg)', scheme: 'M1 4.0 × 9.8. A1 39 N (39.2).' },
      { id: 'q4', marks: 2, tex: 'An object weighs 80 N on the Moon, where g = 1.6 N/kg. Calculate its mass.', scheme: 'M1 80 ÷ 1.6. A1 50 kg.' },
      { id: 'q5', marks: 3, tex: 'A rock has a mass of 12 kg. Its weight on Mars is 44.4 N. Calculate the gravitational field strength on Mars, and compare the rock’s mass on Earth and Mars.', scheme: 'M1 44.4 ÷ 12. A1 3.7 N/kg. B1 the mass is the same (12 kg) on both.' },
      { id: 'q6', marks: 2, tex: 'Describe how the weight of an object changes when its mass is doubled, and how you know.', scheme: 'B1 it doubles. B1 weight is directly proportional to mass (W = mg).' },
      { id: 'q7', marks: 3, tex: 'Describe how to find the centre of mass of a flat irregular card.', scheme: 'B1 hang it freely and mark a vertical plumb line from the pin. B1 repeat from another point. B1 the centre of mass is where the lines cross.' },
      { id: 'q8', marks: 4, tex: 'A space probe has a weight of 1960 N on Earth (g = 9.8 N/kg). It lands on a planet where its weight is 740 N. Calculate the gravitational field strength on the planet, and explain why the probe’s mass on the planet is the same as on Earth.', scheme: 'M1 m = 1960 ÷ 9.8 = 200 kg. M1 g = 740 ÷ 200. A1 3.7 N/kg. B1 mass is the amount of matter, which does not change with the gravitational field.' },
      { id: 'q9', marks: 3, tex: 'An astronaut weighs 784 N on Earth (g = 9.8 N/kg). Calculate the weight on Mars (g = 3.7 N/kg).', scheme: 'M1 mass = 784 ÷ 9.8 = 80 kg. M1 80 × 3.7. A1 296 N.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
