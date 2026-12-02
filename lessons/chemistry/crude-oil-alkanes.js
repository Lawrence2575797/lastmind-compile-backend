/* Lesson: Crude oil, alkanes and fractional distillation (AQA GCSE Chemistry 8462, 4.7.1.1 to 4.7.1.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var fractions = ['refinery gases', 'petrol', 'kerosene', 'diesel oil', 'heavy fuel oil', 'bitumen'];
  var col = [
    { t: 'rect', x0: 3, y0: 0.8, x1: 5, y1: 9.4, fill: 'white', color: 'ink', w: 2 },
    { t: 'vec', a: [0.3, 1.1], b: [3, 1.1], color: 'red', label: 'hot vapour in', pos: 'n' },
    { t: 'text', at: [4, 9.85], text: 'cool (about 25 °C)', color: B, small: true },
    { t: 'text', at: [4, 0.35], text: 'hot (about 350 °C)', color: 'red', small: true },
  ];
  fractions.forEach(function (f, i) {
    var y = 8.9 - i * 1.45;
    if (i > 0) col.push({ t: 'seg', a: [3, y + 0.55], b: [5, y + 0.55], color: M, w: 1.4 });
    col.push({ t: 'vec', a: [5, y], b: [6.3, y], color: G }, { t: 'text', at: [6.5, y], text: f, color: 'ink', small: true, pos: 'e' });
  });

  var LESSON = {
    id: 'crude-oil-alkanes',
    subject: 'chemistry',
    title: 'Crude oil, alkanes and fractional distillation',
    spec: ['4.7.1.1', '4.7.1.2', '4.7.1.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Carbon forms 4 covalent bonds; hydrogen forms 1',
        'Small molecules have weak forces between them: bigger molecules → stronger intermolecular forces → higher boiling point',
        'Distillation: evaporate a liquid and condense it again; liquids with different boiling points can be separated',
        'Combustion: burning in oxygen'] },

      { id: 'b-h', type: 'h', text: 'Crude oil and alkanes' },
      { id: 'b-1', type: 'p', lines: ['<b>Crude oil</b> is a <b>finite resource</b> found in rocks',
        '>it is the remains of an ancient biomass, mainly <b>plankton</b>, buried in mud millions of years ago',
        'It is a mixture of a very large number of compounds',
        '>most are <b>hydrocarbons</b>: compounds of hydrogen and carbon <b>only</b>',
        '>most of those are <b>alkanes</b>'] },
      { id: 'b-2', type: 'p', lines: ['Alkanes have the general formula <b>CₙH₂ₙ₊₂</b>',
        '>methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀ (“mice eat peanut butter”)',
        'All their carbon–carbon bonds are single: they are <b>saturated</b>',
        'Members of a <b>homologous series</b>: same general formula, similar reactions, each one CH₂ more than the last'] },

      { id: 'c-h', type: 'h', text: 'Fractional distillation' },
      { id: 'c-1', type: 'p', lines: ['Crude oil is separated into <b>fractions</b>: groups of hydrocarbons with a similar number of carbon atoms, so similar boiling points',
        '>the oil is heated until most of it <b>evaporates</b>',
        '>the vapour enters a <b>fractionating column</b> that is hot at the bottom and cooler at the top',
        '>the vapour rises; each hydrocarbon <b>condenses</b> when it reaches a level cooler than its boiling point',
        '>>long chains (high boiling points) condense low down; short chains rise higher before condensing',
        '>the smallest molecules leave the top as gases'] },
      { id: 'c-fig', type: 'fig', geo: { w: 380, h: 380, view: [0, 10, 0, 10], items: col },
        alt: 'A fractionating column, hot at the bottom and cool at the top. Heated crude oil vapour enters at the bottom. Fractions are drawn off at different heights: from the top, refinery gases, petrol, kerosene, diesel oil, heavy fuel oil, and bitumen at the bottom.' },
      { id: 'c-2', type: 'p', lines: ['Uses',
        '>fuels: petrol, diesel, kerosene (aircraft), heavy fuel oil (ships), LPG',
        '>a <b>feedstock</b> for the petrochemical industry: solvents, lubricants, polymers, detergents',
        'Carbon can make so many compounds because it can form chains and rings'] },

      { id: 'd-h', type: 'h', text: 'Properties depend on chain length' },
      { id: 'd-1', type: 'p', lines: ['As the chain gets <b>longer</b>',
        '><b>boiling point</b> increases (stronger intermolecular forces)',
        '><b>viscosity</b> increases (thicker, flows less easily)',
        '><b>flammability</b> decreases (harder to ignite)',
        'So short-chain hydrocarbons make the best fuels'] },

      { id: 'e-h', type: 'h', text: 'Combustion' },
      { id: 'e-1', type: 'p', lines: ['Hydrocarbon fuels release energy when burned: exothermic',
        '<b>Complete combustion</b> (plenty of oxygen): the carbon and hydrogen are <b>oxidised</b> to carbon dioxide and water',
        '>methane: CH₄ + 2O₂ → CO₂ + 2H₂O',
        '>propane: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O',
        'Balancing: carbons first, then hydrogens, then count oxygens last'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Hydrocarbon</b>: a compound of hydrogen and carbon only',
        '<b>Alkanes</b>: CₙH₂ₙ₊₂, saturated hydrocarbons',
        'Fractional distillation: evaporate, then condense at different heights according to boiling point'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Hydrogen and carbon <b>only</b>”: the word only earns the mark',
        'Fractional distillation answers need evaporate, temperature gradient (hot bottom, cool top), condense at their boiling points',
        'Trends: say the direction for each property with chain length'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is a hydrocarbon?', scheme: 'B1 a compound containing hydrogen and carbon only.' },
      { id: 'q2', marks: 2, tex: 'Give the formula of the alkane with 6 carbon atoms, and explain how you worked it out.', scheme: 'B1 C₆H₁₄. B1 uses CₙH₂ₙ₊₂ (2 × 6 + 2 = 14).' },
      { id: 'q3', marks: 4, tex: 'Describe how crude oil is separated by fractional distillation.', scheme: 'B1 crude oil is heated / evaporated (vaporised). B1 vapour rises up the column, which is hotter at the bottom and cooler at the top. B1 hydrocarbons condense at the level where the temperature is below their boiling point. B1 fractions with different boiling points / chain lengths are collected at different heights (smallest at top).' },
      { id: 'q4', marks: 3, tex: 'How do boiling point, viscosity and flammability change as the hydrocarbon chain gets longer?', scheme: 'B1 boiling point increases. B1 viscosity increases. B1 flammability decreases.' },
      { id: 'q5', marks: 2, tex: 'Write a balanced equation for the complete combustion of butane, C₄H₁₀.', scheme: 'B1 CO₂ and H₂O as products. B1 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O (accept C₄H₁₀ + 6½O₂ → 4CO₂ + 5H₂O).' },
      { id: 'q6', marks: 1, tex: 'Why is crude oil described as a finite resource?', scheme: 'B1 it is being used up faster than it is formed / took millions of years to form, so will run out.' },
      { id: 'q7', marks: 4, tex: 'Explain why a long-chain hydrocarbon such as C₂₀H₄₂ has a higher boiling point than hexane, and why hexane is the better fuel.', scheme: 'B1 longer molecules have stronger intermolecular forces. B1 so more energy is needed to separate them. B1 hexane is more flammable / ignites more easily. B1 hexane is less viscous / flows and vaporises more easily (accept burns with a cleaner flame).' },
      { id: 'q8', marks: 4, tex: 'Pentane, C₅H₁₂, burns completely in air. Write the balanced equation, and describe how you would test for both products.', scheme: 'B2 C₅H₁₂ + 8O₂ → 5CO₂ + 6H₂O (B1 formulae, B1 balancing). B1 carbon dioxide turns limewater milky. B1 water turns anhydrous (white) copper sulfate blue / cobalt chloride paper pink.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
