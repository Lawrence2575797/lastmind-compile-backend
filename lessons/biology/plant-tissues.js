/* Lesson: Plant tissues and organs (AQA GCSE Biology 8461, 4.2.3.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var palisade = [], spongy = [];
  for (var i = 0; i < 9; i++) palisade.push({ t: 'rect', x0: 0.6 + i * 1.25, y0: 4.2, x1: 1.7 + i * 1.25, y1: 6.6, fill: 'greenSoft', color: G, round: 20 });
  [[1.2, 2.6], [3.4, 3.0], [5.6, 2.4], [8.4, 2.8], [10.4, 2.5]].forEach(function (p) { spongy.push({ t: 'circle', c: p, r: 0.6, fill: 'greenSoft', color: G }); });
  var LESSON = {
    id: 'plant-tissues',
    subject: 'biology',
    title: 'Plant tissues and organs',
    spec: ['4.2.3.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A <b>tissue</b> is a group of cells with a similar structure and function; an <b>organ</b> is several tissues working together',
        'Photosynthesis needs light, carbon dioxide and water, and happens in chloroplasts',
        'Gases move in and out of leaves by <b>diffusion</b>'] },

      { id: 'b-h', type: 'h', text: 'The leaf is an organ' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 320, view: [0, 13, 0, 8.6],
        items: [
          { t: 'rect', x0: 0.4, y0: 6.6, x1: 12.4, y1: 7.6, fill: 'white', color: B },
          { t: 'rect', x0: 0.4, y0: 7.6, x1: 12.4, y1: 7.85, fill: 'navySoft', color: B },
        ].concat(palisade, spongy, [
          { t: 'circle', c: [7.0, 3.0], r: 0.75, fill: 'white', color: M, w: 2 }, { t: 'circle', c: [7.0, 3.0], r: 0.35, fill: 'navySoft', color: B },
          { t: 'rect', x0: 0.4, y0: 0.6, x1: 12.4, y1: 1.6, fill: 'white', color: B },
          { t: 'rect', x0: 4.4, y0: 0.6, x1: 4.9, y1: 1.6, fill: 'greenSoft', color: G }, { t: 'rect', x0: 5.5, y0: 0.6, x1: 6.0, y1: 1.6, fill: 'greenSoft', color: G },
          { t: 'vec', a: [5.2, 0.1], b: [5.2, 1.9], color: M, arrow: 'both' },
        ]) },
        callouts: [
          { at: [12.4, 7.7], lines: ['<b>Waxy cuticle</b> and <b>upper epidermis</b>: transparent, letting light through; the wax reduces water loss'] },
          { at: [11.2, 5.4], lines: ['<b>Palisade mesophyll</b>: tall cells packed with chloroplasts, near the top for the most light', '>most photosynthesis happens here'] },
          { at: [10.4, 2.5], lines: ['<b>Spongy mesophyll</b>: round cells with large <b>air spaces</b> between them, so gases diffuse easily'] },
          { at: [7.0, 3.0], lines: ['<b>Vascular bundle</b>: xylem (water and minerals in) and phloem (sugars out)'] },
          { at: [5.2, 1.1], lines: ['<b>Stomata</b> in the lower epidermis, each between two <b>guard cells</b>: gases diffuse in and out'] },
        ],
        alt: 'A cross-section of a leaf from top to bottom: waxy cuticle and upper epidermis; a row of tall palisade cells; spongy mesophyll with rounded cells and air spaces, and a vascular bundle; the lower epidermis with a stoma between two guard cells.' },
      { id: 'b-1', type: 'p', lines: ['The tissues of a leaf, from top to bottom',
        '><b>Epidermal tissue</b>: covers the leaf; the upper epidermis is thin and transparent',
        '><b>Palisade mesophyll</b>: photosynthesis',
        '><b>Spongy mesophyll</b>: air spaces for gas exchange, increasing the surface area for diffusion',
        '><b>Xylem</b>: carries water and mineral ions from the roots; <b>phloem</b>: carries dissolved sugars away',
        '><b>Guard cells</b>: open and close the stomata, controlling gas exchange and water loss',
        '<b>Meristem tissue</b> is found at the growing tips of shoots and roots: it divides and differentiates into new tissues'] },

      { id: 'c-h', type: 'h', text: 'Adapted for photosynthesis and gas exchange' },
      { id: 'c-1', type: 'p', lines: ['Broad and flat: a large surface area to absorb light',
        'Thin: carbon dioxide only has a short distance to diffuse to the mesophyll cells',
        'Palisade cells near the upper surface, with many chloroplasts: absorb the most light',
        'Air spaces in the spongy layer: a large surface area for gases to diffuse into cells',
        'Stomata: let carbon dioxide in and oxygen and water vapour out; guard cells close them to save water',
        'Xylem and phloem: bring water for photosynthesis, take sugars away'] },
      { id: 'c-2', type: 'p', lines: ['Observing a leaf section under a microscope: draw the layers in pencil, with clear outlines and ruled label lines, and give the magnification'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Stoma</b> (plural stomata): a small pore in the epidermis of a leaf, through which gases diffuse',
        '<b>Guard cells</b>: a pair of cells around each stoma that control its opening and closing',
        '<b>Meristem</b>: tissue at the growing tips of shoots and roots that can divide and differentiate into any type of plant cell'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Name the tissue and give its job linked to its structure: “palisade mesophyll, packed with chloroplasts, so most photosynthesis happens there”',
        'Stomata are mostly on the lower surface, where it is cooler and shaded, so less water evaporates'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain why palisade mesophyll cells are near the upper surface of the leaf.', scheme: 'B1 for to absorb the most light. B1 for for photosynthesis (they contain many chloroplasts).' },
      { id: 'q2', marks: 2, tex: 'Explain how the spongy mesophyll is adapted for gas exchange.', scheme: 'B1 for air spaces (between cells). B1 for large surface area / gases diffuse easily into and out of cells.' },
      { id: 'q3', marks: 2, tex: 'What is the function of guard cells?', scheme: 'B1 for open and close the stomata. B1 for control gas exchange and / or water loss.' },
      { id: 'q4', marks: 4, tex: 'Name four tissues in a leaf and give the function of each.', scheme: 'B1 each, tissue with correct function, max 4: epidermis — covers / protects / transparent to let light through; palisade mesophyll — photosynthesis; spongy mesophyll — gas exchange / air spaces; xylem — transports water and minerals; phloem — transports sugars; guard cells — control stomata.' },
      { id: 'q5', marks: 3, tex: 'Explain how the leaf is adapted for photosynthesis.', scheme: 'B1 each, feature with effect, max 3: broad / large surface area to absorb light; thin, so short diffusion distance for carbon dioxide; palisade cells with many chloroplasts near the top; stomata let carbon dioxide in; xylem brings water; air spaces for diffusion.' },
      { id: 'q6', marks: 1, tex: 'Where is meristem tissue found?', scheme: 'B1 for at the growing tips of shoots and roots.' },
      { id: 'q7', marks: 2, tex: 'Suggest why most stomata are on the lower surface of a leaf.', scheme: 'B1 for lower surface is cooler / shaded / less exposed to sun. B1 for so less water is lost (by evaporation / transpiration).' },
      { id: 'q8', marks: 1, tex: 'Why is a leaf described as an organ?', scheme: 'B1 for it is made of several different tissues working together (for a function).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
