/* Lesson: Reversible reactions and equilibrium (AQA GCSE Chemistry 8462, 4.6.2.1 to 4.6.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var fwd = function (t) { return 3.5 + 4.5 * Math.exp(-t / 2); };
  var rev = function (t) { return 3.5 * (1 - Math.exp(-t / 2)); };
  var LESSON = {
    id: 'reversible-reactions',
    subject: 'chemistry',
    title: 'Reversible reactions and equilibrium',
    spec: ['4.6.2.1', '4.6.2.2', '4.6.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Rate depends on how often particles collide: more reactant particles → faster',
        'Exothermic reactions give out energy; endothermic reactions take it in',
        'Thermal decomposition: breaking a compound down by heating'] },

      { id: 'b-h', type: 'h', text: 'Reactions that go both ways' },
      { id: 'b-1', type: 'p', lines: ['In some reactions the products can react to make the reactants again',
        '>written with the symbol ⇌: A + B ⇌ C + D',
        'The direction can be changed by changing the conditions',
        '>ammonium chloride ⇌ ammonia + hydrogen chloride',
        '>>heating the white solid breaks it down; at the cool top of the tube the gases recombine into the solid'] },

      { id: 'c-h', type: 'h', text: 'Energy in reversible reactions' },
      { id: 'c-1', type: 'p', lines: ['If the forward reaction is endothermic, the reverse is exothermic',
        '>and the <b>same amount</b> of energy is transferred each way',
        'Hydrated copper sulfate ⇌ anhydrous copper sulfate + water',
        '>heating blue hydrated copper sulfate (endothermic) gives white anhydrous copper sulfate',
        '>adding water to the white powder turns it blue again and it gets hot (exothermic)',
        '>>this is a test for water'] },

      { id: 'd-h', type: 'h', text: 'Equilibrium' },
      { id: 'd-1', type: 'p', lines: ['In a <b>closed system</b> (nothing can get in or out), a reversible reaction reaches <b>equilibrium</b>',
        'Why',
        '>at the start, only reactants: the forward reaction is fast and the reverse has nothing to work on',
        '>as reactants are used up, the forward rate falls; as products build up, the reverse rate rises',
        '>>eventually the forward and reverse reactions happen at <b>exactly the same rate</b>',
        'At equilibrium',
        '>both reactions are still happening (a <b>dynamic</b> equilibrium)',
        '>the amounts of reactants and products <b>stay constant</b>, though usually not equal'] },
      { id: 'd-fig', type: 'fig', plot: {
        x: [0, 12], y: [0, 9], w: 460, h: 260, noTicks: true, xLabel: 'time', yLabel: 'rate',
        curves: [{ fn: fwd, color: G }, { fn: rev, color: B }],
        lines: [{ from: [8, 0], to: [8, 8.5], color: M, dash: true }],
        labels: [{ at: [1.1, 6.4], text: 'forward rate', color: G, pos: 'e' }, { at: [1.6, 1.2], text: 'reverse rate', color: B, pos: 'e' }, { at: [8.2, 5.0], text: 'equilibrium: rates equal', color: 'ink', pos: 'e' }] },
        alt: 'Rates against time. The forward rate starts high and falls; the reverse rate starts at zero and rises. They meet and stay level and equal: equilibrium.' },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Reversible reaction</b>: products can react to re-form the reactants',
        '<b>Equilibrium</b>: in a closed system, the forward and reverse reactions occur at the same rate, so amounts stay constant'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Equilibrium needs a closed system',
        'Say “rates are equal”, not “amounts are equal”',
        'Same energy each way: the reverse of an exothermic change is endothermic by the same amount'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What does the symbol ⇌ mean in an equation?', scheme: 'B1 the reaction is reversible.' },
      { id: 'q2', marks: 3, tex: 'Blue hydrated copper sulfate is heated, then water is added to the product. Describe what you see and the energy changes.', scheme: 'B1 blue turns white on heating. B1 heating step is endothermic; adding water turns it blue again. B1 adding water is exothermic / gets hot (same amount of energy).' },
      { id: 'q3', marks: 2, tex: 'The forward reaction of a reversible reaction transfers 92 kJ to the surroundings. What happens in the reverse reaction?', scheme: 'B1 it is endothermic. B1 it takes in 92 kJ (the same amount).' },
      { id: 'q4', marks: 2, tex: 'What is meant by equilibrium?', scheme: 'B1 forward and reverse reactions occur at the same rate. B1 in a closed system / amounts of reactants and products stay constant.' },
      { id: 'q5', marks: 3, tex: 'Explain why a reversible reaction in a closed system reaches equilibrium.', scheme: 'B1 forward rate falls as reactants are used up. B1 reverse rate rises as products form. B1 eventually the rates become equal.' },
      { id: 'q6', marks: 1, tex: 'Why must the system be closed to reach equilibrium?', scheme: 'B1 so no reactants or products can escape / be added.' },
      { id: 'q7', marks: 4, tex: 'Ammonium chloride is heated in a test tube. It disappears and a white solid forms near the cool top. NH₄Cl ⇌ NH₃ + HCl. Explain these observations, including the energy changes.', scheme: 'B1 heating decomposes ammonium chloride into ammonia and hydrogen chloride gases. B1 the forward reaction is endothermic / takes in energy. B1 at the cool top the gases react to re-form ammonium chloride, the white solid. B1 the reverse reaction is exothermic, transferring the same amount of energy.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
