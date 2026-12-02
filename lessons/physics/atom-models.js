/* Lesson: How ideas about the atom changed (AQA GCSE Physics 8463, 4.4.1.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'atom-models',
    subject: 'physics',
    title: 'How ideas about the atom changed',
    spec: ['4.4.1.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Atoms have a nucleus of protons and neutrons with electrons around it',
        'Positive charges repel positive charges',
        'Alpha particles: small, fast, positively charged (2 protons and 2 neutrons)',
        'A scientific model is an idea that explains the evidence; new evidence can change it'] },

      { id: 'b-h', type: 'h', text: 'The story' },
      { id: 'b-pr', type: 'box', kind: 'practical', ordered: true, title: 'How the model changed', lines: ['<b>Dalton</b>: atoms are tiny solid spheres that cannot be divided',
        '<b>J.J. Thomson</b> discovered the <b>electron</b> (1897): the <b>plum pudding model</b>, a ball of positive charge with electrons embedded in it',
        '<b>Rutherford, Geiger and Marsden</b>: alpha particle scattering (1909) led to the <b>nuclear model</b>: mass and positive charge in a tiny nucleus',
        '<b>Bohr</b>: electrons orbit at <b>specific distances</b> (energy levels); his calculations agreed with experiments',
        'Later: the positive charge is divided into whole numbers of smaller particles, <b>protons</b>',
        '<b>Chadwick</b> (1932, about 20 years later): evidence for the <b>neutron</b>'] },
      { id: 'b-fig', type: 'fig', geo: { w: 460, h: 231, view: [0, 10, 0, 4.6], items: [{ t: 'circle', c: [2.5, 2.3], r: 1.7, fill: 'redSoft', color: 'red' }, { t: 'dot', at: [1.8, 2.9], color: 'navy', r: 6 }, { t: 'dot', at: [3.2, 3], color: 'navy', r: 6 }, { t: 'dot', at: [2.5, 1.4], color: 'navy', r: 6 }, { t: 'dot', at: [1.5, 1.8], color: 'navy', r: 6 }, { t: 'dot', at: [3.4, 1.7], color: 'navy', r: 6 }, { t: 'dot', at: [2.5, 2.4], color: 'navy', r: 6 }, { t: 'text', at: [2.5, 0.3], text: 'plum pudding', color: 'ink' }, { t: 'circle', c: [7.5, 2.3], r: 1.7, fill: 'white', color: 'muted', w: 1.2 }, { t: 'circle', c: [7.5, 2.3], r: 0.22, fill: 'redSoft', color: 'red' }, { t: 'dot', at: [7.5, 4], color: 'navy', r: 6 }, { t: 'dot', at: [9.2, 2.3], color: 'navy', r: 6 }, { t: 'dot', at: [7.5, 0.6], color: 'navy', r: 6 }, { t: 'dot', at: [5.8, 2.3], color: 'navy', r: 6 }, { t: 'text', at: [7.5, 0.1], text: 'nuclear', color: 'ink' }] }, alt: 'Plum pudding model on the left: a ball of positive charge with electrons dotted through it. Nuclear model on the right: a small nucleus with electrons around it and empty space.' },

      { id: 'c-h', type: 'h', text: 'The alpha scattering experiment' },
      { id: 'c-1', type: 'p', lines: ['Alpha particles were fired at very thin <b>gold foil</b>; a detector counted where they went'] },
      { id: 'c-fig', type: 'fig', geo: { w: 540, h: 288, view: [0, 12, 0, 6], items: [{ t: 'circle', c: [7, 0.9], r: 0.28, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [7, 2.4], r: 0.28, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [7, 3.9], r: 0.28, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [7, 5.4], r: 0.28, fill: 'redSoft', color: 'red' }, { t: 'seg', a: [0.5, 3.15], b: [11.4, 3.15], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [0.5, 1.65], b: [11.4, 1.65], color: 'green', arrow: true, w: 2.4 }, { t: 'poly', pts: [[0.5, 4.35], [6.5, 4.35], [7.3, 4.55], [10.8, 5.85]], color: 'navy', open: true, w: 2 }, { t: 'seg', a: [10.4, 5.7], b: [10.9, 5.9], color: 'navy', arrow: true, w: 2.4 }, { t: 'poly', pts: [[0.5, 2.55], [6.2, 2.55], [6.5, 2.45], [6.3, 2.2], [2, 1.15]], color: 'red', open: true, w: 2 }, { t: 'seg', a: [2.4, 1.25], b: [1.9, 1.13], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [9.8, 3.5], text: 'most: straight through', color: 'green' }, { t: 'text', at: [9.5, 4.6], text: 'some: deflected', color: 'navy', pos: 'e', dx: -10 }, { t: 'text', at: [1.6, 0.7], text: 'a few: bounce back', color: 'red', pos: 'e', dx: -20 }, { t: 'text', at: [7, 0.3], text: 'gold nuclei', color: 'muted' }] }, alt: 'Alpha particles approaching a row of gold nuclei. Most pass straight through, some are deflected slightly, and one bounces back.' },
      { id: 'c-2', type: 'p', lines: ['Evidence → conclusion',
        '><b>most passed straight through</b> → most of the atom is <b>empty space</b>',
        '><b>some were deflected</b> → a concentration of <b>positive charge</b> repels them',
        '><b>a few came back</b> → <b>most of the mass</b> is in a <b>tiny</b>, positive nucleus',
        'The plum pudding model predicted all would go straight through (its charge is spread out)',
        '>the results did <b>not</b> fit, so the model was <b>replaced</b>'] },

      { id: 'd-h', type: 'h', text: 'Why models change' },
      { id: 'd-1', type: 'p', lines: ['A model is accepted if it explains all the evidence',
        'New evidence that does not fit means the model is changed or replaced',
        'Other scientists repeat the experiments and check the results'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Plum pudding: positive sphere with electrons in it',
        'Nuclear model: tiny positive nucleus with most of the mass, electrons far away',
        'Bohr: electrons at specific distances. Chadwick: neutrons'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Match each observation to its conclusion: “some deflected, so positive charge concentrated”',
        'Always say why the old model failed: it predicted something the experiment did not show'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which discovery led to the plum pudding model?', scheme: 'B1 the electron.' },
      { id: 'q2', marks: 2, tex: 'Describe the plum pudding model of the atom.', scheme: 'B1 a ball of positive charge. B1 with negative electrons embedded in it.' },
      { id: 'q3', marks: 3, tex: 'In the alpha scattering experiment, what do these results show: most pass through, some are deflected, a few bounce back?', scheme: 'B1 most of the atom is empty space. B1 there is a concentrated positive charge. B1 the mass is concentrated in a tiny nucleus.' },
      { id: 'q4', marks: 2, tex: 'Explain why the plum pudding model was replaced.', scheme: 'B1 it predicted that alpha particles would pass straight through with little deflection. B1 some were deflected through large angles / bounced back, so it did not fit the evidence.' },
      { id: 'q5', marks: 1, tex: 'Who provided evidence for the existence of neutrons?', scheme: 'B1 Chadwick.' },
      { id: 'q6', marks: 2, tex: 'What did Bohr add to the nuclear model?', scheme: 'B1 electrons orbit the nucleus at specific distances / in energy levels. B1 his theoretical calculations agreed with observations.' },
      { id: 'q7', marks: 2, tex: 'Why did it take about 20 years after the discovery of the nucleus for neutrons to be discovered?', scheme: 'B1 neutrons have no charge. B1 so they are harder to detect.' },
      { id: 'q8', marks: 4, tex: 'Compare the plum pudding model with the nuclear model.', scheme: 'B1 both have electrons and positive charge, neutral overall. B1 plum pudding: positive charge spread out; nuclear: concentrated in a nucleus. B1 plum pudding: no empty space; nuclear: mostly empty space. B1 nuclear: most of the mass in the nucleus; plum pudding: mass spread evenly.' },
      { id: 'q9', marks: 6, tex: 'Describe the alpha scattering experiment, and explain how the results led to the nuclear model replacing the plum pudding model.', scheme: 'Levels marking. Indicative content: alpha particles fired at thin gold foil in a vacuum; detector around it; plum pudding predicted that all would pass through with little deflection as charge is spread out; most passed straight through, so mostly empty space; some deflected, so there is a concentrated positive charge which repels alpha particles; a very few bounced back, so the nucleus is tiny with most of the mass; results did not fit the old model, so it was replaced; repeated and checked by others. Level 3 (5–6): experiment, observations and conclusions linked clearly with the failure of the old model. Level 2 (3–4): some observations linked to conclusions. Level 1 (1–2): simple statements.' },
      { id: 'q10', marks: 4, tex: 'Describe how Bohr and Chadwick each changed the nuclear model of the atom, and why scientists accepted the changes.', scheme: 'B1 Bohr: electrons orbit the nucleus at specific distances (energy levels). B1 his calculations agreed with experimental observations. B1 Chadwick: the nucleus contains neutrons, which have no charge. B1 accepted because experimental evidence supported them (neutrons explained mass not accounted for by protons).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
