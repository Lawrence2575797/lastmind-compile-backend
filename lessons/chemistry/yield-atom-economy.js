/* Lesson: Percentage yield and atom economy (AQA GCSE Chemistry 8462, 4.3.3.1, 4.3.3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'yield-atom-economy',
    subject: 'chemistry',
    title: 'Percentage yield and atom economy',
    spec: ['4.3.3.1', '4.3.3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Relative formula mass $M_r$, and the balanced equation',
        'Reacting masses: the most product you can get from a given mass of reactant (Higher)',
        '>e.g. 6.0 g of magnesium can make at most 10 g of magnesium oxide',
        'A percentage: part ÷ whole × 100'] },

      { id: 'b-h', type: 'h', text: 'Percentage yield' },
      { id: 'b-1', type: 'p', lines: ['The <b>theoretical yield</b> is the maximum mass of product, worked out from the equation',
        'The <b>actual yield</b> is the mass you really collect',
        'In practice you almost never get it all'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{percentage yield} = \\dfrac{\\text{mass of product actually made}}{\\text{maximum theoretical mass}} \\times 100' },
      { id: 'b-2', type: 'p', lines: ['Why the yield is less than 100%',
        '>the reaction may be <b>reversible</b>, so it does not go to completion',
        '>some product is <b>lost</b> when it is separated from the mixture (left on filter paper, in the flask)',
        '>some reactants may take part in <b>unexpected side reactions</b> that make other products'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['6.0 g of magnesium burns; 7.5 g of magnesium oxide is collected',
        '>theoretical yield: 6.0 ÷ 24 = 0.25 mol Mg → 0.25 mol MgO → 0.25 × 40 = 10 g (Higher step)',
        '>percentage yield = 7.5 ÷ 10 × 100 = <b>75%</b>'] },

      { id: 'c-h', type: 'h', text: 'Atom economy' },
      { id: 'c-1', type: 'p', lines: ['Yield tells you how much product you collected; atom economy tells you how much of the <b>reactants</b> could ever end up as the useful product',
        '>the rest of the atoms go into by-products, which are often waste'] },
      { id: 'c-eq', type: 'eq', tex: '\\text{atom economy} = \\dfrac{M_r \\text{ of desired product}}{\\text{sum of } M_r \\text{ of all reactants}} \\times 100' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked examples', lines: ['Making calcium oxide (lime): CaCO₃ → CaO + CO₂',
        '>atom economy = 56 ÷ 100 × 100 = <b>56%</b>',
        'Making ethanol by fermentation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂',
        '>desired: 2 × 46 = 92; reactants: 180',
        '>atom economy = 92 ÷ 180 × 100 = <b>51.1%</b>',
        'Making ethanol from ethene and steam: C₂H₄ + H₂O → C₂H₅OH',
        '>only one product, so <b>100%</b>'] },
      { id: 'c-2', type: 'p', lines: ['Why it matters: a high atom economy',
        '>wastes fewer resources and makes less waste to dispose of: more <b>sustainable</b>',
        '>is often cheaper, especially if the by-products are not useful',
        'Choosing a reaction pathway also considers yield, rate, equilibrium position and whether the by-products can be sold'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Percentage yield</b>: actual mass ÷ theoretical mass × 100',
        '<b>Atom economy</b>: $M_r$ of desired product ÷ sum of $M_r$ of reactants × 100'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Do not mix them up: yield uses masses you weighed, atom economy uses the equation only',
        'In atom economy, multiply by the balancing numbers',
        'Three reasons for a low yield: reversible, lost when separating, side reactions'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'The theoretical yield of a reaction is 12.0 g. 9.0 g is collected. Calculate the percentage yield.', scheme: 'M1 9.0 ÷ 12.0 × 100. A1 75%.' },
      { id: 'q2', marks: 2, tex: 'Give two reasons why the percentage yield of a reaction is less than 100%.', scheme: 'B1 each, any two: reaction is reversible / does not go to completion; product lost during separation / purification; side reactions / other products formed; impure reactants.' },
      { id: 'q3', marks: 2, tex: 'Calculate the atom economy for making iron: Fe₂O₃ + 3CO → 2Fe + 3CO₂. ($M_r$: Fe₂O₃ 160, CO 28; $A_r$ Fe 56)', scheme: 'M1 112 ÷ (160 + 84) × 100. A1 45.9%.' },
      { id: 'q4', marks: 2, tex: 'Hydrogen can be made by CH₄ + H₂O → CO + 3H₂. Calculate the atom economy for hydrogen.', scheme: 'M1 desired 3 × 2 = 6; reactants 16 + 18 = 34. A1 17.6%.' },
      { id: 'q5', marks: 2, tex: 'Explain why chemical companies prefer reactions with a high atom economy.', scheme: 'B1 less waste / fewer by-products. B1 more sustainable / uses resources efficiently / cheaper.' },
      { id: 'q6', marks: 4, tex: '(Higher) 20 g of calcium carbonate is heated: CaCO₃ → CaO + CO₂. 10.1 g of calcium oxide is collected. Calculate the percentage yield.', scheme: 'M1 moles CaCO₃ = 20 ÷ 100 = 0.20. M1 theoretical CaO = 0.20 × 56 = 11.2 g. M1 10.1 ÷ 11.2 × 100. A1 90.2% (accept 90%).' },
      { id: 'q7', marks: 4, tex: 'Ethanol can be made by C₂H₄ + H₂O → C₂H₅OH or by C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Calculate the atom economy of each, and explain which is better for using resources. ($M_r$: C₂H₅OH 46, C₆H₁₂O₆ 180, C₂H₄ 28, H₂O 18)', scheme: 'B1 first: 100% (only one product). M1 second: (2 × 46) ÷ 180 × 100. A1 51%. B1 the first wastes no atoms, so less of the raw materials is wasted (accept: but the second uses a renewable material).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
