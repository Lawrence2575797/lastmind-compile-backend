/* Lesson: Selective breeding and genetic engineering (AQA GCSE Biology 8461, 4.6.2.3, 4.6.2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var box = function (x, t, col) { return [{ t: 'rect', x0: x, y0: 1.2, x1: x + 3.8, y1: 3.4, fill: col === G ? 'greenSoft' : 'navySoft', color: col, round: 10 }, { t: 'text', at: [x + 1.9, 2.3], text: t, color: col, small: true }]; };
  var LESSON = {
    id: 'selective-breeding-gm',
    subject: 'biology',
    title: 'Selective breeding and genetic engineering',
    spec: ['4.6.2.3', '4.6.2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Selective breeding' },
      { id: 'a-1', type: 'p', lines: ['<b>Selective breeding</b> (artificial selection) is the process by which humans breed plants and animals for particular genetic characteristics',
        '>humans have done it for thousands of years, since they first bred food crops from wild plants and domesticated animals',
        'The process',
        '>1 choose parents with the desired characteristic from a mixed population',
        '>2 breed them together',
        '>3 from the offspring, choose those with the desired characteristic and breed them together',
        '>4 repeat over many generations, until all the offspring show the desired characteristic'] },
      { id: 'a-2', type: 'p', lines: ['Characteristics are chosen for usefulness or appearance',
        '>disease resistance in food crops',
        '>animals that produce more meat or milk',
        '>domestic dogs with a gentle nature',
        '>large or unusual flowers',
        'The risk: <b>inbreeding</b>',
        '>breeding closely related individuals reduces variation, so some breeds are particularly prone to disease or inherited defects',
        '>with less variation, a new disease or a changed environment could affect them all'] },

      { id: 'b-h', type: 'h', text: 'Genetic engineering' },
      { id: 'b-1', type: 'p', lines: ['<b>Genetic engineering</b> is a process that involves modifying the genome of an organism by introducing a gene from another organism, to give a desired characteristic',
        '>genes from the chromosomes of humans and other organisms can be “cut out” and transferred to cells of other organisms',
        'Examples',
        '>plant crops engineered to resist diseases, or to produce bigger, better fruits',
        '>bacteria engineered to produce useful substances, such as <b>human insulin</b> to treat diabetes',
        '><b>GM crops</b> resistant to insect attack or to herbicides; GM crops generally show increased yields',
        '>medical research into genetic modification to overcome some inherited disorders (gene therapy)'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 150, view: [0, 18, 0, 4.4],
        items: [].concat(box(0.1, 'cut out the gene', B), box(4.7, 'insert into a vector', B), box(9.3, 'vector into cells', G), box(13.9, 'cells at an early stage', G), [
          { t: 'vec', a: [3.9, 2.3], b: [4.6, 2.3], color: M }, { t: 'vec', a: [8.5, 2.3], b: [9.2, 2.3], color: M }, { t: 'vec', a: [13.1, 2.3], b: [13.8, 2.3], color: M },
        ]) },
        alt: 'The steps of genetic engineering: cut out the gene with enzymes; insert it into a vector such as a plasmid or virus; use the vector to put the gene into cells; do this at an early stage of development.' },
      { id: 'b-2', type: 'p', lines: ['<b>Higher tier</b>: the main steps',
        '>enzymes are used to isolate (cut out) the required gene',
        '>the gene is inserted into a <b>vector</b>, usually a bacterial <b>plasmid</b> or a <b>virus</b>',
        '>the vector is used to insert the gene into the required cells',
        '>genes are transferred to the cells of animals, plants or microorganisms at an <b>early stage</b> of their development, so they develop with the desired characteristics'] },
      { id: 'b-3', type: 'p', lines: ['Benefits: higher crop yields to feed more people; crops resistant to pests (less pesticide); useful drugs such as insulin made cheaply and in large amounts; possible cures for inherited disorders',
        'Concerns',
        '>possible effects on populations of wild flowers and insects (e.g. genes spreading to wild plants; fewer insects)',
        '>some feel the effects of eating GM crops on human health have not been fully explored',
        '>ethical objections to changing organisms’ genomes'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Selective breeding</b>: the process by which humans breed plants and animals for particular genetic characteristics',
        '<b>Genetic engineering</b>: modifying the genome of an organism by introducing a gene from another organism to give a desired characteristic',
        '<b>Vector</b> (in genetic engineering): a plasmid or virus used to carry a gene into a cell'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Selective breeding method: choose parents with the characteristic → breed → choose best offspring → repeat for <b>many generations</b>',
        'Inbreeding → less variation → more inherited defects and disease',
        'Selective breeding uses existing variation; genetic engineering adds a gene from another organism'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Describe how a farmer could use selective breeding to produce cows that give more milk.', scheme: 'B1 for choose cows (and bulls) with the desired characteristic / high milk yield. B1 for breed them together. B1 for choose the offspring with the highest milk yield and breed them. B1 for repeat over many generations.' },
      { id: 'q2', marks: 3, tex: 'Explain why selective breeding can lead to health problems in a breed.', scheme: 'B1 for inbreeding / breeding closely related individuals. B1 for reduces variation / increases the chance of inheriting two harmful recessive alleles. B1 for so more prone to disease / inherited defects.' },
      { id: 'q3', marks: 2, tex: 'Give two characteristics that plants or animals are selectively bred for.', scheme: 'B1 each, any two: disease resistance in crops; more meat / milk; gentle nature in dogs; large / unusual flowers; (accept other reasonable).' },
      { id: 'q4', marks: 2, tex: 'Define genetic engineering.', scheme: 'B1 for modifying the genome of an organism. B1 for by introducing a gene from another organism (to give a desired characteristic).' },
      { id: 'q5', marks: 4, tex: '(Higher) Describe the main steps in producing bacteria that make human insulin.', scheme: 'B1 for enzymes used to cut out / isolate the insulin gene (from human DNA). B1 for gene inserted into a vector / plasmid. B1 for vector / plasmid inserted into bacteria. B1 for bacteria multiply and produce insulin (which is collected).' },
      { id: 'q6', marks: 4, tex: 'Evaluate the growing of GM crops.', scheme: 'B1 for a benefit, e.g. increased yield / pest resistance / less pesticide. B1 for a second benefit or more food for growing population. B1 for a concern, e.g. effect on wild flowers and insects / health effects not fully explored. B1 for a justified conclusion.' },
      { id: 'q7', marks: 2, tex: '(Higher) Why are genes inserted into plant or animal cells at an early stage of development?', scheme: 'B1 for so the gene is copied into all the cells as the organism grows. B1 for so the organism develops with the desired characteristic.' },
      { id: 'q8', marks: 2, tex: 'Compare selective breeding and genetic engineering.', scheme: 'B1 for both change the characteristics of organisms for human benefit. B1 for selective breeding uses existing variation over many generations; genetic engineering transfers a gene from another organism / is faster.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
