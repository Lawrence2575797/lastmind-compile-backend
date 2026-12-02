/* Lesson: The structure of the atom (AQA GCSE Physics 8463, 4.4.1.1, 4.4.1.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'nuclear-atom',
    subject: 'physics',
    title: 'The structure of the atom',
    spec: ['4.4.1.1', '4.4.1.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Everything is made of atoms',
        'Opposite charges attract; like charges repel',
        'Standard form: $1 \\times 10^{-10}$ m means 0.000 000 000 1 m'] },

      { id: 'b-h', type: 'h', text: 'Inside the atom' },
      { id: 'b-fig', type: 'fig', geo: { w: 480, h: 244, view: [-1.4, 11.4, 0, 6], items: [{ t: 'circle', c: [5, 3], r: 2.6, fill: 'white', color: 'muted', w: 1.4 }, { t: 'circle', c: [5, 3], r: 1.5, fill: 'white', color: 'muted', w: 1.4 }, { t: 'circle', c: [4.8, 3.15], r: 0.24, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [5.2, 3.15], r: 0.24, fill: 'mutedSoft', color: 'muted' }, { t: 'circle', c: [4.8, 2.8], r: 0.24, fill: 'mutedSoft', color: 'muted' }, { t: 'circle', c: [5.2, 2.8], r: 0.24, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [5, 2.97], r: 0.24, fill: 'redSoft', color: 'red' }, { t: 'dot', at: [5, 4.5], color: 'navy', r: 6 }, { t: 'dot', at: [5, 1.5], color: 'navy', r: 6 }, { t: 'dot', at: [7.6, 3], color: 'navy', r: 6 }, { t: 'seg', a: [8.9, 4.9], b: [7.75, 3.2], color: 'muted', arrow: true, w: 1.4 }, { t: 'text', at: [8, 5.3], text: 'electron in an energy level', color: 'navy', pos: 'e', dx: -60, dy: -6 }, { t: 'seg', a: [1.5, 1], b: [4.5, 2.75], color: 'muted', arrow: true, w: 1.4 }, { t: 'text', at: [1, 0.6], text: 'nucleus: protons and neutrons', color: 'red' }] }, alt: 'An atom with a small central nucleus of protons and neutrons, and electrons on two circular energy levels around it.' },
      { id: 'b-1', type: 'p', lines: ['<b>Nucleus</b>: protons (+1) and neutrons (0), almost all the mass, positive charge',
        '<b>Electrons</b> (−1): around the nucleus at different distances, in <b>energy levels</b>',
        'Radius of an atom: about $1 \\times 10^{-10}$ m',
        'Radius of the nucleus: less than <b>1/10 000</b> of the atom’s radius, so about $1 \\times 10^{-14}$ m; mostly empty space',
        'Number of electrons = number of protons, so the atom has <b>no overall charge</b>'] },

      { id: 'c-h', type: 'h', text: 'Absorbing and emitting radiation' },
      { id: 'c-1', type: 'p', lines: ['Electrons can move between energy levels',
        '><b>absorb</b> electromagnetic radiation → move to a <b>higher</b> level, further from the nucleus',
        '><b>emit</b> electromagnetic radiation → move to a <b>lower</b> level, closer to the nucleus',
        'Lose an outer electron → a <b>positive ion</b> (ionisation)'] },
      { id: 'c-fig', type: 'fig', geo: { w: 520, h: 197, view: [0, 12, 0, 4], items: [{ t: 'seg', a: [0.8, 0.8], b: [4.8, 0.8], color: 'ink' }, { t: 'seg', a: [0.8, 2.6], b: [4.8, 2.6], color: 'ink' }, { t: 'seg', a: [2.8, 0.95], b: [2.8, 2.35], color: 'green', arrow: true, w: 2.4 }, { t: 'dot', at: [2.8, 2.6], color: 'navy', r: 7 }, { t: 'poly', pts: [[0.2, 1.7], [0.223, 1.747], [0.246, 1.79], [0.269, 1.827], [0.292, 1.856], [0.315, 1.874], [0.338, 1.88], [0.36, 1.874], [0.383, 1.856], [0.406, 1.827], [0.429, 1.79], [0.452, 1.747], [0.475, 1.7], [0.498, 1.653], [0.521, 1.61], [0.544, 1.573], [0.567, 1.544], [0.59, 1.526], [0.612, 1.52], [0.635, 1.526], [0.658, 1.544], [0.681, 1.573], [0.704, 1.61], [0.727, 1.653], [0.75, 1.7], [0.773, 1.747], [0.796, 1.79], [0.819, 1.827], [0.842, 1.856], [0.865, 1.874], [0.888, 1.88], [0.91, 1.874], [0.933, 1.856], [0.956, 1.827], [0.979, 1.79], [1.002, 1.747], [1.025, 1.7], [1.048, 1.653], [1.071, 1.61], [1.094, 1.573], [1.117, 1.544], [1.14, 1.526], [1.162, 1.52], [1.185, 1.526], [1.208, 1.544], [1.231, 1.573], [1.254, 1.61], [1.277, 1.653], [1.3, 1.7], [1.323, 1.747], [1.346, 1.79], [1.369, 1.827], [1.392, 1.856], [1.415, 1.874], [1.437, 1.88], [1.46, 1.874], [1.483, 1.856], [1.506, 1.827], [1.529, 1.79], [1.552, 1.747], [1.575, 1.7], [1.598, 1.653], [1.621, 1.61], [1.644, 1.573], [1.667, 1.544], [1.69, 1.526], [1.713, 1.52], [1.735, 1.526], [1.758, 1.544], [1.781, 1.573], [1.804, 1.61], [1.827, 1.653], [1.85, 1.7], [1.873, 1.747], [1.896, 1.79], [1.919, 1.827], [1.942, 1.856], [1.965, 1.874], [1.987, 1.88], [2.01, 1.874], [2.033, 1.856], [2.056, 1.827], [2.079, 1.79], [2.102, 1.747], [2.125, 1.7], [2.148, 1.653], [2.171, 1.61], [2.194, 1.573], [2.217, 1.544], [2.24, 1.526], [2.262, 1.52], [2.285, 1.526], [2.308, 1.544], [2.331, 1.573], [2.354, 1.61], [2.377, 1.653], [2.4, 1.7]], color: 'red', open: true, w: 2.4 }, { t: 'text', at: [1.3, 1.25], text: 'absorbed', color: 'red' }, { t: 'text', at: [2.8, 3.2], text: 'up a level', color: 'green' }, { t: 'seg', a: [7.2, 0.8], b: [11.2, 0.8], color: 'ink' }, { t: 'seg', a: [7.2, 2.6], b: [11.2, 2.6], color: 'ink' }, { t: 'seg', a: [9, 2.45], b: [9, 1.05], color: 'green', arrow: true, w: 2.4 }, { t: 'dot', at: [9, 0.8], color: 'navy', r: 7 }, { t: 'poly', pts: [[9.4, 1.7], [9.423, 1.747], [9.446, 1.79], [9.469, 1.827], [9.492, 1.856], [9.515, 1.874], [9.538, 1.88], [9.56, 1.874], [9.583, 1.856], [9.606, 1.827], [9.629, 1.79], [9.652, 1.747], [9.675, 1.7], [9.698, 1.653], [9.721, 1.61], [9.744, 1.573], [9.767, 1.544], [9.79, 1.526], [9.813, 1.52], [9.835, 1.526], [9.858, 1.544], [9.881, 1.573], [9.904, 1.61], [9.927, 1.653], [9.95, 1.7], [9.973, 1.747], [9.996, 1.79], [10.019, 1.827], [10.042, 1.856], [10.065, 1.874], [10.088, 1.88], [10.11, 1.874], [10.133, 1.856], [10.156, 1.827], [10.179, 1.79], [10.202, 1.747], [10.225, 1.7], [10.248, 1.653], [10.271, 1.61], [10.294, 1.573], [10.317, 1.544], [10.34, 1.526], [10.363, 1.52], [10.385, 1.526], [10.408, 1.544], [10.431, 1.573], [10.454, 1.61], [10.477, 1.653], [10.5, 1.7], [10.523, 1.747], [10.546, 1.79], [10.569, 1.827], [10.592, 1.856], [10.615, 1.874], [10.638, 1.88], [10.66, 1.874], [10.683, 1.856], [10.706, 1.827], [10.729, 1.79], [10.752, 1.747], [10.775, 1.7], [10.798, 1.653], [10.821, 1.61], [10.844, 1.573], [10.867, 1.544], [10.89, 1.526], [10.913, 1.52], [10.935, 1.526], [10.958, 1.544], [10.981, 1.573], [11.004, 1.61], [11.027, 1.653], [11.05, 1.7], [11.073, 1.747], [11.096, 1.79], [11.119, 1.827], [11.142, 1.856], [11.165, 1.874], [11.188, 1.88], [11.21, 1.874], [11.233, 1.856], [11.256, 1.827], [11.279, 1.79], [11.302, 1.747], [11.325, 1.7], [11.348, 1.653], [11.371, 1.61], [11.394, 1.573], [11.417, 1.544], [11.44, 1.526], [11.463, 1.52], [11.485, 1.526], [11.508, 1.544], [11.531, 1.573], [11.554, 1.61], [11.577, 1.653], [11.6, 1.7]], color: 'red', open: true, w: 2.4 }, { t: 'text', at: [10.7, 1.25], text: 'emitted', color: 'red' }, { t: 'text', at: [9, 3.2], text: 'down a level', color: 'green' }] }, alt: 'Two energy levels. Left, radiation is absorbed and the electron jumps up a level. Right, the electron falls a level and radiation is emitted.' },

      { id: 'd-h', type: 'h', text: 'Mass number, atomic number and isotopes' },
      { id: 'd-1', type: 'p', lines: ['<b>Atomic number</b>: the number of protons (it identifies the element)',
        '<b>Mass number</b>: protons + neutrons',
        'Neutrons = mass number − atomic number'] },
      { id: 'd-eq', type: 'eq', tex: '^{A}_{Z}\\text{X} \\qquad A = \\text{mass number}, \\; Z = \\text{atomic number}' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['$^{23}_{11}\\text{Na}$: 11 protons, 23 − 11 = <b>12 neutrons</b>, 11 electrons',
        '$\\text{Na}^+$ ion: 11 protons, 12 neutrons, <b>10 electrons</b>',
        '<b>Isotopes</b>: atoms of the same element with <b>different numbers of neutrons</b>',
        '>same atomic number, different mass number',
        '>e.g. carbon-12 and carbon-14'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Nucleus: protons and neutrons; radius less than 1/10 000 of the atom’s',
        'Electrons in energy levels; absorb → up, emit → down',
        '<b>Isotopes</b>: same protons, different neutrons'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Neutral because equal numbers of protons and electrons”',
        'Ions: lost electrons → positive',
        'Emission and absorption: say which way the electron moves and why'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is the approximate radius of an atom?', scheme: 'B1 1 × 10⁻¹⁰ m.' },
      { id: 'q2', marks: 3, tex: 'Name the two particles in the nucleus and give the charge of each, and the charge of the nucleus.', scheme: 'B1 protons, charge +1. B1 neutrons, charge 0. B1 nucleus is positive.' },
      { id: 'q3', marks: 2, tex: 'An atom has 19 protons and 20 neutrons. Give its atomic number and mass number.', scheme: 'B1 19. B1 39.' },
      { id: 'q4', marks: 2, tex: 'Explain why an atom has no overall charge.', scheme: 'B1 equal numbers of protons and electrons. B1 with equal and opposite charges.' },
      { id: 'q5', marks: 3, tex: 'Explain how an electron can move to a higher energy level and what happens when it falls back.', scheme: 'B1 it absorbs electromagnetic radiation. B1 moves further from the nucleus. B1 emits electromagnetic radiation when it falls to a lower level.' },
      { id: 'q6', marks: 3, tex: 'Atoms of chlorine can be $^{35}_{17}\\text{Cl}$ or $^{37}_{17}\\text{Cl}$. Compare the numbers of protons, neutrons and electrons in each and state the word that describes them.', scheme: 'B1 both 17 protons and 17 electrons. B1 18 and 20 neutrons. B1 isotopes.' },
      { id: 'q7', marks: 2, tex: 'How does an atom become a positive ion?', scheme: 'B1 it loses one or more electrons. B1 so it has more protons than electrons.' },
      { id: 'q8', marks: 4, tex: 'A nucleus has a radius of $6.0 \\times 10^{-15}$ m and its atom has a radius of $1.5 \\times 10^{-10}$ m. Calculate how many times bigger the atom is, and explain what this shows about the atom.', scheme: 'M1 1.5 × 10⁻¹⁰ ÷ 6.0 × 10⁻¹⁵. A1 25 000. B1 the nucleus is tiny compared with the atom. B1 so most of the atom is empty space.' },
      { id: 'q9', marks: 3, tex: 'An atom has 17 protons and a mass number of 37. State its numbers of neutrons and electrons, and compare it with an isotope of mass number 35.', scheme: 'B1 20 neutrons. B1 17 electrons. B1 the isotope has the same number of protons but 18 neutrons.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
