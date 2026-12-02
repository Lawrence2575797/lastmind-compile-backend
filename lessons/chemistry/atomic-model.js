/* Lesson: How the model of the atom developed (AQA GCSE Chemistry 8462, 4.1.1.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'atomic-model',
    subject: 'chemistry',
    title: 'How the model of the atom developed',
    spec: ['4.1.1.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A <b>scientific model</b> is a simplified picture that explains the evidence we have',
        '>when new evidence does not fit, the model is changed or replaced',
        'Opposite charges attract; like charges repel',
        '>a positive charge pushes away another positive charge',
        'Alpha particles are tiny, fast, <b>positively charged</b> particles given out by some radioactive substances'] },

      { id: 'b-h', type: 'h', text: '1. Tiny solid spheres (early 1800s)' },
      { id: 'b-1', type: 'p', lines: ['Atoms were thought of as tiny solid spheres that could not be divided',
        '>each element had its own kind of sphere',
        'This explained why elements combine in fixed proportions, but said nothing about what was inside an atom'] },

      { id: 'c-h', type: 'h', text: '2. The plum pudding model (1897)' },
      { id: 'c-1', type: 'p', lines: ['New evidence: the <b>electron</b> was discovered, a tiny negative particle that comes from inside atoms',
        '>so atoms <b>can</b> be divided: the solid sphere model had to change',
        'Atoms have no overall charge, so there must be positive charge too',
        'The <b>plum pudding model</b>: the atom is a ball of positive charge with negative electrons embedded in it',
        '>the mass and positive charge are spread through the whole atom'] },

      { id: 'd-h', type: 'h', text: '3. The nuclear model: alpha scattering (1909 to 1911)' },
      { id: 'd-1', type: 'p', lines: ['Alpha particles were fired at a very thin sheet of gold foil, and detectors showed where they went',
        '>if the plum pudding model were right, the spread-out positive charge is too weak to deflect them much: they should all pass almost straight through'] },
      { id: 'd-fig', type: 'fig', geo: {
        w: 520, h: 300, view: [0, 14, 0, 8],
        items: [
          { t: 'rect', x0: 6.6, y0: 0.4, x1: 7.4, y1: 7.6, fill: 'mutedSoft', color: M, w: 1.4 },
          { t: 'text', at: [7, 7.85], text: 'gold foil', color: M, small: true },
          { t: 'dot', at: [7, 5.6], color: R, r: 4 }, { t: 'dot', at: [7, 4.0], color: R, r: 4 }, { t: 'dot', at: [7, 2.4], color: R, r: 4 },
          { t: 'vec', a: [0.5, 7.0], b: [13.5, 7.0], color: B }, { t: 'vec', a: [0.5, 6.2], b: [13.5, 6.2], color: B },
          { t: 'vec', a: [0.5, 4.8], b: [13.5, 4.8], color: B }, { t: 'vec', a: [0.5, 3.2], b: [13.5, 3.2], color: B }, { t: 'vec', a: [0.5, 1.2], b: [13.5, 1.2], color: B },
          { t: 'poly', pts: [[0.5, 5.4], [6.6, 5.4], [12.8, 3.6]], open: true, color: G, w: 2.4 },
          { t: 'vec', a: [12.2, 3.78], b: [12.8, 3.6], color: G },
          { t: 'poly', pts: [[0.5, 4.0], [6.5, 4.0], [1.0, 2.6]], open: true, color: R, w: 2.4 },
          { t: 'vec', a: [1.6, 2.75], b: [1.0, 2.6], color: R },
          { t: 'text', at: [2.4, 7.5], text: 'alpha particles', color: B, small: true },
        ] },
        callouts: [
          { at: [11, 1.2], lines: ['<b>Most</b> passed straight through', '>so most of the atom is <b>empty space</b>'] },
          { at: [12.8, 3.6], lines: ['<b>Some</b> were deflected', '>so the positive charge is concentrated in one small place'] },
          { at: [1.0, 2.6], lines: ['<b>A very few</b> bounced back', '>so most of the mass is in a tiny, dense, positive <b>nucleus</b>'] },
        ],
        alt: 'Alpha particles fired from the left at gold foil containing tiny positive nuclei. Most go straight through, one passing near a nucleus is deflected, and one that heads straight for a nucleus bounces back.' },
      { id: 'd-2', type: 'p', lines: ['The results did not fit the plum pudding model, so it was replaced by the <b>nuclear model</b>',
        '>a tiny, positively charged <b>nucleus</b> at the centre holds almost all the mass',
        '>electrons are outside the nucleus, and most of the atom is empty space',
        'Why the bounce-back proves it: only a very concentrated positive charge can repel a fast alpha particle hard enough to turn it round'] },

      { id: 'e-h', type: 'h', text: '4. Electrons in shells: Bohr (1913)' },
      { id: 'e-1', type: 'p', lines: ['Niels Bohr adapted the nuclear model: electrons orbit the nucleus at <b>specific distances</b> (energy levels, or shells)',
        '>his theoretical calculations agreed with experimental observations, which is why the model was accepted',
        'This is the model used for electronic structure (2, 8, 8…)'] },

      { id: 'f-h', type: 'h', text: '5. Protons and neutrons' },
      { id: 'f-1', type: 'p', lines: ['Later experiments showed the positive charge of the nucleus is split into smaller particles, each with the same positive charge: <b>protons</b>',
        'About 20 years after the nucleus was accepted, <b>James Chadwick</b> showed that the nucleus also contains <b>neutrons</b>, which have no charge',
        '>this explained why atoms are heavier than their protons alone could account for'] },

      { id: 'g-h', type: 'h', text: 'Comparing the plum pudding and nuclear models' },
      { id: 'g-1', type: 'p', lines: ['Plum pudding: positive charge and mass <b>spread out</b> through the atom; no nucleus; electrons embedded throughout',
        'Nuclear: positive charge and mass <b>concentrated</b> in a tiny nucleus; electrons outside it; mostly empty space',
        'Both: the atom contains negative electrons and has no overall charge'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Nucleus</b>: the tiny, positively charged centre of an atom, containing almost all its mass',
        'The radius of the nucleus is less than 1/10 000 of the radius of the atom'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['For alpha scattering, link each observation to its conclusion: most through → empty space; some deflected → positive charge concentrated; a few back → mass and charge in a tiny nucleus',
        'Models change because of <b>new evidence</b>: say what the evidence was',
        'Comparison questions: give the same feature for both models (where the mass is, where the charge is)'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which particle’s discovery led to the plum pudding model?', scheme: 'B1 the electron.' },
      { id: 'q2', marks: 3, tex: 'Describe the plum pudding model of the atom.', scheme: 'B1 a ball / sphere of positive charge. B1 with (negative) electrons embedded / scattered in it. B1 mass (and charge) spread throughout the atom / no nucleus.' },
      { id: 'q3', marks: 6, tex: 'Describe the alpha scattering experiment and explain how its results led to the nuclear model of the atom.', scheme: 'Levels marked. Level 3 (5–6): experiment described and each of the three observations linked to its conclusion. Level 2 (3–4): experiment described with at least two observations and conclusions, or all observations with weak links. Level 1 (1–2): some relevant points. Indicative: positive alpha particles fired at thin gold foil; most passed straight through so the atom is mostly empty space; some were deflected so the positive charge is concentrated; a very few bounced back so the mass is concentrated in a tiny nucleus; plum pudding model predicted all would pass straight through, so it was replaced by the nuclear model (positive nucleus with electrons around it).' },
      { id: 'q4', marks: 2, tex: 'Give two differences between the plum pudding model and the nuclear model.', scheme: 'B1 each, any two: nuclear model has a nucleus, plum pudding does not; mass concentrated (nucleus) v spread out; positive charge concentrated v spread out; nuclear model mostly empty space; electrons outside the nucleus v embedded in positive charge.' },
      { id: 'q5', marks: 2, tex: 'Why was Bohr’s model of electrons in shells accepted by other scientists?', scheme: 'B1 his (theoretical) calculations. B1 agreed with experimental observations / results.' },
      { id: 'q6', marks: 2, tex: 'Which scientist provided evidence for neutrons, and roughly how long after the nucleus was accepted?', scheme: 'B1 James Chadwick. B1 about 20 years later.' },
      { id: 'q7', marks: 2, tex: 'Explain why a few alpha particles bouncing back shows that the positive charge in an atom is concentrated in a very small volume.', scheme: 'B1 alpha particles are positive and are repelled by positive charge. B1 only a large positive charge concentrated in a small space (not spread out) could repel them strongly enough to turn them back.' },
      { id: 'q8', marks: 4, tex: 'Compare the nuclear model of the atom today with the plum pudding model.', scheme: 'B1 both contain negative electrons and positive charge, and are neutral overall. B1 plum pudding: positive charge spread through the whole atom; nuclear: positive charge concentrated in a tiny nucleus. B1 plum pudding: electrons embedded in the positive ball; nuclear: electrons in shells around the nucleus, with mostly empty space. B1 plum pudding has no protons or neutrons / no nucleus; the nuclear model has protons and neutrons in the nucleus.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
