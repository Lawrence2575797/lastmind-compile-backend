/* Lesson: Alcohols, carboxylic acids and esters (AQA GCSE Chemistry 8462, 4.7.2.3, 4.7.2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'alcohols-acids',
    subject: 'chemistry',
    title: 'Alcohols, carboxylic acids and esters',
    spec: ['4.7.2.3', '4.7.2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Alkanes: methane, ethane, propane, butane (1 to 4 carbons)',
        'Ethene + steam → ethanol (an addition reaction)',
        'Acids + carbonates → salt + water + carbon dioxide',
        'Weak acids are only partially ionised in water',
        'Anaerobic respiration in yeast: glucose → ethanol + carbon dioxide'] },

      { id: 'b-h', type: 'h', text: 'Alcohols' },
      { id: 'b-1', type: 'p', lines: ['Alcohols contain the functional group <b>–OH</b>',
        '>methanol CH₃OH, ethanol C₂H₅OH (CH₃CH₂OH), propanol C₃H₇OH, butanol C₄H₉OH',
        '>names: the alkane stem (meth-, eth-, prop-, but-) + “-anol”',
        'Properties',
        '>dissolve in water to form a <b>neutral</b> solution',
        '>react with <b>sodium</b>: fizz, giving hydrogen',
        '>burn in air: complete combustion gives CO₂ and water, so they are used as fuels',
        '>>C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O',
        '>are <b>oxidised</b> by oxidising agents (or by microbes in air) to <b>carboxylic acids</b>: wine turning to vinegar',
        'Uses: fuels, solvents, ethanol in alcoholic drinks'] },
      { id: 'b-2', type: 'p', lines: ['<b>Fermentation</b> makes ethanol',
        '>sugar solution + <b>yeast</b>, warm (about 30 °C), with no air (anaerobic)',
        '>C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂',
        '>too hot and the yeast enzymes denature; with air the ethanol is oxidised to ethanoic acid'] },

      { id: 'c-h', type: 'h', text: 'Carboxylic acids' },
      { id: 'c-1', type: 'p', lines: ['Functional group <b>–COOH</b>',
        '>methanoic acid HCOOH, ethanoic acid CH₃COOH, propanoic acid C₂H₅COOH, butanoic acid C₃H₇COOH',
        '>the carbon in –COOH counts in the name: ethanoic acid has 2 carbons',
        'Properties',
        '>dissolve in water to make <b>weak acids</b> (only partially ionised): pH about 3–4',
        '>>CH₃COOH ⇌ CH₃COO⁻ + H⁺',
        '>react with <b>carbonates</b>: fizz, giving carbon dioxide; the salts are ethanoates etc.',
        '>react with alcohols to make <b>esters</b>'] },

      { id: 'd-h', type: 'h', text: 'Esters' },
      { id: 'd-1', type: 'p', lines: ['Carboxylic acid + alcohol ⇌ ester + water, with an <b>acid catalyst</b> (sulfuric acid)',
        '>ethanoic acid + ethanol ⇌ <b>ethyl ethanoate</b> + water',
        '>name: the alcohol part first (ethyl), then the acid part (ethanoate)',
        'Esters have the functional group –COO–',
        'They are volatile and have <b>fruity smells</b>: used in perfumes and food flavourings, and as solvents'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Alcohols: –OH. Carboxylic acids: –COOH. Esters: –COO–',
        'Fermentation: sugar → ethanol + carbon dioxide, using yeast, warm, anaerobic'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Count carbons correctly: propanoic acid is C₂H₅COOH (three carbons in total)',
        'Ethanoic acid is a weak acid because it is partially ionised, not because it is dilute',
        'Esters: name the alcohol part first'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Give the functional group of the alcohols.', scheme: 'B1 –OH (hydroxyl group).' },
      { id: 'q2', marks: 2, tex: 'Give two observations when sodium is added to ethanol.', scheme: 'B1 each, any two: fizzing / bubbles; sodium gets smaller / disappears; (gas is hydrogen, squeaky pop).' },
      { id: 'q3', marks: 3, tex: 'State the conditions needed to make ethanol by fermentation.', scheme: 'B1 sugar (glucose) solution with yeast. B1 warm (about 30–35 °C). B1 anaerobic / absence of air.' },
      { id: 'q4', marks: 2, tex: 'Write a balanced equation for the complete combustion of ethanol.', scheme: 'B1 CO₂ and H₂O. B1 C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.' },
      { id: 'q5', marks: 2, tex: 'Ethanoic acid is added to sodium carbonate. Give one observation and name the gas.', scheme: 'B1 fizzing / bubbles. B1 carbon dioxide.' },
      { id: 'q6', marks: 2, tex: 'Name the ester made from ethanoic acid and ethanol, and give one use of esters.', scheme: 'B1 ethyl ethanoate. B1 perfumes / flavourings / solvents.' },
      { id: 'q7', marks: 2, tex: 'Explain why ethanoic acid has a higher pH than hydrochloric acid of the same concentration.', scheme: 'B1 ethanoic acid is a weak acid / only partially ionised. B1 so a lower concentration of H⁺ ions.' },
      { id: 'q8', marks: 4, tex: 'Ethanol can be made by fermenting sugar or by reacting ethene with steam. Compare the two methods.', scheme: 'B1 fermentation uses a renewable raw material (sugar); ethene comes from crude oil, which is finite. B1 fermentation needs a low temperature (about 30 °C), so less energy; hydration needs a high temperature and pressure. B1 fermentation is slow, hydration is fast / continuous. B1 fermentation gives an impure dilute solution that must be distilled; hydration gives purer ethanol.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
