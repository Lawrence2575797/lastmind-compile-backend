/* Lesson: Cracking and alkenes (AQA GCSE Chemistry 8462, 4.7.1.4, 4.7.2.1, 4.7.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'cracking-alkenes',
    subject: 'chemistry',
    title: 'Cracking and alkenes',
    spec: ['4.7.1.4', '4.7.2.1', '4.7.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Alkanes: CₙH₂ₙ₊₂, all single C–C bonds (saturated)',
        'Short-chain hydrocarbons are more flammable and less viscous: better fuels',
        'A catalyst speeds up a reaction without being used up',
        'A double bond is two shared pairs of electrons (O=O)'] },

      { id: 'b-h', type: 'h', text: 'Why crack hydrocarbons' },
      { id: 'b-1', type: 'p', lines: ['Fractional distillation gives more long-chain hydrocarbons than are needed, and not enough short-chain ones like petrol',
        '<b>Cracking</b> breaks long-chain alkanes into <b>shorter, more useful</b> molecules',
        '>it is a <b>thermal decomposition</b> reaction',
        'The products are a shorter <b>alkane</b> and an <b>alkene</b>',
        '>C₁₀H₂₂ → C₈H₁₈ + C₂H₄',
        '>>the atoms must balance: 10 C and 22 H on each side',
        'The alkenes are used to make <b>polymers</b> and as starting materials for other chemicals'] },
      { id: 'b-2', type: 'p', lines: ['Two methods',
        '><b>catalytic cracking</b>: heat the hydrocarbons to vaporise them, pass the vapour over a hot catalyst',
        '><b>steam cracking</b>: mix the vapour with steam and heat to a very high temperature',
        'In the lab: heat paraffin soaked in mineral wool; pass the vapour over hot broken pottery (the catalyst); collect the gas over water',
        '>safety: remove the delivery tube from the water before stopping heating, or water is sucked back into the hot tube (suck-back)'] },

      { id: 'c-h', type: 'h', text: 'Alkenes' },
      { id: 'c-1', type: 'p', lines: ['Alkenes contain a <b>carbon–carbon double bond</b>, C=C',
        '>general formula <b>CₙH₂ₙ</b>: two fewer hydrogens than the alkane',
        '>ethene C₂H₄, propene C₃H₆, butene C₄H₈, pentene C₅H₁₀',
        'They are <b>unsaturated</b>: they have fewer hydrogen atoms than the alkane with the same number of carbons',
        'The C=C is the <b>functional group</b>: it is what reacts',
        'Alkenes are more reactive than alkanes'] },
      { id: 'c-2', type: 'p', lines: ['<b>Test for alkenes</b>: shake with <b>bromine water</b>',
        '>alkene: orange → <b>colourless</b>',
        '>alkane: stays orange'] },

      { id: 'd-h', type: 'h', text: 'Reactions of alkenes' },
      { id: 'd-1', type: 'p', lines: ['<b>Combustion</b>: they burn in air, but often with a smoky yellow flame because of <b>incomplete combustion</b>',
        '<b>Addition reactions</b>: the double bond opens and atoms add on to each carbon',
        '>with <b>hydrogen</b> (nickel catalyst, about 60 °C): alkene → alkane',
        '>>C₂H₄ + H₂ → C₂H₆',
        '>with <b>water</b> as steam (acid catalyst, high temperature): alkene → <b>alcohol</b>',
        '>>C₂H₄ + H₂O → C₂H₅OH (ethanol)',
        '>with <b>halogens</b>: the halogen adds across the double bond',
        '>>C₂H₄ + Br₂ → C₂H₄Br₂ (1,2-dibromoethane): this is why bromine water decolourises'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Cracking</b>: breaking long-chain hydrocarbons into shorter alkanes and alkenes (thermal decomposition)',
        '<b>Alkenes</b>: CₙH₂ₙ, contain C=C, unsaturated; bromine water orange → colourless'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Cracking equations: find the missing product by subtracting C and H',
        'Bromine water: say “orange to colourless”, never “clear”',
        'Why crack: supply of long chains exceeds demand; short chains and alkenes are in demand'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain why oil companies crack long-chain hydrocarbons.', scheme: 'B1 demand for short-chain hydrocarbons (e.g. petrol) is greater than supply / long chains are less useful. B1 cracking makes shorter alkanes (fuels) and alkenes (for polymers).' },
      { id: 'q2', marks: 1, tex: 'Complete: C₁₂H₂₆ → C₁₀H₂₂ + ___', scheme: 'B1 C₂H₄.' },
      { id: 'q3', marks: 1, tex: 'Complete: C₁₆H₃₄ → C₈H₁₈ + 2___', scheme: 'B1 C₄H₈.' },
      { id: 'q4', marks: 2, tex: 'Describe a test to show a gas is an alkene, with the result.', scheme: 'B1 shake / bubble through bromine water. B1 turns from orange to colourless.' },
      { id: 'q5', marks: 2, tex: 'What is meant by unsaturated? Give the general formula of alkenes.', scheme: 'B1 contains a carbon–carbon double bond / fewer hydrogens than the corresponding alkane. B1 CₙH₂ₙ.' },
      { id: 'q6', marks: 2, tex: 'Name the product when propene reacts with (a) hydrogen, (b) steam.', scheme: 'B1 propane. B1 propanol.' },
      { id: 'q7', marks: 2, tex: 'Give two conditions for catalytic cracking.', scheme: 'B1 high temperature / vaporised hydrocarbons. B1 (hot) catalyst.' },
      { id: 'q8', marks: 4, tex: 'Describe how long-chain alkanes are cracked, and explain why the products are useful.', scheme: 'B1 heat the alkanes to vaporise them. B1 pass the vapour over a hot catalyst, or mix with steam at a very high temperature. B1 shorter alkanes are made, which are useful as fuels. B1 alkenes are made, which are used to make polymers / other chemicals.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
