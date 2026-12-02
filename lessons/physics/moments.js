/* Lesson: Moments, levers and gears (AQA GCSE Physics 8463, 4.5.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'moments',
    subject: 'physics',
    title: 'Moments, levers and gears',
    spec: ['4.5.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Force in newtons; distance in metres',
        'A pivot (fulcrum) is the point something turns about',
        'Perpendicular: at 90°'] },

      { id: 'b-h', type: 'h', text: 'Turning effect' },
      { id: 'b-1', type: 'p', lines: ['<b>Moment</b>: the <b>turning effect</b> of a force'] },
      { id: 'b-eq', type: 'eq', tex: 'M = F d' },
      { id: 'b-2', type: 'p', lines: ['$M$ in newton-metres (N m), $F$ in newtons, $d$ is the <b>perpendicular</b> distance from the pivot to the line of action of the force',
        'Bigger force or further from the pivot → bigger moment',
        '>a longer spanner needs less force'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A 30 N force acts at 0.25 m on a spanner at right angles',
        '>$M = 30 \\times 0.25 =$ <b>7.5 N m</b>'] },
      { id: 'b-fig', type: 'fig', geo: { w: 460, h: 223, view: [0, 10, 0, 4.4], items: [{ t: 'circle', c: [1.8, 2.6], r: 0.55, fill: 'mutedSoft', color: 'ink' }, { t: 'poly', pts: [[2.3, 2.75], [8.6, 2.75], [8.6, 2.45], [2.3, 2.45]], color: 'ink', open: true, w: 2 }, { t: 'seg', a: [1.8, 1], b: [8.3, 1], color: 'navy', arrow: 'both', w: 1.6 }, { t: 'text', at: [5, 0.55], text: 'perpendicular distance d', color: 'navy' }, { t: 'seg', a: [8.4, 2.75], b: [8.4, 4], color: 'red', arrow: true, w: 2.6 }, { t: 'text', at: [8.6, 3.6], text: 'F', color: 'red', pos: 'e' }, { t: 'text', at: [1.8, 1.7], text: 'pivot', color: 'ink' }] }, alt: 'A spanner with the pivot at a nut, a force at right angles to the end, and the perpendicular distance marked.' },

      { id: 'c-h', type: 'h', text: 'Balance' },
      { id: 'c-1', type: 'p', lines: ['<b>Principle of moments</b>: for an object in equilibrium, the <b>total clockwise moment</b> = the <b>total anticlockwise moment</b> about any pivot'] },
      { id: 'c-eq', type: 'eq', tex: 'F_1 d_1 = F_2 d_2' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: seesaw', lines: ['A 400 N child sits 1.5 m from the pivot. Where must a 300 N child sit?',
        '>$400 \\times 1.5 = 300 \\times d$, so $d = 600 \\div 300 =$ <b>2.0 m</b>'] },
      { id: 'c-fig', type: 'fig', geo: { w: 480, h: 214, view: [0, 10, 0, 4], items: [{ t: 'poly', pts: [[4.6, 0.5], [5.4, 0.5], [5, 1.5]], color: 'ink', fill: 'mutedSoft' }, { t: 'seg', a: [1.2, 1.5], b: [9.3, 1.5], color: 'ink', w: 4 }, { t: 'seg', a: [2, 3], b: [2, 1.6], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [2, 3.3], text: '400 N', color: 'red' }, { t: 'seg', a: [9, 3], b: [9, 1.6], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [9, 3.3], text: '300 N', color: 'navy' }, { t: 'seg', a: [2, 0.9], b: [5, 0.9], color: 'muted', arrow: 'both', w: 1.6 }, { t: 'text', at: [3.2, 0.45], text: '1.5 m', color: 'muted' }, { t: 'seg', a: [5, 0.9], b: [9, 0.9], color: 'muted', arrow: 'both', w: 1.6 }, { t: 'text', at: [7, 0.45], text: '2.0 m', color: 'muted' }] }, alt: 'A seesaw with a 400 newton child 1.5 metres left of the pivot and a 300 newton child 2.0 metres right of it.' },
      { id: 'c-2', type: 'p', lines: ['Use all the moments about the pivot: weight of a uniform bar acts at its centre'] },

      { id: 'd-h', type: 'h', text: 'Levers' },
      { id: 'd-1', type: 'p', lines: ['A <b>lever</b> lets a small force at a large distance balance a large force close to the pivot',
        '>e.g. crowbar, scissors, wheelbarrow, bottle opener',
        '<b>Force multiplier</b>: effort distance greater than load distance'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example: crowbar', lines: ['Load 600 N, 0.10 m from pivot; effort 0.60 m from pivot',
        '>$600 \\times 0.10 = F \\times 0.60$, so $F =$ <b>100 N</b>'] },

      { id: 'e-h', type: 'h', text: 'Gears' },
      { id: 'e-1', type: 'p', lines: ['<b>Gears</b> transmit rotational effects from one shaft to another',
        'Two meshed gears turn in <b>opposite</b> directions',
        'The <b>forces</b> at the teeth are the same on both',
        '>larger gear: larger radius → <b>larger moment</b>, but turns <b>slower</b>'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: gears', lines: ['A 20-tooth gear drives an 80-tooth gear: moment 4 times bigger, speed one quarter'] },
      { id: 'e-fig', type: 'fig', geo: { w: 460, h: 278, view: [0, 10, -0.7, 5], items: [{ t: 'circle', c: [3, 2.5], r: 1, fill: 'greenSoft', color: 'green' }, { t: 'circle', c: [6.6, 2.5], r: 2.4, fill: 'navySoft', color: 'navy' }, { t: 'seg', a: [3.35, 2.5], b: [3.95, 2.5], color: 'green', w: 1.4 }, { t: 'seg', a: [3.175, 2.803], b: [3.475, 3.323], color: 'green', w: 1.4 }, { t: 'seg', a: [2.825, 2.803], b: [2.525, 3.323], color: 'green', w: 1.4 }, { t: 'seg', a: [2.65, 2.5], b: [2.05, 2.501], color: 'green', w: 1.4 }, { t: 'seg', a: [2.825, 2.197], b: [2.524, 1.678], color: 'green', w: 1.4 }, { t: 'seg', a: [3.175, 2.197], b: [3.474, 1.677], color: 'green', w: 1.4 }, { t: 'seg', a: [6.95, 2.5], b: [8.9, 2.5], color: 'navy', w: 1.2 }, { t: 'seg', a: [6.868, 2.725], b: [8.362, 3.978], color: 'navy', w: 1.2 }, { t: 'seg', a: [6.661, 2.845], b: [7, 4.765], color: 'navy', w: 1.2 }, { t: 'seg', a: [6.425, 2.803], b: [5.451, 4.492], color: 'navy', w: 1.2 }, { t: 'seg', a: [6.271, 2.62], b: [4.439, 3.288], color: 'navy', w: 1.2 }, { t: 'seg', a: [6.271, 2.381], b: [4.438, 1.715], color: 'navy', w: 1.2 }, { t: 'seg', a: [6.425, 2.197], b: [5.448, 0.509], color: 'navy', w: 1.2 }, { t: 'seg', a: [6.66, 2.155], b: [6.997, 0.235], color: 'navy', w: 1.2 }, { t: 'seg', a: [6.868, 2.275], b: [8.36, 1.02], color: 'navy', w: 1.2 }, { t: 'arc', c: [3, 2.5], r: 1.3, from: 60, to: 150, color: 'red' }, { t: 'seg', a: [2.1, 3.45], b: [1.85, 3.15], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [3, 0.9], text: 'driver (small): fast', color: 'green' }, { t: 'text', at: [6.6, -0.4], text: 'driven (large): slow', color: 'navy' }] }, alt: 'A small gear meshing with a large gear turning in opposite directions.' },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Moment</b> = force × perpendicular distance from pivot',
        'Principle of moments: clockwise = anticlockwise (equilibrium)',
        'Levers multiply force; gears transmit turning effects'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Distance is <b>perpendicular</b> to the force, from the pivot',
        'For equilibrium state “clockwise = anticlockwise” first, then substitute',
        'A force through the pivot has no moment'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is a moment?', scheme: 'B1 the turning effect of a force.' },
      { id: 'q2', marks: 2, tex: 'A 15 N force acts 0.40 m from a pivot. Calculate the moment.', scheme: 'M1 15 × 0.40. A1 6.0 N m.' },
      { id: 'q3', marks: 2, tex: 'State the principle of moments.', scheme: 'B1 for an object in equilibrium, the total clockwise moment. B1 equals the total anticlockwise moment (about a pivot).' },
      { id: 'q4', marks: 3, tex: 'A 250 N child sits 2.0 m from the pivot of a seesaw. How far from the pivot must a 400 N adult sit to balance?', scheme: 'M1 250 × 2.0 = 400 × d. M1 500 ÷ 400. A1 1.25 m.' },
      { id: 'q5', marks: 2, tex: 'Explain why a long-handled spanner makes it easier to undo a nut.', scheme: 'B1 a longer distance from the pivot gives a larger moment for the same force. B1 so less force is needed.' },
      { id: 'q6', marks: 2, tex: 'How do the moments and speeds of a large gear compare with those of the small gear driving it?', scheme: 'B1 larger moment. B1 slower speed.' },
      { id: 'q7', marks: 4, tex: 'A uniform 2.0 m plank weighs 80 N and is pivoted at its centre. A 60 N box is 0.50 m to the left of the centre. Where must a 40 N box be placed to balance?', scheme: 'B1 the weight of the plank acts at the pivot so has no moment. M1 60 × 0.50 = 30 N m. M1 40 × d = 30. A1 0.75 m to the right.' },
      { id: 'q8', marks: 3, tex: 'A wheelbarrow has a load of 500 N acting 0.40 m from the wheel, which is the pivot. The handles are 1.6 m from the wheel. Calculate the upward force needed to lift the handles.', scheme: 'M1 500 × 0.40 = F × 1.6. M1 200 ÷ 1.6. A1 125 N.' },
      { id: 'q9', marks: 3, tex: 'Explain why gears are used to change the turning effect.', scheme: 'B1 forces at the teeth are equal in size. B1 moment depends on force × radius. B1 so a larger gear has a larger moment, and a smaller one a larger speed (accept in terms of teeth ratio).' },
      { id: 'q10', marks: 3, tex: 'A small gear with 12 teeth drives a larger gear with 36 teeth. Compare the moment and the speed of rotation of the two gears.', scheme: 'B1 the force where the teeth meet is the same on both. B1 the larger gear has three times the radius, so three times the moment. B1 it turns at one third of the speed (in the opposite direction).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
