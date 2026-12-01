/* Lesson: Classification of living organisms (AQA GCSE Biology 8461, 4.6.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'classification',
    subject: 'biology',
    title: 'Classification of living organisms',
    spec: ['4.6.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The Linnaean system' },
      { id: 'a-1', type: 'p', lines: ['Traditionally, living things have been classified into groups based on their <b>structure</b> and <b>characteristics</b>, in a system developed by <b>Carl Linnaeus</b>',
        'The groups, from largest to smallest',
        '><b>kingdom</b>, <b>phylum</b>, <b>class</b>, <b>order</b>, <b>family</b>, <b>genus</b>, <b>species</b>',
        '>>a way to remember: “King Philip Came Over For Good Soup”',
        'Organisms in the same group share more features the smaller the group'] },
      { id: 'a-ex', type: 'box', kind: 'example', title: 'The lion', lines: ['kingdom: Animalia; phylum: Chordata; class: Mammalia; order: Carnivora; family: Felidae',
        '>genus: <i>Panthera</i>; species: <i>leo</i>',
        'The <b>binomial system</b> names an organism by its genus and species: <i>Panthera leo</i>',
        '>the genus has a capital letter; both words are written in italics (or underlined when handwritten)',
        '<i>Panthera leo</i> and <i>Panthera tigris</i> (the tiger) share a genus, so they are closely related'] },

      { id: 'b-h', type: 'h', text: 'New evidence, new systems' },
      { id: 'b-1', type: 'p', lines: ['As evidence became available, new models of classification were proposed',
        '>improvements in <b>microscopes</b> revealed internal structures',
        '>understanding of <b>biochemical processes</b> grew, and DNA could be compared',
        'Using chemical analysis, <b>Carl Woese</b> found that some organisms thought to be bacteria were very different',
        '>he proposed the <b>three-domain system</b>',
        '><b>Archaea</b>: primitive bacteria, usually living in extreme environments (hot springs, salt lakes)',
        '><b>Bacteria</b>: true bacteria',
        '><b>Eukaryota</b>: protists, fungi, plants and animals',
        'The domains sit above kingdoms'] },

      { id: 'c-h', type: 'h', text: 'Evolutionary trees' },
      { id: 'c-fig', type: 'fig', geo: {
        w: 480, h: 300, view: [0, 14, 0, 8.6],
        items: [
          { t: 'seg', a: [1, 1], b: [1, 3], color: G, w: 2.4 },
          { t: 'seg', a: [1, 3], b: [6, 3], color: G, w: 2.4 }, { t: 'seg', a: [1, 3], b: [1, 7.6], color: G, w: 2.4 },
          { t: 'seg', a: [6, 3], b: [6, 5.4], color: G, w: 2.4 }, { t: 'seg', a: [6, 3], b: [11, 3], color: G, w: 2.4 }, { t: 'seg', a: [11, 3], b: [11, 7.6], color: G, w: 2.4 },
          { t: 'seg', a: [6, 5.4], b: [4, 5.4], color: G, w: 2.4 }, { t: 'seg', a: [6, 5.4], b: [8, 5.4], color: G, w: 2.4 }, { t: 'seg', a: [4, 5.4], b: [4, 7.6], color: G, w: 2.4 }, { t: 'seg', a: [8, 5.4], b: [8, 7.6], color: G, w: 2.4 },
          { t: 'text', at: [1, 8.1], text: 'A', color: B }, { t: 'text', at: [4, 8.1], text: 'B', color: B }, { t: 'text', at: [8, 8.1], text: 'C', color: B }, { t: 'text', at: [11, 8.1], text: 'D', color: B },
          { t: 'dot', at: [6, 5.4], r: 4, color: 'red' },
          { t: 'vec', a: [13, 1], b: [13, 7.6], color: M, label: 'time', pos: 'e' },
        ] },
        callouts: [
          { at: [6, 5.4], lines: ['A <b>common ancestor</b> of B and C', '>B and C are the most closely related: their branches split most recently'] },
          { at: [1, 5], lines: ['A split off earliest: the least closely related to the others'] },
        ],
        alt: 'An evolutionary tree. Species A branches off first from the base. The remaining line splits into D and a branch that later divides into B and C, which share the most recent common ancestor.' },
      { id: 'c-1', type: 'p', lines: ['<b>Evolutionary trees</b> show how scientists believe organisms are related',
        '>they use current classification data for living organisms, and fossil data for extinct ones',
        'Reading them: the closer the branching point (common ancestor) is to the tips, the more closely related the species'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Binomial system</b>: naming an organism by its genus and species',
        '<b>Three-domain system</b>: Carl Woese’s classification into Archaea, Bacteria and Eukaryota, based on chemical analysis',
        '<b>Evolutionary tree</b>: a diagram showing how organisms are believed to be related, through common ancestors'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Learn the seven Linnaean groups in order',
        'Why classification changed: better microscopes; biochemistry and DNA analysis',
        'Trees: find where two branches join; the more recent the join, the closer the relationship'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'List the seven groups in the Linnaean classification system, from largest to smallest.', scheme: 'B2 for kingdom, phylum, class, order, family, genus, species in order. B1 for all seven with one pair swapped.' },
      { id: 'q2', marks: 2, tex: 'The lion is <i>Panthera leo</i>. What does each part of this name tell you?', scheme: 'B1 for Panthera is the genus. B1 for leo is the species.' },
      { id: 'q3', marks: 2, tex: 'The tiger is <i>Panthera tigris</i> and the cheetah is <i>Acinonyx jubatus</i>. Which is more closely related to the lion? Explain.', scheme: 'B1 for the tiger. B1 for it is in the same genus (Panthera) as the lion.' },
      { id: 'q4', marks: 3, tex: 'Name the three domains proposed by Carl Woese and give an example of what is in each.', scheme: 'B1 for Archaea (primitive bacteria, often in extreme environments). B1 for Bacteria (true bacteria). B1 for Eukaryota (protists, fungi, plants, animals).' },
      { id: 'q5', marks: 2, tex: 'Explain why new classification systems have been developed since Linnaeus.', scheme: 'B1 for improvements in microscopes (revealing structures). B1 for understanding of biochemistry / DNA / chemical analysis showed new relationships.' },
      { id: 'q6', marks: 2, tex: 'In an evolutionary tree, species B and C share a branch point that is closer to the tips than any other. What does this show?', scheme: 'B1 for B and C share a recent common ancestor. B1 for they are the most closely related.' },
      { id: 'q7', marks: 1, tex: 'What evidence is used to build evolutionary trees for extinct organisms?', scheme: 'B1 for fossil data / the fossil record.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
