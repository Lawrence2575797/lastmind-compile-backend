/* Lesson: Cycling materials and decay (AQA GCSE Biology 8461, 4.7.2.2, 4.7.2.3, 4.7.2.4, Required practical 10). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var box = function (x, y, w, t, fill) { return [{ t: 'rect', x0: x, y0: y, x1: x + w, y1: y + 1.3, fill: fill, color: 'none', round: 10 }, { t: 'text', at: [x + w / 2, y + 0.65], text: t, color: 'ink', small: true }]; };
  var LESSON = {
    id: 'cycles-decay',
    subject: 'biology',
    title: 'Cycling materials and decay',
    spec: ['4.7.2.2', '4.7.2.3', '4.7.2.4', 'RP10'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Why materials must cycle' },
      { id: 'a-1', type: 'p', lines: ['All materials in the living world are recycled, to provide the building blocks for future organisms',
        'Many different materials cycle through the abiotic and biotic parts of an ecosystem',
        '<b>Microorganisms</b> (decomposers) are essential',
        '>they break down dead organisms and waste, returning <b>carbon</b> to the atmosphere as carbon dioxide (by respiration) and <b>mineral ions</b> to the soil',
        'You do not need the nitrogen cycle'] },

      { id: 'b-h', type: 'h', text: 'The carbon cycle' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 540, h: 320, view: [0, 19.4, 0, 10.4],
        items: [].concat(box(6.2, 8.8, 5.6, 'carbon dioxide in the air', 'navySoft'), box(0.4, 4.6, 4.0, 'plants', 'greenSoft'), box(6.8, 4.6, 4.4, 'animals', 'redSoft'), box(13.4, 4.6, 4.4, 'decomposers', 'mutedSoft'), box(6.8, 0.6, 4.4, 'dead matter, waste', 'mutedSoft'), box(13.4, 0.6, 4.4, 'fossil fuels', 'mutedSoft'), [
          { t: 'vec', a: [6.2, 9.2], b: [2.4, 6.0], color: G, label: 'photosynthesis', pos: 'w' },
          { t: 'vec', a: [3.4, 6.0], b: [6.8, 8.8], color: 'red' },
          { t: 'vec', a: [9.0, 6.0], b: [9.0, 8.7], color: 'red' },
          { t: 'vec', a: [15.6, 6.0], b: [11.8, 9.2], color: 'red', label: 'respiration', pos: 'e' },
          { t: 'vec', a: [4.4, 5.25], b: [6.7, 5.25], color: M, label: 'eaten', pos: 'n' },
          { t: 'vec', a: [2.4, 4.6], b: [6.8, 1.6], color: M }, { t: 'vec', a: [9.0, 4.6], b: [9.0, 1.95], color: M },
          { t: 'vec', a: [11.2, 1.6], b: [13.6, 4.6], color: M, label: 'decay', pos: 'w' },
          { t: 'seg', a: [17.8, 1.25], b: [18.9, 1.25], color: B, dash: true }, { t: 'seg', a: [18.9, 1.25], b: [18.9, 9.8], color: B, dash: true },
          { t: 'vec', a: [18.9, 9.8], b: [11.9, 9.8], color: B, dash: true },
          { t: 'text', at: [17.2, 3.2], text: 'combustion', color: B, small: true },
        ]) },
        alt: 'The carbon cycle. Plants take carbon dioxide from the air by photosynthesis. Carbon passes to animals by feeding. Dead matter and waste are decayed by decomposers. Plants, animals and decomposers return carbon dioxide to the air by respiration, and burning fossil fuels releases it too.' },
      { id: 'b-1', type: 'p', lines: ['The carbon cycle returns carbon from organisms to the atmosphere as carbon dioxide, to be used by plants in photosynthesis',
        '><b>photosynthesis</b> removes CO₂ from the air; carbon becomes glucose and then biomass',
        '>carbon passes along food chains when animals <b>eat</b>',
        '>dead organisms and waste are <b>decayed</b> by microorganisms',
        '><b>respiration</b> (by plants, animals and decomposers) releases CO₂ back to the air',
        '><b>combustion</b> of fossil fuels and wood also releases CO₂'] },

      { id: 'c-h', type: 'h', text: 'The water cycle' },
      { id: 'c-1', type: 'p', lines: ['The water cycle provides fresh water for plants and animals on land before it drains into the seas',
        '>energy from the Sun <b>evaporates</b> water from the sea, lakes and land; plants also lose water by <b>transpiration</b>',
        '>the water vapour cools and <b>condenses</b> to form clouds',
        '>water falls as <b>precipitation</b> (rain, snow, hail) onto land',
        '>it is taken in by plants and animals, and runs off or drains back to the sea',
        'Water is continuously evaporated and precipitated'] },

      { id: 'd-h', type: 'h', text: 'Decomposition' },
      { id: 'd-1', type: 'p', lines: ['The rate of decay depends on conditions for the decomposers (bacteria and fungi)',
        '><b>temperature</b>: warm speeds up their enzymes; too hot denatures them; cold slows them',
        '><b>water</b>: needed for the microorganisms to grow and for their enzymes to work',
        '><b>oxygen</b>: most decomposers respire aerobically, so decay is faster with oxygen',
        'Gardeners and farmers try to provide the best conditions for rapid decay: a <b>compost</b> heap that is warm, moist and turned to let air in',
        '>the compost is used as a natural fertiliser, returning mineral ions to the soil',
        '<b>Anaerobic</b> decay produces <b>methane</b> gas',
        '><b>biogas generators</b> use anaerobic decay of waste to produce methane as a fuel'] },

      { id: 'e-h', type: 'h', text: 'Required practical 10: temperature and the decay of milk' },
      { id: 'e-box', type: 'box', kind: 'practical', title: 'Method', ordered: true, lines: ['Put 5 cm³ of milk, 7 cm³ of sodium carbonate solution (to make it alkaline) and 5 drops of phenolphthalein indicator in a test tube: it turns pink',
        'Put 5 cm³ of lipase solution in a separate tube; stand both tubes in a water bath at the chosen temperature until they reach it',
        'Add the lipase to the milk and start the timer',
        'Lipase breaks down the fat in milk into fatty acids and glycerol; the fatty acids lower the pH',
        'Stop the timer when the pink colour disappears (the solution is no longer alkaline)',
        'Repeat at different temperatures (e.g. 20, 30, 40, 50 °C); repeat each and take a mean',
        'Rate $= \\dfrac{1}{\\text{time}}$ (or use a pH probe to record the pH every minute)'] },
      { id: 'e-1', type: 'p', lines: ['Variables: independent — temperature; dependent — time for the colour change (or pH change); control — volumes of milk, sodium carbonate, lipase and indicator',
        'Example: the pH falls from 8.0 to 6.4 in 8 minutes',
        '>rate of change $= \\dfrac{8.0 - 6.4}{8} = 0.2$ pH units per minute'] },

      { id: 'f-h', type: 'h', text: 'Environmental change (Higher)' },
      { id: 'f-1', type: 'p', lines: ['Environmental changes affect the distribution of species in an ecosystem',
        '>temperature; availability of water; composition of atmospheric gases',
        'These changes may be <b>seasonal</b>, <b>geographic</b> or caused by <b>human</b> interaction',
        '>e.g. as the climate warms, some species move further north or to higher ground; birds migrate earlier'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Decomposer</b>: a microorganism (bacterium or fungus) that breaks down dead organisms and waste',
        '<b>Compost</b>: decayed organic matter, used as a natural fertiliser',
        '<b>Biogas</b>: methane produced by the anaerobic decay of waste, used as a fuel'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Microorganisms return carbon as CO₂ (by respiration) and mineral ions to the soil: name both',
        'Decay conditions: warm, moist, oxygen. Explain each with enzymes or respiration',
        'RP10: the fatty acids from fat digestion lower the pH'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain the role of microorganisms in cycling materials.', scheme: 'B1 for they decompose / break down dead organisms and waste. B1 for returning carbon (dioxide) to the atmosphere (by respiration) and mineral ions to the soil.' },
      { id: 'q2', marks: 4, tex: 'Describe how carbon is cycled between the atmosphere and living things.', scheme: 'B1 for plants remove carbon dioxide from the air by photosynthesis. B1 for carbon passed to animals by feeding. B1 for dead organisms / waste decayed by microorganisms. B1 for respiration (and combustion) returns carbon dioxide to the air.' },
      { id: 'q3', marks: 3, tex: 'Describe the water cycle.', scheme: 'B1 for evaporation (from sea / land) and transpiration. B1 for condensation forms clouds. B1 for precipitation falls on land, drains back to the sea.' },
      { id: 'q4', marks: 3, tex: 'Explain how temperature, water and oxygen affect the rate of decay.', scheme: 'B1 for warm temperature speeds up enzymes of decomposers (too hot denatures / cold slows). B1 for water needed for microorganisms to grow / enzymes to work. B1 for oxygen needed for (aerobic) respiration of decomposers.' },
      { id: 'q5', marks: 2, tex: 'How do gardeners make compost decay quickly?', scheme: 'B1 for keep it warm and moist. B1 for turn it to let air / oxygen in.' },
      { id: 'q6', marks: 2, tex: 'What is biogas, and how is it produced?', scheme: 'B1 for methane (used as a fuel). B1 for anaerobic decay of waste (in a biogas generator).' },
      { id: 'q7', marks: 3, tex: 'In the milk decay practical, explain why the pH falls.', scheme: 'B1 for lipase breaks down fat (lipids) in the milk. B1 for into fatty acids (and glycerol). B1 for fatty acids are acidic, lowering the pH.' },
      { id: 'q8', marks: 2, tex: 'The pH of milk fell from 8.0 to 6.4 in 8 minutes. Calculate the rate of pH change.', scheme: 'M1 for (8.0 − 6.4) ÷ 8. A1 for 0.2 pH units per minute.' },
      { id: 'q9', marks: 2, tex: '(Higher) Give two environmental changes that can affect the distribution of species, and one cause of such changes.', scheme: 'B1 for two of: temperature; availability of water; composition of atmospheric gases. B1 for a cause: seasonal / geographic / human interaction.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
