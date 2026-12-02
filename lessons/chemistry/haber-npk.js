/* Lesson: The Haber process and NPK fertilisers (AQA GCSE Chemistry 8462, 4.10.4.1, 4.10.4.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'haber-npk',
    subject: 'chemistry',
    title: 'The Haber process and NPK fertilisers',
    spec: ['4.10.4.1', '4.10.4.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Reversible reactions reach equilibrium in a closed system',
        'Le Chatelier (Higher): raising temperature favours the endothermic direction; raising pressure favours fewer gas molecules',
        'Rate increases with temperature, pressure and a catalyst',
        'Acid + alkali → salt + water; ammonia is an alkali'] },

      { id: 'b-h', type: 'h', text: 'The Haber process' },
      { id: 'b-1', type: 'p', lines: ['Makes <b>ammonia</b>, mainly for fertilisers',
        '>nitrogen + hydrogen ⇌ ammonia',
        '>N₂ + 3H₂ ⇌ 2NH₃ (forward reaction exothermic)',
        'Raw materials',
        '>nitrogen from the <b>air</b>',
        '>hydrogen from <b>natural gas</b> (methane) or other sources',
        'Steps',
        '>the purified gases are compressed and passed over an <b>iron catalyst</b> at about <b>450 °C</b> and <b>200 atmospheres</b>',
        '>only some of the gases react; on cooling, the ammonia <b>liquefies</b> and is removed',
        '>the unreacted nitrogen and hydrogen are <b>recycled</b> back over the catalyst'] },

      { id: 'c-h', type: 'h', text: 'Why those conditions (Higher)' },
      { id: 'c-1', type: 'p', lines: ['<b>Temperature</b>: the forward reaction is exothermic',
        '>a lower temperature gives a higher <b>yield</b> of ammonia',
        '>but the <b>rate</b> would be too slow',
        '>450 °C is a <b>compromise</b>: a reasonable yield at a reasonable rate',
        '<b>Pressure</b>: 4 gas molecules → 2',
        '>higher pressure gives a higher yield <b>and</b> a faster rate',
        '>but very high pressures need expensive, strong equipment and a lot of energy, and are dangerous',
        '>200 atm is a compromise between yield and cost/safety',
        '<b>Catalyst</b>: iron speeds up both directions, so equilibrium is reached faster; it does not change the yield',
        'Recycling the unreacted gases means that, overall, most of the nitrogen and hydrogen ends up as ammonia'] },

      { id: 'd-h', type: 'h', text: 'NPK fertilisers' },
      { id: 'd-1', type: 'p', lines: ['Compounds of <b>nitrogen</b>, <b>phosphorus</b> and <b>potassium</b> improve agricultural productivity',
        '>NPK fertilisers are <b>formulations</b> of salts with the right percentages of each element',
        'Sources',
        '>nitrogen: <b>ammonia</b> is used to make ammonium salts and nitric acid',
        '>>ammonia + nitric acid → <b>ammonium nitrate</b>; ammonia + sulfuric acid → ammonium sulfate',
        '>potassium: <b>potassium chloride</b> and potassium sulfate are <b>mined</b> and used directly',
        '>phosphorus: <b>phosphate rock</b> is mined but is insoluble, so plants cannot absorb it; it is treated with acid',
        '>>with nitric acid → phosphoric acid and calcium nitrate',
        '>>with sulfuric acid → single superphosphate (calcium phosphate + calcium sulfate)',
        '>>with phosphoric acid → triple superphosphate (calcium phosphate)'] },
      { id: 'd-2', type: 'p', lines: ['Making ammonium sulfate in the lab compared with industry',
        '>lab: small scale, titration of ammonia solution with dilute sulfuric acid, then crystallisation; batch process',
        '>industry: large scale, several stages from raw materials, continuous process, higher concentrations and temperatures'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Haber: N₂ (air) + 3H₂ (natural gas) ⇌ 2NH₃; iron catalyst, ~450 °C, ~200 atm; ammonia liquefied and removed; unreacted gases recycled',
        'NPK: N from ammonia, P from phosphate rock treated with acid, K from mined potassium salts'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Compromise questions need yield <b>and</b> rate (temperature) or yield <b>and</b> cost/safety (pressure)',
        'The catalyst does not increase yield; it increases rate',
        'Phosphate rock must be treated with acid because it is insoluble'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Give the sources of the nitrogen and hydrogen used in the Haber process.', scheme: 'B1 nitrogen: air. B1 hydrogen: natural gas / methane.' },
      { id: 'q2', marks: 3, tex: 'State the conditions used in the Haber process.', scheme: 'B1 iron catalyst. B1 about 450 °C. B1 about 200 atmospheres.' },
      { id: 'q3', marks: 2, tex: 'How is ammonia separated from the unreacted gases, and what happens to those gases?', scheme: 'B1 the mixture is cooled so ammonia liquefies. B1 unreacted nitrogen and hydrogen are recycled.' },
      { id: 'q4', marks: 3, tex: '(Higher) Explain why 450 °C is used rather than a lower temperature.', scheme: 'B1 forward reaction is exothermic so a lower temperature would give a higher yield. B1 but the rate would be too slow. B1 450 °C is a compromise between yield and rate.' },
      { id: 'q5', marks: 2, tex: '(Higher) Explain why a pressure higher than 200 atm is not used.', scheme: 'B1 higher pressure would give a higher yield / rate. B1 but equipment would be too expensive / dangerous / need too much energy.' },
      { id: 'q6', marks: 3, tex: 'Name the elements in NPK fertilisers and give one source of each.', scheme: 'B1 nitrogen: ammonia / ammonium salts / nitric acid. B1 phosphorus: phosphate rock treated with acid. B1 potassium: potassium chloride / sulfate (mined).' },
      { id: 'q7', marks: 1, tex: 'Why is phosphate rock treated with acid before use as a fertiliser?', scheme: 'B1 the rock is insoluble, so plants cannot absorb it; acid converts it to soluble salts.' },
      { id: 'q8', marks: 4, tex: 'Ammonium nitrate can be made in the laboratory and in industry. Compare the two, and say why farmers use NPK fertilisers rather than ammonium nitrate alone.', scheme: 'B1 laboratory: small scale, batch, by titration and crystallisation. B1 industry: large scale, continuous, starting from raw materials. B1 ammonium nitrate supplies only nitrogen. B1 NPK also supplies phosphorus and potassium needed by plants.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
