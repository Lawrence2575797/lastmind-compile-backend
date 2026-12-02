/* Lesson: Tests for gases (AQA GCSE Chemistry 8462, 4.8.2.1 to 4.8.2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'gas-tests',
    subject: 'chemistry',
    title: 'Tests for gases',
    spec: ['4.8.2.1', '4.8.2.2', '4.8.2.3', '4.8.2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Hydrogen is flammable; oxygen is needed for burning',
        'Limewater is calcium hydroxide solution',
        '>it reacts with carbon dioxide to form calcium carbonate, which is <b>insoluble</b>',
        'Chlorine is a toxic halogen; it is a bleach',
        'Litmus is an indicator: blue in alkali, red in acid'] },

      { id: 'b-h', type: 'h', text: 'The four tests' },
      { id: 'b-1', type: 'p', lines: ['<b>Hydrogen</b>: hold a <b>burning splint</b> at the open end of the test tube',
        '>result: a <b>squeaky pop</b>',
        '>why: hydrogen burns rapidly with the oxygen in the air: 2H₂ + O₂ → 2H₂O'] },
      { id: 'b-2', type: 'p', lines: ['<b>Oxygen</b>: put a <b>glowing splint</b> into the test tube',
        '>result: the splint <b>relights</b>',
        '>why: oxygen supports combustion, so the glowing wood bursts into flame'] },
      { id: 'b-3', type: 'p', lines: ['<b>Carbon dioxide</b>: bubble the gas through <b>limewater</b> (or shake with it)',
        '>result: limewater turns <b>milky</b> (cloudy)',
        '>why: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O; the calcium carbonate is an insoluble precipitate'] },
      { id: 'b-4', type: 'p', lines: ['<b>Chlorine</b>: hold <b>damp litmus paper</b> in the gas',
        '>result: the litmus is <b>bleached</b> and turns white (blue litmus may go red first)',
        '>why: chlorine dissolves in the water on the paper to form a bleach; it must be damp',
        '>safety: chlorine is toxic, so test small amounts in a fume cupboard'] },

      { id: 'c-h', type: 'h', text: 'Where you meet them' },
      { id: 'c-1', type: 'p', lines: ['Metal + acid → hydrogen',
        'Decomposing hydrogen peroxide (with a catalyst) → oxygen; electrolysis of sulfate solutions → oxygen at the anode',
        'Carbonate + acid → carbon dioxide; also tests for carbonate ions',
        'Electrolysis of chloride solutions → chlorine at the anode'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key tests to learn', lines: ['Hydrogen: burning splint → squeaky pop',
        'Oxygen: glowing splint → relights',
        'Carbon dioxide: limewater → milky',
        'Chlorine: damp litmus paper → bleached white'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Give the test <b>and</b> the result for each mark',
        'Burning splint for hydrogen, glowing splint for oxygen: do not swap them',
        'Litmus must be <b>damp</b>; limewater turns “milky” or “cloudy”'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Describe the test for hydrogen and the result.', scheme: 'B1 burning / lit splint. B1 squeaky pop.' },
      { id: 'q2', marks: 2, tex: 'Describe the test for oxygen and the result.', scheme: 'B1 glowing splint. B1 relights.' },
      { id: 'q3', marks: 2, tex: 'Describe the test for carbon dioxide and the result.', scheme: 'B1 bubble through / shake with limewater. B1 turns milky / cloudy.' },
      { id: 'q4', marks: 2, tex: 'Describe the test for chlorine and the result.', scheme: 'B1 damp litmus paper. B1 bleached / turns white.' },
      { id: 'q5', marks: 2, tex: 'Explain why limewater turns milky with carbon dioxide.', scheme: 'B1 calcium carbonate forms. B1 it is insoluble / a precipitate.' },
      { id: 'q6', marks: 1, tex: 'Why must the litmus paper be damp in the chlorine test?', scheme: 'B1 chlorine must dissolve in water to bleach / gases react in solution.' },
      { id: 'q7', marks: 4, tex: 'Four jars contain oxygen, hydrogen, carbon dioxide and chlorine. Describe how to identify each one.', scheme: 'B1 oxygen: relights a glowing splint. B1 hydrogen: burning splint gives a pop. B1 carbon dioxide: turns limewater milky. B1 chlorine: bleaches damp litmus paper.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
