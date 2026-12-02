/* Lesson: Group 0 and Group 1 (AQA GCSE Chemistry 8462, 4.1.2.4, 4.1.2.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'group-0-1',
    subject: 'chemistry',
    title: 'Group 0 and Group 1',
    spec: ['4.1.2.4', '4.1.2.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Reactions involve the <b>outer electrons</b>: atoms react to get a full outer shell',
        '>by losing, gaining or sharing electrons',
        'The outer electrons are attracted by the positive nucleus',
        '>the further they are from the nucleus, and the more inner shells in between (<b>shielding</b>), the weaker that attraction',
        'An <b>ion</b> is an atom that has lost or gained electrons, so it has a charge'] },

      { id: 'b-h', type: 'h', text: 'Group 0: the noble gases' },
      { id: 'b-1', type: 'p', lines: ['Helium, neon, argon, krypton, xenon, radon',
        'They are <b>unreactive</b> and do not easily form molecules',
        '>because their atoms have <b>stable arrangements of electrons</b>: a full outer shell (8 electrons, or 2 for helium)',
        '>>they have no tendency to lose, gain or share electrons',
        'So they exist as single atoms (monatomic)',
        'Boiling points <b>increase going down the group</b>',
        '>atoms get bigger and heavier, so the forces between atoms get stronger and more energy is needed to separate them',
        'Uses follow from being unreactive: argon in light bulbs (the filament does not burn), helium in balloons (also low density)'] },

      { id: 'c-h', type: 'h', text: 'Group 1: the alkali metals' },
      { id: 'c-1', type: 'p', lines: ['Lithium, sodium, potassium, rubidium, caesium',
        'All have <b>one electron in the outer shell</b>',
        '>they react by losing it to form a <b>+1 ion</b>: Na → Na⁺ + e⁻',
        'Physical properties: soft (cut with a knife), shiny when freshly cut but quickly tarnish in air, low density (Li, Na, K float on water), low melting points for metals',
        '>stored under oil, to keep air and water away'] },
      { id: 'c-2', type: 'p', lines: ['<b>With water</b>: metal + water → metal hydroxide + hydrogen',
        '>2Na + 2H₂O → 2NaOH + H₂',
        '>the hydroxide dissolves to make an <b>alkaline</b> solution (hence “alkali metals”)',
        '>observations for sodium: floats, fizzes, melts into a ball, moves around, gets smaller and disappears',
        '>potassium: all that, faster, and the hydrogen ignites with a lilac flame',
        '<b>With oxygen</b>: metal oxide, 4Na + O₂ → 2Na₂O (the tarnish)',
        '<b>With chlorine</b>: metal chloride, a white solid, 2Na + Cl₂ → 2NaCl'] },

      { id: 'd-h', type: 'h', text: 'Why reactivity increases down Group 1' },
      { id: 'd-1', type: 'p', lines: ['Going down the group the atoms have <b>more shells</b>',
        '>so the outer electron is <b>further from the nucleus</b>, and more inner shells shield it',
        '>>so the attraction between the nucleus and the outer electron is <b>weaker</b>',
        '>>>so the outer electron is <b>lost more easily</b>',
        'Losing that electron is what happens when they react, so reactivity increases: lithium < sodium < potassium',
        'Note: the number of protons also increases, but the extra distance and shielding win'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Noble gases are unreactive because they have a full outer shell (a stable arrangement of electrons)',
        'Group 1 reactivity increases down the group because the outer electron is further from the nucleus, so less strongly attracted and more easily lost'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Reactivity explanations need the full chain: more shells → further away (shielding) → weaker attraction → electron lost more easily',
        'Say “outer electron”, and “attraction to the nucleus”, not “the atom is bigger so it reacts more”',
        'Observations: what you would see (fizzing, floating, melting into a ball), not “hydrogen is made”',
        'Predicting: rubidium will react even more violently than potassium; its hydroxide is still alkaline'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain why the noble gases are unreactive.', scheme: 'B1 they have a full outer shell (of electrons) / stable arrangement of electrons. B1 so they do not (easily) lose, gain or share electrons.' },
      { id: 'q2', marks: 2, tex: 'Describe and explain the trend in boiling points in Group 0.', scheme: 'B1 boiling points increase down the group. B1 atoms are larger / heavier, so the forces between atoms are stronger (more energy needed).' },
      { id: 'q3', marks: 2, tex: 'Write a balanced symbol equation for potassium reacting with water.', scheme: 'B1 correct formulae KOH and H₂ (with K and H₂O). B1 balanced: 2K + 2H₂O → 2KOH + H₂.' },
      { id: 'q4', marks: 3, tex: 'Give three observations when a small piece of sodium is added to water.', scheme: 'B1 each, any three: floats; fizzes / bubbles; melts into a ball; moves around the surface; gets smaller / disappears. Do not accept "hydrogen is produced".' },
      { id: 'q5', marks: 4, tex: 'Explain why potassium is more reactive than sodium.', scheme: 'B1 potassium has more (electron) shells / its outer electron is further from the nucleus. B1 more shielding (by inner electrons). B1 so weaker attraction between the nucleus and the outer electron. B1 so the outer electron is lost more easily.' },
      { id: 'q6', marks: 2, tex: 'Predict the reaction of caesium with water, and the pH of the solution formed.', scheme: 'B1 very violent / explosive reaction, faster than potassium. B1 alkaline solution, pH above 7 (e.g. 13–14).' },
      { id: 'q7', marks: 1, tex: 'Why are Group 1 metals stored under oil?', scheme: 'B1 to stop them reacting with oxygen (air) or water (vapour).' },
      { id: 'q8', marks: 6, tex: 'A teacher adds small pieces of lithium, sodium and potassium to water. Describe what is seen and explain the trend in reactivity.', scheme: 'Levels marking. Indicative content: all float, move and fizz giving hydrogen; lithium fizzes steadily; sodium melts into a ball and moves quickly; potassium ignites with a lilac flame; the solution becomes alkaline; reactivity increases down the group; each has one outer electron, which is lost; down the group there are more shells, so the outer electron is further from the nucleus and more shielded; weaker attraction, so it is lost more easily. Level 3 (5–6): observations for each metal and a full explanation of the trend in terms of distance, shielding and loss of the electron. Level 2 (3–4): some correct observations and the trend with part of the explanation. Level 1 (1–2): simple observations or a statement of the trend.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
