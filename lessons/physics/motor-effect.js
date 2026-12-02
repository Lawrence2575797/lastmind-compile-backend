/* Lesson: The motor effect (AQA GCSE Physics 8463, 4.7.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'motor-effect',
    subject: 'physics',
    title: 'The motor effect',
    spec: ['4.7.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A current makes a magnetic field; two fields near each other exert forces',
        'Current direction: + to −. Field direction: N to S',
        '$F = B I l$ uses SI units: N, T, A, m'] },

      { id: 'b-h', type: 'h', text: 'The motor effect (Higher)' },
      { id: 'b-1', type: 'p', lines: ['A wire carrying a current in a magnetic field experiences a <b>force</b>',
        '>the wire exerts an equal and opposite force on the magnet (Newton’s third law)',
        'Why: the field around the wire and the field of the magnet combine, stronger on one side and weaker on the other, so the wire is pushed towards the weaker side',
        'Force is greatest when the wire is at <b>right angles</b> to the field',
        '>zero when the wire is <b>parallel</b> to the field'] },

      { id: 'c-h', type: 'h', text: 'Fleming’s left-hand rule (Higher)' },
      { id: 'c-1', type: 'p', lines: ['Hold thumb, first finger and second finger of the <b>left</b> hand at right angles',
        '><b>F</b>irst finger: <b>F</b>ield (N to S)',
        '>se<b>C</b>ond finger: <b>C</b>urrent (+ to −)',
        '>thu<b>M</b>b: <b>M</b>otion (force)'] },
      { id: 'c-fig', type: 'fig', geo: { w: 480, h: 238, view: [0, 11, 0, 5], items: [{ t: 'rect', x0: 0.2, y0: 1.4, x1: 2.2, y1: 3.6, fill: 'redSoft', color: 'red' }, { t: 'rect', x0: 8.8, y0: 1.4, x1: 10.8, y1: 3.6, fill: 'mutedSoft', color: 'ink' }, { t: 'text', at: [1.2, 2.5], text: 'N', color: 'red' }, { t: 'text', at: [9.8, 2.5], text: 'S', color: 'ink' }, { t: 'seg', a: [2.3, 1.7], b: [8.7, 1.7], color: 'green', arrow: true, w: 1.6 }, { t: 'seg', a: [2.3, 3.3], b: [8.7, 3.3], color: 'green', arrow: true, w: 1.6 }, { t: 'circle', c: [5.5, 2.5], r: 0.32, fill: 'white', color: 'navy' }, { t: 'seg', a: [5.28, 2.28], b: [5.72, 2.72], color: 'navy' }, { t: 'seg', a: [5.28, 2.72], b: [5.72, 2.28], color: 'navy' }, { t: 'seg', a: [5.5, 2.15], b: [5.5, 0.5], color: 'ink', arrow: true, w: 3 }, { t: 'text', at: [5.8, 0.7], text: 'force', color: 'ink', pos: 'e' }, { t: 'text', at: [5.5, 3.75], text: 'field', color: 'green' }, { t: 'text', at: [5.95, 2.5], text: 'current into page', color: 'navy', pos: 'e', dx: -8 }] }, alt: 'Wire between the poles of a magnet. Field from N on the left to S on the right, current into the page, force downwards.' },
      { id: 'c-2', type: 'p', lines: ['Reverse the current <b>or</b> the field: the force reverses. Reverse both: no change'] },

      { id: 'd-h', type: 'h', text: 'Calculating the force (Higher)' },
      { id: 'd-1', type: 'p', lines: ['For a wire at right angles to the field'] },
      { id: 'd-eq', type: 'eq', tex: 'F = B I l' },
      { id: 'd-2', type: 'p', lines: ['$F$ force in N, $B$ magnetic flux density in <b>tesla (T)</b>, $I$ current in A, $l$ length of wire in the field in m',
        '<b>Magnetic flux density</b> is a measure of the strength of the field'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['0.50 m of wire carries 4.0 A at right angles to a field of 0.25 T',
        '>$F = 0.25 \\times 4.0 \\times 0.50 =$ <b>0.50 N</b>'] },
      { id: 'd-ex2', type: 'box', kind: 'example', title: 'Worked example: finding B', lines: ['Force 0.060 N on 5.0 cm of wire carrying 3.0 A',
        '>$l = 0.050$ m',
        '>$B = \\frac{0.060}{3.0 \\times 0.050} =$ <b>0.40 T</b>'] },
      { id: 'd-ex3', type: 'box', kind: 'example', title: 'Measuring it', lines: ['A magnet sits on a balance; a fixed wire passes through its field. Switching the current on changes the reading by 2.0 g',
        '>the wire pushes the magnet, so force = $0.0020 \\times 9.8 = 0.0196$ N',
        '>with 2.0 A and 4.0 cm of wire: $B = 0.0196 \\div (2.0 \\times 0.040) =$ <b>0.245 T</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['(Higher) <b>Motor effect</b>: a conductor carrying a current in a magnetic field and the magnet producing the field exert a force on each other'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Left hand for motors',
        'Use only the length <b>inside</b> the field, in metres',
        'State that the wire is at right angles when using $F = BIl$'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: '(Higher) What is the motor effect?', scheme: 'B1 a wire carrying a current in a magnetic field. B1 experiences a force (wire and magnet exert a force on each other).' },
      { id: 'q2', marks: 3, tex: '(Higher) State what each of the three fingers stands for in Fleming’s left-hand rule.', scheme: 'B1 first finger: field. B1 second finger: current. B1 thumb: force / motion.' },
      { id: 'q3', marks: 2, tex: '(Higher) Calculate the force on 0.20 m of wire carrying 3.0 A at right angles to a field of 0.15 T.', scheme: 'M1 0.15 × 3.0 × 0.20. A1 0.090 N.' },
      { id: 'q4', marks: 3, tex: '(Higher) A 4.0 cm wire at right angles to a field of 0.50 T has a force of 0.10 N on it. Calculate the current.', scheme: 'B1 0.040 m. M1 0.10 ÷ (0.50 × 0.040). A1 5.0 A.' },
      { id: 'q5', marks: 2, tex: '(Higher) Give two ways of reversing the direction of the force on a wire in a magnetic field.', scheme: 'B1 reverse the current. B1 reverse the magnetic field.' },
      { id: 'q6', marks: 1, tex: '(Higher) A wire carrying a current is parallel to the field lines. What is the force on it?', scheme: 'B1 zero.' },
      { id: 'q7', marks: 3, tex: '(Higher) A horizontal wire of weight 0.030 N and length 0.10 m lies at right angles to a field of 0.20 T. Calculate the current needed for the magnetic force to support the wire.', scheme: 'B1 force = weight = 0.030 N. M1 0.030 ÷ (0.20 × 0.10). A1 1.5 A.' },
      { id: 'q8', marks: 4, tex: '(Higher) A magnet rests on a balance. A fixed wire with 6.0 cm in the field carries 2.5 A, and the reading rises by 3.0 g. Calculate the magnetic flux density (g = 9.8 N/kg), and explain why the reading changes.', scheme: 'M1 force 0.0030 × 9.8 = 0.0294 N. M1 0.0294 ÷ (2.5 × 0.060). A1 0.20 T (0.196). B1 the wire has a force on it and exerts an equal and opposite force down on the magnet.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
