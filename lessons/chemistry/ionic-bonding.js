/* Lesson: Ionic bonding and ionic compounds (AQA GCSE Chemistry 8462, 4.2.1.1 to 4.2.1.3, 4.2.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // electrons on an outer shell: dots (navy) or crosses (green), at given angles in degrees
  var on = function (cx, cy, r, degs, cross) {
    return degs.map(function (d) {
      var a = d * Math.PI / 180, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      return cross ? [{ t: 'seg', a: [x - 0.13, y - 0.13], b: [x + 0.13, y + 0.13], color: G, w: 2.2 }, { t: 'seg', a: [x - 0.13, y + 0.13], b: [x + 0.13, y - 0.13], color: G, w: 2.2 }] : [{ t: 'dot', at: [x, y], color: B, r: 3.6 }];
    }).reduce(function (a, b) { return a.concat(b); }, []);
  };
  var transfer = [].concat(
    [{ t: 'circle', c: [2.5, 3.4], r: 1.3, color: M, w: 1.4 }, { t: 'text', at: [2.5, 3.4], text: 'Na', color: G }],
    on(2.5, 3.4, 1.3, [0], true),
    [{ t: 'circle', c: [7, 3.4], r: 1.3, color: M, w: 1.4 }, { t: 'text', at: [7, 3.4], text: 'Cl', color: B }],
    on(7, 3.4, 1.3, [78, 102, -12, 12, 258, 282, 168]),
    [{ t: 'vec', a: [3.95, 3.7], b: [5.55, 3.75], color: G }],
    [{ t: 'text', at: [9.4, 3.4], text: '→', color: 'ink', big: true }],
    [{ t: 'text', at: [11.3, 3.4], text: '[Na]⁺', color: G, big: true }],
    [{ t: 'circle', c: [14.2, 3.4], r: 1.3, color: M, w: 1.4 }, { t: 'text', at: [14.2, 3.4], text: 'Cl', color: B }],
    on(14.2, 3.4, 1.3, [78, 102, -12, 12, 258, 282, 168]), on(14.2, 3.4, 1.3, [192], true),
    [{ t: 'poly', pts: [[12.95, 4.9], [12.75, 4.9], [12.75, 1.9], [12.95, 1.9]], open: true, color: 'ink', w: 1.8 }, { t: 'poly', pts: [[15.45, 4.9], [15.65, 4.9], [15.65, 1.9], [15.45, 1.9]], open: true, color: 'ink', w: 1.8 }],
    [{ t: 'text', at: [15.85, 5.05], text: '−', color: B, big: true }],
    [{ t: 'text', at: [2.5, 1.0], text: 'Na 2,8,1', color: 'ink', small: true }, { t: 'text', at: [7, 1.0], text: 'Cl 2,8,7', color: 'ink', small: true },
     { t: 'text', at: [11.3, 1.0], text: 'Na⁺ 2,8', color: 'ink', small: true }, { t: 'text', at: [14.2, 1.0], text: 'Cl⁻ 2,8,8', color: 'ink', small: true }]
  );
  // a slice of the sodium chloride lattice: ions alternate in every direction
  var lattice = [];
  for (var i = 0; i < 6; i++) for (var j = 0; j < 5; j++) {
    var neg = (i + j) % 2 === 0, x = 0.6 + 0.96 * i, y = 0.6 + 0.96 * j;
    lattice.push(neg ? { t: 'circle', c: [x, y], r: 0.44, fill: 'navySoft', color: B, w: 1.4 } : { t: 'circle', c: [x, y], r: 0.28, fill: 'greenSoft', color: G, w: 1.4 });
    lattice.push({ t: 'text', at: [x, y], text: neg ? '−' : '+', color: neg ? B : G, small: true });
  }

  var LESSON = {
    id: 'ionic-bonding',
    subject: 'chemistry',
    title: 'Ionic bonding and ionic compounds',
    spec: ['4.2.1.1', '4.2.1.2', '4.2.1.3', '4.2.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Electronic structure: shells hold 2, 8, 8; group number = number of outer electrons',
        'Atoms are most stable with a full outer shell (like the noble gases)',
        'Metals react by <b>losing</b> electrons; non-metals by <b>gaining</b> or sharing them',
        'Electrons are negative; losing them leaves a positive charge, gaining them gives a negative charge',
        'Opposite charges attract (electrostatic attraction)'] },

      { id: 'b-h', type: 'h', text: 'Three types of strong bond' },
      { id: 'b-1', type: 'p', lines: ['<b>Ionic</b>: between a metal and a non-metal; electrons are transferred',
        '<b>Covalent</b>: between non-metals; pairs of electrons are shared',
        '<b>Metallic</b>: in metals; outer electrons are delocalised (free to move) through the structure',
        'This lesson is ionic; the next lessons are covalent and metallic'] },

      { id: 'c-h', type: 'h', text: 'How an ionic bond forms' },
      { id: 'c-1', type: 'p', lines: ['A metal atom <b>transfers</b> its outer electrons to a non-metal atom',
        '>the metal atom becomes a <b>positive ion</b>; the non-metal atom becomes a <b>negative ion</b>',
        '>both ions now have a full outer shell: the electronic structure of a noble gas',
        'Sodium (2,8,1) gives its one outer electron to chlorine (2,8,7)',
        '>Na⁺ is 2,8 and Cl⁻ is 2,8,8'] },
      { id: 'c-fig', type: 'fig', geo: { w: 560, h: 239, view: [0, 16, 0, 6.2], items: transfer },
        alt: 'Dot and cross diagram. A sodium atom outer shell with one cross and a chlorine atom outer shell with seven dots. An arrow shows the cross moving to chlorine. The products are a sodium ion in brackets with a plus charge, and a chloride ion with eight outer electrons, seven dots and one cross, with a minus charge.' },
      { id: 'c-2', type: 'p', lines: ['In a <b>dot and cross diagram</b> the electrons from one atom are dots and from the other are crosses',
        '>usually only the outer shells are drawn',
        '>the ions go in square brackets with the charge at the top right'] },

      { id: 'd-h', type: 'h', text: 'Charges from the periodic table' },
      { id: 'd-1', type: 'p', lines: ['The charge is the number of electrons lost or gained to reach a full outer shell',
        '>Group 1: lose 1 → +1 (Na⁺, K⁺)',
        '>Group 2: lose 2 → +2 (Mg²⁺, Ca²⁺)',
        '>Group 3: lose 3 → +3 (Al³⁺)',
        '>Group 6: gain 2 → −2 (O²⁻, S²⁻)',
        '>Group 7: gain 1 → −1 (Cl⁻, Br⁻)',
        'Negative ions from single atoms end in “-ide”: oxide, chloride, sulfide'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Magnesium oxide: magnesium 2,8,2, oxygen 2,6', lines: ['Magnesium transfers its <b>two</b> outer electrons to one oxygen atom',
        '>Mg²⁺ (2,8) and O²⁻ (2,8)',
        'Magnesium chloride: Mg needs to lose 2 but each Cl takes only 1',
        '>so <b>two</b> chlorine atoms each take one electron: MgCl₂'] },

      { id: 'e-h', type: 'h', text: 'Working out formulae' },
      { id: 'e-1', type: 'p', lines: ['The compound has no overall charge, so the charges must cancel',
        '>Na⁺ and Cl⁻: one of each, NaCl',
        '>Ca²⁺ and Cl⁻: two Cl⁻ to balance 2+, CaCl₂',
        '>Al³⁺ and O²⁻: lowest common multiple of 3 and 2 is 6, so 2 × Al³⁺ (6+) and 3 × O²⁻ (6−), Al₂O₃',
        'Ions made of several atoms keep their formula in brackets when you need more than one',
        '>hydroxide OH⁻, sulfate SO₄²⁻, nitrate NO₃⁻, carbonate CO₃²⁻, ammonium NH₄⁺',
        '>calcium hydroxide Ca(OH)₂; sodium sulfate Na₂SO₄'] },

      { id: 'f-h', type: 'h', text: 'Ionic compounds: structure and properties' },
      { id: 'f-1', type: 'p', lines: ['An ionic compound is a <b>giant structure</b> of ions: a <b>lattice</b>',
        '>held together by strong <b>electrostatic forces</b> of attraction between oppositely charged ions',
        '>these forces act in <b>all directions</b>, so each ion is attracted to all the ions around it',
        'From a lattice diagram you can count the ratio of ions to get the formula'] },
      { id: 'f-fig', type: 'fig', geo: { w: 360, h: 300.6, view: [0, 6, 0.1, 5], items: lattice },
        alt: 'A slice of a sodium chloride lattice: large negative chloride ions and small positive sodium ions alternate in rows and columns.' },
      { id: 'f-2', type: 'p', lines: ['<b>High melting and boiling points</b>',
        '>a lot of energy is needed to overcome the many strong forces of attraction between the ions',
        '<b>Conduct electricity when melted or dissolved in water</b>',
        '>the ions are then free to move and carry charge',
        '<b>Do not conduct when solid</b>',
        '>the ions are fixed in place in the lattice and cannot move'] },
      { id: 'f-3', type: 'p', lines: ['Limits of the diagrams',
        '>dot and cross diagrams show where the electrons came from, but not the 3D arrangement or relative sizes of ions',
        '>2D lattice diagrams show only one layer; ball and stick models show gaps that are not really there'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Ionic bond</b>: the strong electrostatic attraction between oppositely charged ions, formed by transfer of electrons from metal to non-metal',
        'Ionic compounds: giant lattice, high melting point, conduct only when molten or dissolved'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Say “electrons are transferred”, never “shared”, for ionic bonding',
        'Conduction: it is the <b>ions</b> that move, not electrons',
        'High melting point: “strong electrostatic forces between oppositely charged ions need a lot of energy to overcome”',
        'Check formulae: total positive charge = total negative charge'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Describe how sodium and chlorine atoms form sodium chloride. Refer to electrons.', scheme: 'B1 sodium atom loses / transfers one electron to a chlorine atom. B1 sodium forms Na⁺ / positive ion and chlorine forms Cl⁻ / negative ion. B1 both have a full outer shell / noble gas structure.' },
      { id: 'q2', marks: 2, tex: 'Calcium is in Group 2 and fluorine is in Group 7. Give the charges on their ions and the formula of calcium fluoride.', scheme: 'B1 Ca²⁺ and F⁻. B1 CaF₂.' },
      { id: 'q3', marks: 1, tex: 'Give the formula of aluminium oxide.', scheme: 'B1 Al₂O₃.' },
      { id: 'q4', marks: 1, tex: 'Give the formula of magnesium hydroxide (hydroxide is OH⁻).', scheme: 'B1 Mg(OH)₂.' },
      { id: 'q5', marks: 3, tex: 'Explain why sodium chloride has a high melting point.', scheme: 'B1 giant (ionic) lattice. B1 strong electrostatic forces of attraction between oppositely charged ions. B1 a lot of energy needed to overcome them.' },
      { id: 'q6', marks: 3, tex: 'Explain why solid sodium chloride does not conduct electricity but sodium chloride solution does.', scheme: 'B1 in the solid the ions are fixed in place / cannot move. B1 in solution the ions are free to move. B1 so they can carry charge (current).' },
      { id: 'q7', marks: 2, tex: 'Give the electronic structures of the ions in potassium sulfide. (K is 2,8,8,1; S is 2,8,6.)', scheme: 'B1 K⁺: 2,8,8. B1 S²⁻: 2,8,8.' },
      { id: 'q8', marks: 2, tex: 'Give one advantage and one limitation of a dot and cross diagram for an ionic compound.', scheme: 'B1 advantage: shows which atom the electrons came from / how electrons are transferred. B1 limitation: does not show the 3D arrangement / the lattice / the relative sizes of the ions.' },
      { id: 'q9', marks: 4, tex: 'Describe, in terms of electrons, how magnesium (2,8,2) and chlorine (2,8,7) form magnesium chloride, and give its formula.', scheme: 'B1 each magnesium atom loses two electrons. B1 each chlorine atom gains one electron, so two chlorine atoms are needed. B1 Mg²⁺ and Cl⁻ ions form, with full outer shells, attracted by strong electrostatic forces. B1 MgCl₂.' },
      { id: 'q10', marks: 4, tex: 'Solid potassium iodide does not conduct electricity and has a high melting point; its solution conducts. Explain these facts.', scheme: 'B1 giant lattice of oppositely charged ions. B1 strong electrostatic forces in all directions need a lot of energy to overcome. B1 in the solid the ions are held in fixed positions. B1 in solution the ions are free to move and carry charge.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
