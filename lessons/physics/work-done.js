/* Lesson: Work done and energy transfer (AQA GCSE Physics 8463, 4.5.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'work-done',
    subject: 'physics',
    title: 'Work done and energy transfer',
    spec: ['4.5.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Force in newtons (N), distance in metres (m)',
        'Energy in joules (J)',
        'Newton-metres (N m) is another name for joules here'] },

      { id: 'b-h', type: 'h', text: 'What work is' },
      { id: 'b-1', type: 'p', lines: ['When a force moves an object, <b>work is done</b>: energy is transferred'] },
      { id: 'b-eq', type: 'eq', tex: 'W = F s' },
      { id: 'b-2', type: 'p', lines: ['$W$ in joules, $F$ in newtons, $s$ is the distance moved <b>in the direction of the force</b> in metres',
        '<b>1 joule</b> = the work done when a force of 1 N moves an object 1 m: 1 J = 1 N m',
        'Work done = energy transferred'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A force of 25 N pushes a trolley 8.0 m',
        '>$W = 25 \\times 8.0 =$ <b>200 J</b>'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: lifting', lines: ['A 12 kg bag is lifted 1.5 m',
        '>force needed = weight = $12 \\times 9.8 = 117.6$ N',
        '>$W = 117.6 \\times 1.5 =$ <b>176 J</b>'] },

      { id: 'c-h', type: 'h', text: 'Work against friction' },
      { id: 'c-1', type: 'p', lines: ['Moving an object <b>against friction</b>: work is done and the energy goes to <b>thermal stores</b>',
        '>the object and the surface <b>heat up</b>',
        'If it moves at a steady speed on a level surface, force = friction, and all the work goes to the thermal stores'] },
      { id: 'c-fig', type: 'fig', geo: { w: 460, h: 189, view: [0, 10, 0, 3.6], items: [{ t: 'rect', x0: 0.5, y0: 0.6, x1: 9.5, y1: 0.9, fill: 'mutedSoft', color: 'muted' }, { t: 'rect', x0: 3.6, y0: 0.9, x1: 5.6, y1: 2.2, fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [5.6, 1.6], b: [7.6, 1.6], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [6.6, 2.1], text: 'pull', color: 'red' }, { t: 'seg', a: [3.6, 1.6], b: [1.6, 1.6], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [2.6, 2.1], text: 'friction', color: 'navy' }, { t: 'seg', a: [3, 0.3], b: [6.8, 0.3], color: 'muted', arrow: 'both', w: 1.6 }, { t: 'text', at: [4.9, -0.1], text: '', color: 'ink' }, { t: 'text', at: [5, 3.1], text: 'energy to thermal stores of box and floor', color: 'red' }] }, alt: 'A box pulled along a rough floor; the work done by the force goes to the thermal stores of the box and floor.' },

      { id: 'd-h', type: 'h', text: 'Work from a graph' },
      { id: 'd-1', type: 'p', lines: ['Force–distance graph: <b>area under it = work done</b>'] },
      { id: 'd-fig', type: 'fig', plot: { w: 440, h: 230, x: [0, 8], y: [0, 30], stepX: 1, stepY: 10, gridX: 1, gridY: 5, xLabel: 'distance (m)', yLabel: 'force (N)', rects: [{ x0: 0, x1: 5, y0: 0, y1: 20, fill: 'greenSoft', color: 'green' }], labels: [{ at: [2.5, 10], text: 'area = 20 × 5 = 100 J', color: 'ink', pos: 'c' }] }, alt: 'Force against distance graph: a constant force of 20 newtons over 5 metres, area shaded 100 joules.' },

      { id: 'e-h', type: 'h', text: 'Where the energy goes' },
      { id: 'e-1', type: 'p', lines: ['Work done by a driving force → kinetic store (if it speeds up) + thermal store (friction)',
        'Stretched spring: work done stored as elastic potential energy',
        'Car braking: kinetic store → thermal store of the brakes'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: braking', lines: ['A car stops over 40 m; braking force is 6000 N',
        '>work done = $6000 \\times 40 =$ <b>240 000 J</b>, all from the car’s kinetic store'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Work done</b> = force × distance moved in the direction of the force',
        '1 J = 1 N m; work done = energy transferred'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['If there is no movement, no work is done, however hard you push',
        'Use the distance <b>along the force</b>',
        'If a question gives mass and height, use weight × height'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is the unit of work done?', scheme: 'B1 joule (J).' },
      { id: 'q2', marks: 2, tex: 'A force of 40 N moves a box 3.0 m. Calculate the work done.', scheme: 'M1 40 × 3.0. A1 120 J.' },
      { id: 'q3', marks: 2, tex: 'A man pushes a car with 200 N but it does not move. How much work is done? Explain.', scheme: 'B1 none (0 J). B1 because the car does not move / distance is 0.' },
      { id: 'q4', marks: 2, tex: 'Calculate the work done by a person of mass 55 kg climbing 4.0 m. (g = 9.8 N/kg)', scheme: 'M1 55 × 9.8 × 4.0. A1 2160 J (2156).' },
      { id: 'q5', marks: 2, tex: 'A steady force of 15 N does 600 J of work. Calculate the distance moved.', scheme: 'M1 600 ÷ 15. A1 40 m.' },
      { id: 'q6', marks: 3, tex: 'A box is pulled at constant speed across a floor with a force of 30 N for 6.0 m. Calculate the work done, and state where the energy goes.', scheme: 'M1 30 × 6.0. A1 180 J. B1 to the thermal stores of the box and the floor.' },
      { id: 'q7', marks: 2, tex: 'Explain why brakes get hot when a car stops.', scheme: 'B1 friction does work on the car. B1 energy is transferred from the kinetic store to the thermal store of the brakes.' },
      { id: 'q8', marks: 4, tex: 'A 900 kg car travelling at 20 m/s stops in 45 m. Calculate the kinetic energy lost and the average braking force.', scheme: 'M1 0.5 × 900 × 20² . A1 180 000 J. M1 180 000 ÷ 45. A1 4000 N.' },
      { id: 'q9', marks: 4, tex: 'A 60 kg student pulls a 20 kg sledge, with the rope horizontal, a distance of 50 m along level snow with a force of 70 N. Friction is 70 N. Describe the energy transfers, and calculate the work done by the student.', scheme: 'M1 70 × 50. A1 3500 J. B1 constant speed, so no change in the kinetic store. B1 energy goes to the thermal stores of the sledge and snow.' },
      { id: 'q10', marks: 3, tex: 'A 15 N force moves a box 240 cm along the floor at a steady speed. Calculate the work done and state the energy store that increases.', scheme: 'M1 15 × 2.4. A1 36 J. B1 thermal store of the box, floor and surroundings (friction).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
