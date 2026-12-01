/* Lesson: Trophic levels and pyramids of biomass (AQA GCSE Biology 8461, 4.7.4.1 to 4.7.4.3). Built by scripts/build-lessons.js. */
(function (root) {
  var bar = function (y, half, t, fill) { return [{ t: 'rect', x0: 9 - half, y0: y, x1: 9 + half, y1: y + 1.2, fill: fill, color: 'ink', w: 1 }, { t: 'text', at: [9, y + 0.6], text: t, color: 'ink', small: true }]; };
  var LESSON = {
    id: 'trophic-levels',
    subject: 'biology',
    title: 'Trophic levels and pyramids of biomass',
    spec: ['4.7.4.1', '4.7.4.2', '4.7.4.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Trophic levels' },
      { id: 'a-1', type: 'p', lines: ['Trophic levels can be represented by numbers, starting at level 1 with plants and algae',
        '><b>Level 1</b>: plants and algae make their own food and are called <b>producers</b>',
        '><b>Level 2</b>: <b>herbivores</b> eat plants or algae; they are <b>primary consumers</b>',
        '><b>Level 3</b>: <b>carnivores</b> that eat herbivores; <b>secondary consumers</b>',
        '><b>Level 4</b>: carnivores that eat other carnivores; <b>tertiary consumers</b>',
        '<b>Apex predators</b> are carnivores with no predators',
        '<b>Decomposers</b> break down dead plant and animal matter',
        '>they secrete enzymes into the environment, and the small soluble food molecules then diffuse into the microorganism'] },

      { id: 'b-h', type: 'h', text: 'Pyramids of biomass' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 440, h: 230, view: [0, 18, 0, 6.2],
        items: [].concat(bar(0.4, 8, 'producers: grass, 2000 g/m²', 'greenSoft'), bar(1.8, 3.2, 'rabbits, 200 g/m²', 'navySoft'), bar(3.2, 1.1, '', 'redSoft'), bar(4.6, 0.5, '', 'redSoft'), [
          { t: 'text', at: [12.6, 3.8], text: 'stoats, 20 g/m²', color: 'ink', small: true },
          { t: 'text', at: [12.4, 5.2], text: 'foxes, 2 g/m²', color: 'ink', small: true },
        ]) },
        alt: 'A pyramid of biomass with four bars. The bottom bar, producers, is widest at 2000 grams per square metre; rabbits 200; stoats 20; foxes 2, the narrowest at the top.' },
      { id: 'b-1', type: 'p', lines: ['Pyramids of biomass show the relative amount of biomass in each level of a food chain',
        '>each bar is drawn to scale; trophic level 1 is always at the bottom',
        '>biomass is the mass of living material, usually measured as dry mass per m²',
        'They are almost always pyramid-shaped, because biomass is lost at every level',
        'You should be able to construct accurate pyramids from data'] },

      { id: 'c-h', type: 'h', text: 'Transfer of biomass' },
      { id: 'c-1', type: 'p', lines: ['Producers transfer about <b>1%</b> of the incident energy from light for photosynthesis',
        '>most light is reflected, misses the chlorophyll, or is the wrong wavelength',
        'Only approximately <b>10%</b> of the biomass from each trophic level is transferred to the level above it',
        'Losses of biomass are due to',
        '>not all the ingested material is absorbed; some is egested as <b>faeces</b>',
        '>some absorbed material is lost as <b>waste</b>: carbon dioxide and water in <b>respiration</b>, and water and urea in <b>urine</b>',
        '>large amounts of the glucose consumed are used in respiration',
        '>some parts are not eaten (bones, roots, fur)',
        'This is why food chains rarely have more than four or five levels'] },
      { id: 'c-eq', type: 'eq', tex: '\\text{efficiency} = \\dfrac{\\text{biomass transferred to the next level}}{\\text{biomass available at the previous level}} \\times 100' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Efficiency of transfer', lines: ['Rabbits 200 g/m², stoats 20 g/m²',
        '>efficiency $= \\dfrac{20}{200} \\times 100 = 10\\%$',
        'Grass 2000 g/m² to rabbits 200 g/m²',
        '>efficiency $= \\dfrac{200}{2000} \\times 100 = 10\\%$'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Trophic level</b>: the position of an organism in a food chain',
        '<b>Apex predator</b>: a carnivore with no predators',
        '<b>Biomass</b>: the mass of living material',
        '<b>Decomposer</b>: an organism that breaks down dead plant and animal matter by secreting enzymes into the environment'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Biomass losses: faeces, respiration (CO₂ and water), urine (urea and water). Name the actual losses',
        'Draw pyramids to scale with level 1 at the bottom, and label each bar',
        'Efficiency: next level ÷ previous level × 100'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'What is meant by a producer, a primary consumer and an apex predator?', scheme: 'B1 for producer: makes its own food (plant / alga), trophic level 1. B1 for primary consumer: a herbivore that eats producers. B1 for apex predator: a carnivore with no predators.' },
      { id: 'q2', marks: 2, tex: 'Describe how decomposers feed.', scheme: 'B1 for secrete enzymes into the environment (onto dead matter). B1 for small soluble food molecules diffuse into the microorganism.' },
      { id: 'q3', marks: 4, tex: 'Explain why only about 10% of biomass is transferred from one trophic level to the next.', scheme: 'B1 for not all ingested material is absorbed / egested as faeces. B1 for glucose used in respiration. B1 for lost as carbon dioxide and water. B1 for water and urea lost in urine / some parts not eaten.' },
      { id: 'q4', marks: 2, tex: 'Biomass of rabbits is 200 g/m² and of stoats is 20 g/m². Calculate the efficiency of biomass transfer.', scheme: 'M1 for 20 ÷ 200 × 100. A1 for 10%.' },
      { id: 'q5', marks: 2, tex: 'Explain why food chains rarely have more than five trophic levels.', scheme: 'B1 for biomass is lost at each level (only about 10% transferred). B1 for so there is too little biomass to support another level.' },
      { id: 'q6', marks: 2, tex: 'Producers transfer only about 1% of the light energy they receive. Give two reasons.', scheme: 'B1 each, max 2: light reflected; light misses the chlorophyll / passes through the leaf; wrong wavelength; light not used / photosynthesis limited by other factors.' },
      { id: 'q7', marks: 3, tex: 'Draw a pyramid of biomass for: oak tree 5000 g/m², caterpillars 500 g/m², birds 50 g/m².', scheme: 'B1 for three bars in the right order with oak at the bottom. B1 for bar widths drawn to scale (each one tenth of the one below). B1 for bars labelled.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
