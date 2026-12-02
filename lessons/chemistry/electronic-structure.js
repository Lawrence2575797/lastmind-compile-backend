/* Lesson: Electronic structure (AQA GCSE Chemistry 8462, 4.1.1.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // an atom drawn with its shells: electrons evenly spaced round each shell
  var atom = function (cx, cy, shells, label, sym) {
    var items = [{ t: 'circle', c: [cx, cy], r: 0.38, fill: 'greenSoft', color: G, w: 2 }, { t: 'text', at: [cx, cy], text: sym, color: G, small: true }];
    shells.forEach(function (n, i) {
      var r = 0.75 + 0.5 * i;
      items.push({ t: 'circle', c: [cx, cy], r: r, color: M, w: 1.4 });
      for (var k = 0; k < n; k++) { var a = Math.PI / 2 + 2 * Math.PI * k / n; items.push({ t: 'dot', at: [cx + r * Math.cos(a), cy + r * Math.sin(a)], color: B, r: 3.6 }); }
    });
    items.push({ t: 'text', at: [cx, cy - 2.6], text: label, color: 'ink', small: true });
    return items;
  };
  var LESSON = {
    id: 'electronic-structure',
    subject: 'chemistry',
    title: 'Electronic structure',
    spec: ['4.1.1.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['An atom has as many electrons as protons, and the number of protons is the <b>atomic number</b>',
        '>so the atomic number tells you how many electrons to place',
        'Electrons are in <b>shells</b> (energy levels) at fixed distances from the nucleus (Bohr’s model)'] },

      { id: 'b-h', type: 'h', text: 'Filling the shells' },
      { id: 'b-1', type: 'p', lines: ['Electrons occupy the <b>lowest available energy level</b> first: the shell closest to the nucleus',
        '>closer to the positive nucleus means more strongly attracted, so lower energy',
        'For the first 20 elements',
        '>1st shell: up to <b>2</b> electrons',
        '>2nd shell: up to <b>8</b>',
        '>3rd shell: up to <b>8</b> (then the 4th shell starts, for potassium and calcium)',
        'Write the structure as numbers per shell, from the inside out: sodium (11 electrons) is <b>2,8,1</b>'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 560, h: 239, view: [0, 16, 0, 6.2],
        items: [].concat(atom(2.2, 3.4, [2], 'helium 2', 'He'), atom(7, 3.4, [2, 6], 'oxygen 2,6', 'O'), atom(12.6, 3.4, [2, 8, 1], 'sodium 2,8,1', 'Na')) },
        alt: 'Shell diagrams. Helium has 2 electrons in its first shell. Oxygen has 2 in the first shell and 6 in the second. Sodium has 2, 8 and 1 electrons in three shells.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Working out a structure: aluminium, atomic number 13', lines: ['13 electrons to place',
        '>first shell 2 (11 left)',
        '>second shell 8 (3 left)',
        '>third shell 3',
        'Aluminium is <b>2,8,3</b>',
        'Calcium, 20: 2,8,8,2 (the third shell holds 8 before the fourth starts)'] },

      { id: 'c-h', type: 'h', text: 'Why it matters: the link to the periodic table' },
      { id: 'c-1', type: 'p', lines: ['The <b>group number</b> = the number of electrons in the outer shell',
        '>sodium 2,8,<b>1</b> is in Group 1; oxygen 2,<b>6</b> is in Group 6',
        '>Group 0 elements have a full outer shell (helium has 2)',
        'The <b>period</b> (row) number = the number of shells',
        '>sodium has 3 shells, so it is in period 3',
        'Elements in the same group have the same number of outer electrons, so they react in similar ways',
        '>chemical reactions involve the outer electrons'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key facts to learn', lines: ['Shell capacities for the first 20 elements: 2, 8, 8, then 2 in the fourth',
        'Number of outer electrons = group number; number of shells = period number'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw electrons as dots or crosses on circles; put the right number in each shell',
        'Check: the total electrons must equal the atomic number',
        'You can work out structures from the periodic table: period gives the number of shells, group gives the outer electrons'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Give the electronic structure of carbon (atomic number 6).', scheme: 'B1 2,4.' },
      { id: 'q2', marks: 1, tex: 'Give the electronic structure of chlorine (atomic number 17).', scheme: 'B1 2,8,7.' },
      { id: 'q3', marks: 1, tex: 'Give the electronic structure of potassium (atomic number 19).', scheme: 'B1 2,8,8,1.' },
      { id: 'q4', marks: 2, tex: 'An element has the electronic structure 2,8,6. Which group and period is it in?', scheme: 'B1 Group 6. B1 Period 3. (It is sulfur.)' },
      { id: 'q5', marks: 2, tex: 'Explain why lithium (2,1) and sodium (2,8,1) have similar chemical reactions.', scheme: 'B1 both have one electron in the outer shell (same group). B1 chemical reactions involve the outer (shell) electrons.' },
      { id: 'q6', marks: 1, tex: 'Which element has the electronic structure 2,8,8?', scheme: 'B1 argon.' },
      { id: 'q7', marks: 2, tex: 'Explain why the first electron shell fills before the second.', scheme: 'B1 electrons occupy the lowest (available) energy level first. B1 the first shell is closest to the nucleus / lowest energy (most strongly attracted).' },
      { id: 'q8', marks: 4, tex: 'Element Q has atomic number 12. Give its electronic structure, its group and period, and explain the charge on the ion it forms.', scheme: 'B1 2,8,2. B1 Group 2, Period 3. B1 it loses two outer electrons to get a full outer shell. B1 so the ion is 2+ because it has two more protons than electrons.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
