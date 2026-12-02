/* Lesson: Resultant forces (AQA GCSE Physics 8463, 4.5.1.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'resultant-forces',
    subject: 'physics',
    title: 'Resultant forces',
    spec: ['4.5.1.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Forces are vectors: size and direction',
        'Scale drawing: choose a scale, e.g. 1 cm = 10 N',
        'Right-angled triangle: Pythagoras, $a^2 + b^2 = c^2$'] },

      { id: 'b-h', type: 'h', text: 'Adding forces along a line' },
      { id: 'b-1', type: 'p', lines: ['<b>Resultant force</b>: the <b>single force</b> that has the same effect as all the forces acting together',
        'Same direction → add. Opposite directions → subtract'] },
      { id: 'b-fig', type: 'fig', geo: { w: 460, h: 223, view: [0, 10, 0, 4.4], items: [{ t: 'rect', x0: 1.5, y0: 2.9, x1: 2.5, y1: 3.6, fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [2.5, 3.4], b: [4.5, 3.4], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [2.5, 3], b: [3.75, 3], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [4.7, 3.2], text: '8 N + 5 N = 13 N right', color: 'red', pos: 'e', dx: -6 }, { t: 'rect', x0: 1.5, y0: 0.8, x1: 2.5, y1: 1.5, fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [2.5, 1.15], b: [4.5, 1.15], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [1.5, 1.15], b: [0.25, 1.15], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [4.7, 1.15], text: '8 N − 5 N = 3 N right', color: 'red', pos: 'e', dx: -6 }] }, alt: 'Two pairs of arrows. Forces of 8 newtons and 5 newtons in the same direction give 13 newtons. Forces of 8 and 5 in opposite directions give 3 newtons in the direction of the larger.' },
      { id: 'b-2', type: 'p', lines: ['Resultant = 0: <b>balanced</b> forces; motion does not change',
        'Resultant not 0: the object <b>accelerates</b> in that direction'] },

      { id: 'c-h', type: 'h', text: 'Free body diagrams (Higher)' },
      { id: 'c-1', type: 'p', lines: ['A diagram of one object with <b>all the forces acting on it</b> as arrows from the centre, each labelled with its size',
        '>lengths in proportion',
        'Split each into <b>horizontal and vertical components</b>',
        '><b>resolving</b>: one force replaced by two at right angles with the same effect'] },
      { id: 'c-fig', type: 'fig', geo: { w: 460, h: 273, view: [0, 10, 0, 5.6], items: [{ t: 'seg', a: [1.5, 1], b: [8.5, 5.04], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [1.5, 1], b: [8.5, 1], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [8.5, 1], b: [8.5, 5.04], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [1.5, 5.04], b: [8.5, 5.04], color: 'muted', dash: true, w: 1.6 }, { t: 'text', at: [4.6, 3.5], text: '50 N', color: 'red' }, { t: 'text', at: [5, 0.45], text: 'horizontal: 43 N', color: 'navy' }, { t: 'text', at: [8.7, 3], text: 'vertical: 25 N', color: 'green', pos: 'e' }, { t: 'angle', at: [1.5, 1], a: [4, 1], b: [4, 2.44], label: '30°', r: 30 }] }, alt: 'A 50 newton force at 30 degrees above the horizontal resolved into a horizontal component and a vertical component, drawn to scale.' },

      { id: 'd-h', type: 'h', text: 'Adding forces at right angles (Higher)' },
      { id: 'd-1', type: 'p', lines: ['Draw to scale: <b>parallelogram</b> or triangle of forces'] },
      { id: 'd-pr', type: 'box', kind: 'practical', ordered: true, title: 'Scale drawing of two forces at right angles', lines: ['Choose a scale, e.g. 1 cm to 1 N, and draw the first force',
        'From its end draw the second force at 90° to scale',
        'Join the start to the end: this is the resultant',
        'Measure its length and convert; measure the angle with a protractor'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['4 N east and 3 N north',
        '>resultant = $\\sqrt{4^2 + 3^2} =$ <b>5 N</b>, at about 37° north of east'] },

      { id: 'e-h', type: 'h', text: 'Equilibrium' },
      { id: 'e-1', type: 'p', lines: ['No resultant force → equilibrium: closed triangle or balanced arrows',
        '>a hanging picture: the tension forces and weight form a closed triangle'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Resultant force</b>: a single force that has the same effect as all the forces',
        '<b>Free body diagram</b>: all the forces on one object',
        '(Higher) <b>Resolving</b>: replacing a force with two at right angles'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Resultant includes a <b>direction</b>',
        'State the scale on a scale drawing; label the axes',
        '“Balanced” means the resultant is zero, so speed does not change (not “no forces act”)'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is meant by the resultant force on an object?', scheme: 'B1 the single force with the same effect as all the forces acting on it.' },
      { id: 'q2', marks: 2, tex: 'Find the resultant of 30 N to the right and 12 N to the left.', scheme: 'M1 30 − 12. A1 18 N to the right.' },
      { id: 'q3', marks: 2, tex: 'A car’s driving force is 1800 N and its resistive forces total 1800 N. Describe its motion and give the resultant.', scheme: 'B1 resultant 0. B1 constant velocity (speed does not change) / at rest.' },
      { id: 'q4', marks: 2, tex: '(Higher) What is a free body diagram?', scheme: 'B1 a diagram of one object. B1 showing all the forces acting on it, with size and direction.' },
      { id: 'q5', marks: 3, tex: '(Higher) Forces of 6.0 N east and 8.0 N north act on a point. Calculate the size of the resultant and its direction.', scheme: 'M1 √(6.0² + 8.0²). A1 10 N. B1 53° north of east.' },
      { id: 'q6', marks: 2, tex: '(Higher) A 20 N force acts at 60° to the horizontal. Explain what is meant by its components and find the size of its horizontal one using scale drawing or calculation.', scheme: 'B1 two forces at right angles with the same effect. A1 10 N (20 × cos 60°).' },
      { id: 'q7', marks: 4, tex: 'Two dogs pull a sledge: one with 120 N east, the other with 50 N west; friction is 40 N west. Calculate the resultant, and describe the effect on the sledge.', scheme: 'M1 120 − 50 − 40. A1 30 N. B1 east. B1 it accelerates to the east.' },
      { id: 'q8', marks: 3, tex: '(Higher) A 100 N weight hangs from two ropes, at 45° to the vertical on each side. By scale drawing, or by thinking about components, find the tension in each rope.', scheme: 'B1 the vertical components add to 100 N, so each is 50 N. M1 T cos 45° = 50. A1 71 N.' },
      { id: 'q9', marks: 4, tex: '(Higher) Forces of 30 N east and 40 N north act on an object. Describe how to find the resultant with a scale diagram, and give its size.', scheme: 'B1 choose a scale and draw the two forces at right angles, tip to tail. B1 draw the resultant from start to finish. B1 measure its length and convert, and measure the angle. B1 50 N.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
