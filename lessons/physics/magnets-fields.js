/* Lesson: Magnets and magnetic fields (AQA GCSE Physics 8463, 4.7.1.1, 4.7.1.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'magnets-fields',
    subject: 'physics',
    title: 'Magnets and magnetic fields',
    spec: ['4.7.1.1', '4.7.1.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A force can act without contact: gravity, electrostatic and <b>magnetic</b> forces are non-contact forces',
        'A field is a region where an object feels a force',
        'Field lines: arrows show direction, spacing shows strength'] },

      { id: 'b-h', type: 'h', text: 'Poles' },
      { id: 'b-1', type: 'p', lines: ['The <b>poles</b> are the places on a magnet where the magnetic forces are strongest',
        'Two magnets brought close exert a force on each other',
        '><b>like poles repel</b>; <b>unlike poles attract</b>',
        'Magnetic materials: <b>iron, steel, cobalt, nickel</b>'] },

      { id: 'c-h', type: 'h', text: 'Permanent and induced magnets' },
      { id: 'c-1', type: 'p', lines: ['<b>Permanent</b> magnet: produces its own magnetic field',
        '<b>Induced</b> magnet: a magnetic material that <b>becomes a magnet when placed in a magnetic field</b>',
        '>the near end becomes the opposite pole, so induced magnetism always causes <b>attraction</b>',
        '>removed from the field, it loses most or all of its magnetism quickly'] },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Testing whether a bar is a permanent magnet', lines: ['Bring one end near a known pole of a magnet: attraction alone proves nothing, as any magnetic material is attracted',
        'Turn the bar round and try the other end',
        'If one end is <b>repelled</b>, it is a permanent magnet: only two magnets repel'] },
      { id: 'c-fig', type: 'fig', geo: { w: 520, h: 157, view: [0, 12, 0, 3], items: [{ t: 'rect', x0: 0.6, y0: 1, x1: 2.6, y1: 2, fill: 'mutedSoft', color: 'ink' }, { t: 'rect', x0: 2.6, y0: 1, x1: 4.6, y1: 2, fill: 'redSoft', color: 'red' }, { t: 'text', at: [1.6, 1.5], text: 'S', color: 'ink' }, { t: 'text', at: [3.6, 1.5], text: 'N', color: 'red' }, { t: 'rect', x0: 6.4, y0: 1, x1: 10.4, y1: 2, fill: 'white', color: 'ink' }, { t: 'text', at: [6.9, 1.5], text: 'S', color: 'navy' }, { t: 'text', at: [9.9, 1.5], text: 'N', color: 'navy' }, { t: 'seg', a: [6.3, 0.5], b: [5, 0.5], color: 'green', arrow: true, w: 2.4 }, { t: 'text', at: [2.6, 2.5], text: 'permanent magnet', color: 'ink' }, { t: 'text', at: [8.4, 2.5], text: 'iron bar: induced magnet', color: 'ink' }, { t: 'text', at: [7.6, 0.5], text: 'attracted', color: 'green' }] }, alt: 'A permanent magnet with its north pole near an iron bar: the near end of the bar becomes a south pole and is attracted.' },

      { id: 'd-h', type: 'h', text: 'Magnetic fields' },
      { id: 'd-1', type: 'p', lines: ['<b>Magnetic field</b>: the region around a magnet where a force acts on another magnet or on a magnetic material',
        '>strongest at the poles; weaker further away',
        'Direction at any point: the direction of the force on a <b>north</b> pole placed there',
        '>so lines run from <b>north to south</b> outside the magnet',
        'Closer lines: stronger field'] },
      { id: 'd-fig', type: 'fig', geo: { w: 480, h: 298, view: [0, 11, 0, 6.5], items: [{ t: 'poly', pts: [[3.4, 3.55], [3.505, 3.621], [3.61, 3.691], [3.715, 3.76], [3.82, 3.828], [3.925, 3.894], [4.03, 3.959], [4.135, 4.02], [4.24, 4.079], [4.345, 4.135], [4.45, 4.186], [4.555, 4.234], [4.66, 4.278], [4.765, 4.317], [4.87, 4.352], [4.975, 4.381], [5.08, 4.406], [5.185, 4.425], [5.29, 4.439], [5.395, 4.447], [5.5, 4.45], [5.605, 4.447], [5.71, 4.439], [5.815, 4.425], [5.92, 4.406], [6.025, 4.381], [6.13, 4.352], [6.235, 4.317], [6.34, 4.278], [6.445, 4.234], [6.55, 4.186], [6.655, 4.135], [6.76, 4.079], [6.865, 4.02], [6.97, 3.959], [7.075, 3.894], [7.18, 3.828], [7.285, 3.76], [7.39, 3.691], [7.495, 3.621], [7.6, 3.55]], color: 'green', open: true, w: 1.6 }, { t: 'seg', a: [5.4, 4.45], b: [5.75, 4.45], color: 'green', arrow: true, w: 1.6 }, { t: 'poly', pts: [[3.4, 2.85], [3.505, 2.779], [3.61, 2.709], [3.715, 2.64], [3.82, 2.572], [3.925, 2.506], [4.03, 2.441], [4.135, 2.38], [4.24, 2.321], [4.345, 2.265], [4.45, 2.214], [4.555, 2.166], [4.66, 2.122], [4.765, 2.083], [4.87, 2.048], [4.975, 2.019], [5.08, 1.994], [5.185, 1.975], [5.29, 1.961], [5.395, 1.953], [5.5, 1.95], [5.605, 1.953], [5.71, 1.961], [5.815, 1.975], [5.92, 1.994], [6.025, 2.019], [6.13, 2.048], [6.235, 2.083], [6.34, 2.122], [6.445, 2.166], [6.55, 2.214], [6.655, 2.265], [6.76, 2.321], [6.865, 2.38], [6.97, 2.441], [7.075, 2.506], [7.18, 2.572], [7.285, 2.64], [7.39, 2.709], [7.495, 2.779], [7.6, 2.85]], color: 'green', open: true, w: 1.6 }, { t: 'seg', a: [5.4, 1.95], b: [5.75, 1.95], color: 'green', arrow: true, w: 1.6 }, { t: 'poly', pts: [[3.4, 3.55], [3.505, 3.683], [3.61, 3.816], [3.715, 3.947], [3.82, 4.075], [3.925, 4.201], [4.03, 4.322], [4.135, 4.438], [4.24, 4.549], [4.345, 4.654], [4.45, 4.752], [4.555, 4.843], [4.66, 4.925], [4.765, 4.999], [4.87, 5.065], [4.975, 5.121], [5.08, 5.167], [5.185, 5.203], [5.29, 5.229], [5.395, 5.245], [5.5, 5.25], [5.605, 5.245], [5.71, 5.229], [5.815, 5.203], [5.92, 5.167], [6.025, 5.121], [6.13, 5.065], [6.235, 4.999], [6.34, 4.925], [6.445, 4.843], [6.55, 4.752], [6.655, 4.654], [6.76, 4.549], [6.865, 4.438], [6.97, 4.322], [7.075, 4.201], [7.18, 4.075], [7.285, 3.947], [7.39, 3.816], [7.495, 3.683], [7.6, 3.55]], color: 'green', open: true, w: 1.6 }, { t: 'seg', a: [5.4, 5.25], b: [5.75, 5.25], color: 'green', arrow: true, w: 1.6 }, { t: 'poly', pts: [[3.4, 2.85], [3.505, 2.717], [3.61, 2.584], [3.715, 2.453], [3.82, 2.325], [3.925, 2.199], [4.03, 2.078], [4.135, 1.962], [4.24, 1.851], [4.345, 1.746], [4.45, 1.648], [4.555, 1.557], [4.66, 1.475], [4.765, 1.401], [4.87, 1.335], [4.975, 1.279], [5.08, 1.233], [5.185, 1.197], [5.29, 1.171], [5.395, 1.155], [5.5, 1.15], [5.605, 1.155], [5.71, 1.171], [5.815, 1.197], [5.92, 1.233], [6.025, 1.279], [6.13, 1.335], [6.235, 1.401], [6.34, 1.475], [6.445, 1.557], [6.55, 1.648], [6.655, 1.746], [6.76, 1.851], [6.865, 1.962], [6.97, 2.078], [7.075, 2.199], [7.18, 2.325], [7.285, 2.453], [7.39, 2.584], [7.495, 2.717], [7.6, 2.85]], color: 'green', open: true, w: 1.6 }, { t: 'seg', a: [5.4, 1.15], b: [5.75, 1.15], color: 'green', arrow: true, w: 1.6 }, { t: 'poly', pts: [[3.4, 3.55], [3.505, 3.754], [3.61, 3.957], [3.715, 4.157], [3.82, 4.353], [3.925, 4.545], [4.03, 4.73], [4.135, 4.908], [4.24, 5.078], [4.345, 5.239], [4.45, 5.388], [4.555, 5.527], [4.66, 5.653], [4.765, 5.767], [4.87, 5.867], [4.975, 5.952], [5.08, 6.023], [5.185, 6.078], [5.29, 6.118], [5.395, 6.142], [5.5, 6.15], [5.605, 6.142], [5.71, 6.118], [5.815, 6.078], [5.92, 6.023], [6.025, 5.952], [6.13, 5.867], [6.235, 5.767], [6.34, 5.653], [6.445, 5.527], [6.55, 5.388], [6.655, 5.239], [6.76, 5.078], [6.865, 4.908], [6.97, 4.73], [7.075, 4.545], [7.18, 4.353], [7.285, 4.157], [7.39, 3.957], [7.495, 3.754], [7.6, 3.55]], color: 'green', open: true, w: 1.6 }, { t: 'seg', a: [5.4, 6.15], b: [5.75, 6.15], color: 'green', arrow: true, w: 1.6 }, { t: 'poly', pts: [[3.4, 2.85], [3.505, 2.646], [3.61, 2.443], [3.715, 2.243], [3.82, 2.047], [3.925, 1.855], [4.03, 1.67], [4.135, 1.492], [4.24, 1.322], [4.345, 1.161], [4.45, 1.012], [4.555, 0.873], [4.66, 0.747], [4.765, 0.633], [4.87, 0.533], [4.975, 0.448], [5.08, 0.377], [5.185, 0.322], [5.29, 0.282], [5.395, 0.258], [5.5, 0.25], [5.605, 0.258], [5.71, 0.282], [5.815, 0.322], [5.92, 0.377], [6.025, 0.448], [6.13, 0.533], [6.235, 0.633], [6.34, 0.747], [6.445, 0.873], [6.55, 1.012], [6.655, 1.161], [6.76, 1.322], [6.865, 1.492], [6.97, 1.67], [7.075, 1.855], [7.18, 2.047], [7.285, 2.243], [7.39, 2.443], [7.495, 2.646], [7.6, 2.85]], color: 'green', open: true, w: 1.6 }, { t: 'seg', a: [5.4, 0.25], b: [5.75, 0.25], color: 'green', arrow: true, w: 1.6 }, { t: 'seg', a: [3, 3.2], b: [1, 3.2], color: 'green', arrow: true, w: 1.6 }, { t: 'seg', a: [10, 3.2], b: [8.1, 3.2], color: 'green', arrow: true, w: 1.6 }, { t: 'rect', x0: 3, y0: 2.85, x1: 5.5, y1: 3.55, fill: 'redSoft', color: 'red' }, { t: 'rect', x0: 5.5, y0: 2.85, x1: 8, y1: 3.55, fill: 'mutedSoft', color: 'ink' }, { t: 'text', at: [4.2, 3.2], text: 'N', color: 'red' }, { t: 'text', at: [6.8, 3.2], text: 'S', color: 'ink' }] }, alt: 'Bar magnet with curved field lines leaving the north pole and entering the south pole, arrows pointing from N to S.' },

      { id: 'e-h', type: 'h', text: 'Plotting a field with a compass' },
      { id: 'e-1', type: 'p', lines: ['A compass needle is a small bar magnet that turns to point along the field'] },
      { id: 'e-pr', type: 'box', kind: 'practical', ordered: true, title: 'Method', lines: ['Put the magnet on paper and draw round it',
        'Place a plotting compass near the north pole; mark a dot at each end of the needle',
        'Move the compass so that the tail of the needle is on the last dot; mark the new tip',
        'Repeat until you reach the south pole; join the dots with a smooth curve',
        'Add an arrow from north to south',
        'Repeat from other starting points'] },
      { id: 'e-why', type: 'box', kind: 'practical', title: 'Why each step is done', lines: ['The needle lines up with the field, so a chain of needle positions follows a field line',
        'Keep other magnets and iron away, as they change the field',
        'Away from any magnet a compass points north',
        '>evidence that the Earth has a magnetic field, so its <b>core is magnetic</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Magnetic field</b>: region where a force acts on a magnet or magnetic material',
        '<b>Permanent</b>: own field. <b>Induced</b>: becomes a magnet in a field; always attracted'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Only <b>repulsion</b> proves that something is a magnet',
        'Field lines never cross or touch',
        'Compass points in the direction of the field, N to S'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Name two magnetic materials other than iron.', scheme: 'B1 any two of: steel, cobalt, nickel.' },
      { id: 'q2', marks: 2, tex: 'State what happens when (a) two north poles and (b) a north and a south pole are brought together.', scheme: 'B1 (a) repel. B1 (b) attract.' },
      { id: 'q3', marks: 2, tex: 'What is the difference between a permanent magnet and an induced magnet?', scheme: 'B1 permanent produces its own magnetic field. B1 induced becomes a magnet when placed in a magnetic field (and loses it when removed).' },
      { id: 'q4', marks: 2, tex: 'Where is the field of a bar magnet strongest, and how do field lines show this?', scheme: 'B1 at the poles. B1 lines are closest together there.' },
      { id: 'q5', marks: 3, tex: 'A metal bar is attracted to a magnet. Describe how to find out whether the bar is itself a permanent magnet.', scheme: 'B1 bring each end of the bar up to the same pole of the magnet. B1 if one end is repelled it is a permanent magnet. B1 if both ends are attracted it is only a magnetic material.' },
      { id: 'q6', marks: 2, tex: 'Explain why induced magnetism always causes attraction.', scheme: 'B1 the end nearest the magnet’s pole becomes the opposite pole. B1 unlike poles attract.' },
      { id: 'q7', marks: 2, tex: 'How does a compass provide evidence about the Earth’s core?', scheme: 'B1 a compass always points north when no magnet is near, so the Earth has a magnetic field. B1 so the core must be magnetic.' },
      { id: 'q8', marks: 4, tex: 'Describe how to use a plotting compass to draw one field line of a bar magnet.', scheme: 'B1 place the compass near the north pole and mark the ends of the needle. B1 move the compass so the needle’s tail is at the last mark and mark the tip. B1 repeat until the south pole and join the dots with a smooth curve. B1 add an arrow from north to south.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
