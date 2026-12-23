// Check: Percentage yield and atom economy
module.exports = {
  lesson: 'yield-atom-economy',
  plan: ['kya.theory', 'kya.yield', 'kya.why', 'kya.ae', 'kya.aecalc', 'kya.matters'],
  C: {
    'kya.theory': { t: 'Theoretical and actual yield', main: 'KYA-1a', spare: 'KYA-1b', mis: 'CHM-YIELDAE' },
    'kya.yield': { t: 'Calculating percentage yield', main: 'KYA-2a', spare: 'KYA-2b', mis: 'CHM-YIELDCALC' },
    'kya.why': { t: 'Why the yield is below 100%', main: 'KYA-3a', spare: 'KYA-3b', mis: 'CHM-YIELDAE' },
    'kya.ae': { t: 'Atom economy: how much of the reactants can become product', main: 'KYA-4a', spare: 'KYA-4b', mis: 'CHM-YIELDAE' },
    'kya.aecalc': { t: 'Calculating atom economy', main: 'KYA-5a', spare: 'KYA-5b', mis: 'CHM-AECALC' },
    'kya.matters': { t: 'Why a high atom economy matters', main: 'KYA-6a', spare: 'KYA-6b', mis: 'CHM-YIELDAE' },
  },
  Q: {
    'KYA-1a': { k: 'pick', q: 'The theoretical yield is', o: [['the maximum mass of product, worked out from the equation', true], ['the mass actually collected', 'CHM-YIELDAE', 'That is the actual yield'], ['always 100 g', 'CHM-YIELDAE', 'It depends on the reactant mass']] },
    'KYA-1b': { k: 'pick', q: 'A student collects `7.5` g of product. This is the', o: [['actual yield', true], ['theoretical yield', 'CHM-YIELDAE', 'The theoretical yield is calculated'], ['atom economy', 'CHM-YIELDAE', 'Atom economy comes from the equation only']] },

    'KYA-2a': { k: 'num', q: '`7.5` g of magnesium oxide is collected. The theoretical yield is `10` g. Calculate the percentage yield.', unit: '%', a: [75], w: { '133.3': ['CHM-YIELDCALC', 'Actual ÷ theoretical, not the other way'], '0.75': ['CHM-YIELDCALC', 'Multiply by 100'] } },
    'KYA-2b': { k: 'num', q: 'The theoretical yield is `40` g and the percentage yield is `80`%. What mass was collected?', unit: 'g', a: [32], w: { '50': ['CHM-YIELDCALC', '80% of 40'], '3200': ['CHM-YIELDCALC', 'Divide by 100'] } },

    'KYA-3a': { k: 'text', q: 'Give two reasons why the percentage yield of a reaction is less than `100`%.', marks: 2,
      pts: [{ m: 'the reaction is reversible (does not go to completion)', any: ['reversible', 'not complete|completion', 'equilibrium'] }, { m: 'product is lost when separating it', any: ['lost|left|loss filter|filtering|separating|separated|transferring|flask', 'lost', 'some left'] }, { m: 'side reactions make other products', any: ['side|unexpected|other reactions', 'other products', 'side'] }],
      good: ['The reaction may be reversible, and some product is lost when it is separated from the mixture.', 'There may be side reactions, and some product is left on the filter paper.'],
      bad: [['The scales were wrong.', 0], ['The reaction is reversible.', 1]] },
    'KYA-3b': { k: 'pick', q: 'Some product sticks to the filter paper. This lowers the', o: [['percentage yield', true], ['atom economy', 'CHM-YIELDAE', 'Atom economy comes from the equation, not the practical'], ['theoretical yield', 'CHM-YIELDAE', 'The theoretical yield is calculated']] },

    'KYA-4a': { k: 'pick', q: 'Atom economy tells you', o: [['what percentage of the reactants’ mass could end up as the useful product', true], ['how much product you actually collected', 'CHM-YIELDAE', 'That is yield'], ['how fast the reaction is', 'CHM-YIELDAE', 'It says nothing about rate']] },
    'KYA-4b': { k: 'pick', q: 'A reaction has only one product. Its atom economy is', o: [['`100`%', true], ['`50`%', 'CHM-AECALC', 'Every atom ends up in the one product'], ['impossible to work out', 'CHM-AECALC', 'All of the mass becomes product']] },

    'KYA-5a': { k: 'num', q: 'CaCO₃ → CaO + CO₂. Calculate the atom economy for making CaO (CaCO₃ = `100`, CaO = `56`).', unit: '%', a: [56], w: { '44': ['CHM-AECALC', 'That is the by-product, CO₂'], '178.6': ['CHM-AECALC', 'Product ÷ reactants, not the other way'] } },
    'KYA-5b': { k: 'num', q: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Calculate the atom economy for ethanol (C₆H₁₂O₆ = `180`, C₂H₅OH = `46`). Give `1` decimal place.', unit: '%', a: [51.1], tol: 0.05, w: { '25.6': ['CHM-AECALC', 'Multiply by the 2 in front of ethanol'] } },

    'KYA-6a': { k: 'text', q: 'Why do chemical companies prefer reactions with a high atom economy?', marks: 2,
      pts: [{ m: 'less waste (fewer by-products)', any: ['less|little|fewer waste|by-products|byproducts', 'waste'] }, { m: 'more sustainable: fewer resources used', any: ['sustainable', 'resources', 'raw materials'] }, { m: 'cheaper', any: ['cheaper|cost|costs|money|profit'] }],
      good: ['It makes less waste and uses fewer resources, so it is more sustainable and cheaper.'],
      bad: [['It is faster.', 0], ['It makes less waste.', 1]] },
    'KYA-6b': { k: 'pick', q: 'A reaction has a low atom economy, but its by-product can be sold. This', o: [['makes the reaction more worthwhile', true], ['raises its atom economy', 'CHM-AECALC', 'The equation is unchanged'], ['has no effect at all', 'CHM-YIELDAE', 'A useful by-product is not waste']] },
  },
  MIS: {
    'CHM-YIELDAE': { t: 'Mixes up percentage yield and atom economy', check: 'KYA-3b',
      clash: 'You can improve your practical technique and collect more product. Can that change the equation?',
      teach: ['Percentage yield: the mass you collected ÷ the most possible', 'Atom economy: from the equation only', 'Spills and losses lower yield, not atom economy'],
      g: ['Which can a better practical method improve: yield or atom economy?', 'yield', 'Atom economy is fixed by the equation.', 'yield'] },
    'CHM-YIELDCALC': { t: 'Divides the wrong way in percentage yield', check: 'KYA-2a',
      clash: 'You cannot collect more than the maximum. Could the percentage yield be 133%?',
      teach: ['% yield = actual ÷ theoretical × 100', 'It cannot be more than 100%', 'Actual = % yield ÷ 100 × theoretical'],
      g: ['Actual `5` g, theoretical `20` g. Percentage yield?', '25', '5 ÷ 20 × 100.'] },
    'CHM-AECALC': { t: 'Calculates atom economy wrongly', check: 'KYA-4b',
      clash: 'C₂H₄ + H₂O → C₂H₅OH: every atom ends up in ethanol. What atom economy should that give?',
      teach: ['Atom economy = Mr of desired product ÷ sum of Mr of reactants × 100', 'Multiply by the balancing numbers', 'One product only: 100%'],
      g: ['Desired product Mr `30`, reactants total `60`. Atom economy?', '50', '30 ÷ 60 × 100.'] },
  },
};
