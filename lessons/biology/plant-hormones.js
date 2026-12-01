/* Lesson: Plant hormones (AQA GCSE Biology 8461, 4.5.4.1, 4.5.4.2, Required practical 8). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'plant-hormones',
    subject: 'biology',
    title: 'Plant hormones',
    spec: ['4.5.4.1', '4.5.4.2', 'RP8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Tropisms' },
      { id: 'a-1', type: 'p', lines: ['Plants produce hormones to coordinate and control growth, and responses to light and gravity',
        '<b>Phototropism</b>: a growth response to light',
        '>shoots grow towards light, so they get more light for photosynthesis',
        '<b>Gravitropism</b> (or geotropism): a growth response to gravity',
        '>roots grow downwards, towards water and mineral ions, and anchor the plant',
        '>shoots grow upwards, away from gravity',
        'These responses are caused by an <b>unequal distribution of auxin</b>, giving unequal growth rates in roots and shoots'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 480, h: 280, view: [0, 14, 0, 8],
        items: [
          { t: 'rect', x0: 2, y0: 0.4, x1: 8, y1: 1.2, fill: 'mutedSoft', color: M },
          { t: 'poly', pts: [[4.6, 1.2], [4.6, 3.4], [4.9, 5.2], [5.7, 6.6], [6.6, 7.4]], open: true, color: G, w: 6 },
          { t: 'circle', c: [4.25, 3.6], r: 0.12, color: B }, { t: 'circle', c: [4.3, 4.3], r: 0.12, color: B }, { t: 'circle', c: [4.5, 5.0], r: 0.12, color: B }, { t: 'circle', c: [4.0, 4.0], r: 0.12, color: B },
          { t: 'circle', c: [12, 6.6], r: 0.7, fill: 'white', color: 'red', w: 2 },
          { t: 'vec', a: [11.2, 6.4], b: [8.0, 5.6], color: 'red' }, { t: 'vec', a: [11.2, 5.8], b: [8.2, 4.6], color: 'red' },
        ] },
        callouts: [
          { at: [12, 6.6], lines: ['Light from one side'] },
          { at: [4.2, 4.3], lines: ['Auxin moves to the <b>shaded side</b>', '>in shoots, auxin makes cells <b>elongate</b> (grow longer)'] },
          { at: [5.7, 6.6], lines: ['The shaded side grows faster, so the shoot bends towards the light'] },
        ],
        alt: 'A shoot lit from the right. Auxin gathers on the shaded left side, so the left side grows faster and the shoot bends towards the light.' },
      { id: 'a-2', type: 'p', lines: ['In <b>shoots</b>, auxin <b>promotes</b> cell elongation',
        '>light: auxin collects on the shaded side, which grows faster → bends towards the light',
        '>gravity (shoot lying on its side): auxin collects on the lower side, which grows faster → bends upwards',
        'In <b>roots</b>, auxin <b>inhibits</b> cell elongation',
        '>gravity: auxin collects on the lower side, which grows more slowly → the root bends downwards'] },

      { id: 'b-h', type: 'h', text: 'Other plant hormones (Higher)' },
      { id: 'b-1', type: 'p', lines: ['<b>Gibberellins</b> are important in initiating <b>seed germination</b>',
        '<b>Ethene</b> controls cell division and the <b>ripening of fruits</b>',
        'You do not need to know how they work'] },

      { id: 'c-h', type: 'h', text: 'Using plant hormones (Higher)' },
      { id: 'c-1', type: 'p', lines: ['Plant growth hormones are used in agriculture and horticulture',
        '<b>Auxins</b> are used',
        '>as <b>weedkillers</b>: selective weedkillers make broad-leaved weeds grow too fast and die, but do not affect narrow-leaved crops such as wheat',
        '>>this reduces biodiversity: fewer weeds means less food and habitat for insects and birds',
        '>as <b>rooting powders</b>: cuttings dipped in them grow roots quickly',
        '>for promoting growth in <b>tissue culture</b>',
        '<b>Ethene</b> is used in the food industry to control the ripening of fruit during storage and transport',
        '>fruit is picked unripe and transported, then ripened with ethene when it reaches the shops',
        '<b>Gibberellins</b> can be used to end seed dormancy, promote flowering, and increase fruit size'] },

      { id: 'd-h', type: 'h', text: 'Required practical 8: light and seedlings' },
      { id: 'd-box', type: 'box', kind: 'practical', title: 'Method', ordered: true, lines: ['Put 10 cress seeds on damp cotton wool in each of three Petri dishes',
        'Leave them in the same conditions until they germinate; then measure each seedling',
        'Put one dish in full light, one in darkness, and one in a box with light from one side only',
        'Leave for several days, watering each dish with the same volume of water',
        'Measure the length of each seedling with a ruler, and calculate the mean for each dish',
        'Make careful, labelled biological drawings of the seedlings, showing the direction of growth'] },
      { id: 'd-1', type: 'p', lines: ['Variables',
        '>independent: light (direction or presence); dependent: the length and direction of growth',
        '>control: type and number of seeds, volume of water, temperature, time',
        'Results: in one-sided light, shoots bend towards the light; in the dark, shoots grow taller but thin and yellow (searching for light)',
        'Gravity version: seedlings pinned at different angles on damp cotton wool in the dark; roots grow down, shoots up'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Phototropism</b>: a growth response to light',
        '<b>Gravitropism</b> (geotropism): a growth response to gravity',
        '<b>Auxin</b>: a plant hormone that controls growth; its unequal distribution causes unequal growth rates'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Explain a tropism step by step: auxin moves to one side → effect on elongation there (promotes in shoots, inhibits in roots) → that side grows faster or slower → the bend',
        'Say “unequal distribution of auxin” and “cell elongation”'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Explain why a shoot grows towards light coming from one side.', scheme: 'B1 for auxin moves to / collects on the shaded side. B1 for auxin causes cell elongation (in shoots). B1 for the shaded side grows faster. B1 for so the shoot bends towards the light.' },
      { id: 'q2', marks: 3, tex: 'A root is placed horizontally. Explain why it grows downwards.', scheme: 'B1 for auxin collects on the lower side (gravity). B1 for in roots auxin inhibits cell elongation. B1 for lower side grows more slowly so the root bends downwards.' },
      { id: 'q3', marks: 2, tex: 'Explain why phototropism and gravitropism are useful to a plant.', scheme: 'B1 for shoots grow towards light for (more) photosynthesis. B1 for roots grow down towards water / mineral ions / for anchorage.' },
      { id: 'q4', marks: 3, tex: '(Higher) Give three uses of auxins in agriculture and horticulture.', scheme: 'B1 each: weedkillers; rooting powders; promoting growth in tissue culture.' },
      { id: 'q5', marks: 2, tex: '(Higher) Explain how ethene is used in the food industry.', scheme: 'B1 for controls / speeds up ripening of fruit. B1 for fruit picked unripe for storage and transport, then ripened with ethene (reducing damage / waste).' },
      { id: 'q6', marks: 3, tex: '(Higher) Give three uses of gibberellins.', scheme: 'B1 each: end seed dormancy / start germination; promote flowering; increase fruit size.' },
      { id: 'q7', marks: 6, tex: 'Describe how you could investigate the effect of light on the growth of newly germinated cress seedlings.', scheme: 'Levels marked. Level 3 (5–6): a valid, detailed method with controls and both length measurements and drawings. Level 2 (3–4): a workable method with some detail missing. Level 1 (1–2): some relevant points. Indicative content: seeds on damp cotton wool in Petri dishes; same number and type of seed; germinate in the same conditions; one dish in light from one side (box with slit), one in full light / darkness; same volume of water, temperature, time; measure length with a ruler; mean length; observe direction of growth; labelled biological drawings.' },
      { id: 'q8', marks: 2, tex: '(Higher) Explain how using auxin weedkillers can reduce biodiversity.', scheme: 'B1 for kills weeds / wild plants. B1 for fewer food sources / habitats for insects and other animals.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
