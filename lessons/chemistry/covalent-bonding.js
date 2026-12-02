/* Lesson: Covalent bonding and simple molecules (AQA GCSE Chemistry 8462, 4.2.1.4, 4.2.2.4, 4.2.2.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var dot = function (x, y) { return { t: 'dot', at: [x, y], color: B, r: 3.6 }; };
  var cross = function (x, y) { return [{ t: 'seg', a: [x - 0.12, y - 0.12], b: [x + 0.12, y + 0.12], color: G, w: 2.2 }, { t: 'seg', a: [x - 0.12, y + 0.12], b: [x + 0.12, y - 0.12], color: G, w: 2.2 }]; };
  var shell = function (x, y, r) { return { t: 'circle', c: [x, y], r: r, color: M, w: 1.4 }; };
  var d = 0.2;
  var water = [
    shell(4, 3, 1.3), shell(2.25, 3, 0.8), shell(5.75, 3, 0.8),
    { t: 'text', at: [4, 3], text: 'O', color: B }, { t: 'text', at: [2.0, 3], text: 'H', color: G }, { t: 'text', at: [6.0, 3], text: 'H', color: G },
    // shared pairs: one electron from oxygen (dot), one from hydrogen (cross)
    dot(2.88, 3 + d), cross(2.88, 3 - d), dot(5.12, 3 + d), cross(5.12, 3 - d),
    // oxygen's other four outer electrons, two non-bonding pairs
    dot(4 - d, 4.3), dot(4 + d, 4.3), dot(4 - d, 1.7), dot(4 + d, 1.7),
    { t: 'text', at: [4, 0.45], text: 'water, H₂O', color: 'ink', small: true },
  ];
  var chlorine = [
    shell(10.3, 3, 1.2), shell(12.5, 3, 1.2),
    { t: 'text', at: [10.0, 3], text: 'Cl', color: B }, { t: 'text', at: [12.8, 3], text: 'Cl', color: G },
    dot(11.4, 3 + d), cross(11.4, 3 - d),
    dot(10.3 - d, 4.2), dot(10.3 + d, 4.2), dot(9.1, 3 + d), dot(9.1, 3 - d), dot(10.3 - d, 1.8), dot(10.3 + d, 1.8),
    cross(12.5 - d, 4.2), cross(12.5 + d, 4.2), cross(13.7, 3 + d), cross(13.7, 3 - d), cross(12.5 - d, 1.8), cross(12.5 + d, 1.8),
    { t: 'text', at: [11.4, 0.45], text: 'chlorine, Cl₂', color: 'ink', small: true },
  ];

  var LESSON = {
    id: 'covalent-bonding',
    subject: 'chemistry',
    title: 'Covalent bonding and simple molecules',
    spec: ['4.2.1.4', '4.2.2.4', '4.2.2.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Non-metal atoms have 4 to 7 outer electrons: they need to gain electrons to fill the outer shell',
        'Hydrogen has one shell, which is full with 2 electrons',
        'Changing state means overcoming the forces <b>between</b> particles; the stronger they are, the higher the melting and boiling points',
        'Electricity is a flow of charged particles that are free to move'] },

      { id: 'b-h', type: 'h', text: 'Sharing electrons' },
      { id: 'b-1', type: 'p', lines: ['When two <b>non-metal</b> atoms bond, neither can take electrons from the other',
        '>so they <b>share pairs of electrons</b>',
        '>each shared pair is one <b>covalent bond</b>',
        'Both nuclei are attracted to the shared pair, which holds the atoms together: covalent bonds are <b>strong</b>',
        'Each atom shares enough electrons to fill its outer shell',
        '>number of bonds an atom forms = number of electrons it needs: H 1, Cl 1, O 2, N 3, C 4'] },
      { id: 'b-fig', type: 'fig', geo: { w: 560, h: 217.6, view: [0, 15, 0, 5.2], items: [].concat.apply([], water.concat(chlorine)) },
        alt: 'Dot and cross diagrams. Water: an oxygen outer shell overlapping two hydrogen shells; each overlap holds one dot from oxygen and one cross from hydrogen; oxygen has two more pairs of dots. Chlorine: two chlorine shells overlapping, sharing one dot and one cross, each with six more electrons in three pairs.' },
      { id: 'b-2', type: 'p', lines: ['The shared pair sits where the shells overlap',
        'Count to check: oxygen in water has 6 of its own + 2 shared from hydrogen = 8; each hydrogen has 2'] },

      { id: 'c-h', type: 'h', text: 'Small molecules you need to draw' },
      { id: 'c-1', type: 'p', lines: ['Each bond can be drawn as a line: the <b>displayed formula</b>',
        '>hydrogen H–H; chlorine Cl–Cl; hydrogen chloride H–Cl',
        '>water H–O–H; ammonia: N bonded to three H; methane: C bonded to four H',
        '>oxygen O=O, a <b>double bond</b> (two shared pairs), because each O needs 2',
        '>nitrogen N≡N, a <b>triple bond</b>, because each N needs 3',
        'Covalent substances can also be giant structures (diamond, silica) or very large molecules (polymers)'] },

      { id: 'd-h', type: 'h', text: 'Properties of small molecules' },
      { id: 'd-1', type: 'p', lines: ['Usually gases or liquids at room temperature: <b>low melting and boiling points</b>',
        '>between molecules there are only <b>weak intermolecular forces</b>',
        '>melting or boiling overcomes these weak forces, <b>not</b> the covalent bonds',
        '>>so little energy is needed',
        'Larger molecules have stronger intermolecular forces, so higher melting and boiling points',
        '<b>Do not conduct electricity</b>',
        '>molecules have no overall electric charge, and there are no free electrons or ions'] },
      { id: 'd-2', type: 'p', lines: ['<b>Polymers</b> are very large molecules: atoms linked by strong covalent bonds in long chains',
        '>the intermolecular forces between such large molecules are relatively strong, so polymers are solid at room temperature',
        '>written as a repeating unit in brackets with n outside: poly(ethene) is (–CH₂–CH₂–)ₙ'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Covalent bond</b>: a shared pair of electrons between two non-metal atoms',
        'Simple molecular substances have low melting and boiling points because only weak intermolecular forces are overcome'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['The biggest mark-loser: saying “covalent bonds break” when a simple molecular substance melts. Say “weak intermolecular forces are overcome”',
        'In dot and cross diagrams put shared pairs in the overlap; one dot and one cross per bond',
        'Count outer electrons on each atom: 8 (2 for hydrogen)',
        'Do not conduct: “no overall charge”, not just “no ions”'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'What is a covalent bond, and between what kind of atoms does it form?', scheme: 'B1 a shared pair of electrons. B1 between non-metal atoms.' },
      { id: 'q2', marks: 2, tex: 'Draw a dot and cross diagram for hydrogen chloride, HCl. Show outer electrons only.', scheme: 'B1 one shared pair (one dot, one cross) between H and Cl. B1 three further non-bonding pairs on Cl (8 outer electrons around Cl in total), none extra on H.' },
      { id: 'q3', marks: 2, tex: 'Draw a dot and cross diagram for methane, CH₄.', scheme: 'B1 four shared pairs around C. B1 each pair one dot and one cross, no other electrons on C or H.' },
      { id: 'q4', marks: 1, tex: 'How many covalent bonds does a nitrogen atom form, and why?', scheme: 'B1 three, because it has 5 outer electrons and needs 3 more to fill its outer shell.' },
      { id: 'q5', marks: 3, tex: 'Explain why methane has a low boiling point.', scheme: 'B1 small / simple molecules. B1 weak intermolecular forces (between molecules). B1 little energy needed to overcome them; covalent bonds are not broken.' },
      { id: 'q6', marks: 1, tex: 'Explain why methane does not conduct electricity.', scheme: 'B1 molecules have no overall charge / no free electrons or ions to carry charge.' },
      { id: 'q7', marks: 2, tex: 'Explain why poly(ethene) is a solid at room temperature but ethene is a gas.', scheme: 'B1 poly(ethene) molecules are much larger. B1 so the intermolecular forces are stronger and more energy is needed to overcome them.' },
      { id: 'q8', marks: 2, tex: 'Oxygen exists as O₂. Explain why there is a double bond between the atoms.', scheme: 'B1 each oxygen atom has 6 outer electrons and needs 2 more. B1 so the atoms share two pairs of electrons.' },
      { id: 'q9', marks: 6, tex: 'Sodium chloride melts at 801 °C and conducts electricity when molten. Methane boils at −162 °C and does not conduct. Explain these properties in terms of structure and bonding.', scheme: 'Levels marking. Indicative content: sodium chloride is a giant ionic lattice; strong electrostatic forces between oppositely charged ions in all directions; a lot of energy is needed to overcome them; when molten the ions are free to move and carry charge; methane is made of small molecules; strong covalent bonds within the molecules are not broken on boiling; only weak intermolecular forces are overcome, needing little energy; molecules have no overall charge and there are no free electrons or ions. Level 3 (5–6): melting / boiling points and conduction explained for both substances with correct bonding and forces. Level 2 (3–4): some properties explained for both, or one fully explained. Level 1 (1–2): simple statements about structure, bonding or forces.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
