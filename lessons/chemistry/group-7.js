/* Lesson: Group 7, the halogens (AQA GCSE Chemistry 8462, 4.1.2.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'group-7',
    subject: 'chemistry',
    title: 'Group 7, the halogens',
    spec: ['4.1.2.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Atoms react to get a full outer shell',
        '>atoms with 7 outer electrons need to <b>gain one</b>',
        'An electron is attracted to an atom by its positive nucleus',
        '>the closer to the nucleus, and the less shielding, the stronger the attraction',
        'A <b>molecule</b> is two or more atoms joined by covalent bonds (shared pairs of electrons)',
        'Ending “-ide” for a halogen in a compound: chlorine → chlor<b>ide</b>'] },

      { id: 'b-h', type: 'h', text: 'The halogens' },
      { id: 'b-1', type: 'p', lines: ['Fluorine, chlorine, bromine, iodine, astatine',
        'All have <b>seven electrons in the outer shell</b>',
        'They are non-metals that exist as <b>diatomic molecules</b>: F₂, Cl₂, Br₂, I₂',
        '>two atoms share a pair of electrons, so each gets a full outer shell',
        'At room temperature',
        '>chlorine: a pale green gas, toxic',
        '>bromine: a red-brown liquid, gives off an orange vapour',
        '>iodine: a grey-black solid, gives a purple vapour when warmed',
        'Melting and boiling points <b>increase down the group</b>',
        '>molecules get bigger (higher relative molecular mass), so the forces between molecules are stronger'] },

      { id: 'c-h', type: 'h', text: 'Reactions' },
      { id: 'c-1', type: 'p', lines: ['With metals they gain an electron to form <b>−1 ions</b> (halide ions): Cl + e⁻ → Cl⁻',
        '>sodium + chlorine → sodium chloride (ionic)',
        'With non-metals they share electrons to form covalent molecules',
        '>hydrogen + chlorine → hydrogen chloride, HCl, which dissolves in water to make hydrochloric acid'] },

      { id: 'd-h', type: 'h', text: 'Why reactivity decreases down Group 7' },
      { id: 'd-1', type: 'p', lines: ['When a halogen reacts it <b>gains</b> an electron into its outer shell',
        'Going down the group the atoms have more shells',
        '>so the outer shell is <b>further from the nucleus</b>, with more shielding',
        '>>so the attraction between the nucleus and an incoming electron is <b>weaker</b>',
        '>>>so an electron is <b>gained less easily</b>',
        'Reactivity: fluorine > chlorine > bromine > iodine',
        'Compare Group 1: there, being further from the nucleus makes it easier to <b>lose</b> an electron, so reactivity goes up'] },

      { id: 'e-h', type: 'h', text: 'Displacement reactions' },
      { id: 'e-1', type: 'p', lines: ['A more reactive halogen <b>displaces</b> a less reactive halogen from a solution of its salt',
        '>chlorine + potassium bromide → potassium chloride + bromine',
        '>Cl₂ + 2KBr → 2KCl + Br₂',
        '>the colourless solution turns <b>orange</b> as bromine forms',
        'Chlorine displaces bromide and iodide; bromine displaces iodide only; iodine displaces neither',
        '>with iodide the solution turns <b>brown</b> as iodine forms',
        'Why: chlorine attracts electrons more strongly, so it takes the electron from the bromide ion',
        '>Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂'] },
      { id: 'e-2', type: 'p', lines: ['Results grid, colourless potassium halide solutions',
        '>add chlorine water: to KBr → orange; to KI → brown',
        '>add bromine water: to KCl → no reaction; to KI → brown',
        '>add iodine solution: to KCl and KBr → no reaction',
        'Safety: chlorine and bromine are toxic and corrosive: small amounts, in a fume cupboard, eye protection'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Halogens have 7 outer electrons, exist as diatomic molecules, and form −1 ions',
        'Reactivity decreases down the group because the outer shell is further from the nucleus, so an electron is less strongly attracted and gained less easily',
        'A more reactive halogen displaces a less reactive one from solutions of its salts'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Say “gains an electron” for Group 7, “loses an electron” for Group 1',
        'Use the names carefully: chlorine (element, Cl₂) v chloride (ion, Cl⁻)',
        'Predict astatine: dark solid, even less reactive than iodine, will not displace iodide'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Why do halogens all have similar reactions?', scheme: 'B1 they all have seven electrons in their outer shell.' },
      { id: 'q2', marks: 2, tex: 'Describe the trend in melting point in Group 7 and explain it.', scheme: 'B1 increases down the group. B1 bigger molecules / higher relative molecular mass, so stronger forces between molecules (intermolecular forces).' },
      { id: 'q3', marks: 4, tex: 'Explain why fluorine is more reactive than chlorine.', scheme: 'B1 fluorine has fewer shells / its outer shell is closer to the nucleus. B1 less shielding. B1 stronger attraction between the nucleus and an electron being gained. B1 so it gains an electron more easily.' },
      { id: 'q4', marks: 3, tex: 'Chlorine water is added to potassium iodide solution. Give the observation, the word equation and the reason it happens.', scheme: 'B1 solution turns brown. B1 chlorine + potassium iodide → potassium chloride + iodine. B1 chlorine is more reactive than iodine (so displaces it).' },
      { id: 'q5', marks: 2, tex: 'Write the balanced equation for bromine reacting with sodium iodide solution.', scheme: 'B1 correct formulae Br₂, NaI, NaBr, I₂. B1 balanced: Br₂ + 2NaI → 2NaBr + I₂.' },
      { id: 'q6', marks: 1, tex: 'Explain why there is no reaction when iodine solution is added to potassium bromide solution.', scheme: 'B1 iodine is less reactive than bromine, so cannot displace it.' },
      { id: 'q7', marks: 2, tex: 'Predict two properties of astatine.', scheme: 'B1 each, any two: solid at room temperature; dark / black colour; less reactive than iodine; higher melting point than iodine; forms At⁻ ions / diatomic At₂; will not displace other halogens.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
