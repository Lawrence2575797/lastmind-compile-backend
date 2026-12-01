/* Lesson: DNA, the genome and protein synthesis (AQA GCSE Biology 8461, 4.6.1.4, 4.6.1.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var pairs = [['A', 'T'], ['C', 'G'], ['G', 'C'], ['T', 'A'], ['A', 'T'], ['G', 'C']];
  var items = [{ t: 'rect', x0: 0.6, y0: 0.4, x1: 1.2, y1: 7.6, fill: 'navySoft', color: B }, { t: 'rect', x0: 6.8, y0: 0.4, x1: 7.4, y1: 7.6, fill: 'navySoft', color: B }];
  pairs.forEach(function (p, i) { var y = 6.8 - i * 1.2;
    items.push({ t: 'rect', x0: 1.2, y0: y - 0.25, x1: 4.0, y1: y + 0.25, fill: 'greenSoft', color: G }, { t: 'rect', x0: 4.0, y0: y - 0.25, x1: 6.8, y1: y + 0.25, fill: 'mutedSoft', color: M });
    items.push({ t: 'text', at: [2.6, y], text: p[0], color: G, small: true }, { t: 'text', at: [5.4, y], text: p[1], color: 'ink', small: true }); });
  var LESSON = {
    id: 'dna-protein-synthesis',
    subject: 'biology',
    title: 'DNA, the genome and protein synthesis',
    spec: ['4.6.1.4', '4.6.1.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'DNA and the genome' },
      { id: 'a-1', type: 'p', lines: ['The genetic material in the nucleus is <b>DNA</b>',
        '>a <b>polymer</b> made of two strands forming a <b>double helix</b>',
        '>DNA is contained in structures called <b>chromosomes</b>',
        'A <b>gene</b> is a small section of DNA on a chromosome',
        '>each gene codes for a particular sequence of amino acids, to make a specific protein',
        'The <b>genome</b> of an organism is the entire genetic material of that organism'] },
      { id: 'a-2', type: 'p', lines: ['The whole human genome has now been studied; understanding it matters for',
        '>searching for genes linked to different types of disease',
        '>understanding and treating inherited disorders',
        '>tracing human migration patterns from the past'] },

      { id: 'b-h', type: 'h', text: 'The structure of DNA' },
      { id: 'b-fig', type: 'fig', geo: { w: 440, h: 330, view: [0, 12, 0, 8], items: items },
        callouts: [
          { at: [0.9, 7.2], lines: ['A backbone of alternating <b>sugar</b> and <b>phosphate</b>'] },
          { at: [2.6, 4.4], lines: ['One of four <b>bases</b> attached to each sugar: A, C, G or T'] },
          { at: [5.4, 3.2], lines: ['Complementary bases pair across the strands: A with T, C with G (Higher)'] },
        ],
        alt: 'A section of DNA drawn as a ladder: two sugar-phosphate backbones, with pairs of bases forming the rungs, A paired with T and C paired with G.' },
      { id: 'b-1', type: 'p', lines: ['DNA is a polymer made from four different <b>nucleotides</b>',
        '>each nucleotide is a common <b>sugar</b> and a <b>phosphate</b> group, with one of four different <b>bases</b> attached to the sugar',
        '>the four bases: <b>A</b>, <b>C</b>, <b>G</b> and <b>T</b>',
        '>the strands are long chains of alternating sugar and phosphate sections, with a base attached to each sugar',
        'A sequence of <b>three bases</b> is the code for a particular <b>amino acid</b>',
        '>the order of bases controls the order in which amino acids are assembled into a particular protein',
        'You should be able to read a diagram of DNA, not draw one'] },

      { id: 'c-h', type: 'h', text: 'Making a protein (Higher)' },
      { id: 'c-1', type: 'p', lines: ['In complementary strands, <b>C</b> is always linked to <b>G</b> on the opposite strand, and <b>T</b> to <b>A</b>',
        'Proteins are made on <b>ribosomes</b>, according to a template (a copy of the gene)',
        '>carrier molecules bring specific amino acids to add to the growing protein chain, in the correct order',
        'When the chain is complete, it <b>folds</b> up to form a unique shape',
        '>this shape lets proteins do their jobs: as <b>enzymes</b> (the active site), <b>hormones</b>, or structural proteins such as <b>collagen</b>',
        'You do not need mRNA, tRNA, or the structure of amino acids'] },

      { id: 'd-h', type: 'h', text: 'Mutations and gene expression (Higher)' },
      { id: 'd-1', type: 'p', lines: ['<b>Mutations</b> (changes in the DNA base sequence) occur continuously',
        '>most do not alter the protein, or alter it only slightly, so its appearance or function is not changed',
        '>a few code for an altered protein with a different shape',
        '>>an enzyme may no longer fit the substrate binding site (active site)',
        '>>a structural protein may lose its strength',
        'Not all parts of DNA code for proteins',
        '>non-coding parts can switch genes on and off',
        '>so variations in these areas may affect how genes are <b>expressed</b>',
        'So a genetic variant can change the phenotype by',
        '>(a) in coding DNA: altering the activity of a protein',
        '>(b) in non-coding DNA: altering how genes are expressed'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>DNA</b>: a polymer of two strands forming a double helix; the genetic material, found in chromosomes',
        '<b>Gene</b>: a small section of DNA on a chromosome that codes for a particular sequence of amino acids, to make a specific protein',
        '<b>Genome</b>: the entire genetic material of an organism',
        '<b>Nucleotide</b>: the repeating unit of DNA: a sugar, a phosphate group and one of four bases'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Three bases → one amino acid; the order of bases → the order of amino acids → the protein',
        'Mutation chain (Higher): change in bases → different amino acid → different protein shape → e.g. active site no longer fits substrate',
        'Base pairs: A–T and C–G only'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Describe the structure of DNA.', scheme: 'B1 for a polymer / two strands. B1 for forming a double helix (accept: of nucleotides, sugar-phosphate backbone with bases).' },
      { id: 'q2', marks: 1, tex: 'What is a genome?', scheme: 'B1 for the entire genetic material of an organism.' },
      { id: 'q3', marks: 3, tex: 'Give three reasons why understanding the human genome is important.', scheme: 'B1 each: search for genes linked to (types of) disease; understand and treat inherited disorders; trace human migration patterns (from the past).' },
      { id: 'q4', marks: 3, tex: 'Describe the structure of a nucleotide.', scheme: 'B1 for a sugar. B1 for a phosphate group. B1 for one of four bases (A, C, G, T) attached to the sugar.' },
      { id: 'q5', marks: 2, tex: 'Explain how the order of bases in DNA controls the protein made.', scheme: 'B1 for a sequence of three bases codes for one amino acid. B1 for the order of bases determines the order of amino acids (in the protein).' },
      { id: 'q6', marks: 1, tex: '(Higher) A strand of DNA has the bases ACGTTA. Write the bases on the complementary strand.', scheme: 'Answer TGCAAT. B1.' },
      { id: 'q7', marks: 4, tex: '(Higher) Describe how a protein is made on a ribosome.', scheme: 'B1 for the protein is made on a ribosome according to a template (copy of the gene). B1 for carrier molecules bring specific amino acids. B1 for amino acids added in the correct order (to a growing chain). B1 for the chain folds into a unique shape.' },
      { id: 'q8', marks: 4, tex: '(Higher) Explain how a mutation could stop an enzyme from working.', scheme: 'B1 for a change in the base sequence (of the gene). B1 for a different amino acid (sequence). B1 for the protein folds into a different shape / active site changes shape. B1 for substrate no longer fits the active site.' },
      { id: 'q9', marks: 2, tex: '(Higher) Explain how a variant in non-coding DNA can affect the phenotype.', scheme: 'B1 for non-coding DNA can switch genes on and off. B1 for so the variant may alter how genes are expressed (changing the phenotype).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
