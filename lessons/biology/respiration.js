/* Lesson: Aerobic and anaerobic respiration (AQA GCSE Biology 8461, 4.4.2.1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'respiration',
    subject: 'biology',
    title: 'Aerobic and anaerobic respiration',
    spec: ['4.4.2.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What respiration is' },
      { id: 'a-1', type: 'p', lines: ['<b>Cellular respiration</b> is a chemical reaction that happens continuously in every living cell',
        '>it transfers energy from glucose, and that energy supplies all the energy needed for living processes',
        'It is <b>exothermic</b>: it transfers energy to the surroundings (some as heat)',
        'It is not breathing: breathing moves air; respiration is a reaction inside cells',
        'Organisms need the energy for',
        '>chemical reactions that build larger molecules from smaller ones (e.g. proteins from amino acids)',
        '>movement (muscle contraction)',
        '>keeping warm (in birds and mammals)'] },

      { id: 'b-h', type: 'h', text: 'Aerobic respiration' },
      { id: 'b-1', type: 'p', lines: ['<b>Aerobic</b> respiration uses oxygen; it happens in the <b>mitochondria</b>'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{glucose} + \\text{oxygen} \\to \\text{carbon dioxide} + \\text{water}' },
      { id: 'b-2', type: 'p', lines: ['With formulae: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (recognise the symbols)',
        'Glucose is completely oxidised, so a <b>large</b> amount of energy is transferred'] },

      { id: 'c-h', type: 'h', text: 'Anaerobic respiration' },
      { id: 'c-1', type: 'p', lines: ['<b>Anaerobic</b> respiration happens without oxygen, in the cytoplasm',
        'In <b>muscles</b> (when not enough oxygen reaches them)'] },
      { id: 'c-eq', type: 'eq', tex: '\\text{glucose} \\to \\text{lactic acid}' },
      { id: 'c-2', type: 'p', lines: ['The oxidation of glucose is <b>incomplete</b>, so <b>much less energy</b> is transferred than in aerobic respiration',
        'In <b>plant cells and yeast</b>'] },
      { id: 'c-eq2', type: 'eq', tex: '\\text{glucose} \\to \\text{ethanol} + \\text{carbon dioxide}' },
      { id: 'c-3', type: 'p', lines: ['Anaerobic respiration in yeast cells is called <b>fermentation</b>',
        '>economically important: in <b>bread-making</b>, the carbon dioxide makes the dough rise',
        '>in making <b>alcoholic drinks</b> (beer, wine), the ethanol is the alcohol'] },

      { id: 'd-h', type: 'h', text: 'Comparing them' },
      { id: 'd-1', type: 'p', lines: ['<b>Oxygen</b>: aerobic needs it; anaerobic does not',
        '<b>Products</b>: aerobic → carbon dioxide and water; anaerobic → lactic acid (animals), or ethanol and carbon dioxide (plants and yeast)',
        '<b>Energy transferred</b>: aerobic transfers much more per glucose molecule',
        '<b>Where</b>: aerobic mostly in mitochondria; anaerobic in the cytoplasm'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Respiration</b>: an exothermic reaction, continuously occurring in living cells, that transfers energy from glucose for living processes',
        '<b>Aerobic respiration</b>: respiration using oxygen',
        '<b>Anaerobic respiration</b>: respiration without oxygen',
        '<b>Fermentation</b>: anaerobic respiration in yeast cells, producing ethanol and carbon dioxide'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Respiration <b>transfers</b> or <b>releases</b> energy: never say it “makes” or “produces” energy',
        'Anaerobic in muscles produces no carbon dioxide: only lactic acid',
        '“Less energy because glucose is not completely oxidised” is the full explanation'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Write the word equation for aerobic respiration.', scheme: 'B1 for glucose + oxygen. B1 for → carbon dioxide + water.' },
      { id: 'q2', marks: 1, tex: 'Write the word equation for anaerobic respiration in muscle cells.', scheme: 'B1 for glucose → lactic acid.' },
      { id: 'q3', marks: 2, tex: 'Write the word equation for anaerobic respiration in yeast.', scheme: 'B1 for glucose → ethanol. B1 for + carbon dioxide.' },
      { id: 'q4', marks: 3, tex: 'Give three uses of the energy transferred by respiration in a mammal.', scheme: 'B1 each: building larger molecules from smaller ones / synthesis (e.g. proteins); movement / muscle contraction; keeping warm.' },
      { id: 'q5', marks: 4, tex: 'Compare aerobic and anaerobic respiration in humans.', scheme: 'B1 for aerobic uses oxygen, anaerobic does not. B1 for aerobic produces carbon dioxide and water, anaerobic produces lactic acid. B1 for aerobic transfers more energy (per glucose). B1 for because glucose is completely oxidised in aerobic but incompletely in anaerobic / aerobic in mitochondria, anaerobic in cytoplasm.' },
      { id: 'q6', marks: 2, tex: 'Explain why anaerobic respiration transfers less energy than aerobic respiration.', scheme: 'B1 for glucose is not completely oxidised / broken down. B1 for (so) energy remains in the products / lactic acid.' },
      { id: 'q7', marks: 2, tex: 'Explain why fermentation is important in making bread.', scheme: 'B1 for yeast respires anaerobically producing carbon dioxide. B1 for the carbon dioxide (gas) makes the dough rise.' },
      { id: 'q8', marks: 1, tex: 'Why is respiration described as exothermic?', scheme: 'B1 for it transfers / releases energy to the surroundings.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
