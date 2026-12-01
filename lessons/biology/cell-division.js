/* Lesson: Chromosomes, mitosis and the cell cycle (AQA GCSE Biology 8461, 4.1.2.1, 4.1.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // one stage of the cycle: a cell outline, with chromosomes as short bars
  var cell = function (cx, w) { return { t: 'rect', x0: cx - w / 2, y0: 1.2, x1: cx + w / 2, y1: 5.4, fill: 'white', color: M, w: 2, round: 30 }; };
  var bar = function (x, y, col, tilt) { return { t: 'seg', a: [x - 0.3 * (tilt || 0), y - 0.45], b: [x + 0.3 * (tilt || 0), y + 0.45], color: col, w: 4 }; };
  var LESSON = {
    id: 'cell-division',
    subject: 'biology',
    title: 'Chromosomes, mitosis and the cell cycle',
    spec: ['4.1.2.1', '4.1.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Chromosomes and genes' },
      { id: 'a-1', type: 'p', lines: ['The nucleus contains <b>chromosomes</b>, made of <b>DNA</b>',
        '>each chromosome carries a large number of <b>genes</b>',
        '>a gene is a small section of DNA that codes for a particular protein',
        'In body cells, chromosomes are found in <b>pairs</b>',
        '>one of each pair came from each parent',
        '>human body cells have 23 pairs: 46 chromosomes'] },

      { id: 'b-h', type: 'h', text: 'The cell cycle' },
      { id: 'b-1', type: 'p', lines: ['Cells divide in a series of stages called the <b>cell cycle</b>',
        'Across the cycle, the genetic material is doubled and then shared between two identical cells'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 560, h: 230, view: [0, 24, 0, 6.6],
        items: [
          cell(3, 4.2), bar(2.4, 3.3, B), bar(3.6, 3.3, G),
          { t: 'vec', a: [5.4, 3.3], b: [6.4, 3.3], color: M },
          cell(9, 4.8), bar(8.2, 3.3, B), bar(8.6, 3.3, B), bar(9.4, 3.3, G), bar(9.8, 3.3, G),
          { t: 'vec', a: [11.6, 3.3], b: [12.6, 3.3], color: M },
          cell(15, 4.8), bar(13.4, 3.6, B), bar(13.4, 2.6, G), bar(16.6, 3.6, B), bar(16.6, 2.6, G),
          { t: 'vec', a: [17.6, 3.3], b: [18.6, 3.3], color: M },
          { t: 'rect', x0: 19, y0: 1.2, x1: 21.2, y1: 5.4, fill: 'white', color: M, w: 2, round: 20 }, { t: 'rect', x0: 21.6, y0: 1.2, x1: 23.8, y1: 5.4, fill: 'white', color: M, w: 2, round: 20 },
          bar(19.8, 3.3, B), bar(20.4, 3.3, G), bar(22.4, 3.3, B), bar(23.0, 3.3, G),
          { t: 'text', at: [3, 0.5], text: 'start', color: M, small: true }, { t: 'text', at: [9, 0.5], text: '1 growth and DNA copied', color: M, small: true }, { t: 'text', at: [15, 0.5], text: '2 mitosis', color: M, small: true }, { t: 'text', at: [21.4, 0.5], text: '3 cytoplasm divides', color: M, small: true },
        ] },
        alt: 'Four cells in a row. A cell with one pair of chromosomes grows and copies each chromosome; in mitosis one set is pulled to each end; then the cytoplasm divides, giving two cells each with the same pair of chromosomes.' },
      { id: 'b-2', type: 'p', lines: ['<b>Stage 1: growth and DNA replication</b>',
        '>the cell grows and increases the number of sub-cellular structures such as ribosomes and mitochondria',
        '>the DNA replicates, forming two copies of each chromosome',
        '<b>Stage 2: mitosis</b>',
        '>one set of chromosomes is pulled to each end of the cell',
        '>the nucleus divides',
        '<b>Stage 3: division of the cytoplasm</b>',
        '>the cytoplasm and cell membrane divide, forming <b>two genetically identical cells</b>',
        'You need these three stages, not the separate phases of mitosis'] },

      { id: 'c-h', type: 'h', text: 'Why mitosis matters' },
      { id: 'c-1', type: 'p', lines: ['Mitosis makes new cells that are identical to the parent cell, for',
        '>growth and development of multicellular organisms',
        '>repair of damaged tissue, and replacement of worn-out cells (skin, blood)',
        '>asexual reproduction (strawberry runners, potato tubers)',
        'Recognising mitosis in a question: any time a cell needs identical copies',
        '>a cut healing, a root tip growing, a plant cutting growing into a new plant'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Working with a micrograph', lines: ['In a root tip, 12 of 80 cells are in mitosis. The cell cycle lasts 24 hours. Estimate how long mitosis takes.',
        '>fraction in mitosis $= \\dfrac{12}{80} = 0.15$ (15%)',
        '>time $= 0.15 \\times 24 = 3.6$ hours',
        'The fraction of cells in a stage shows the fraction of the cycle spent in it'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Chromosome</b>: a long molecule of DNA, carrying many genes, found in the nucleus',
        '<b>Gene</b>: a small section of DNA on a chromosome that codes for a particular sequence of amino acids, to make a specific protein',
        '<b>Mitosis</b>: the division of the nucleus, in which one set of chromosomes is pulled to each end of the cell, producing two genetically identical nuclei'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Describe the cell cycle in order: grows, structures increase, DNA replicates; mitosis; cytoplasm divides',
        'Always say the two cells are genetically identical',
        'Mitosis and meiosis are marked as different words: spell them clearly'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is a chromosome made of?', scheme: 'Answer DNA. B1.' },
      { id: 'q2', marks: 2, tex: 'How many chromosomes are in a human body cell, and how are they arranged?', scheme: 'B1 for 46. B1 for in (23) pairs.' },
      { id: 'q3', marks: 4, tex: 'Describe what happens during the cell cycle.', scheme: 'B1 for the cell grows / increases its sub-cellular structures (e.g. ribosomes, mitochondria). B1 for DNA replicates / two copies of each chromosome formed. B1 for (mitosis:) one set of chromosomes pulled to each end, nucleus divides. B1 for cytoplasm and cell membrane divide to form two (genetically) identical cells.' },
      { id: 'q4', marks: 2, tex: 'Give two reasons why mitosis is important in multicellular organisms.', scheme: 'B1 each, any two: growth; development; repair (of damaged tissue); replacement of cells; asexual reproduction.' },
      { id: 'q5', marks: 2, tex: 'Explain why the two cells made by the cell cycle are genetically identical.', scheme: 'B1 for the DNA / chromosomes are copied (replicated) exactly before division. B1 for one (complete) set of chromosomes goes to each cell / each cell gets the same chromosomes.' },
      { id: 'q6', marks: 3, tex: 'In a root tip, 12 of 80 cells are in mitosis. The cell cycle lasts 24 hours. Estimate how long mitosis lasts.', scheme: 'M1 for 12 ÷ 80 = 0.15. M1 for × 24. A1 for 3.6 hours.' },
      { id: 'q7', marks: 2, tex: 'Before a cell divides, it increases the number of mitochondria and ribosomes. Suggest why.', scheme: 'B1 for each new cell needs them / so both cells have enough. B1 for mitochondria for respiration / releasing energy, or ribosomes to make proteins (for growth).' },
      { id: 'q8', marks: 1, tex: 'What is a gene?', scheme: 'B1 for a (small) section of DNA (on a chromosome) that codes for a (particular) protein.' },
      { id: 'q9', marks: 2, tex: 'A cut in the skin heals. Explain the role of cell division in this.', scheme: 'B1 for (skin) cells divide by mitosis. B1 for producing new identical cells to replace the damaged ones / repair the tissue.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
