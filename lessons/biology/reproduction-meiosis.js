/* Lesson: Sexual and asexual reproduction, and meiosis (AQA GCSE Biology 8461, 4.6.1.1, 4.6.1.2, 4.6.1.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var cell = function (cx, cy, r, bars) { var it = [{ t: 'circle', c: [cx, cy], r: r, fill: 'white', color: M, w: 2 }]; bars.forEach(function (b) { it.push({ t: 'seg', a: [cx + b[0], cy - 0.35], b: [cx + b[0], cy + 0.35], color: b[1], w: 4 }); }); return it; };
  var LESSON = {
    id: 'reproduction-meiosis',
    subject: 'biology',
    title: 'Sexual and asexual reproduction, and meiosis',
    spec: ['4.6.1.1', '4.6.1.2', '4.6.1.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Chromosomes come in pairs in body cells: one of each pair from each parent',
        '<b>Mitosis</b> makes two genetically identical cells, for growth and repair',
        '<b>Gametes</b> are sex cells: sperm and egg in animals; pollen and egg cells in flowering plants'] },

      { id: 'b-h', type: 'h', text: 'Two kinds of reproduction' },
      { id: 'b-1', type: 'p', lines: ['<b>Sexual reproduction</b> involves the fusion (joining) of male and female gametes',
        '>it mixes the genetic information from two parents, so the offspring show <b>variation</b>',
        '>forming the gametes involves <b>meiosis</b>',
        '<b>Asexual reproduction</b> involves only one parent and no fusion of gametes',
        '>there is no mixing of genetic information, so the offspring are <b>genetically identical</b> to the parent (<b>clones</b>)',
        '>only <b>mitosis</b> is involved'] },

      { id: 'c-h', type: 'h', text: 'Meiosis' },
      { id: 'c-1', type: 'p', lines: ['Cells in the reproductive organs (testes, ovaries, anthers) divide by <b>meiosis</b> to form gametes',
        '>copies of the genetic information are made',
        '>the cell divides <b>twice</b>, forming <b>four</b> gametes, each with a <b>single set</b> of chromosomes',
        '>all the gametes are <b>genetically different</b> from each other',
        'Human body cells have 46 chromosomes (23 pairs); gametes have 23, one from each pair'] },
      { id: 'c-fig', type: 'fig', geo: {
        w: 520, h: 230, view: [0, 18, 0, 7],
        items: [].concat(
          cell(2, 3.5, 1.5, [[-0.6, B], [-0.2, G], [0.2, B], [0.6, G]]),
          [{ t: 'vec', a: [3.7, 3.5], b: [5.3, 3.5], color: M }],
          cell(7, 5, 1.1, [[-0.3, B], [0.3, G]]), cell(7, 2, 1.1, [[-0.3, B], [0.3, G]]),
          [{ t: 'vec', a: [8.3, 5], b: [9.9, 5.6], color: M }, { t: 'vec', a: [8.3, 5], b: [9.9, 4.4], color: M }, { t: 'vec', a: [8.3, 2], b: [9.9, 2.6], color: M }, { t: 'vec', a: [8.3, 2], b: [9.9, 1.4], color: M }],
          cell(11, 6, 0.65, [[0, B]]), cell(11, 4.2, 0.65, [[0, G]]), cell(11, 2.6, 0.65, [[0, B]]), cell(11, 0.9, 0.65, [[0, G]]),
          [{ t: 'text', at: [2, 1.4], text: 'two pairs', color: M, small: true }]) },
        callouts: [
          { at: [3.5, 3.5], lines: ['Copies of the chromosomes are made; then the cell divides twice'] },
          { at: [11.6, 4.2], lines: ['Four gametes, each with <b>one</b> chromosome from each pair', '>all genetically different'] },
        ],
        alt: 'A cell with two pairs of chromosomes divides twice by meiosis, giving four gametes, each with one chromosome from each pair.' },
      { id: 'c-2', type: 'p', lines: ['At <b>fertilisation</b>, a male and a female gamete fuse, restoring the normal number of chromosomes (46 in humans)',
        '>the new cell divides repeatedly by <b>mitosis</b>, the number of cells increases, and as the embryo develops the cells <b>differentiate</b>',
        'You do not need the stages of meiosis'] },
      { id: 'c-3', type: 'p', lines: ['Mitosis and meiosis compared',
        '>mitosis: one division; two cells; full set of chromosomes (pairs); genetically identical; for growth, repair and asexual reproduction',
        '>meiosis: two divisions; four cells; single set of chromosomes; genetically different; makes gametes'] },

      { id: 'd-h', type: 'h', text: 'Advantages of each' },
      { id: 'd-1', type: 'p', lines: ['<b>Sexual</b> reproduction',
        '>produces variation in the offspring',
        '>if the environment changes, variation gives a <b>survival advantage</b> by natural selection: some offspring may survive the change',
        '>natural selection can be sped up by humans in <b>selective breeding</b>, to increase food production',
        '>disadvantages: needs two parents (time and energy to find a mate); slower; fewer offspring',
        '<b>Asexual</b> reproduction',
        '>only one parent is needed',
        '>more time and energy efficient, as there is no need to find a mate',
        '>faster than sexual reproduction',
        '>many identical offspring can be produced when conditions are favourable',
        '>disadvantage: no variation, so a change in the environment (or a disease) could kill them all'] },
      { id: 'd-2', type: 'p', lines: ['Some organisms reproduce both ways, depending on circumstances',
        '><b>malarial parasites</b>: asexually in the human host, sexually in the mosquito',
        '>many <b>fungi</b>: asexually by spores, and sexually to give variation',
        '>many <b>plants</b>: seeds by sexual reproduction, and asexually by runners (strawberry plants) or bulb division (daffodils)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Gamete</b>: a sex cell (sperm or egg in animals; pollen or egg cell in plants), with a single set of chromosomes',
        '<b>Meiosis</b>: cell division that forms gametes: the cell divides twice to form four genetically different cells, each with a single set of chromosomes',
        '<b>Fertilisation</b>: the fusion of a male and a female gamete, restoring the normal number of chromosomes'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Meiosis: divides twice, four gametes, single set of chromosomes, all genetically different',
        'Mitosis vs meiosis is a favourite comparison: write both halves of each point',
        'For a new organism, apply the advantages: favourable conditions → asexual; changing environment → sexual'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Compare sexual and asexual reproduction.', scheme: 'B1 for sexual involves two parents / fusion of gametes, asexual one parent / no fusion. B1 for sexual gives variation (mixing of genetic information), asexual gives identical offspring / clones. B1 for sexual involves meiosis (and mitosis), asexual only mitosis.' },
      { id: 'q2', marks: 4, tex: 'Describe what happens when a cell divides by meiosis.', scheme: 'B1 for copies of the genetic information / chromosomes are made. B1 for the cell divides twice. B1 for forming four gametes, each with a single set of chromosomes. B1 for all genetically different.' },
      { id: 'q3', marks: 2, tex: 'Explain why gametes must have half the normal number of chromosomes.', scheme: 'B1 for at fertilisation two gametes fuse. B1 for so the normal (full) number of chromosomes is restored (not doubled).' },
      { id: 'q4', marks: 4, tex: 'Compare mitosis and meiosis.', scheme: 'B1 each, max 4, comparative: mitosis one division, meiosis two; mitosis two cells, meiosis four; mitosis full set / pairs of chromosomes, meiosis single set / half; mitosis identical cells, meiosis genetically different; mitosis for growth / repair, meiosis for gametes.' },
      { id: 'q5', marks: 3, tex: 'Give three advantages of asexual reproduction.', scheme: 'B1 each, any three: only one parent needed; no need to find a mate / saves time and energy; faster; many identical offspring when conditions are favourable.' },
      { id: 'q6', marks: 2, tex: 'Explain why sexual reproduction gives a survival advantage when the environment changes.', scheme: 'B1 for it produces variation in offspring. B1 for some individuals may have characteristics suited to the new environment, survive and reproduce (natural selection).' },
      { id: 'q7', marks: 3, tex: 'Malarial parasites reproduce asexually in humans and sexually in mosquitoes. Suggest an advantage of each.', scheme: 'B1 for asexual in humans: rapid increase in numbers / many offspring quickly when conditions are favourable. B1 for sexual in mosquitoes: produces variation. B1 for variation could help survive changes / e.g. resistance to drugs.' },
      { id: 'q8', marks: 2, tex: 'Describe what happens after fertilisation to form an embryo.', scheme: 'B1 for the cell divides by mitosis / number of cells increases. B1 for cells differentiate (as the embryo develops).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
