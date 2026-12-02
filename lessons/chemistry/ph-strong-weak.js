/* Lesson: pH, neutralisation, and strong and weak acids (AQA GCSE Chemistry 8462, 4.4.2.4, 4.4.2.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var scale = [];
  for (var i = 0; i <= 14; i++) {
    scale.push({ t: 'rect', x0: i, y0: 1, x1: i + 1, y1: 2, fill: i < 7 ? 'redSoft' : i === 7 ? 'greenSoft' : 'navySoft', color: i < 7 ? 'red' : i === 7 ? G : B, w: 1 });
    scale.push({ t: 'text', at: [i + 0.5, 1.5], text: String(i), color: 'ink', small: true });
  }
  scale.push({ t: 'text', at: [3.5, 2.5], text: 'acidic: more H⁺', color: 'red', small: true },
    { t: 'text', at: [7.5, 0.5], text: 'neutral', color: G, small: true },
    { t: 'text', at: [11.5, 2.5], text: 'alkaline: more OH⁻', color: B, small: true });

  var LESSON = {
    id: 'ph-strong-weak',
    subject: 'chemistry',
    title: 'pH, neutralisation, and strong and weak acids',
    spec: ['4.4.2.4', '4.4.2.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['An ion is a charged particle; a hydrogen ion is H⁺ and a hydroxide ion is OH⁻',
        'Concentration: amount of substance in a given volume',
        'Powers of ten: 10 times bigger, 100 times bigger, 1000 times bigger'] },

      { id: 'b-h', type: 'h', text: 'Acids, alkalis and the pH scale' },
      { id: 'b-1', type: 'p', lines: ['In water, <b>acids</b> produce <b>hydrogen ions, H⁺(aq)</b>',
        '>HCl(aq) → H⁺(aq) + Cl⁻(aq)',
        'In water, <b>alkalis</b> produce <b>hydroxide ions, OH⁻(aq)</b>',
        '>NaOH(aq) → Na⁺(aq) + OH⁻(aq)',
        'An alkali is a soluble <b>base</b>; bases include metal oxides and hydroxides',
        'The <b>pH scale</b>, 0 to 14, measures acidity or alkalinity',
        '>below 7 acidic; 7 neutral; above 7 alkaline',
        '>measured with <b>universal indicator</b> (colour matched to a chart: red strong acid, green neutral, purple strong alkali) or a <b>pH probe</b> (more precise)'] },
      { id: 'b-fig', type: 'fig', geo: { w: 560, h: 150, view: [0, 15, 0, 3], items: scale },
        alt: 'The pH scale from 0 to 14. 0 to 6 are acidic, with more hydrogen ions. 7 is neutral. 8 to 14 are alkaline, with more hydroxide ions.' },

      { id: 'c-h', type: 'h', text: 'Neutralisation' },
      { id: 'c-1', type: 'p', lines: ['When an acid reacts with an alkali, the H⁺ and OH⁻ ions combine to make water',
        '>H⁺(aq) + OH⁻(aq) → H₂O(l)',
        'This is the same for every acid and alkali; the other ions stay in solution as the salt',
        'Exactly enough alkali gives a neutral solution, pH 7'] },

      { id: 'd-h', type: 'h', text: 'Strong and weak acids' },
      { id: 'd-1', type: 'p', lines: ['A <b>strong acid</b> is <b>completely ionised</b> in water: every molecule splits into ions',
        '>hydrochloric, nitric and sulfuric acids',
        'A <b>weak acid</b> is only <b>partially ionised</b>: most molecules stay whole',
        '>ethanoic acid (vinegar), citric acid, carbonic acid',
        '>CH₃COOH ⇌ CH₃COO⁻ + H⁺ (the ⇌ shows it is reversible)',
        'So at the same concentration, a strong acid has more H⁺ ions and a <b>lower pH</b>, and reacts faster (e.g. with magnesium)'] },
      { id: 'd-2', type: 'p', lines: ['<b>Strength</b> and <b>concentration</b> are different ideas',
        '>strength: what <b>fraction</b> of the acid molecules ionise',
        '>concentration: how <b>much acid</b> is in a given volume',
        'A dilute strong acid and a concentrated weak acid can have similar pH values'] },

      { id: 'e-h', type: 'h', text: 'pH and hydrogen ion concentration (Higher)' },
      { id: 'e-1', type: 'p', lines: ['Each decrease of <b>1 pH unit</b> means the H⁺ concentration is <b>10 times greater</b>',
        '>pH 3 has 10 times the H⁺ concentration of pH 4',
        '>pH 2 has 10 × 10 = 100 times the H⁺ concentration of pH 4',
        'Diluting an acid by a factor of 10 raises the pH by 1 (for a strong acid)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Acids produce H⁺ ions; alkalis produce OH⁻ ions; neutralisation is H⁺ + OH⁻ → H₂O',
        '<b>Strong acid</b>: completely ionised in solution. <b>Weak acid</b>: only partially ionised',
        'Higher: pH down 1 = H⁺ concentration × 10'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Never use “strong” to mean “concentrated”',
        'Ionised, not “dissolved”: both kinds of acid dissolve',
        'Factor questions: count the pH steps, then 10 to that power'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which ion do all acids produce in aqueous solution?', scheme: 'B1 H⁺ / hydrogen ion.' },
      { id: 'q2', marks: 1, tex: 'Write the ionic equation for neutralisation.', scheme: 'B1 H⁺(aq) + OH⁻(aq) → H₂O(l) (state symbols not required).' },
      { id: 'q3', marks: 2, tex: 'Explain the difference between a strong acid and a weak acid.', scheme: 'B1 strong acid is completely / fully ionised in (aqueous) solution. B1 weak acid is only partially ionised.' },
      { id: 'q4', marks: 2, tex: 'Explain the difference between a concentrated acid and a strong acid.', scheme: 'B1 concentrated: a lot of acid (solute) in a given volume. B1 strong: (fully) ionised, regardless of amount.' },
      { id: 'q5', marks: 2, tex: 'Hydrochloric acid and ethanoic acid of the same concentration are tested. Which has the lower pH? Explain.', scheme: 'B1 hydrochloric acid. B1 it is a strong acid / fully ionised, so higher concentration of H⁺ ions.' },
      { id: 'q6', marks: 1, tex: '(Higher) How many times greater is the H⁺ concentration at pH 2 than at pH 5?', scheme: 'B1 1000 times.' },
      { id: 'q7', marks: 2, tex: 'Give one advantage of a pH probe over universal indicator, and one advantage of universal indicator.', scheme: 'B1 probe: more precise / accurate / numerical reading / not affected by colour judgement / works with coloured solutions. B1 indicator: cheap / quick / no calibration needed.' },
      { id: 'q8', marks: 4, tex: '(Higher) Two acids both have a concentration of 0.1 mol/dm³. Acid A has pH 1 and acid B has pH 3. Explain the difference, and compare their hydrogen ion concentrations.', scheme: 'B1 A is a strong acid: completely ionised in water. B1 B is a weak acid: only partially ionised. B1 so B has a lower concentration of H⁺ ions. B1 A has 100 times the H⁺ concentration (10 for each pH unit).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
