// Check: Le Chatelier's principle (Higher)
module.exports = {
  lesson: 'le-chatelier',
  plan: ['klc.principle', 'klc.direction', 'klc.conc', 'klc.temp', 'klc.pressure', 'klc.same', 'klc.colour', 'klc.cat'],
  C: {
    'klc.principle': { t: 'The system opposes the change', main: 'KLC-1a', spare: 'KLC-1b', mis: 'CHM-LECHAT' },
    'klc.direction': { t: 'Moves right: more products', main: 'KLC-2a', spare: 'KLC-2b', mis: 'CHM-LECHAT' },
    'klc.conc': { t: 'Adding a reactant or removing a product', main: 'KLC-3a', spare: 'KLC-3b', mis: 'CHM-LECHAT' },
    'klc.temp': { t: 'Temperature up: endothermic direction', main: 'KLC-4a', spare: 'KLC-4b', mis: 'CHM-LCTEMP' },
    'klc.pressure': { t: 'Pressure up: fewer gas molecules', main: 'KLC-5a', spare: 'KLC-5b', mis: 'CHM-LCPRESS' },
    'klc.same': { t: 'Equal gas molecules: pressure has no effect', main: 'KLC-6a', spare: 'KLC-6b', mis: 'CHM-LCPRESS' },
    'klc.colour': { t: 'Reading colour changes: NO₂ ⇌ N₂O₄', main: 'KLC-7a', spare: 'KLC-7b', mis: 'CHM-LCTEMP' },
    'klc.cat': { t: 'A catalyst does not move the equilibrium', main: 'KLC-8a', spare: 'KLC-8b', mis: 'CHM-CATALYST' },
  },
  Q: {
    'KLC-1a': { k: 'pick', q: 'Le Chatelier’s principle says that when conditions change, a system at equilibrium', o: [['responds to counteract the change', true], ['makes the change bigger', 'CHM-LECHAT', 'It opposes the change'], ['stops reacting', 'CHM-LECHAT', 'It shifts to a new equilibrium']] },
    'KLC-1b': { k: 'pick', q: 'After a change, the system', o: [['reaches a new equilibrium', true], ['never reaches equilibrium again', 'CHM-LECHAT', 'It settles at a new position'], ['returns to exactly the old amounts', 'CHM-LECHAT', 'The amounts are different']] },

    'KLC-2a': { k: 'pick', q: '“The position of equilibrium moves to the right” means', o: [['more products form', true], ['more reactants form', 'CHM-LECHAT', 'That is moving left'], ['the reaction speeds up', 'CHM-LECHAT', 'It is about amounts']] },
    'KLC-2b': { k: 'pick', q: 'A change makes the equilibrium move left. The yield of product', o: [['decreases', true], ['increases', 'CHM-LECHAT', 'Left means more reactants'], ['stays the same', 'CHM-LECHAT', 'Less product']] },

    'KLC-3a': { k: 'pick', q: 'A + B ⇌ C. More A is added. What happens?', o: [['more C forms: equilibrium moves right', true], ['more B forms', 'CHM-LECHAT', 'Adding A uses up B too'], ['nothing', 'CHM-LECHAT', 'The system uses up some of the extra A']] },
    'KLC-3b': { k: 'pick', q: 'A + B ⇌ C. C is removed as it forms. The effect is', o: [['more A and B react: equilibrium moves right', true], ['equilibrium moves left', 'CHM-LECHAT', 'The system replaces the C'], ['no effect', 'CHM-LECHAT', 'It replaces what was removed']] },

    'KLC-4a': { k: 'text', q: 'N₂ + 3H₂ ⇌ 2NH₃. The forward reaction is exothermic. Explain the effect of raising the temperature on the yield of ammonia.', marks: 2,
      pts: [{ m: 'the yield of ammonia decreases (equilibrium moves left)', any: ['less|lower|decrease|decreases|reduces|smaller ammonia|yield', 'moves|shifts left', 'backward|reverse'], mis: 'CHM-LCTEMP', not: [['more ammonia', 'yield increases', 'higher yield', 'moves right'], 'CHM-LCTEMP', 'Raising temperature favours the endothermic, reverse direction', 'always'] },
        { m: 'because it shifts in the endothermic direction (the reverse reaction)', any: ['endothermic', 'reverse endothermic', 'oppose|counteract|absorb|take in'], mis: 'CHM-LCTEMP', not: [['more ammonia', 'yield increases', 'higher yield', 'moves right'], 'CHM-LCTEMP', 'Raising temperature favours the endothermic, reverse direction', 'always'] }],
      good: ['The yield of ammonia decreases, because the equilibrium shifts in the endothermic direction, to the left.'],
      bad: [['More ammonia forms because it is faster.', 0], ['Less ammonia forms.', 1]] },
    'KLC-4b': { k: 'pick', q: 'A forward reaction is endothermic. The temperature is lowered. The equilibrium', o: [['moves left', true], ['moves right', 'CHM-LCTEMP', 'Lower temperature favours the exothermic, reverse direction'], ['does not move', 'CHM-LCTEMP', 'Temperature always moves it']] },

    'KLC-5a': { k: 'pick', q: 'N₂ + 3H₂ ⇌ 2NH₃. The pressure is increased. What happens to the yield of ammonia?', o: [['it increases: fewer gas molecules on the right', true], ['it decreases: more molecules on the right', 'CHM-LCPRESS', '4 on the left, 2 on the right'], ['no change', 'CHM-LCPRESS', 'The two sides have different numbers']] },
    'KLC-5b': { k: 'pick', q: 'CaCO₃(s) ⇌ CaO(s) + CO₂(g). Increasing the pressure moves the equilibrium', o: [['left: 0 gas molecules on the left, 1 on the right', true], ['right: 2 molecules on the right', 'CHM-LCPRESS', 'Count only gas molecules'], ['nowhere', 'CHM-LCPRESS', 'Only CO₂ counts: 0 against 1']] },

    'KLC-6a': { k: 'pick', q: 'H₂ + I₂ ⇌ 2HI. What does increasing the pressure do to the position of equilibrium?', o: [['nothing: 2 gas molecules on each side', true], ['moves right', 'CHM-LCPRESS', '2 molecules each side'], ['moves left', 'CHM-LCPRESS', 'Count: 1 + 1 against 2']] },
    'KLC-6b': { k: 'num', q: '2SO₂ + O₂ ⇌ 2SO₃ (all gases). How many gas molecules are on the left?', a: [3], w: { '2': ['CHM-LCPRESS', 'Count the O₂ as well'], '4': ['CHM-LCPRESS', '2 + 1'] } },

    'KLC-7a': { k: 'pick', q: '2NO₂ (brown) ⇌ N₂O₄ (colourless), forward exothermic. The mixture is heated. It turns', o: [['darker brown', true], ['paler', 'CHM-LCTEMP', 'Heating favours the endothermic side: left'], ['colourless', 'CHM-LCTEMP', 'More NO₂ forms']] },
    'KLC-7b': { k: 'pick', q: 'The same mixture is squashed to a higher pressure. It turns', o: [['paler: 2 molecules become 1', true], ['darker brown', 'CHM-LCPRESS', 'Higher pressure: fewer molecules, right'], ['no change', 'CHM-LCPRESS', '2 against 1']] },

    'KLC-8a': { k: 'pick', q: 'What does adding a catalyst do to an equilibrium?', o: [['it reaches equilibrium sooner; the position is unchanged', true], ['it increases the yield', 'CHM-CATALYST', 'It speeds both directions equally'], ['it moves it to the left', 'CHM-CATALYST', 'The position does not change']] },
    'KLC-8b': { k: 'pick', q: 'Why does a catalyst not change the position of equilibrium?', o: [['it speeds up the forward and reverse reactions equally', true], ['it only speeds up the forward reaction', 'CHM-CATALYST', 'Both are sped up equally'], ['it is used up', 'CHM-CATALYST', 'Catalysts are not used up']] },
  },
  MIS: {
    'CHM-LECHAT': { t: 'Gets the direction of a shift wrong after a concentration change', check: 'KLC-3a',
      clash: 'You add extra A. The system opposes the change. What would use up some of that A?',
      teach: ['The system opposes any change', 'Add a reactant or remove a product: moves right', 'Right: more products; left: more reactants'],
      g: ['A product is removed. Which way does equilibrium move?', 'right', 'It replaces the product.', 'right|forward|products'] },
    'CHM-LCTEMP': { t: 'Gets the effect of temperature on equilibrium wrong', check: 'KLC-4b',
      clash: 'Heating adds energy. Which direction would take energy in and so oppose it?',
      teach: ['Temperature up: shifts in the endothermic direction', 'Temperature down: shifts in the exothermic direction', 'Check which way is exothermic first'],
      g: ['Forward exothermic, temperature raised. Which way?', 'left', 'The reverse is endothermic.', 'left|backward|reverse|reactants'] },
    'CHM-LCPRESS': { t: 'Miscounts gas molecules for pressure', check: 'KLC-5a',
      clash: 'Fewer gas molecules in the same space means lower pressure. N₂ + 3H₂ is 4; 2NH₃ is 2. Which side lowers the pressure?',
      teach: ['Pressure up: shifts to fewer gas molecules', 'Count only gases, using the balancing numbers', 'Same on each side: no effect'],
      g: ['2H₂ + O₂ ⇌ 2H₂O (all gas). Pressure up: which way?', 'right', '3 molecules against 2.', 'right|forward|products'] },
  },
};
