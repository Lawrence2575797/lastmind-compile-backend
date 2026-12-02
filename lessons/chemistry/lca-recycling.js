/* Lesson: New ways to extract metals, life cycle assessment and recycling (AQA GCSE Chemistry 8462, 4.10.1.4, 4.10.2.1, 4.10.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'lca-recycling',
    subject: 'chemistry',
    title: 'New ways to extract metals, life cycle assessment and recycling',
    spec: ['4.10.1.4', '4.10.2.1', '4.10.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['An ore contains enough metal to make extraction worthwhile',
        'A more reactive metal displaces a less reactive one: iron + copper sulfate → iron sulfate + copper',
        'Electrolysis deposits a metal at the cathode',
        'Finite resources will run out'] },

      { id: 'b-h', type: 'h', text: 'Extracting copper from low-grade ores (Higher)' },
      { id: 'b-1', type: 'p', lines: ['High-grade copper ores are running out',
        '>low-grade ores contain only a little copper, so traditional mining and smelting would be expensive and damaging',
        '<b>Phytomining</b>',
        '>plants are grown on low-grade ore; they absorb metal compounds through their roots',
        '>the plants are harvested and burned; the <b>ash</b> contains metal compounds',
        '<b>Bioleaching</b>',
        '>bacteria are used to produce <b>leachate</b> solutions that contain metal compounds',
        'The copper compounds are then processed',
        '><b>displacement</b> with scrap iron: Fe + CuSO₄ → FeSO₄ + Cu',
        '>or <b>electrolysis</b> of the solution',
        'Both methods are slow, but avoid digging, moving and disposing of large amounts of rock'] },

      { id: 'c-h', type: 'h', text: 'Life cycle assessment (LCA)' },
      { id: 'c-1', type: 'p', lines: ['An LCA assesses the environmental impact of a product at each stage',
        '>1. extracting and processing the <b>raw materials</b>',
        '>2. <b>manufacturing</b> and packaging',
        '>3. <b>use</b> and operation during its lifetime',
        '>4. <b>disposal</b> at the end of its useful life',
        '>(transport and distribution at each stage)',
        'At each stage it considers use of water, resources and energy, and production of waste and pollution'] },
      { id: 'c-2', type: 'p', lines: ['Limits',
        '>use of water, resources, energy and some wastes can be <b>measured</b> fairly objectively',
        '>allocating numbers to pollutant effects needs <b>value judgements</b>, so LCA is not purely objective',
        '><b>selective</b> or abbreviated LCAs can be written to support claims, e.g. in advertising'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Plastic v paper shopping bags', lines: ['Raw materials: plastic from crude oil (finite); paper from trees (renewable)',
        'Manufacture: making paper uses a lot of energy and water; plastic uses less',
        'Use: plastic bags are stronger and can be reused many times; paper tears',
        'Disposal: plastic is not biodegradable and lasts for years in landfill; paper decomposes and is easily recycled',
        'Overall: no simple answer; depends on how many times each is reused'] },

      { id: 'd-h', type: 'h', text: 'Reduce, reuse and recycle' },
      { id: 'd-1', type: 'p', lines: ['Using less, reusing and recycling materials',
        '>reduces the use of <b>limited resources</b>',
        '>reduces <b>energy</b> use (most extraction and processing needs energy from fossil fuels)',
        '>reduces <b>waste</b> and environmental impacts (quarrying, mining, landfill)',
        'Metals: recycled by melting and recasting or reforming; separation may be needed first; recycling uses much less energy than extraction from ore',
        '>scrap steel can be added to iron from a blast furnace to reduce the iron ore needed',
        'Glass bottles: reused, or crushed and melted to make new glass products'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Phytomining</b>: plants absorb metal compounds; burned to give ash containing them',
        '<b>Bioleaching</b>: bacteria produce leachate solutions containing metal compounds',
        '<b>LCA</b>: impact of a product across raw materials, manufacture, use and disposal'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['LCA questions: compare stage by stage, then give a reasoned conclusion',
        'Say why LCAs can be biased: value judgements, selective use',
        'Phytomining v bioleaching: plants v bacteria; ash v leachate'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: '(Higher) Describe how phytomining is used to obtain copper.', scheme: 'B1 plants grown on low-grade ore absorb copper compounds. B1 plants harvested and burned to produce ash containing copper compounds. B1 copper obtained by displacement (scrap iron) or electrolysis.' },
      { id: 'q2', marks: 2, tex: '(Higher) Describe bioleaching.', scheme: 'B1 bacteria are used. B1 to produce leachate solutions containing metal (copper) compounds.' },
      { id: 'q3', marks: 2, tex: '(Higher) Why are phytomining and bioleaching used for copper?', scheme: 'B1 high-grade copper ores are scarce / running out. B1 they extract copper from low-grade ores / waste economically, with less environmental damage (no large-scale mining).' },
      { id: 'q4', marks: 4, tex: 'Name the four stages of a life cycle assessment.', scheme: 'B1 extracting and processing raw materials. B1 manufacturing and packaging. B1 use and operation. B1 disposal.' },
      { id: 'q5', marks: 2, tex: 'Explain why life cycle assessments are not always objective.', scheme: 'B1 values for pollutant effects need value judgements / are hard to measure. B1 can be selective / abbreviated to support claims (e.g. advertising).' },
      { id: 'q6', marks: 3, tex: 'Give three reasons why recycling aluminium cans is better than making new aluminium.', scheme: 'B1 each, any three: uses less energy; conserves bauxite ore (finite resource); less mining / quarrying damage; less waste to landfill; fewer emissions (CO₂) from energy use.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
