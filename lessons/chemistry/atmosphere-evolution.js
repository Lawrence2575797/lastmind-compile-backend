/* Lesson: How the atmosphere developed (AQA GCSE Chemistry 8462, 4.9.1.1 to 4.9.1.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var bars = [
    { t: 'rect', x0: 0.5, y0: 1.2, x1: 8.3, y1: 2.2, fill: 'navySoft', color: B, w: 1.4, label: 'nitrogen about 78%' },
    { t: 'rect', x0: 8.3, y0: 1.2, x1: 10.4, y1: 2.2, fill: 'greenSoft', color: G, w: 1.4, label: 'oxygen 21%' },
    { t: 'rect', x0: 10.4, y0: 1.2, x1: 10.5, y1: 2.2, fill: 'mutedSoft', color: M, w: 1 },
    { t: 'text', at: [9.0, 0.6], text: 'other gases about 1%', color: M, small: true },
  ];
  var LESSON = {
    id: 'atmosphere-evolution',
    subject: 'chemistry',
    title: 'How the atmosphere developed',
    spec: ['4.9.1.1', '4.9.1.2', '4.9.1.3', '4.9.1.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Photosynthesis: carbon dioxide + water → glucose + oxygen (using light)',
        'Carbon dioxide dissolves in water; carbonates are insoluble salts that can precipitate out',
        'Crude oil and natural gas formed from plankton buried in mud; coal from plants',
        'Fractions and percentages: 4/5 = 80%'] },

      { id: 'b-h', type: 'h', text: 'The atmosphere today' },
      { id: 'b-1', type: 'p', lines: ['For the last 200 million years the proportions have been about the same',
        '>about four-fifths (80%) <b>nitrogen</b>',
        '>about one-fifth (20%) <b>oxygen</b>',
        '>small proportions of other gases: carbon dioxide, water vapour and noble gases (mostly argon)'] },
      { id: 'b-fig', type: 'fig', geo: { w: 520, h: 120, view: [0, 11, 0, 2.6], items: bars },
        alt: 'A bar divided by gas: nitrogen about 78 percent, oxygen 21 percent, and other gases about 1 percent.' },

      { id: 'c-h', type: 'h', text: 'The early atmosphere' },
      { id: 'c-1', type: 'p', lines: ['The Earth is about 4.6 billion years old, so evidence is limited and theories have changed over time',
        'One theory: in the first billion years, intense <b>volcanic activity</b> released gases',
        '>mainly <b>carbon dioxide</b>, with little or no oxygen',
        '>also water vapour, nitrogen, and small amounts of methane and ammonia',
        '>like the atmospheres of Mars and Venus today',
        'As the Earth cooled, the water vapour <b>condensed to form the oceans</b>'] },

      { id: 'd-h', type: 'h', text: 'Where the carbon dioxide went' },
      { id: 'd-1', type: 'p', lines: ['Carbon dioxide <b>dissolved in the oceans</b>',
        '>it reacted to form <b>carbonates</b>, which precipitated as sediments',
        'Algae and plants used carbon dioxide for <b>photosynthesis</b>',
        'Carbon was locked into <b>sedimentary rocks</b> and <b>fossil fuels</b>',
        '>limestone: from the shells and skeletons of marine organisms (calcium carbonate)',
        '>coal: from deposits of plants',
        '>crude oil and natural gas: from plankton buried in mud'] },

      { id: 'e-h', type: 'h', text: 'Where the oxygen came from' },
      { id: 'e-1', type: 'p', lines: ['<b>Algae</b> first produced oxygen by photosynthesis about <b>2.7 billion years ago</b>',
        '>6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
        'Over the next billion years plants evolved and the oxygen level rose gradually',
        '>until it was high enough for animals to evolve',
        'Nitrogen built up because it is unreactive: little removed it'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Today: ~80% nitrogen, ~20% oxygen, small amounts of CO₂, water vapour, noble gases',
        'CO₂ fell: dissolved in oceans → carbonates; photosynthesis; locked in sedimentary rocks and fossil fuels',
        'O₂ rose: photosynthesis by algae (from 2.7 billion years ago) and plants'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Explain how CO₂ decreased”: give at least three separate processes',
        'Use evidence words: the theory is based on limited evidence because the timescale is so long',
        'Photosynthesis equation: balanced, with glucose C₆H₁₂O₆'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Give the approximate percentages of nitrogen and oxygen in today’s atmosphere.', scheme: 'B1 nitrogen about 80% (78%). B1 oxygen about 20% (21%).' },
      { id: 'q2', marks: 2, tex: 'Describe the Earth’s early atmosphere according to one theory, and where it came from.', scheme: 'B1 mainly carbon dioxide, little or no oxygen (also water vapour, nitrogen, small amounts of methane and ammonia). B1 released by volcanic activity.' },
      { id: 'q3', marks: 1, tex: 'How were the oceans formed?', scheme: 'B1 water vapour condensed as the Earth cooled.' },
      { id: 'q4', marks: 4, tex: 'Explain how the amount of carbon dioxide in the atmosphere decreased.', scheme: 'B1 dissolved in the oceans. B1 formed carbonate precipitates / sediments. B1 used by algae and plants in photosynthesis. B1 locked up in sedimentary rocks (limestone) and fossil fuels (coal, oil, gas).' },
      { id: 'q5', marks: 2, tex: 'Explain how oxygen came to be in the atmosphere.', scheme: 'B1 algae (then plants) carried out photosynthesis. B1 which produces oxygen (from about 2.7 billion years ago), so levels rose gradually.' },
      { id: 'q6', marks: 1, tex: 'Why are scientists unsure about the early atmosphere?', scheme: 'B1 it was billions of years ago / limited evidence.' },
      { id: 'q7', marks: 4, tex: 'Compare the Earth’s atmosphere today with its early atmosphere, and explain one of the differences.', scheme: 'B1 today about 78–80% nitrogen and 20–21% oxygen, small amounts of other gases. B1 early: mainly carbon dioxide with little or no oxygen (accept water vapour, ammonia, methane). B1 algae and plants photosynthesised. B1 taking in carbon dioxide and releasing oxygen.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
