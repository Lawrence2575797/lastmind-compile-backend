/* Lesson: Air pollutants from fuels (AQA GCSE Chemistry 8462, 4.9.3.1, 4.9.3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'air-pollutants',
    subject: 'chemistry',
    title: 'Air pollutants from fuels',
    spec: ['4.9.3.1', '4.9.3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Complete combustion of a hydrocarbon: carbon dioxide + water',
        'Air is about 80% nitrogen, which is normally unreactive',
        'Non-metal oxides dissolve in water to make acidic solutions',
        'Haemoglobin in red blood cells carries oxygen'] },

      { id: 'b-h', type: 'h', text: 'What burning fuels releases' },
      { id: 'b-1', type: 'p', lines: ['Most fuels, including coal, contain carbon and/or hydrogen, and may contain some sulfur',
        'Their combustion releases',
        '>carbon dioxide and water vapour',
        '>carbon monoxide, soot and unburned hydrocarbons (incomplete combustion)',
        '>sulfur dioxide',
        '>oxides of nitrogen',
        '>particulates'] },

      { id: 'c-h', type: 'h', text: 'Incomplete combustion' },
      { id: 'c-1', type: 'p', lines: ['When there is <b>not enough oxygen</b>, the carbon is not fully oxidised',
        '>it forms <b>carbon monoxide</b> (CO) and/or <b>carbon</b> (soot) instead of CO₂',
        '>2CH₄ + 3O₂ → 2CO + 4H₂O',
        '>CH₄ + O₂ → C + 2H₂O',
        '<b>Carbon monoxide</b> is toxic, and colourless and odourless, so it is not easily detected',
        '>it binds to haemoglobin, so the blood carries less oxygen: drowsiness, then death',
        '>faulty gas boilers are a risk: detectors are fitted',
        '<b>Soot</b> and other <b>particulates</b>',
        '>cause <b>global dimming</b> (block sunlight)',
        '>damage the lungs'] },

      { id: 'd-h', type: 'h', text: 'Sulfur dioxide and nitrogen oxides' },
      { id: 'd-1', type: 'p', lines: ['<b>Sulfur dioxide</b> comes from <b>sulfur impurities</b> in fossil fuels (especially coal) being oxidised',
        '>S + O₂ → SO₂',
        '<b>Oxides of nitrogen</b> (NOₓ) form when nitrogen and oxygen from the <b>air</b> react at the <b>high temperatures</b> in engines and furnaces',
        '>N₂ + O₂ → 2NO, then 2NO + O₂ → 2NO₂',
        'Both cause <b>respiratory problems</b> in humans',
        'Both dissolve in rain to cause <b>acid rain</b>',
        '>which damages buildings and statues (limestone, metal), harms trees and plants, and makes lakes acidic so aquatic life dies'] },
      { id: 'd-2', type: 'p', lines: ['Reducing them',
        '>remove sulfur from fuels before burning; scrub SO₂ from power-station chimneys',
        '>catalytic converters in cars convert CO and NOₓ to CO₂ and N₂',
        '>good ventilation and servicing of boilers; carbon monoxide detectors'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['CO: from incomplete combustion; toxic, colourless, odourless; reduces oxygen carried by the blood',
        'SO₂: from sulfur in fuels; NOₓ: from nitrogen in air at high temperature; both cause acid rain and breathing problems',
        'Particulates: global dimming and lung damage'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Nitrogen in NOₓ comes from the <b>air</b>, not the fuel',
        'CO is dangerous because it cannot be seen or smelled: say both',
        'Name a pollutant, its source and its effect for each mark'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain how carbon monoxide is produced when fuels burn.', scheme: 'B1 incomplete combustion. B1 not enough oxygen (so carbon is not fully oxidised to carbon dioxide).' },
      { id: 'q2', marks: 3, tex: 'Explain why carbon monoxide is dangerous.', scheme: 'B1 it is toxic / binds to haemoglobin. B1 so the blood carries less oxygen. B1 it is colourless and odourless so cannot be detected easily.' },
      { id: 'q3', marks: 2, tex: 'Explain how oxides of nitrogen form in car engines.', scheme: 'B1 nitrogen and oxygen from the air react. B1 at the high temperatures in the engine.' },
      { id: 'q4', marks: 2, tex: 'Where does sulfur dioxide come from, and what is one effect?', scheme: 'B1 sulfur (impurities) in fossil fuels being oxidised when burned. B1 acid rain / respiratory problems.' },
      { id: 'q5', marks: 2, tex: 'Give two effects of particulates in the atmosphere.', scheme: 'B1 global dimming. B1 health problems / lung damage.' },
      { id: 'q6', marks: 2, tex: 'Write a balanced equation for the incomplete combustion of methane to carbon monoxide.', scheme: 'B1 CO and H₂O as products. B1 2CH₄ + 3O₂ → 2CO + 4H₂O.' },
      { id: 'q7', marks: 4, tex: 'A car burns petrol containing traces of sulfur. Explain how sulfur dioxide and oxides of nitrogen form, and describe two effects they have.', scheme: 'B1 sulfur in the fuel reacts with oxygen when the fuel burns. B1 nitrogen and oxygen from the air react at the high temperature in the engine. B1 breathing / respiratory problems. B1 acid rain (damage to plants, lakes, buildings).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
