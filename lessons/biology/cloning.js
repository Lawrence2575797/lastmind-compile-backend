/* Lesson: Cloning (AQA GCSE Biology 8461, 4.6.2.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'cloning',
    subject: 'biology',
    title: 'Cloning',
    spec: ['4.6.2.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A <b>clone</b> is genetically identical to its parent',
        'Asexual reproduction and mitosis produce clones',
        'Plant <b>meristem</b> cells can differentiate into any type of plant cell; animal embryo cells are unspecialised at first'] },

      { id: 'b-h', type: 'h', text: 'Cloning plants' },
      { id: 'b-1', type: 'p', lines: ['<b>Tissue culture</b>: small groups of cells from part of a plant are used to grow identical new plants',
        '>the cells are grown on a nutrient medium (agar with nutrients and plant hormones) in sterile conditions',
        '>important for preserving rare plant species, and commercially in nurseries (many identical plants quickly)',
        '<b>Cuttings</b>: an older, simple method used by gardeners',
        '>a piece of stem with leaves is cut from the parent and planted (often dipped in rooting powder)',
        '>many identical plants can be produced from one parent'] },

      { id: 'c-h', type: 'h', text: 'Cloning animals' },
      { id: 'c-1', type: 'p', lines: ['<b>Embryo transplants</b>',
        '>cells are split apart from a developing animal embryo, <b>before they become specialised</b>',
        '>the identical embryos are then transplanted into host mothers',
        '>>used to produce many offspring from a prize animal'] },
      { id: 'c-fig', type: 'fig', geo: {
        w: 520, h: 250, view: [0, 18, 0, 7.6],
        items: [
          { t: 'circle', c: [1.6, 5.4], r: 1.1, fill: 'white', color: M, w: 2 }, { t: 'circle', c: [1.6, 5.4], r: 0.35, fill: 'navySoft', color: B }, { t: 'text', at: [1.6, 3.8], text: 'egg cell', color: M, small: true },
          { t: 'vec', a: [2.9, 5.4], b: [4.3, 5.4], color: M },
          { t: 'circle', c: [5.6, 5.4], r: 1.1, fill: 'white', color: M, w: 2 }, { t: 'text', at: [5.6, 3.8], text: 'nucleus removed', color: M, small: true },
          { t: 'rect', x0: 4.6, y0: 0.6, x1: 6.6, y1: 2.0, fill: 'greenSoft', color: G, round: 20 }, { t: 'circle', c: [5.6, 1.3], r: 0.35, fill: 'greenSoft', color: G, w: 2 }, { t: 'text', at: [5.6, 0.2], text: 'adult skin cell', color: G, small: true },
          { t: 'vec', a: [5.6, 2.1], b: [5.6, 5.0], color: G },
          { t: 'vec', a: [6.9, 5.4], b: [8.3, 5.4], color: M, label: 'electric shock', pos: 'n' },
          { t: 'circle', c: [9.6, 5.4], r: 1.1, fill: 'greenSoft', color: G, w: 2 }, { t: 'circle', c: [9.3, 5.6], r: 0.3, color: G }, { t: 'circle', c: [9.9, 5.6], r: 0.3, color: G }, { t: 'circle', c: [9.6, 5.1], r: 0.3, color: G },
          { t: 'text', at: [9.6, 3.8], text: 'embryo', color: G, small: true },
          { t: 'vec', a: [10.9, 5.4], b: [12.3, 5.4], color: M },
          { t: 'rect', x0: 12.6, y0: 4.4, x1: 16.8, y1: 6.4, fill: 'mutedSoft', color: M, round: 30 }, { t: 'text', at: [14.7, 5.4], text: 'womb of a female', color: M, small: true },
        ] },
        alt: 'Adult cell cloning: the nucleus is removed from an egg cell; the nucleus of an adult skin cell is inserted; an electric shock makes it divide into an embryo, which is implanted into the womb of a female.' },
      { id: 'c-2', type: 'p', lines: ['<b>Adult cell cloning</b>',
        '>1 the nucleus is removed from an <b>unfertilised egg</b> cell',
        '>2 the nucleus from an <b>adult body cell</b>, such as a skin cell, is inserted into the egg cell',
        '>3 an <b>electric shock</b> stimulates the egg cell to divide to form an embryo',
        '>4 these embryo cells contain the same genetic information as the adult skin cell',
        '>5 when the embryo has developed into a ball of cells, it is inserted into the <b>womb</b> of an adult female to continue its development',
        'Dolly the sheep (1996) was the first mammal cloned from an adult cell'] },

      { id: 'd-h', type: 'h', text: 'Benefits and risks' },
      { id: 'd-1', type: 'p', lines: ['Benefits',
        '>many identical copies of a plant or animal with useful characteristics, quickly',
        '>preserving rare or endangered species',
        '>in medicine: possible future source of cells or organs for transplant',
        'Risks and objections',
        '>reduced genetic variation: a new disease could wipe out all the clones',
        '>cloned animals may have health problems and shorter lives',
        '>ethical objections, e.g. that it could lead to human cloning, or that it is wrong to interfere with nature'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Clone</b>: an organism that is genetically identical to its parent',
        '<b>Tissue culture</b>: using small groups of cells from part of a plant to grow identical new plants',
        '<b>Adult cell cloning</b>: inserting the nucleus of an adult body cell into an egg cell whose nucleus has been removed, to produce an embryo'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Adult cell cloning: the five steps in order, including the electric shock',
        'The clone is identical to the animal that gave the <b>body cell nucleus</b>, not the egg donor or the surrogate',
        'Embryo transplants: split the cells <b>before they specialise</b>'] },
    ],
    questions: [
      { id: 'q1', marks: 5, tex: 'Describe how adult cell cloning is used to produce a cloned animal.', scheme: 'B1 for nucleus removed from an (unfertilised) egg cell. B1 for nucleus from an adult body cell (e.g. skin cell) inserted into the egg cell. B1 for electric shock stimulates the egg to divide. B1 for forms an embryo (with the same genetic information as the adult cell). B1 for embryo (ball of cells) inserted into the womb of an adult female.' },
      { id: 'q2', marks: 3, tex: 'Describe how embryo transplants are used to produce cloned cattle.', scheme: 'B1 for cells split apart from a developing embryo. B1 for before they become specialised. B1 for identical embryos transplanted into host mothers.' },
      { id: 'q3', marks: 2, tex: 'A sheep is cloned using a skin cell nucleus from sheep A, an egg cell from sheep B and is carried by sheep C. Which sheep is the clone genetically identical to? Explain.', scheme: 'B1 for sheep A. B1 for the genetic information / DNA is in the nucleus, which came from sheep A.' },
      { id: 'q4', marks: 2, tex: 'Give two reasons why tissue culture is used.', scheme: 'B1 each, any two: preserve rare species; produce many identical plants quickly (commercial nurseries); plants with desired characteristics.' },
      { id: 'q5', marks: 4, tex: 'Evaluate the use of cloning in agriculture.', scheme: 'B1 for a benefit, e.g. many identical animals / plants with useful characteristics quickly. B1 for a second benefit, e.g. preserving rare breeds. B1 for a risk, e.g. reduced variation, so a disease could kill them all / health problems in clones / ethical objections. B1 for a justified conclusion.' },
      { id: 'q6', marks: 2, tex: 'Describe how a gardener takes cuttings.', scheme: 'B1 for cut a piece of stem (with leaves) from the parent plant. B1 for plant it (in compost, often with rooting powder) to grow into a new identical plant.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
