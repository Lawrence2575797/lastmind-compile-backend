/* Lesson: Variation and natural selection (AQA GCSE Biology 8461, 4.6.2.1, 4.6.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'variation-evolution',
    subject: 'biology',
    title: 'Variation and natural selection',
    spec: ['4.6.2.1', '4.6.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Variation' },
      { id: 'a-1', type: 'p', lines: ['<b>Variation</b>: differences in the characteristics of individuals in a population',
        'It may be due to differences in',
        '>the genes they have inherited (<b>genetic</b> causes): e.g. eye colour, blood group',
        '>the conditions in which they have developed (<b>environmental</b> causes): e.g. a scar, a language spoken',
        '>a <b>combination</b> of genes and the environment: e.g. height, body mass',
        'So the phenotype develops from the genome interacting with the environment',
        'There is usually extensive <b>genetic</b> variation within a population of a species'] },
      { id: 'a-2', type: 'p', lines: ['All genetic variants arise from <b>mutations</b>',
        '>most have no effect on the phenotype; some influence it; very few determine it',
        'Mutations occur continuously',
        '>very rarely, a mutation leads to a new phenotype',
        '>if that phenotype suits an environmental change, it can lead to a relatively rapid change in the species'] },

      { id: 'b-h', type: 'h', text: 'Evolution by natural selection' },
      { id: 'b-1', type: 'p', lines: ['<b>Evolution</b> is a change in the inherited characteristics of a population over time, through a process of <b>natural selection</b>, which may result in the formation of a new species',
        'The theory: all of today’s species have evolved from simple life forms that first developed more than <b>three billion</b> years ago'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 240, view: [0, 18, 0, 7.4],
        items: [
          { t: 'circle', c: [1.0, 5.6], r: 0.4, fill: 'white', color: M }, { t: 'circle', c: [2.0, 5.0], r: 0.4, fill: 'navySoft', color: B }, { t: 'circle', c: [1.4, 4.2], r: 0.4, fill: 'white', color: M }, { t: 'circle', c: [2.6, 6.0], r: 0.4, fill: 'white', color: M }, { t: 'circle', c: [2.8, 4.2], r: 0.4, fill: 'white', color: M },
          { t: 'text', at: [1.9, 3.0], text: 'variation', color: M, small: true },
          { t: 'vec', a: [3.6, 5], b: [5.6, 5], color: M },
          { t: 'circle', c: [7.2, 5.6], r: 0.4, fill: 'white', color: 'red', dash: true }, { t: 'circle', c: [8.0, 5.0], r: 0.4, fill: 'navySoft', color: B }, { t: 'circle', c: [7.0, 4.4], r: 0.4, fill: 'white', color: 'red', dash: true },
          { t: 'text', at: [7.6, 3.0], text: 'selection', color: M, small: true },
          { t: 'vec', a: [9.0, 5], b: [11.0, 5], color: M },
          { t: 'circle', c: [12.4, 5.6], r: 0.4, fill: 'navySoft', color: B }, { t: 'circle', c: [13.4, 5.0], r: 0.4, fill: 'navySoft', color: B }, { t: 'circle', c: [12.8, 4.2], r: 0.4, fill: 'navySoft', color: B }, { t: 'circle', c: [14.0, 6.0], r: 0.4, fill: 'navySoft', color: B }, { t: 'circle', c: [14.2, 4.2], r: 0.4, fill: 'white', color: M },
          { t: 'text', at: [13.3, 3.0], text: 'next generations', color: M, small: true },
        ] },
        callouts: [
          { at: [2.0, 5.0], lines: ['A mutation gives one individual a useful variant'] },
          { at: [7.2, 5.6], lines: ['Those less well suited are more likely to die first'] },
          { at: [13.4, 5.0], lines: ['The survivors breed and pass on the allele: it becomes more common'] },
        ],
        alt: 'A population with variation, one individual having a useful variant. Those without it are more likely to die. The survivors breed, and over generations most of the population has the useful variant.' },
      { id: 'b-2', type: 'p', lines: ['The steps of natural selection',
        '>1 there is <b>variation</b> within a population, caused by mutations',
        '>2 some individuals have characteristics (phenotypes) that make them <b>better suited</b> to the environment',
        '>3 they are more likely to <b>survive</b> (and compete for food, mates, avoid predators) and <b>breed</b> successfully',
        '>4 they pass on the <b>alleles</b> for these characteristics to their offspring',
        '>5 over many generations, these alleles become <b>more common</b> in the population'] },
      { id: 'b-3', type: 'p', lines: ['A <b>new species</b> forms when two populations of one species become so different in phenotype that they can no longer interbreed to produce <b>fertile</b> offspring',
        '>e.g. they were separated, and natural selection acted differently in each environment'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Variation</b>: differences in the characteristics of individuals in a population',
        '<b>Mutation</b>: a change in the DNA (base sequence) of a gene',
        '<b>Evolution</b>: a change in the inherited characteristics of a population over time, through natural selection, which may result in the formation of a new species',
        '<b>Species</b>: a group of organisms that can interbreed to produce fertile offspring'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Natural selection answers: variation (mutation) → better suited → survive and breed → pass on <b>alleles</b> → more common over <b>generations</b>',
        'Never say an organism “adapts” or “mutates on purpose” to survive: the variation is already there, by chance',
        'Talk about the population changing, not individuals'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Variation can have genetic causes, environmental causes or both. Give an example of each.', scheme: 'B1 for genetic, e.g. eye colour / blood group. B1 for environmental, e.g. scar / language / tattoo. B1 for both, e.g. height / body mass / skin colour.' },
      { id: 'q2', marks: 2, tex: 'Where do all genetic variants come from, and what effect do most of them have?', scheme: 'B1 for mutations. B1 for most have no effect on the phenotype.' },
      { id: 'q3', marks: 2, tex: 'Define evolution.', scheme: 'B1 for a change in the inherited characteristics of a population over time. B1 for through natural selection (which may result in a new species).' },
      { id: 'q4', marks: 5, tex: 'Some rabbits have thicker fur than others. Explain how, over many generations, a population of rabbits in a cold climate could come to have thick fur.', scheme: 'B1 for variation in fur thickness (due to mutation). B1 for rabbits with thicker fur are better suited / more likely to survive the cold. B1 for they are more likely to breed. B1 for they pass on the alleles for thick fur to their offspring. B1 for over many generations the allele becomes more common in the population.' },
      { id: 'q5', marks: 2, tex: 'When are two populations said to have become different species?', scheme: 'B1 for they can no longer interbreed. B1 for to produce fertile offspring.' },
      { id: 'q6', marks: 2, tex: 'Explain why a mutation can sometimes lead to a rapid change in a species.', scheme: 'B1 for the mutation gives a new phenotype suited to an environmental change. B1 for individuals with it survive and reproduce more, so it spreads quickly through the population.' },
      { id: 'q7', marks: 1, tex: 'How long ago did the first simple life forms develop, according to the theory of evolution?', scheme: 'B1 for more than three billion years ago.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
