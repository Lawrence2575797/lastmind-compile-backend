/* Lesson: Protons, neutrons, electrons and isotopes (AQA GCSE Chemistry 8462, 4.1.1.4 to 4.1.1.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'subatomic-particles',
    subject: 'chemistry',
    title: 'Protons, neutrons, electrons and isotopes',
    spec: ['4.1.1.4', '4.1.1.5', '4.1.1.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['An atom has a tiny central <b>nucleus</b>, with electrons around it in shells',
        'Standard form for very small numbers: $1 \\times 10^{-10}$ means 0.000 000 000 1',
        '>each step down in the power makes the number 10 times smaller',
        '1 nanometre (nm) = $1 \\times 10^{-9}$ m'] },

      { id: 'b-h', type: 'h', text: 'The three particles' },
      { id: 'b-tab', type: 'p', lines: ['<b>Proton</b>: in the nucleus; relative charge <b>+1</b>; relative mass <b>1</b>',
        '<b>Neutron</b>: in the nucleus; relative charge <b>0</b>; relative mass <b>1</b>',
        '<b>Electron</b>: in shells around the nucleus; relative charge <b>−1</b>; relative mass <b>very small</b> (about 1/2000)',
        'An atom has the same number of protons and electrons',
        '>+1 for each proton and −1 for each electron cancel, so an atom has <b>no overall charge</b>',
        'Almost all the mass is in the nucleus, because electrons are so light'] },

      { id: 'c-h', type: 'h', text: 'Atomic number and mass number' },
      { id: 'c-fig', type: 'fig', geo: {
        w: 420, h: 200, view: [0, 10, 0, 5],
        items: [
          { t: 'text', at: [5, 2.4], text: 'Na', color: 'ink', big: true },
          { t: 'text', at: [3.9, 3.4], text: '23', color: G },
          { t: 'text', at: [3.9, 1.4], text: '11', color: B },
        ] },
        callouts: [
          { at: [3.9, 3.4], lines: ['<b>Mass number</b>: protons + neutrons'] },
          { at: [3.9, 1.4], lines: ['<b>Atomic number</b>: the number of protons'] },
        ],
        alt: 'The symbol Na with the mass number 23 written at the top left and the atomic number 11 at the bottom left.' },
      { id: 'c-1', type: 'p', lines: ['The <b>atomic number</b> is the number of protons',
        '>every atom of an element has the same number of protons: this number <b>is</b> what makes it that element',
        '>>11 protons is always sodium; 12 is always magnesium',
        'The <b>mass number</b> is the total number of protons and neutrons',
        'So for an atom',
        '>protons = atomic number',
        '>electrons = atomic number (the charges balance)',
        '>neutrons = mass number − atomic number'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Sodium: mass number 23, atomic number 11', lines: ['protons = 11',
        'electrons = 11',
        'neutrons = 23 − 11 = 12'] },

      { id: 'd-h', type: 'h', text: 'Isotopes' },
      { id: 'd-1', type: 'p', lines: ['<b>Isotopes</b> are atoms of the same element with different numbers of neutrons',
        '>same atomic number, different mass number',
        '>chlorine-35 (17 protons, 18 neutrons) and chlorine-37 (17 protons, 20 neutrons)',
        'Isotopes have the same chemical reactions',
        '>because reactions depend on electrons, and isotopes have the same number of electrons'] },

      { id: 'e-h', type: 'h', text: 'Relative atomic mass' },
      { id: 'e-1', type: 'p', lines: ['Most elements are a mixture of isotopes',
        'The <b>relative atomic mass</b> ($A_r$) is an average of the mass numbers of its isotopes, taking into account how much of each there is (its <b>abundance</b>)',
        '>this is why $A_r$ is often not a whole number: chlorine is 35.5',
        '$$A_r = \\frac{(\\text{mass}_1 \\times \\text{abundance}_1) + (\\text{mass}_2 \\times \\text{abundance}_2)}{\\text{total abundance}}$$'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Chlorine: 75% chlorine-35, 25% chlorine-37', lines: ['$A_r = \\dfrac{(35 \\times 75) + (37 \\times 25)}{100}$',
        '$= \\dfrac{2625 + 925}{100} = \\dfrac{3550}{100} = 35.5$',
        'Check: the answer must lie between the two mass numbers, nearer the more abundant one'] },

      { id: 'f-h', type: 'h', text: 'How big is an atom?' },
      { id: 'f-1', type: 'p', lines: ['Atoms are very small: the radius of an atom is about <b>0.1 nm</b> ($1 \\times 10^{-10}$ m)',
        'The radius of the nucleus is less than <b>1/10 000</b> of the radius of the atom',
        '>about $1 \\times 10^{-14}$ m',
        '>if an atom were the size of a football stadium, its nucleus would be a pea on the centre spot'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Atomic number</b>: the number of protons in the nucleus of an atom',
        '<b>Mass number</b>: the total number of protons and neutrons in an atom',
        '<b>Isotopes</b>: atoms of the same element with different numbers of neutrons',
        '<b>Relative atomic mass</b>: the average mass of the atoms of an element, taking into account the abundance of each isotope, relative to carbon-12'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Explain why isotopes react the same way”: same number of electrons (in the outer shell); reactions involve electrons',
        'Relative atomic mass: show the full calculation and give the answer to the number of decimal places asked',
        'Relative charges and masses: learn the table exactly; electron mass is “very small”, not 0'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Give the relative charge of a proton, a neutron and an electron.', scheme: 'B1 proton +1. B1 neutron 0. B1 electron −1.' },
      { id: 'q2', marks: 3, tex: 'An atom of potassium has atomic number 19 and mass number 39. How many protons, neutrons and electrons does it have?', scheme: 'B1 19 protons. B1 20 neutrons. B1 19 electrons.' },
      { id: 'q3', marks: 1, tex: 'Explain why an atom has no overall charge.', scheme: 'B1 it has equal numbers of protons and electrons (whose charges cancel).' },
      { id: 'q4', marks: 2, tex: 'Carbon-12 and carbon-14 are isotopes. Explain what this means, in terms of particles.', scheme: 'B1 same number of protons (6) / same element. B1 different numbers of neutrons (6 and 8).' },
      { id: 'q5', marks: 2, tex: 'Explain why carbon-12 and carbon-14 have the same chemical properties.', scheme: 'B1 they have the same number of electrons / same electronic structure / same outer electrons. B1 chemical reactions involve electrons.' },
      { id: 'q6', marks: 3, tex: 'Copper is 69% copper-63 and 31% copper-65. Calculate its relative atomic mass to one decimal place.', scheme: 'M1 (63 × 69) + (65 × 31). M1 ÷ 100 (4347 + 2015 = 6362; 6362 ÷ 100). A1 63.6.' },
      { id: 'q7', marks: 3, tex: 'Boron has two isotopes: boron-10 and boron-11. Its relative atomic mass is 10.8. Calculate the percentage of boron-11.', scheme: 'M1 let x = % boron-11: (11x + 10(100 − x)) ÷ 100 = 10.8. M1 x + 1000 = 1080. A1 80%.' },
      { id: 'q8', marks: 2, tex: 'The radius of an atom is $1 \\times 10^{-10}$ m. Estimate the largest radius its nucleus could have.', scheme: 'M1 divide by 10 000 (1 × 10⁴). A1 1 × 10⁻¹⁴ m.' },
      { id: 'q9', marks: 4, tex: 'An ion of sulfur is written $^{34}_{16}\\text{S}^{2-}$. Give the number of protons, neutrons and electrons in the ion, and explain why another sulfur atom with mass number 32 is an isotope of it.', scheme: 'B1 16 protons. B1 18 neutrons. B1 18 electrons (16 + 2). B1 same number of protons but a different number of neutrons (16 not 18).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
