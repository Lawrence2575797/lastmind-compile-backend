/* Lesson: Greenhouse gases and climate change (AQA GCSE Chemistry 8462, 4.9.2.1 to 4.9.2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var gh = [
    { t: 'rect', x0: 0, y0: 0, x1: 12, y1: 1.2, fill: 'greenSoft', color: G, w: 1.4 },
    { t: 'text', at: [6, 0.6], text: 'Earth’s surface', color: G, small: true },
    { t: 'seg', a: [0, 4.2], b: [12, 4.2], color: B, w: 1.6, dash: true },
    { t: 'text', at: [10.6, 4.55], text: 'greenhouse gases', color: B, small: true },
    { t: 'vec', a: [1.5, 6.4], b: [3.2, 1.3], color: 'red', label: '1', pos: 'w' },
    { t: 'vec', a: [5.0, 1.3], b: [6.0, 4.1], color: 'red', label: '2', pos: 'w' },
    { t: 'vec', a: [6.3, 4.2], b: [7.3, 1.3], color: B, label: '3', pos: 'e' },
    { t: 'vec', a: [9.5, 1.3], b: [10.4, 6.2], color: M, label: '4', pos: 'e' },
  ];
  var LESSON = {
    id: 'greenhouse-climate',
    subject: 'chemistry',
    title: 'Greenhouse gases and climate change',
    spec: ['4.9.2.1', '4.9.2.2', '4.9.2.3', '4.9.2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Electromagnetic radiation travels as waves with different wavelengths; visible light is shorter than infrared',
        'Objects absorb radiation and warm up; warm objects give out infrared',
        'Combustion of fossil fuels produces carbon dioxide',
        'Peer review: scientists check each other’s work before it is published'] },

      { id: 'b-h', type: 'h', text: 'The greenhouse effect' },
      { id: 'b-1', type: 'p', lines: ['Greenhouse gases keep the Earth warm enough for life: without them it would be about −18 °C',
        '>water vapour, carbon dioxide and methane',
        'How',
        '>radiation from the Sun, mostly short wavelength, passes through the atmosphere',
        '>the Earth’s surface absorbs it and warms, then emits <b>longer-wavelength infrared</b>',
        '>greenhouse gases <b>absorb</b> some of this infrared and <b>re-emit</b> it in all directions, including back towards the Earth',
        '>>so less energy escapes to space, and the lower atmosphere is warmer'] },
      { id: 'b-fig', type: 'fig', geo: { w: 520, h: 300, view: [0, 12, -0.2, 6.8], items: gh },
        alt: 'Arrow 1: short-wavelength radiation from the Sun passes through the atmosphere to the Earth’s surface. The surface emits longer-wavelength infrared. Greenhouse gases absorb some of it and re-emit it, some back towards the surface; the rest escapes to space.' },

      { id: 'b-2', type: 'p', lines: ['1 short-wavelength radiation from the Sun passes through',
        '2 the surface emits longer-wavelength infrared',
        '3 greenhouse gases absorb it and re-emit some back down',
        '4 the rest escapes to space'] },

      { id: 'c-h', type: 'h', text: 'Human activities' },
      { id: 'c-1', type: 'p', lines: ['<b>Carbon dioxide</b> increases from',
        '>burning fossil fuels (power stations, transport)',
        '>deforestation: fewer trees removing CO₂ by photosynthesis, and burning the wood',
        '<b>Methane</b> increases from',
        '>farming: cattle digestion, rice paddy fields',
        '>decomposition of waste in landfill',
        'Based on <b>peer-reviewed</b> evidence, many scientists believe these human activities will cause the Earth’s average temperature to rise, leading to global climate change',
        '>it is hard to model a system as complex as global climate: models are simplified, and may be reported selectively in the media, so there is uncertainty in the predictions'] },

      { id: 'd-h', type: 'h', text: 'Effects of climate change' },
      { id: 'd-1', type: 'p', lines: ['Sea levels rise (ice melts, water expands), causing flooding and coastal erosion',
        'More frequent and severe storms',
        'Changes in the amount, timing and distribution of rainfall',
        'Temperature and water stress for people and wildlife',
        'Changes in the food-producing capacity of some regions',
        'Changes in where species can live'] },

      { id: 'e-h', type: 'h', text: 'Carbon footprint' },
      { id: 'e-1', type: 'p', lines: ['The <b>carbon footprint</b> is the total amount of carbon dioxide and other greenhouse gases emitted over the full life cycle of a product, service or event',
        'Ways to reduce it',
        '>using alternative energy supplies (wind, solar, nuclear)',
        '>energy conservation (insulation, efficient devices)',
        '>carbon capture and storage: CO₂ from power stations stored underground',
        '>carbon taxes and licences, to encourage lower emissions',
        '>carbon offsetting, e.g. planting trees',
        '>using carbon neutral fuels (plants take in as much CO₂ as is released)',
        'Problems with reducing it: scientific disagreement, economic costs, lack of public information, lifestyle changes, and countries not always willing to cooperate'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Greenhouse gases (water vapour, CO₂, methane) absorb infrared from the Earth and re-emit it, keeping the Earth warm',
        '<b>Carbon footprint</b>: the total greenhouse gases emitted over the full life cycle of a product, service or event'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Mechanism answers: short wavelength in → surface emits long-wavelength infrared → gases absorb and re-emit → less escapes',
        'Do not confuse with the ozone layer: they are different issues',
        'Evaluate methods to reduce a footprint: name the method, how it cuts emissions, and a problem'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Name three greenhouse gases.', scheme: 'B1 each: water vapour; carbon dioxide; methane.' },
      { id: 'q2', marks: 4, tex: 'Explain how greenhouse gases keep the Earth warm.', scheme: 'B1 short-wavelength radiation from the Sun passes through the atmosphere. B1 the Earth absorbs it and emits (longer-wavelength) infrared. B1 greenhouse gases absorb the infrared. B1 and re-emit it (back towards Earth), so less energy escapes to space.' },
      { id: 'q3', marks: 2, tex: 'Give two human activities that increase the amount of methane in the atmosphere.', scheme: 'B1 each, any two: cattle farming; rice paddy fields; landfill / decomposing waste.' },
      { id: 'q4', marks: 3, tex: 'Give three possible effects of global climate change.', scheme: 'B1 each, any three: sea level rise / flooding; more extreme weather / storms; changes in rainfall; temperature and water stress; changes to food production; changes in species distribution.' },
      { id: 'q5', marks: 1, tex: 'What is meant by carbon footprint?', scheme: 'B1 the total amount of carbon dioxide and other greenhouse gases emitted over the full life cycle of a product, service or event.' },
      { id: 'q6', marks: 2, tex: 'Give two ways of reducing carbon dioxide emissions and one reason why they are not always used.', scheme: 'B1 two ways: alternative energy; energy conservation; carbon capture and storage; carbon taxes; carbon offsetting / planting trees. B1 reason: cost / economic considerations / lack of international cooperation / lifestyle changes needed / lack of public information.' },
      { id: 'q7', marks: 6, tex: 'Human activity is increasing the Earth’s mean temperature. Explain how, and describe the possible effects.', scheme: 'Levels marking. Indicative content: burning fossil fuels releases carbon dioxide; deforestation reduces photosynthesis; farming (cattle, rice) and landfill release methane; short-wavelength radiation passes through the atmosphere; the Earth’s surface emits longer-wavelength infrared; greenhouse gases absorb and re-emit it, so more energy stays in the atmosphere; more gas, more absorption; effects: sea-level rise, flooding and erosion, more frequent and severe storms, changes in rainfall, water shortage, changes to food production and to the distribution of wildlife. Level 3 (5–6): sources, mechanism and several effects linked clearly. Level 2 (3–4): two of these areas with some explanation. Level 1 (1–2): simple statements.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
