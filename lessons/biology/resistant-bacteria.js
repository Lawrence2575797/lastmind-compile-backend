/* Lesson: Antibiotic-resistant bacteria (AQA GCSE Biology 8461, 4.6.3.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'resistant-bacteria',
    subject: 'biology',
    title: 'Antibiotic-resistant bacteria',
    spec: ['4.6.3.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Antibiotics kill bacteria inside the body',
        'Bacteria reproduce by binary fission, as often as every 20 minutes',
        '<b>Mutations</b> are random changes in DNA; <b>natural selection</b> makes alleles that help survival more common'] },

      { id: 'b-h', type: 'h', text: 'How resistance evolves' },
      { id: 'b-1', type: 'p', lines: ['Bacteria can evolve rapidly because they reproduce at a fast rate',
        '>1 <b>mutations</b> of bacterial pathogens produce new <b>strains</b>',
        '>2 some strains might be <b>resistant</b> to antibiotics, and so are not killed',
        '>3 they <b>survive and reproduce</b>, so the population of the resistant strain rises',
        '>4 the resistant strain then <b>spreads</b>, because people are not immune to it and there is no effective treatment',
        'This is natural selection, and it can be watched happening: evidence for evolution'] },
      { id: 'b-fig', type: 'fig', plot: {
        x: [0, 10], y: [0, 10], w: 500, h: 280, noTicks: true, xLabel: 'time', yLabel: 'number of bacteria',
        curves: [
          { fn: function (t) { return t < 3 ? 2 + 2.3 * t : Math.max(0, 8.9 * Math.exp(-(t - 3) * 1.1)); }, color: B },
          { fn: function (t) { return t < 3 ? 0.2 + 0.1 * t : Math.min(9, 0.5 * Math.exp((t - 3) * 0.7)); }, color: 'red' },
        ],
        lines: [{ from: [3, 0], to: [3, 9.6], color: M, dash: true }],
        labels: [{ at: [3, 9.6], text: 'antibiotic given', color: M, pos: 'e' }, { at: [1.6, 6.4], text: 'non-resistant', color: B, pos: 'w' }, { at: [8.6, 8.6], text: 'resistant strain', color: 'red', pos: 'w' }] },
        callouts: [
          { at: [5, 1.0], lines: ['The antibiotic kills the non-resistant bacteria'] },
          { at: [7.6, 5.0], lines: ['The resistant bacteria survive, reproduce, and now have no competition'] },
        ],
        alt: 'Numbers of two strains of bacteria over time. After the antibiotic is given, the non-resistant strain falls to zero while the resistant strain, at first rare, rises rapidly.' },
      { id: 'b-2', type: 'p', lines: ['<b>MRSA</b> is a bacterium resistant to antibiotics, a serious problem in hospitals'] },

      { id: 'c-h', type: 'h', text: 'Slowing it down' },
      { id: 'c-1', type: 'p', lines: ['To reduce the rate of development of antibiotic-resistant strains',
        '>doctors should not prescribe antibiotics inappropriately, such as for non-serious or viral infections',
        '>>(antibiotics do not kill viruses, and every use gives resistant bacteria a chance to win)',
        '>patients should complete their course of antibiotics, so all bacteria are killed and none survive to mutate and form resistant strains',
        '>the agricultural use of antibiotics should be restricted (they are used to prevent disease in farm animals)',
        'Hospitals also reduce the spread with hygiene: hand washing, isolating infected patients',
        'The development of new antibiotics is costly and slow',
        '>it is unlikely to keep up with the emergence of new resistant strains'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Antibiotic resistance</b>: when bacteria are not killed by an antibiotic',
        '<b>Strain</b>: a genetic variant of a bacterium (or other microorganism)'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['The order: mutation → resistant strain → antibiotic kills the rest → resistant ones survive and reproduce → population of the resistant strain rises → spreads',
        'Bacteria do not “become resistant” because of the antibiotic: the mutation happens by chance first; the antibiotic selects it',
        'Three ways to reduce resistance: appropriate prescribing, finishing the course, restricting farm use'] },
    ],
    questions: [
      { id: 'q1', marks: 5, tex: 'Explain how a population of bacteria can become resistant to an antibiotic.', scheme: 'B1 for a mutation (in a bacterium). B1 for produces a strain resistant to the antibiotic. B1 for the antibiotic kills the non-resistant bacteria. B1 for resistant bacteria survive and reproduce. B1 for so the population of the resistant strain increases / spreads.' },
      { id: 'q2', marks: 3, tex: 'Describe three ways to reduce the development of antibiotic-resistant bacteria.', scheme: 'B1 for doctors should not prescribe antibiotics for non-serious or viral infections. B1 for patients should complete the course. B1 for restrict agricultural use of antibiotics.' },
      { id: 'q3', marks: 2, tex: 'Explain why patients should finish their course of antibiotics even if they feel better.', scheme: 'B1 for so all the bacteria are killed. B1 for so none survive to mutate / form resistant strains.' },
      { id: 'q4', marks: 2, tex: 'Why can bacteria evolve much faster than animals?', scheme: 'B1 for they reproduce very quickly / short generation time. B1 for so mutations and natural selection occur over many generations in a short time.' },
      { id: 'q5', marks: 2, tex: 'Explain why a resistant strain spreads quickly once it appears.', scheme: 'B1 for people are not immune to the new strain. B1 for there is no effective treatment (antibiotic does not kill it).' },
      { id: 'q6', marks: 1, tex: 'Name an antibiotic-resistant bacterium.', scheme: 'B1 for MRSA.' },
      { id: 'q7', marks: 2, tex: 'Why is the development of new antibiotics unlikely to solve the problem of resistance?', scheme: 'B1 for developing new antibiotics is costly and slow. B1 for unlikely to keep up with new resistant strains emerging.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
