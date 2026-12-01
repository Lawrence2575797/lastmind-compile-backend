/* Lesson: Active transport (AQA GCSE Biology 8461, 4.1.3.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'active-transport',
    subject: 'biology',
    title: 'Active transport',
    spec: ['4.1.3.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['<b>Diffusion</b> and <b>osmosis</b> move substances <b>down</b> a concentration gradient',
        '>they are passive: they need no energy from the cell',
        '<b>Mitochondria</b> carry out aerobic respiration, which releases energy for the cell'] },

      { id: 'b-h', type: 'h', text: 'Moving against the gradient' },
      { id: 'b-1', type: 'p', lines: ['<b>Active transport</b> moves substances from a <b>more dilute</b> solution to a <b>more concentrated</b> solution',
        '>that is, <b>against</b> the concentration gradient',
        '>it needs <b>energy from respiration</b>',
        'Substances are carried across the membrane by carrier proteins, which use the energy',
        'Cells that do a lot of active transport have <b>many mitochondria</b>'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 460, h: 260, view: [0, 12, 0, 7],
        items: [
          { t: 'rect', x0: 5, y0: 0.6, x1: 11.6, y1: 6.4, fill: 'greenSoft', color: G, w: 3, round: 10 },
          { t: 'text', at: [8.6, 6.0], text: 'root hair cell', color: G, small: true },
          { t: 'circle', c: [1.6, 4.6], r: 0.25, fill: 'navySoft', color: B }, { t: 'circle', c: [3.2, 2.0], r: 0.25, fill: 'navySoft', color: B },
          { t: 'circle', c: [6.6, 4.2], r: 0.25, fill: 'navySoft', color: B }, { t: 'circle', c: [7.4, 2.4], r: 0.25, fill: 'navySoft', color: B }, { t: 'circle', c: [8.4, 4.8], r: 0.25, fill: 'navySoft', color: B }, { t: 'circle', c: [9.4, 3.0], r: 0.25, fill: 'navySoft', color: B }, { t: 'circle', c: [10.4, 4.4], r: 0.25, fill: 'navySoft', color: B }, { t: 'circle', c: [8.0, 1.4], r: 0.25, fill: 'navySoft', color: B }, { t: 'circle', c: [10.6, 1.8], r: 0.25, fill: 'navySoft', color: B },
          { t: 'vec', a: [2.6, 3.4], b: [6.4, 3.4], color: 'ink', w: 2.6 },
          { t: 'rect', x0: 8.6, y0: 2.4, x1: 9.8, y1: 3.0, fill: 'white', color: 'red', round: 20 },
        ] },
        callouts: [
          { at: [2.2, 3.4], lines: ['Soil water: mineral ions at a <b>very low</b> concentration'] },
          { at: [7.8, 3.8], lines: ['Inside the cell: mineral ions at a <b>higher</b> concentration'] },
          { at: [9.2, 2.7], lines: ['Mitochondria release the energy that active transport needs'] },
        ],
        alt: 'A root hair cell with many mineral ions inside and few in the soil water outside. An arrow shows ions moving into the cell, against the concentration gradient, using energy from mitochondria.' },

      { id: 'c-h', type: 'h', text: 'Where it happens' },
      { id: 'c-1', type: 'p', lines: ['<b>Root hair cells</b> absorb mineral ions from the very dilute solution in the soil',
        '>diffusion would move ions <b>out</b> of the root, so the plant must use active transport',
        '>plants need mineral ions for healthy growth: nitrate (for proteins), magnesium (for chlorophyll)',
        'In the <b>small intestine</b>, sugar (glucose) is absorbed into the blood',
        '>when the sugar concentration in the gut is lower than in the blood, active transport still takes it in',
        '>the glucose is then used in respiration'] },

      { id: 'd-h', type: 'h', text: 'The three processes compared' },
      { id: 'd-eq', type: 'eq', tex: '\\begin{array}{l|l|l|l} & \\text{diffusion} & \\text{osmosis} & \\text{active transport} \\\\ \\hline \\text{what moves} & \\text{any particles} & \\text{water only} & \\text{particles (ions, sugars)} \\\\ \\text{direction} & \\text{high} \\to \\text{low concentration} & \\text{dilute} \\to \\text{concentrated solution} & \\text{low} \\to \\text{high concentration} \\\\ \\text{gradient} & \\text{down} & \\text{down (for water)} & \\text{against} \\\\ \\text{energy needed} & \\text{no} & \\text{no} & \\text{yes, from respiration} \\\\ \\text{membrane} & \\text{any} & \\text{partially permeable} & \\text{carrier proteins} \\end{array}' },
      { id: 'd-1', type: 'p', lines: ['Diffusion and osmosis are <b>passive</b>; active transport is <b>active</b>, using energy',
        'If respiration is stopped (by a poison, or lack of oxygen), active transport stops, but diffusion carries on'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Active transport</b>: the movement of substances from a more dilute solution to a more concentrated solution (against a concentration gradient), which requires energy from respiration'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Two marks are usually for “against the concentration gradient” (or dilute to concentrated) <b>and</b> “energy from respiration”',
        '“Uses energy” alone is weaker: say where the energy comes from',
        'Data clue: if uptake stops when oxygen or respiration is removed, it is active transport'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Define active transport.', scheme: 'B1 for movement from a dilute to a more concentrated solution / against the concentration gradient. B1 for requires energy from respiration.' },
      { id: 'q2', marks: 3, tex: 'Explain why root hair cells need to use active transport to absorb mineral ions.', scheme: 'B1 for the concentration of mineral ions in the soil (water) is very low / lower than in the root cells. B1 for so ions must move against the concentration gradient (diffusion would move them out). B1 for active transport uses energy from respiration (to move them).' },
      { id: 'q3', marks: 2, tex: 'Root hair cells contain many mitochondria. Explain why.', scheme: 'B1 for mitochondria carry out (aerobic) respiration / release energy. B1 for energy needed for active transport (of mineral ions).' },
      { id: 'q4', marks: 4, tex: 'Compare diffusion, osmosis and active transport.', scheme: 'B1 each, max 4: diffusion and osmosis move substances down a concentration gradient, active transport against it; active transport needs energy (from respiration), diffusion and osmosis do not; osmosis is the movement of water only; osmosis needs a partially permeable membrane; diffusion can be of gases or solutes. Comparative statements required.' },
      { id: 'q5', marks: 2, tex: 'Give one example of active transport in animals, and say why it is needed.', scheme: 'B1 for absorption of glucose / sugar from the small intestine (gut) into the blood. B1 for when glucose concentration in the gut is lower than in the blood / so glucose is not lost, for respiration.' },
      { id: 'q6', marks: 2, tex: 'A plant’s roots are treated with a poison that stops respiration. Explain the effect on the uptake of mineral ions.', scheme: 'B1 for uptake (by active transport) stops / decreases. B1 for no energy released / respiration needed to provide energy for active transport.' },
      { id: 'q7', marks: 2, tex: 'Name two mineral ions plants absorb, and give the use of one of them.', scheme: 'B1 for two named ions, e.g. nitrate and magnesium. B1 for a correct use: nitrate for making proteins / amino acids; magnesium for making chlorophyll.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
