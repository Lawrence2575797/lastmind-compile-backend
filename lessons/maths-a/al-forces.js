/* Lesson: Forces and Newton's laws (Edexcel A level 9MA0, M8.1, M8.2, M8.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-forces',
    subject: 'maths-a',
    title: 'Forces and Newton’s laws',
    spec: ['M8.1', 'M8.2', 'M8.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Forces and diagrams' },
      { id: 'a-1', type: 'p', lines: ['Draw a force diagram for each object: every force as an arrow, labelled',
        '><b>weight</b> $W = mg$, straight down',
        '><b>normal reaction</b> $R$, perpendicular to a surface the object touches',
        '><b>tension</b> $T$ in a string, pulling away from the object; <b>thrust</b> in a rod, pushing',
        '><b>friction</b> $F$, along a rough surface, opposing motion; air <b>resistance</b> opposing motion',
        '>the <b>driving force</b> of an engine'] },
      { id: 'a-fig', type: 'fig', geo: { w: 360, h: 230, view: [-5, 5, -3.4, 3.4], items: [
        { t: 'seg', a: [-4.5, -1], b: [4.5, -1], color: M, w: 2 },
        { t: 'rect', x0: -1.2, x1: 1.2, y0: -1, y1: 0.8, color: B, fill: 'navySoft' },
        { t: 'vec', a: [0, -0.1], b: [0, -2.9], color: R, label: 'W = mg', pos: 'e' },
        { t: 'vec', a: [0, 0.8], b: [0, 3], color: G, label: 'R', pos: 'e' },
        { t: 'vec', a: [1.2, -0.1], b: [3.8, -0.1], color: B, label: 'driving force', pos: 'n' },
        { t: 'vec', a: [-1.2, -0.1], b: [-3.4, -0.1], color: M, label: 'resistance', pos: 'n' }] },
        alt: 'Force diagram for a car: weight mg down, normal reaction R up, driving force forwards and resistance backwards.' },

      { id: 'b-h', type: 'h', text: 'Newton’s laws' },
      { id: 'b-1', type: 'p', lines: ['<b>First law</b>: an object stays at rest or moves with constant velocity unless a resultant force acts',
        '>no resultant force means <b>equilibrium</b>: forces balance in every direction',
        '<b>Second law</b>: resultant force $=$ mass $\\times$ acceleration, $F = ma$, in the direction of the resultant',
        '><b>Third law</b>: if $A$ exerts a force on $B$, $B$ exerts an equal and opposite force on $A$ (e.g. the tension acts both ways along a tow bar)'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Using F = ma', lines: ['Car of $1200$ kg, driving force $3000$ N, resistance $600$ N',
        '>$3000 - 600 = 1200a$, $a = 2$ m s⁻²',
        'Lift of $500$ kg accelerating upwards at $1.2$ m s⁻²',
        '>$T - 500g = 500(1.2)$, $T = 5500$ N',
        '>accelerating downwards the tension would be less than the weight'] },
      { id: 'b-2', type: 'p', lines: ['Vector form: $\\mathbf{F} = m\\mathbf{a}$',
        '>$(6\\mathbf{i} - 8\\mathbf{j})$ N on $2$ kg: $\\mathbf{a} = 3\\mathbf{i} - 4\\mathbf{j}$, magnitude $5$ m s⁻²',
        '>several forces: add them first to get the resultant'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Resultant force in the direction of the acceleration: forwards minus backwards',
        'Mass in kg, weight in N: $mg$, not $m$',
        'Combine with suvat for distances and times'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'A car of mass $1200$ kg has a driving force of $3000$ N and experiences a constant resistance of $600$ N. Find its acceleration and the distance it travels in $5$ s from rest.', scheme: 'M1 3000 − 600 = 1200a. A1 a = 2 m s⁻². A1 s = ½(2)(25) = 25 m.' },
      { id: 'q2', marks: 3, tex: 'A lift of mass $500$ kg is raised by a cable. Find the tension in the cable when the lift accelerates upwards at $1.2$ m s⁻², and when it moves at constant speed.', scheme: 'M1 T − 500g = 500 × 1.2. A1 5500 N. B1 constant speed: T = 500g = 4900 N.' },
      { id: 'q3', marks: 3, tex: 'Forces $(4\\mathbf{i} - 3\\mathbf{j})$ N and $(2\\mathbf{i} - 5\\mathbf{j})$ N act on a particle of mass $2$ kg. Find its acceleration and the magnitude of the acceleration.', scheme: 'M1 resultant 6i − 8j. A1 a = 3i − 4j. A1 5 m s⁻².' },
      { id: 'q4', marks: 2, tex: 'A box rests on a table. Identify the force that forms a Newton’s third law pair with the weight of the box.', scheme: 'B1 the gravitational pull of the box on the Earth. B1 (not the normal reaction, which acts on the same box).' },
      { id: 'q5', marks: 4, tex: 'A particle of mass $3$ kg is pulled along a smooth horizontal surface by a horizontal force of $12$ N from rest. Find its speed after $4$ s and state the normal reaction.', scheme: 'M1 12 = 3a. A1 a = 4. A1 v = 16 m s⁻¹. B1 R = 3g = 29.4 N.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
