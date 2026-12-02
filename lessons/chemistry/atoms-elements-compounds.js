/* Lesson: Atoms, elements, compounds and equations (AQA GCSE Chemistry 8462, 4.1.1.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // a box of particles: each entry is [x, y, colour] for a single atom, or a list of them joined together
  var box = function (x0, title, parts) {
    var items = [{ t: 'rect', x0: x0, y0: 0.6, x1: x0 + 4, y1: 4.6, fill: 'white', color: M, w: 1.6, round: 6 }, { t: 'text', at: [x0 + 2, 0.15], text: title, color: 'ink', small: true }];
    parts.forEach(function (p) {
      var atoms = typeof p[0] === 'number' ? [p] : p;
      for (var i = 1; i < atoms.length; i++) items.push({ t: 'seg', a: [atoms[i - 1][0], atoms[i - 1][1]], b: [atoms[i][0], atoms[i][1]], color: 'ink', w: 2 });
      atoms.forEach(function (a) { items.push({ t: 'circle', c: [a[0], a[1]], r: 0.32, fill: a[2] === G ? 'greenSoft' : 'navySoft', color: a[2], w: 2 }); });
    });
    return items;
  };
  var LESSON = {
    id: 'atoms-elements-compounds',
    subject: 'chemistry',
    title: 'Atoms, elements, compounds and equations',
    spec: ['4.1.1.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Everything is made of tiny particles',
        '>they are far too small to see, even with a light microscope',
        'A <b>substance</b> is one kind of matter with fixed properties: water, iron, oxygen',
        'A <b>chemical change</b> (a reaction) makes a new substance',
        '>a physical change (melting, dissolving, boiling) does not: the substance is still the same'] },

      { id: 'b-h', type: 'h', text: 'Atoms and elements' },
      { id: 'b-1', type: 'p', lines: ['An <b>atom</b> is the smallest part of an element that can exist',
        'An <b>element</b> is a substance made of only one sort of atom',
        '>there are about 100 different elements, listed in the periodic table',
        'Each element has a <b>symbol</b>: one or two letters, the first always a capital',
        '>O oxygen, Na sodium (from its Latin name), Cl chlorine, Fe iron, Cu copper',
        '>>Co is cobalt, but CO is carbon monoxide: the capital letters matter',
        'Some elements exist as pairs of atoms joined together (molecules)',
        '>hydrogen H₂, oxygen O₂, nitrogen N₂, chlorine Cl₂: write them this way in equations'] },

      { id: 'c-h', type: 'h', text: 'Compounds' },
      { id: 'c-1', type: 'p', lines: ['A <b>compound</b> is two or more elements chemically combined in <b>fixed proportions</b>',
        '>“chemically combined” means joined by <b>chemical bonds</b>',
        '>“fixed proportions” means water is always H₂O: two hydrogen atoms to every oxygen atom',
        'A compound has different properties from the elements in it',
        '>sodium is a reactive metal and chlorine a poisonous gas; sodium chloride is table salt',
        'Because the atoms are bonded, a compound can only be split into its elements by a <b>chemical reaction</b>',
        '>not by filtering, distilling or other physical methods'] },
      { id: 'c-fig', type: 'fig', geo: {
        w: 560, h: 210, view: [0, 14.4, -0.3, 4.8],
        items: [].concat(
          box(0.2, 'element', [[0.9, 3.7, B], [2.2, 3.9, B], [3.5, 3.6, B], [1.3, 2.4, B], [2.8, 2.5, B], [1.6, 1.2, B], [3.2, 1.2, B]]),
          box(5.2, 'compound', [[[5.8, 3.8, G], [6.5, 3.8, B]], [[7.6, 3.6, G], [8.3, 3.6, B]], [[6.2, 2.4, G], [6.9, 2.4, B]], [[7.8, 2.2, G], [8.5, 2.2, B]], [[6.0, 1.1, G], [6.7, 1.1, B]], [[7.7, 1.0, G], [8.4, 1.0, B]]]),
          box(10.2, 'mixture', [[10.8, 3.7, B], [[11.9, 3.8, G], [12.6, 3.8, G]], [13.6, 3.3, B], [11.3, 2.3, B], [[12.4, 2.2, G], [13.1, 2.2, G]], [10.9, 1.1, B], [[12.0, 1.0, G], [12.7, 1.0, G]]])
        ) },
        alt: 'Three boxes of particles. Element: single atoms, all the same. Compound: every particle is one green atom bonded to one navy atom, in the same ratio. Mixture: single navy atoms and separate green pairs, not bonded to each other.' },

      { id: 'd-h', type: 'h', text: 'Naming compounds' },
      { id: 'd-1', type: 'p', lines: ['A metal with a non-metal: the metal’s name first, and the non-metal’s ending changes to <b>-ide</b>',
        '>sodium + chlorine → sodium chlor<b>ide</b>; magnesium + oxygen → magnesium ox<b>ide</b>',
        'A name ending in <b>-ate</b> means the compound also contains oxygen',
        '>copper sulfate CuSO₄ contains copper, sulfur and oxygen; calcium carbonate CaCO₃ contains calcium, carbon and oxygen',
        'Prefixes count atoms: <b>mono</b> = 1, <b>di</b> = 2, <b>tri</b> = 3',
        '>carbon monoxide CO, carbon dioxide CO₂, sulfur trioxide SO₃'] },
      { id: 'd-2', type: 'p', lines: ['Reading a <b>formula</b>: the small number after a symbol counts the atoms just before it',
        '>H₂O: 2 H, 1 O (3 atoms)',
        'A number after a bracket multiplies everything inside it',
        '>Ca(OH)₂: 1 Ca, 2 O, 2 H',
        'A big number in front counts whole formulae',
        '>3H₂O: 3 water molecules, so 6 H and 3 O'] },

      { id: 'e-h', type: 'h', text: 'Word equations and symbol equations' },
      { id: 'e-1', type: 'p', lines: ['A chemical reaction rearranges atoms into new substances',
        '>no atoms are made or destroyed: they are only joined together differently',
        '>>so the mass of the products equals the mass of the reactants (<b>conservation of mass</b>)',
        'A <b>word equation</b> names the reactants on the left and the products on the right',
        '>magnesium + oxygen → magnesium oxide',
        'A <b>symbol equation</b> uses formulae, and must be <b>balanced</b>: the same number of each kind of atom on both sides',
        '>because atoms are not made or destroyed'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Balancing an equation, one element at a time', lines: ['Mg + O₂ → MgO',
        '>count: left 1 Mg, 2 O; right 1 Mg, 1 O; the oxygen does not balance',
        '>you may only change the big numbers in front, never the small ones (that would make a different substance)',
        'Put 2 in front of MgO: Mg + O₂ → 2MgO',
        '>now right has 2 Mg, 2 O: the magnesium no longer balances',
        'Put 2 in front of Mg: <b>2Mg + O₂ → 2MgO</b>',
        '>left 2 Mg, 2 O; right 2 Mg, 2 O: balanced'] },
      { id: 'e-ex2', type: 'box', kind: 'example', title: 'A harder one', lines: ['CH₄ + O₂ → CO₂ + H₂O',
        'Carbon: 1 and 1, fine',
        'Hydrogen: 4 on the left, 2 on the right, so 2H₂O',
        '>CH₄ + O₂ → CO₂ + 2H₂O',
        'Oxygen last (it appears alone as O₂, so it is easiest to fix): right has 2 + 2 = 4, so 2O₂',
        '><b>CH₄ + 2O₂ → CO₂ + 2H₂O</b>',
        'Tip: balance an element that appears on its own (like O₂ or Mg) last'] },
      { id: 'e-2', type: 'p', lines: ['A reaction also involves an <b>energy change</b>, usually seen as heating or cooling'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Atom</b>: the smallest part of an element that can exist',
        '<b>Element</b>: a substance made of only one type of atom',
        '<b>Compound</b>: two or more elements chemically combined in fixed proportions',
        '<b>Mixture</b>: two or more elements or compounds not chemically combined together'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['When balancing, change only the numbers in front of formulae, and check every element at the end',
        'Diagram questions: bonded different atoms = compound; one type of atom only = element; separate particles of different substances = mixture',
        'A compound needs a chemical reaction to separate it; a mixture can be separated physically',
        'Write H₂, O₂, N₂, Cl₂ for those elements in equations, not H, O, N, Cl'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is an element?', scheme: 'B1 a substance made of only one type/sort of atom.' },
      { id: 'q2', marks: 2, tex: 'What is a compound?', scheme: 'B1 two or more elements chemically combined / bonded. B1 in fixed proportions.' },
      { id: 'q3', marks: 3, tex: 'How many atoms of each element are in one formula unit of Al₂(SO₄)₃?', scheme: 'B1 Al 2. B1 S 3. B1 O 12.' },
      { id: 'q4', marks: 2, tex: 'Name the compounds with the formulae (a) KBr (b) MgCO₃', scheme: '(a) B1 potassium bromide. (b) B1 magnesium carbonate.' },
      { id: 'q5', marks: 1, tex: 'Balance: Na + Cl₂ → NaCl', scheme: 'B1 2Na + Cl₂ → 2NaCl.' },
      { id: 'q6', marks: 1, tex: 'Balance: H₂ + O₂ → H₂O', scheme: 'B1 2H₂ + O₂ → 2H₂O.' },
      { id: 'q7', marks: 2, tex: 'Balance: Fe₂O₃ + CO → Fe + CO₂', scheme: 'B2 Fe₂O₃ + 3CO → 2Fe + 3CO₂. B1 for 2Fe correct but CO/CO₂ wrong.' },
      { id: 'q8', marks: 2, tex: 'Balance: C₃H₈ + O₂ → CO₂ + H₂O', scheme: 'B2 C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. B1 for 3CO₂ and 4H₂O correct.' },
      { id: 'q9', marks: 2, tex: 'Iron sulfide can be made by heating iron with sulfur. Explain why iron sulfide cannot be separated into iron and sulfur using a magnet, but a mixture of iron and sulfur can.', scheme: 'B1 in iron sulfide, iron and sulfur are chemically combined / bonded (a compound, so a chemical reaction is needed to separate them). B1 in the mixture, the iron is not chemically combined, so it keeps its own properties / is still magnetic and can be pulled out.' },
      { id: 'q10', marks: 2, tex: 'A student says “when magnesium burns, its mass increases, so mass is created in the reaction”. Explain why the student is wrong.', scheme: 'B1 atoms are not created or destroyed in a reaction / mass is conserved. B1 the magnesium combines with oxygen from the air, whose mass is added (so the product is heavier than the magnesium alone).' },
      { id: 'q11', marks: 4, tex: 'Lithium reacts with oxygen to make lithium oxide, Li₂O. Write the word equation and the balanced symbol equation, and explain why lithium oxide is a compound and not a mixture.', scheme: 'B1 lithium + oxygen → lithium oxide. B2 4Li + O₂ → 2Li₂O (B1 formulae correct, B1 balanced). B1 the two elements are chemically combined in fixed proportions / can only be separated by a chemical reaction.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
