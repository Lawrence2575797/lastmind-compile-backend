/* Lesson: Stopping distances (AQA GCSE Physics 8463, 4.5.6.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'stopping-distance',
    subject: 'physics',
    title: 'Stopping distances',
    spec: ['4.5.6.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Speed in m/s: to change mph or km/h, use a table or 1 km/h = $\\tfrac{1}{3.6}$ m/s',
        'Work done by a force = force × distance = energy transferred',
        'Kinetic energy = $\\tfrac{1}{2} m v^2$',
        'Friction between brake and wheel'] },

      { id: 'b-h', type: 'h', text: 'Thinking and braking' },
      { id: 'b-eq', type: 'eq', tex: '\\text{stopping distance} = \\text{thinking distance} + \\text{braking distance}' },
      { id: 'b-1', type: 'p', lines: ['<b>Thinking distance</b>: distance travelled during the driver’s <b>reaction time</b>',
        '<b>Braking distance</b>: distance travelled while the brakes act'] },
      { id: 'b-fig', type: 'fig', geo: { w: 520, h: 189, view: [0, 12, 0, 3.8], items: [{ t: 'rect', x0: 0.5, y0: 0.6, x1: 11.5, y1: 0.9, fill: 'mutedSoft', color: 'muted' }, { t: 'rect', x0: 0.9, y0: 0.9, x1: 2.1, y1: 1.7, fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [2.1, 1.9], b: [5, 1.9], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [5, 1.9], b: [10.6, 1.9], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [3.5, 2.3], text: 'thinking', color: 'navy' }, { t: 'text', at: [7.8, 2.3], text: 'braking', color: 'red' }, { t: 'seg', a: [2.1, 3], b: [10.6, 3], color: 'muted', arrow: 'both', w: 1.6 }, { t: 'text', at: [6.3, 3.4], text: 'stopping distance', color: 'ink' }, { t: 'seg', a: [2.1, 0.9], b: [2.1, 3.2], color: 'muted', dash: true, w: 1.6 }, { t: 'seg', a: [5, 0.9], b: [5, 2.1], color: 'muted', dash: true, w: 1.6 }] }, alt: 'A road showing a car’s thinking distance followed by its braking distance, together the stopping distance.' },
      { id: 'b-2', type: 'p', lines: ['Thinking distance depends on <b>speed</b> and <b>reaction time</b>',
        '>tiredness, alcohol, drugs, distraction (phones), age make reaction time longer',
        '>thinking distance = speed × reaction time',
        'Braking distance depends on <b>speed</b>, <b>road condition</b> and <b>car condition</b>',
        '>wet or icy road, worn tyres, worn brakes, more mass'] },

      { id: 'c-h', type: 'h', text: 'Reaction time' },
      { id: 'c-1', type: 'p', lines: ['Typical reaction time 0.2 to 0.9 s'] },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Measuring reaction time', lines: ['A person drops a ruler between a student’s fingers without warning; the student catches it',
        'The distance fallen is recorded; a table converts distance to time',
        'Repeat several times and take a mean'] },
      { id: 'c-safe', type: 'box', kind: 'practical', title: 'Hazards and safety', lines: ['Catch carefully; do not use a heavy ruler; sit down so that the ruler does not hit feet'] },

      { id: 'd-h', type: 'h', text: 'Braking: energy' },
      { id: 'd-1', type: 'p', lines: ['Braking force does work on the car: kinetic energy is transferred to the thermal store of the brakes'] },
      { id: 'd-eq', type: 'eq', tex: '\\tfrac{1}{2} m v^2 = F \\times \\text{braking distance}' },
      { id: 'd-2', type: 'p', lines: ['Greater speed → much more kinetic energy → much longer braking distance',
        '>double the speed: kinetic energy <b>4 times</b>; same braking force, so distance about <b>4 times</b>'] },
      { id: 'd-fig', type: 'fig', plot: { w: 480, h: 280, x: [0, 10], y: [0, 110], stepX: 20, stepY: 20, gridX: 10, gridY: 20, xLabel: ' ', yLabel: 'distance (m)', rects: [{ x0: 0.8, x1: 2.2, y0: 0, y1: 9, label: '9', fill: 'navySoft', color: 'navy' }, { x0: 2.2, x1: 3.6, y0: 0, y1: 14, label: '14', fill: 'redSoft', color: 'red' }, { x0: 3.9, x1: 5.3, y0: 0, y1: 15, label: '15', fill: 'navySoft', color: 'navy' }, { x0: 5.3, x1: 6.7, y0: 0, y1: 38, label: '38', fill: 'redSoft', color: 'red' }, { x0: 6.9, x1: 8.3, y0: 0, y1: 21, label: '21', fill: 'navySoft', color: 'navy' }, { x0: 8.3, x1: 9.7, y0: 0, y1: 75, label: '75', fill: 'redSoft', color: 'red' }], labels: [{ at: [2.2, -8], text: '30 mph', color: 'ink', pos: 'c' }, { at: [5.3, -8], text: '50 mph', color: 'ink', pos: 'c' }, { at: [8.3, -8], text: '70 mph', color: 'ink', pos: 'c' }] }, alt: 'Bar chart of thinking and braking distance at 30, 50 and 70 miles per hour from the highway code: 9 and 14, 15 and 38, 21 and 75 metres.' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A car at 20 m/s; reaction time 0.60 s; braking force 8000 N; mass 1000 kg',
        '>thinking = $20 \\times 0.60 =$ 12 m',
        '>kinetic energy = $\\tfrac{1}{2} \\times 1000 \\times 400 = 200\\,000$ J',
        '>braking = $200\\,000 \\div 8000 =$ 25 m',
        '>stopping = <b>37 m</b>'] },

      { id: 'e-h', type: 'h', text: 'Large decelerations' },
      { id: 'e-1', type: 'p', lines: ['Braking hard needs a large force',
        '>large deceleration can lead to <b>overheating brakes</b> and <b>loss of control</b> (skidding)',
        'The greater the braking force, the greater the deceleration',
        'Safety features (Higher idea): seat belts, air bags and crumple zones make the stop last longer, so the force is smaller'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Stopping distance = thinking distance + braking distance',
        'Reaction time: time between seeing a hazard and acting'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['State which distance a factor affects: reaction time → thinking; road surface → braking',
        'Link: speed affects <b>both</b>',
        'If speed doubles, thinking doubles but braking is about 4 times'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Define thinking distance and braking distance.', scheme: 'B1 thinking: distance travelled during the reaction time. B1 braking: distance travelled while the brakes are applied.' },
      { id: 'q2', marks: 2, tex: 'Calculate the thinking distance at 15 m/s with a reaction time of 0.80 s.', scheme: 'M1 15 × 0.80. A1 12 m.' },
      { id: 'q3', marks: 2, tex: 'Give two factors that increase the thinking distance and one factor that increases the braking distance.', scheme: 'B1 two of: tiredness, alcohol, drugs, distraction, speed. B1 one of: wet or icy road, worn tyres or brakes, greater mass, speed.' },
      { id: 'q4', marks: 3, tex: 'Explain why doubling the speed of a car makes its braking distance about four times as long.', scheme: 'B1 kinetic energy depends on speed squared, so it is four times as large. B1 the braking force is the same. B1 work done = force × distance, so the distance is four times greater.' },
      { id: 'q5', marks: 2, tex: 'Explain why a driver using a phone is more likely to have an accident.', scheme: 'B1 reaction time is longer. B1 so the thinking (and stopping) distance is longer.' },
      { id: 'q6', marks: 4, tex: 'A 1200 kg car is travelling at 25 m/s. It is stopped by a braking force of 7500 N. Calculate the kinetic energy and the braking distance.', scheme: 'M1 ½ × 1200 × 25². A1 375 000 J. M1 375 000 ÷ 7500. A1 50 m.' },
      { id: 'q7', marks: 2, tex: 'Explain how braking makes brakes hot.', scheme: 'B1 friction does work on the brakes. B1 transferring energy from the kinetic store of the car to the thermal store of the brakes.' },
      { id: 'q8', marks: 2, tex: 'State two dangers of very large braking forces.', scheme: 'B1 overheating brakes. B1 loss of control / skidding.' },
      { id: 'q9', marks: 6, tex: 'A driver travels at 30 m/s. Explain how tiredness, the condition of the car and the road, and the speed affect the stopping distance, and how the braking process transfers energy.', scheme: 'Levels marking. Indicative content: stopping = thinking + braking; tiredness: longer reaction time, so longer thinking distance; speed increases both, thinking in proportion, braking with speed squared; kinetic energy = ½mv², four times for double speed; work done by braking force, F × d; friction between brakes and wheels, transferred to thermal store; worn brakes or tyres: smaller braking force, longer braking distance; wet or icy road: less friction between tyre and road; larger mass: greater kinetic energy. Level 3 (5–6): several factors explained with energy and distance links. Level 2 (3–4): some factors linked to thinking or braking. Level 1 (1–2): simple statements.' },
      { id: 'q10', marks: 4, tex: 'Explain how the stopping distance changes when a car travels faster on a wet road.', scheme: 'B1 thinking distance increases because the car travels further in the same reaction time. B1 braking distance increases because there is more kinetic energy to transfer. B1 a wet road reduces friction, so braking distance is longer still. B1 stopping distance is the sum of the two, so it increases.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
