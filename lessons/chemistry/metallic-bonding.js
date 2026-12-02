/* Lesson: Metallic bonding, metals and alloys (AQA GCSE Chemistry 8462, 4.2.1.5, 4.2.2.7, 4.2.2.8). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var items = [];
  // pure metal: identical positive ions in neat rows, delocalised electrons between them
  for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) {
    var x = 0.8 + 0.9 * i, y = 1.2 + 0.9 * j;
    items.push({ t: 'circle', c: [x, y], r: 0.4, fill: 'greenSoft', color: G, w: 1.4 }, { t: 'text', at: [x, y], text: '+', color: G, small: true });
    if (i < 4 && j < 3 && (i + j) % 2 === 0) items.push({ t: 'text', at: [x + 0.45, y + 0.45], text: 'e⁻', color: B, small: true });
  }
  // alloy: two larger atoms of another element push the rows out of line
  var big = [[8.55, 2.1], [10.35, 3.0]];
  for (var a = 0; a < 5; a++) for (var b = 0; b < 4; b++) {
    var px = 7.65 + 0.9 * a, py = 1.2 + 0.9 * b;
    if (big.some(function (q) { return Math.abs(q[0] - px) < 0.01 && Math.abs(q[1] - py) < 0.01; })) continue;
    // the nearest neighbours in the same row or column are pushed 0.2 away
    big.forEach(function (q) {
      var dx = px - q[0], dy = py - q[1];
      if (Math.abs(dy) < 0.01 && Math.abs(Math.abs(dx) - 0.9) < 0.01) px += dx > 0 ? 0.2 : -0.2;
      if (Math.abs(dx) < 0.01 && Math.abs(Math.abs(dy) - 0.9) < 0.01) py += dy > 0 ? 0.2 : -0.2;
    });
    items.push({ t: 'circle', c: [px, py], r: 0.4, fill: 'greenSoft', color: G, w: 1.4 });
  }
  big.forEach(function (q) { items.push({ t: 'circle', c: q, r: 0.62, fill: 'navySoft', color: B, w: 1.6 }); });
  items.push({ t: 'text', at: [2.6, 0.25], text: 'pure metal: layers slide easily', color: 'ink', small: true },
    { t: 'text', at: [9.45, 0.25], text: 'alloy: rows distorted, harder to slide', color: 'ink', small: true });

  var LESSON = {
    id: 'metallic-bonding',
    subject: 'chemistry',
    title: 'Metallic bonding, metals and alloys',
    spec: ['4.2.1.5', '4.2.2.7', '4.2.2.8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Metal atoms have 1, 2 or 3 outer electrons, which they lose easily',
        'Opposite charges attract: electrostatic attraction',
        'To conduct electricity, charged particles must be free to move',
        'High melting point means strong forces must be overcome'] },

      { id: 'b-h', type: 'h', text: 'Metallic bonding' },
      { id: 'b-1', type: 'p', lines: ['In a metal, the atoms are packed in a regular giant structure',
        '>each atom’s outer electrons leave it and are shared through the whole structure: they are <b>delocalised</b>',
        '>this leaves a lattice of <b>positive metal ions</b> in a “sea” of delocalised electrons',
        'The <b>metallic bond</b> is the strong electrostatic attraction between the positive ions and the delocalised electrons'] },
      { id: 'b-fig', type: 'fig', geo: { w: 560, h: 254.3, view: [0, 12, -0.2, 4.8], items: items },
        alt: 'Left: a pure metal, rows of identical positive ions with delocalised electrons between them, labelled layers slide easily. Right: an alloy, the same rows with two larger atoms of a different element that push nearby ions out of line, labelled rows distorted, harder to slide.' },

      { id: 'c-h', type: 'h', text: 'Properties of metals, explained' },
      { id: 'c-1', type: 'p', lines: ['<b>High melting and boiling points</b> (most metals)',
        '>the electrostatic attraction between ions and delocalised electrons is strong, and acts throughout the giant structure',
        '>>a lot of energy is needed to overcome it',
        '<b>Good conductors of electricity</b>',
        '>the delocalised electrons can move through the metal and carry charge',
        '<b>Good conductors of heat</b>',
        '>energy is transferred by the delocalised electrons',
        '<b>Malleable and ductile</b> (can be bent, hammered and drawn into wires)',
        '>the ions are arranged in <b>layers</b> that can slide over each other',
        '>>the delocalised electrons still hold them together as they move'] },

      { id: 'd-h', type: 'h', text: 'Alloys' },
      { id: 'd-1', type: 'p', lines: ['Pure metals are often <b>too soft</b> for many uses, because the layers slide so easily',
        'An <b>alloy</b> is a mixture of a metal with at least one other element (often another metal, or carbon)',
        '>the other atoms are a <b>different size</b>',
        '>>they <b>distort the layers</b>, so it is harder for the layers to slide over each other',
        '>>>so alloys are <b>harder</b> than pure metals',
        'Examples: steel (iron with carbon), brass (copper and zinc), bronze (copper and tin); gold for jewellery is alloyed with copper or silver'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Metallic bond</b>: the electrostatic attraction between positive metal ions and delocalised electrons',
        '<b>Alloy</b>: a mixture of a metal with other elements; different-sized atoms distort the layers, making it harder'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Metals conduct because of <b>delocalised electrons</b>; ionic compounds conduct (when molten) because of <b>ions</b>. Do not mix them up',
        'Alloy answers need: different-sized atoms → layers distorted → harder to slide → harder',
        'Malleable: layers of ions slide; it is not “the bonds are weak”'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Describe the structure and bonding in a metal.', scheme: 'B1 giant structure / lattice of positive ions. B1 delocalised electrons, with strong electrostatic attraction between ions and electrons.' },
      { id: 'q2', marks: 2, tex: 'Explain why copper is a good conductor of electricity.', scheme: 'B1 copper has delocalised electrons. B1 that can move through the structure and carry charge.' },
      { id: 'q3', marks: 2, tex: 'Explain why metals can be bent and shaped.', scheme: 'B1 the ions are in layers. B1 the layers can slide over each other (while the delocalised electrons hold them together).' },
      { id: 'q4', marks: 3, tex: 'Explain why an alloy is harder than the pure metal.', scheme: 'B1 the alloy contains atoms of different sizes. B1 the layers are distorted. B1 so it is harder for layers to slide over each other.' },
      { id: 'q5', marks: 3, tex: 'Explain why iron has a high melting point.', scheme: 'B1 giant metallic structure. B1 strong electrostatic attraction between positive ions and delocalised electrons. B1 a lot of energy needed to overcome it.' },
      { id: 'q6', marks: 1, tex: 'Why is pure gold rarely used for jewellery?', scheme: 'B1 it is too soft (layers slide easily), so it is alloyed to make it harder.' },
      { id: 'q7', marks: 4, tex: 'Pure aluminium is soft; an aluminium alloy is used for aircraft. Explain, in terms of structure, why both conduct electricity and why the alloy is harder.', scheme: 'B1 both have delocalised electrons. B1 which move through the structure and carry charge. B1 in pure aluminium the atoms are in layers that slide over each other. B1 in the alloy, atoms of different sizes distort the layers, so they slide less easily.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
