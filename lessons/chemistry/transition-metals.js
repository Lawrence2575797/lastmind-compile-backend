/* Lesson: Transition metals (AQA GCSE Chemistry 8462, 4.1.3.1, 4.1.3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'transition-metals',
    subject: 'chemistry',
    title: 'Transition metals',
    spec: ['4.1.3.1', '4.1.3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Group 1 metals (alkali metals) are soft, low density, very reactive, and form +1 ions',
        'A <b>catalyst</b> speeds up a reaction without being used up',
        'Metals are held together by strong attractions between positive ions and a sea of electrons (metallic bonding)',
        '>the stronger that bonding, the higher the melting point'] },

      { id: 'b-h', type: 'h', text: 'Where they are' },
      { id: 'b-1', type: 'p', lines: ['The transition metals are the block of elements in the middle of the periodic table, between Groups 2 and 3',
        '>examples you need: chromium (Cr), manganese (Mn), iron (Fe), cobalt (Co), nickel (Ni), copper (Cu)'] },

      { id: 'c-h', type: 'h', text: 'Compared with Group 1' },
      { id: 'c-1', type: 'p', lines: ['Transition metals have',
        '>much <b>higher melting points</b> (except mercury): iron melts at 1538 °C, sodium at 98 °C',
        '>much <b>higher densities</b>',
        '>greater <b>strength and hardness</b>',
        '>much <b>lower reactivity</b>: iron rusts slowly; it does not fizz with cold water as sodium does',
        'Why: they contribute more electrons to the metallic bonding, so the bonding is stronger; and they do not lose their outer electrons as easily'] },

      { id: 'd-h', type: 'h', text: 'Typical properties' },
      { id: 'd-1', type: 'p', lines: ['They form <b>ions with different charges</b>',
        '>iron forms Fe²⁺ and Fe³⁺; copper forms Cu⁺ and Cu²⁺',
        '>>the charge is shown in the name with Roman numerals: iron(II) oxide FeO, iron(III) oxide Fe₂O₃',
        'Their compounds are often <b>coloured</b>',
        '>copper(II) sulfate solution is blue; iron(II) compounds are pale green; iron(III) compounds are orange-brown',
        '>>used in pottery glazes and stained glass',
        'Many are useful <b>catalysts</b>',
        '>iron in the Haber process (making ammonia); nickel for hydrogenating vegetable oils; manganese(IV) oxide for decomposing hydrogen peroxide'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Transition metals compared with Group 1: higher melting points, higher density, stronger, harder, less reactive',
        'Typical properties: ions with different charges, coloured compounds, catalysts'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Comparison questions: say “higher melting point than sodium”, not just “high melting point”',
        'Catalyst examples: iron in the Haber process is the one examiners expect',
        'From data you may be asked to identify a transition metal: coloured compounds and more than one ion charge are the giveaways'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Give three ways in which transition metals differ from Group 1 metals.', scheme: 'B1 each, any three: higher melting points; higher density; stronger / harder; less reactive (e.g. with water or oxygen).' },
      { id: 'q2', marks: 3, tex: 'Give three typical properties of transition metals that are not shared by Group 1 metals.', scheme: 'B1 form ions with different charges. B1 form coloured compounds. B1 used as catalysts.' },
      { id: 'q3', marks: 2, tex: 'Name the transition metal used as a catalyst in the Haber process, and the product made.', scheme: 'B1 iron. B1 ammonia.' },
      { id: 'q4', marks: 2, tex: 'Iron forms two oxides, FeO and Fe₂O₃. What are the charges on the iron ions in each? (Oxide is O²⁻.)', scheme: 'B1 FeO: Fe²⁺. B1 Fe₂O₃: Fe³⁺ (2 × 3+ balances 3 × 2−).' },
      { id: 'q5', marks: 2, tex: 'A metal X has a melting point of 1495 °C, a density of 8.9 g/cm³ and forms a pink chloride. Is X a Group 1 metal or a transition metal? Give two reasons.', scheme: 'B1 transition metal (with a reason). B1 second reason; reasons: high melting point; high density; coloured compound.' },
      { id: 'q6', marks: 4, tex: 'Compare the properties of iron and potassium.', scheme: 'B1 iron has a higher melting point. B1 iron is denser, harder and stronger. B1 iron is less reactive (with oxygen, water or halogens). B1 iron forms ions with different charges / coloured compounds / acts as a catalyst; potassium forms only 1+ ions and white compounds.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
