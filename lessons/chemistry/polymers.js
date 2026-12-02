/* Lesson: Addition and condensation polymers (AQA GCSE Chemistry 8462, 4.7.3.1 to 4.7.3.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var at = function (x, y, s, c) { return { t: 'text', at: [x, y], text: s, color: c || 'ink' }; };
  var bond = function (a, b) { return { t: 'seg', a: a, b: b, color: 'ink', w: 2 }; };
  var poly = [
    // n ethene
    at(0.35, 2, 'n', B), at(1.5, 2, 'C'), at(2.7, 2, 'C'),
    { t: 'seg', a: [1.78, 1.9], b: [2.42, 1.9], color: G, w: 2 }, { t: 'seg', a: [1.78, 2.1], b: [2.42, 2.1], color: G, w: 2 },
    at(0.9, 2.9, 'H'), at(0.9, 1.1, 'H'), at(3.3, 2.9, 'H'), at(3.3, 1.1, 'H'),
    bond([1.33, 2.25], [1.05, 2.68]), bond([1.33, 1.75], [1.05, 1.32]), bond([2.87, 2.25], [3.15, 2.68]), bond([2.87, 1.75], [3.15, 1.32]),
    { t: 'vec', a: [4.2, 2], b: [5.6, 2], color: 'ink' },
    // the repeating unit of poly(ethene)
    at(7.6, 2, 'C'), at(8.8, 2, 'C'),
    { t: 'seg', a: [7.88, 2], b: [8.52, 2], color: G, w: 2 },
    at(7.6, 3.3, 'H'), at(7.6, 0.7, 'H'), at(8.8, 3.3, 'H'), at(8.8, 0.7, 'H'),
    bond([7.6, 2.3], [7.6, 3.0]), bond([7.6, 1.7], [7.6, 1.0]), bond([8.8, 2.3], [8.8, 3.0]), bond([8.8, 1.7], [8.8, 1.0]),
    bond([6.4, 2], [7.32, 2]), bond([9.08, 2], [10.0, 2]),
    { t: 'poly', pts: [[7.0, 3.1], [6.8, 3.1], [6.8, 0.9], [7.0, 0.9]], open: true, color: B, w: 2 },
    { t: 'poly', pts: [[9.4, 3.1], [9.6, 3.1], [9.6, 0.9], [9.4, 0.9]], open: true, color: B, w: 2 },
    at(9.9, 0.8, 'n', B),
    { t: 'text', at: [1.8, 0.2], text: 'ethene (monomer)', color: 'ink', small: true },
    { t: 'text', at: [8.2, 0.05], text: 'poly(ethene) repeating unit', color: 'ink', small: true },
  ];

  var LESSON = {
    id: 'polymers',
    subject: 'chemistry',
    title: 'Addition and condensation polymers',
    spec: ['4.7.3.1', '4.7.3.2', '4.7.3.3', '4.7.3.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Alkenes have a C=C double bond, which can open up in addition reactions',
        'Displayed formulae show every bond as a line',
        'Functional groups: –OH (alcohol), –COOH (carboxylic acid)',
        'Biology: proteins are chains of amino acids; starch is a chain of glucose'] },

      { id: 'b-h', type: 'h', text: 'Addition polymerisation' },
      { id: 'b-1', type: 'p', lines: ['Many small alkene molecules (<b>monomers</b>) join together into a very long chain (a <b>polymer</b>)',
        '>the C=C double bond in each monomer opens',
        '>each carbon uses the freed electrons to bond to the next monomer',
        'Only one product is made: the polymer',
        '>it has the same atoms as the monomers, so the repeating unit has the same formula as the monomer'] },
      { id: 'b-fig', type: 'fig', geo: { w: 520, h: 190, view: [0, 11, -0.3, 3.7], items: poly },
        alt: 'n ethene molecules, each two carbons joined by a double bond with two hydrogens on each carbon, react to give poly(ethene): a repeating unit of two carbons joined by a single bond, each with two hydrogens, with bonds extending out through brackets and a subscript n.' },
      { id: 'b-2', type: 'p', lines: ['Drawing the repeating unit from a monomer',
        '>change C=C to C–C',
        '>keep the other groups on the same carbons',
        '>add bonds out through square brackets, and n',
        'Examples: propene → poly(propene); chloroethene → poly(chloroethene), PVC; tetrafluoroethene → PTFE',
        'Working back: the monomer is the repeating unit with C=C in the middle and no side bonds'] },

      { id: 'c-h', type: 'h', text: 'Condensation polymerisation (Higher)' },
      { id: 'c-1', type: 'p', lines: ['Uses monomers with <b>two functional groups</b> each',
        '>e.g. a diol (two –OH groups) and a dicarboxylic acid (two –COOH groups)',
        'Each time two monomers join, a <b>small molecule</b> such as <b>water</b> is lost',
        '>so there are <b>two products</b>: the polymer and water',
        'Diol + dicarboxylic acid → <b>polyester</b> + water',
        '>each link is an ester group, –COO–',
        'Compare addition: one type of monomer with C=C, one product'] },

      { id: 'd-h', type: 'h', text: 'Amino acids and natural polymers' },
      { id: 'd-1', type: 'p', lines: ['(Higher) <b>Amino acids</b> have two functional groups: an amine group, –NH₂, and a carboxylic acid group, –COOH',
        '>they join by condensation polymerisation (losing water) to make <b>polypeptides</b>',
        '>different amino acids combined in a chain make <b>proteins</b>',
        '>glycine, H₂NCH₂COOH, polymerises to (–HNCH₂COO–)ₙ + n H₂O',
        'Naturally occurring polymers',
        '><b>DNA</b>: two polymer chains of <b>nucleotides</b>, in a double helix; carries genetic code',
        '><b>proteins</b>: from amino acids',
        '><b>starch and cellulose</b>: from sugars (glucose)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Addition polymerisation</b>: alkene monomers join as the double bond opens; polymer is the only product',
        '<b>Condensation polymerisation</b> (Higher): monomers with two functional groups join, losing a small molecule such as water'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Repeating units: single C–C bond, bonds through the brackets, n at the bottom right',
        'Compare the two types: number of monomer types, functional groups, number of products',
        'DNA monomers are nucleotides'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain what happens to ethene molecules in addition polymerisation.', scheme: 'B1 the double bond (C=C) opens / breaks. B1 many monomers join to form a long chain (only one product).' },
      { id: 'q2', marks: 2, tex: 'Draw the repeating unit of poly(propene). Propene is CH₂=CHCH₃.', scheme: 'B1 two carbons with single bond, three H and one CH₃ in the correct places. B1 bonds through brackets with n.' },
      { id: 'q3', marks: 1, tex: 'The repeating unit of a polymer is –[CH₂–CHCl]–. Name or draw the monomer.', scheme: 'B1 chloroethene, CH₂=CHCl.' },
      { id: 'q4', marks: 3, tex: '(Higher) Give three differences between addition and condensation polymerisation.', scheme: 'B1 addition: monomers have C=C; condensation: monomers have two functional groups. B1 addition: one product; condensation: polymer plus a small molecule (water). B1 addition: usually one type of monomer; condensation: often two different monomers.' },
      { id: 'q5', marks: 2, tex: '(Higher) Name the two functional groups in an amino acid and the type of polymer they form.', scheme: 'B1 amine (–NH₂) and carboxylic acid (–COOH). B1 polypeptide / protein.' },
      { id: 'q6', marks: 2, tex: 'Name the monomers of DNA and of starch.', scheme: 'B1 DNA: nucleotides. B1 starch: glucose / sugars.' },
      { id: 'q7', marks: 4, tex: '(Higher) Compare the formation of poly(ethene) from ethene with the formation of a polyester from a diol and a dicarboxylic acid.', scheme: 'B1 poly(ethene): addition; the monomer has a C=C bond. B1 polyester: condensation; two monomers with two functional groups each (–OH and –COOH). B1 addition gives only the polymer; condensation also makes a small molecule (water). B1 addition uses one type of monomer, condensation usually uses two.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
