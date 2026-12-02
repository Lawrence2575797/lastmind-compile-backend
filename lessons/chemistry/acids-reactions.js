/* Lesson: Reactions of acids (AQA GCSE Chemistry 8462, 4.4.2.1, 4.4.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'acids-reactions',
    subject: 'chemistry',
    title: 'Reactions of acids',
    spec: ['4.4.2.1', '4.4.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Reactivity series: metals above hydrogen react with acids; copper does not',
        'Ion charges and formulae: Na⁺, Mg²⁺, Zn²⁺, Cl⁻, SO₄²⁻, NO₃⁻',
        'A compound has no overall charge: MgCl₂, Na₂SO₄',
        'Oxidation is loss of electrons, reduction is gain (Higher)'] },

      { id: 'b-h', type: 'h', text: 'What a salt is' },
      { id: 'b-1', type: 'p', lines: ['A <b>salt</b> is the compound formed when the hydrogen of an acid is replaced by a metal (or ammonium)',
        'The acid gives the second part of the name',
        '>hydrochloric acid, HCl → <b>chlorides</b>',
        '>sulfuric acid, H₂SO₄ → <b>sulfates</b>',
        '>nitric acid, HNO₃ → <b>nitrates</b>',
        'The metal or base gives the first part: zinc + sulfuric acid → <b>zinc sulfate</b>'] },

      { id: 'c-h', type: 'h', text: 'Four reactions of acids' },
      { id: 'c-1', type: 'p', lines: ['<b>Metal</b>: acid + metal → salt + hydrogen',
        '>Mg + 2HCl → MgCl₂ + H₂ (fizzing; only metals above hydrogen)',
        '<b>Metal oxide</b> (a base): acid + metal oxide → salt + water',
        '>CuO + H₂SO₄ → CuSO₄ + H₂O',
        '<b>Metal hydroxide</b> (an alkali if soluble): acid + metal hydroxide → salt + water',
        '>NaOH + HCl → NaCl + H₂O',
        '<b>Metal carbonate</b>: acid + metal carbonate → salt + water + carbon dioxide',
        '>CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ (fizzing; CO₂ turns limewater milky)',
        'Oxides, hydroxides and carbonates <b>neutralise</b> acids'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Writing a salt formula', lines: ['Aluminium + sulfuric acid',
        '>ions Al³⁺ and SO₄²⁻; charges 3+ and 2− balance with 2 × Al³⁺ and 3 × SO₄²⁻',
        '>aluminium sulfate is Al₂(SO₄)₃',
        '>2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂'] },

      { id: 'd-h', type: 'h', text: 'Acid + metal as a redox reaction (Higher)' },
      { id: 'd-1', type: 'p', lines: ['Mg + 2HCl → MgCl₂ + H₂',
        '>chloride ions are spectators; ionic equation: Mg + 2H⁺ → Mg²⁺ + H₂',
        '>Mg → Mg²⁺ + 2e⁻: magnesium <b>loses</b> electrons, so it is <b>oxidised</b>',
        '>2H⁺ + 2e⁻ → H₂: hydrogen ions <b>gain</b> electrons, so they are <b>reduced</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['acid + metal → salt + hydrogen',
        'acid + metal oxide or hydroxide → salt + water',
        'acid + metal carbonate → salt + water + carbon dioxide',
        'HCl → chlorides; H₂SO₄ → sulfates; HNO₃ → nitrates'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Check which reactant you were given: only metals and carbonates give a gas',
        'Name salts in two parts: metal first, then the acid ending',
        'Balance hydrogens carefully: H₂SO₄ brings two'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Name the salt formed when magnesium oxide reacts with nitric acid.', scheme: 'B1 magnesium nitrate.' },
      { id: 'q2', marks: 2, tex: 'Write a word equation for zinc carbonate reacting with hydrochloric acid.', scheme: 'B1 zinc chloride. B1 + water + carbon dioxide (all three products correct).' },
      { id: 'q3', marks: 2, tex: 'Write a balanced equation for magnesium reacting with sulfuric acid.', scheme: 'B1 formulae MgSO₄ and H₂. B1 Mg + H₂SO₄ → MgSO₄ + H₂.' },
      { id: 'q4', marks: 2, tex: 'Write a balanced equation for calcium hydroxide, Ca(OH)₂, reacting with hydrochloric acid.', scheme: 'B1 formulae CaCl₂ and H₂O. B1 Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O.' },
      { id: 'q5', marks: 2, tex: 'Give the formula of potassium sulfate and of iron(III) nitrate. (K⁺, Fe³⁺, SO₄²⁻, NO₃⁻)', scheme: 'B1 K₂SO₄. B1 Fe(NO₃)₃.' },
      { id: 'q6', marks: 3, tex: '(Higher) Zinc reacts with hydrochloric acid. Write the ionic equation and explain which species is reduced.', scheme: 'B1 Zn + 2H⁺ → Zn²⁺ + H₂. B1 hydrogen ions (H⁺) are reduced. B1 because they gain electrons (2H⁺ + 2e⁻ → H₂).' },
      { id: 'q7', marks: 4, tex: 'A student adds magnesium carbonate to dilute sulfuric acid. Describe two things the student sees, name the salt, and write the balanced equation.', scheme: 'B1 effervescence / bubbles. B1 the solid disappears / dissolves. B1 magnesium sulfate. B1 MgCO₃ + H₂SO₄ → MgSO₄ + H₂O + CO₂.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
