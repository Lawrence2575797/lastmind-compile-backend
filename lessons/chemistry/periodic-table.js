/* Lesson: The periodic table, metals and non-metals (AQA GCSE Chemistry 8462, 4.1.2.1 to 4.1.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // an outline of the periodic table: the main groups and the transition block, metals shaded green and non-metals navy
  var cells = [];
  // the non-metals: a staircase from boron down to astatine, plus hydrogen
  var firstNonMetal = { 1: 1, 2: 13, 3: 14, 4: 16, 5: 17, 6: 18 };
  var rows = { 1: [1, 18], 2: [1, 2, 13, 14, 15, 16, 17, 18], 3: [1, 2, 13, 14, 15, 16, 17, 18], 4: [], 5: [], 6: [] };
  for (var p = 4; p <= 6; p++) for (var g = 1; g <= 18; g++) rows[p].push(g);
  Object.keys(rows).forEach(function (pp) {
    rows[pp].forEach(function (gg) {
      var nm = gg >= firstNonMetal[pp];
      var x = gg - 1, y = 7 - pp;
      cells.push({ t: 'rect', x0: x, y0: y, x1: x + 0.92, y1: y + 0.92, fill: nm ? 'navySoft' : gg >= 3 && gg <= 12 ? 'mutedSoft' : 'greenSoft', color: nm ? B : gg >= 3 && gg <= 12 ? M : G, w: 1 });
    });
  });
  var LESSON = {
    id: 'periodic-table',
    subject: 'chemistry',
    title: 'The periodic table, metals and non-metals',
    spec: ['4.1.2.1', '4.1.2.2', '4.1.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The <b>atomic number</b> is the number of protons, and equals the number of electrons in an atom',
        'Electrons fill shells 2, 8, 8',
        '>the number of outer electrons decides how an element reacts',
        'Isotopes: atoms of one element with different numbers of neutrons, so different masses'] },

      { id: 'b-h', type: 'h', text: 'How the modern table is arranged' },
      { id: 'b-1', type: 'p', lines: ['Elements are arranged in order of <b>atomic number</b>',
        '<b>Groups</b> are the columns; <b>periods</b> are the rows',
        'Elements with similar properties fall in the same group',
        '>because they have the same number of electrons in their outer shell',
        '>>group number = number of outer electrons (Group 0 has full outer shells)',
        'It is called “periodic” because similar properties recur at regular intervals'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 560, h: 240, view: [0, 18, 0, 7],
        items: cells.concat([
          { t: 'text', at: [7.5, 4.4], text: 'transition metals', color: M, small: true },
          { t: 'text', at: [7.5, 6.4], text: 'metals: left and centre', color: G, small: true },
          { t: 'text', at: [7.5, 5.5], text: 'non-metals: top right', color: B, small: true },
          { t: 'text', at: [0.46, 0.5], text: 'Group 1', color: G, small: true },
          { t: 'text', at: [16.46, 0.5], text: '7', color: B, small: true }, { t: 'text', at: [17.46, 0.5], text: '0', color: B, small: true },
        ]) },
        alt: 'An outline of the periodic table. Metals (green) fill the left-hand groups, the block of transition metals in the middle, and the lower parts of groups 3 to 6. Non-metals (navy) are at the top right, plus hydrogen at the top left.' },

      { id: 'c-h', type: 'h', text: 'How the table was developed' },
      { id: 'c-1', type: 'p', lines: ['Before protons, neutrons and electrons were known, scientists ordered elements by <b>atomic weight</b> (what we now call relative atomic mass)',
        '>early tables were incomplete',
        '>and putting every element strictly in weight order put some in groups with the wrong properties',
        '<b>Dmitri Mendeleev</b> (1869) overcame these problems',
        '>he <b>left gaps</b> for elements he thought were still to be discovered',
        '>in some places he <b>changed the order</b> of atomic weights so elements sat with others of similar properties (iodine after tellurium)',
        '>he <b>predicted the properties</b> of the missing elements from their place in the table',
        'Elements were later discovered (gallium, germanium) that fitted his gaps and matched his predictions',
        '>this evidence made scientists accept his table',
        'The discovery of <b>isotopes</b> explained why order by weight was not always right',
        '>atomic weight depends on how many neutrons the isotopes have; it is the <b>proton number</b> that decides the element and its place'] },

      { id: 'd-h', type: 'h', text: 'Metals and non-metals' },
      { id: 'd-1', type: 'p', lines: ['<b>Metals</b> are elements that react to form <b>positive ions</b>',
        '>they have 1, 2 or 3 outer electrons, which they lose',
        '<b>Non-metals</b> do not form positive ions (they form negative ions, or share electrons)',
        '>they have 4 to 7 outer electrons, or a full outer shell',
        'Most elements are metals; they are found to the left and towards the bottom of the table',
        'Typical properties',
        '>metals: shiny, high melting points, good conductors of heat and electricity, malleable (can be hammered into shape), dense',
        '>non-metals: dull, low melting and boiling points (many are gases), poor conductors, brittle when solid',
        '>metal oxides are basic; non-metal oxides are acidic'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['The periodic table is arranged in order of atomic number',
        'Elements in the same group have the same number of outer electrons, so similar chemical properties',
        '<b>Metal</b>: an element that reacts to form positive ions'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Mendeleev questions: gaps, changed order, predictions, and later discoveries confirming them',
        'Why order by atomic weight failed: isotopes (different numbers of neutrons)',
        'Metal or non-metal from electronic structure: 1 to 3 outer electrons, lost to form positive ions, means metal'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'In what order are the elements arranged in the modern periodic table?', scheme: 'B1 (increasing) atomic number / proton number. Do not accept atomic mass.' },
      { id: 'q2', marks: 2, tex: 'Explain why elements in the same group have similar chemical properties.', scheme: 'B1 they have the same number of electrons in their outer shell. B1 (chemical) reactions involve the outer electrons.' },
      { id: 'q3', marks: 4, tex: 'Describe how Mendeleev arranged his periodic table and why it came to be accepted.', scheme: 'B1 ordered by atomic weight / mass. B1 left gaps for undiscovered elements. B1 changed the order in places / swapped some elements so they fitted groups with similar properties. B1 predicted properties of missing elements, and elements later discovered (e.g. gallium, germanium) matched the predictions.' },
      { id: 'q4', marks: 2, tex: 'Explain why iodine is placed after tellurium even though tellurium has a higher relative atomic mass.', scheme: 'B1 the table is ordered by atomic / proton number, and iodine has more protons. B1 tellurium’s higher mass is due to isotopes with more neutrons / iodine fits the group with similar properties (halogens).' },
      { id: 'q5', marks: 1, tex: 'What do metals form when they react?', scheme: 'B1 positive ions.' },
      { id: 'q6', marks: 3, tex: 'Element X has a low melting point, does not conduct electricity, and has 6 electrons in its outer shell. Is X a metal or a non-metal? Give three reasons.', scheme: 'B1 non-metal (with at least one reason). B1 each reason, max 2 more: low melting point; does not conduct electricity; 6 outer electrons (would gain, not lose, electrons / does not form positive ions).' },
      { id: 'q7', marks: 4, tex: 'Compare the properties of metals and non-metals, and say where each is found in the periodic table.', scheme: 'B1 metals on the left / centre and towards the bottom; non-metals on the right and top. B1 metals conduct electricity and heat well; most non-metals do not. B1 metals usually have high melting points; many non-metals have low melting points (or are gases). B1 metals form positive ions; non-metals form negative ions (or share electrons). Accept malleable / brittle and shiny / dull for one mark.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
