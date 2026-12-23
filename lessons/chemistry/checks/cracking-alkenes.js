// Check: Cracking and alkenes
module.exports = {
  lesson: 'cracking-alkenes',
  plan: ['kck.why', 'kck.eq', 'kck.method', 'kck.alkene', 'kck.test', 'kck.hydrogen', 'kck.steam', 'kck.halogen'],
  C: {
    'kck.why': { t: 'Why crack: supply and demand', main: 'KCK-1a', spare: 'KCK-1b', mis: 'CHM-CRACK' },
    'kck.eq': { t: 'Balancing cracking equations', main: 'KCK-2a', spare: 'KCK-2b', mis: 'CHM-CRACK' },
    'kck.method': { t: 'Catalytic and steam cracking; suck-back', main: 'KCK-3a', spare: 'KCK-3b', mis: 'CHM-CRACK' },
    'kck.alkene': { t: 'Alkenes: C=C, CₙH₂ₙ, unsaturated', main: 'KCK-4a', spare: 'KCK-4b', mis: 'CHM-ALKENE' },
    'kck.test': { t: 'Bromine water: orange to colourless', main: 'KCK-5a', spare: 'KCK-5b', mis: 'CHM-BROMINE' },
    'kck.hydrogen': { t: 'Adding hydrogen gives an alkane', main: 'KCK-6a', spare: 'KCK-6b', mis: 'CHM-ADDITION' },
    'kck.steam': { t: 'Adding steam gives an alcohol', main: 'KCK-7a', spare: 'KCK-7b', mis: 'CHM-ADDITION' },
    'kck.halogen': { t: 'Adding halogens across the double bond', main: 'KCK-8a', spare: 'KCK-8b', mis: 'CHM-ADDITION' },
  },
  Q: {
    'KCK-1a': { k: 'text', q: 'Why do oil refineries crack long-chain hydrocarbons?', marks: 2,
      pts: [{ m: 'there is more supply of long chains than demand (not enough short chains)', any: ['supply|demand|needed', 'too many', 'not enough', 'more long|than'], mis: 'CHM-CRACK' },
        { m: 'short chains are more useful as fuels (and alkenes make polymers)', any: ['fuel|fuels|petrol', 'polymers|plastics', 'alkenes', 'more useful'], mis: 'CHM-CRACK' }],
      good: ['There is more long-chain hydrocarbon than is needed, and short chains are more useful as fuels and alkenes for polymers.'],
      bad: [['To make them longer.', 0], ['To make fuels.', 1]] },
    'KCK-1b': { k: 'pick', q: 'Cracking is a type of', o: [['thermal decomposition', true], ['neutralisation', 'CHM-CRACK', 'Large molecules are broken down by heat'], ['combustion', 'CHM-CRACK', 'No oxygen is involved']] },

    'KCK-2a': { k: 'pick', q: 'C₁₂H₂₆ → C₁₀H₂₂ + ?', o: [['C₂H₄', true], ['C₂H₆', 'CHM-CRACK', 'Hydrogens: 26 − 22 = 4'], ['C₂H₂', 'CHM-CRACK', 'Hydrogens: 26 − 22 = 4']] },
    'KCK-2b': { k: 'pick', q: 'C₈H₁₈ → C₆H₁₄ + C₂H₄. Which product is the alkene?', o: [['C₂H₄', true], ['C₆H₁₄', 'CHM-ALKENE', 'C₆H₁₄ fits CₙH₂ₙ₊₂: an alkane'], ['both', 'CHM-ALKENE', 'Only one fits CₙH₂ₙ']] },

    'KCK-3a': { k: 'pick', q: 'In catalytic cracking, the vapour is', o: [['passed over a hot catalyst', true], ['mixed with steam at very high temperature', 'CHM-CRACK', 'That is steam cracking'], ['cooled until it condenses', 'CHM-FRACDIST', 'That is distillation']] },
    'KCK-3b': { k: 'pick', q: 'In the lab, why is the delivery tube removed from the water before heating stops?', o: [['to stop water being sucked back into the hot tube', true], ['to let the gas escape', 'CHM-CRACK', 'It prevents suck-back'], ['to cool the catalyst', 'CHM-CRACK', 'It prevents suck-back']] },

    'KCK-4a': { k: 'pick', q: 'Which is the formula of an alkene?', o: [['C₄H₈', true], ['C₄H₁₀', 'CHM-ALKENE', 'That fits CₙH₂ₙ₊₂: an alkane'], ['C₄H₆', 'CHM-ALKENE', 'Alkenes are CₙH₂ₙ']] },
    'KCK-4b': { k: 'pick', q: 'Why are alkenes unsaturated?', o: [['they contain a C=C double bond, so fewer hydrogens than the alkane', true], ['they dissolve in water', 'CHM-ALKENE', 'It is about the double bond'], ['they contain only single bonds', 'CHM-ALKENE', 'That is saturated']] },

    'KCK-5a': { k: 'text', q: 'Describe a test to show a hydrocarbon is an alkene, and the result.', marks: 2,
      pts: [{ m: 'shake with bromine water', any: ['bromine'], mis: 'CHM-BROMINE' },
        { m: 'it turns from orange to colourless', any: ['colourless|decolourises|decolorises'], mis: 'CHM-BROMINE', not: [['clear'], 'CHM-BROMINE', 'Clear is not a colour change: say colourless', 'always'] }],
      good: ['Shake it with bromine water: it turns from orange to colourless.'],
      bad: [['Add bromine water and it goes clear.', 1], ['Use limewater.', 0]] },
    'KCK-5b': { k: 'pick', q: 'Bromine water is shaken with hexane, an alkane. What happens?', o: [['it stays orange', true], ['it turns colourless', 'CHM-BROMINE', 'Only alkenes decolourise it'], ['it turns milky', 'CHM-BROMINE', 'That is limewater']] },

    'KCK-6a': { k: 'pick', q: 'C₂H₄ + H₂ → ?', o: [['C₂H₆', true], ['C₂H₄H₂ stays as two molecules', 'CHM-ADDITION', 'They add into one'], ['C₂H₂', 'CHM-ADDITION', 'Hydrogen is added, not removed']] },
    'KCK-6b': { k: 'pick', q: 'What catalyst is used to add hydrogen to an alkene?', o: [['nickel', true], ['iron', 'CHM-ADDITION', 'Iron is for the Haber process'], ['yeast', 'CHM-ADDITION', 'Yeast is for fermentation']] },

    'KCK-7a': { k: 'pick', q: 'Ethene reacts with steam. The product is', o: [['ethanol', true], ['ethane', 'CHM-ADDITION', 'Adding H₂O gives an alcohol'], ['ethanoic acid', 'CHM-ADDITION', 'C₂H₄ + H₂O → C₂H₅OH']] },
    'KCK-7b': { k: 'pick', q: 'Why is the reaction of ethene with steam called an addition reaction?', o: [['the double bond opens and atoms add on; one product forms', true], ['water is given off', 'CHM-ADDITION', 'Water is added'], ['a catalyst is added', 'CHM-ADDITION', 'Atoms add across the C=C']] },

    'KCK-8a': { k: 'pick', q: 'C₂H₄ + Br₂ →', o: [['C₂H₄Br₂', true], ['C₂H₃Br + HBr', 'CHM-ADDITION', 'Both bromine atoms add on'], ['C₂H₆ + Br₂', 'CHM-ADDITION', 'Bromine adds across the C=C']] },
    'KCK-8b': { k: 'pick', q: 'Why do alkenes often burn with a smoky yellow flame?', o: [['incomplete combustion', true], ['they contain bromine', 'CHM-COMBUST', 'It is not enough oxygen'], ['complete combustion', 'CHM-COMBUST', 'Soot shows incomplete combustion']] },
  },
  MIS: {
    'CHM-CRACK': { t: 'Gets the reason for or the equation of cracking wrong', check: 'KCK-2a',
      clash: 'Atoms are not lost when a molecule splits. 12 carbons go in: how many must come out?',
      teach: ['Cracking: long alkanes → shorter alkane + alkene', 'Thermal decomposition; catalyst or steam', 'Find the missing product by subtracting C and H'],
      g: ['C₁₀H₂₂ → C₈H₁₈ + ?', 'C2H4', '10 − 8 carbons, 22 − 18 hydrogens.', 'c2h4|c₂h₄|ethene'] },
    'CHM-ALKENE': { t: 'Confuses alkenes and alkanes', check: 'KCK-4a',
      clash: 'Ethane is C₂H₆; ethene has a double bond. Will it have more or fewer hydrogens?',
      teach: ['Alkenes: C=C, CₙH₂ₙ', 'Alkanes: single bonds, CₙH₂ₙ₊₂', 'Alkenes are unsaturated and more reactive'],
      g: ['Formula of propene?', 'C3H6', 'CₙH₂ₙ with n = 3.', 'c3h6|c₃h₆'] },
    'CHM-BROMINE': { t: 'Gets the bromine water test wrong', check: 'KCK-5b',
      clash: 'Alkanes have no double bond for bromine to add across. Would the bromine be used up?',
      teach: ['Shake with bromine water', 'Alkene: orange → colourless', 'Alkane: stays orange; never say “clear”'],
      g: ['Colour change of bromine water with an alkene?', 'orange to colourless', 'Bromine adds across C=C.', 'colourless'] },
    'CHM-ADDITION': { t: 'Gets the products of alkene addition wrong', check: 'KCK-7a',
      clash: 'In addition, everything joins into one molecule. What do you get adding H₂O to C₂H₄?',
      teach: ['Hydrogen (nickel catalyst): alkane', 'Steam (acid catalyst): alcohol', 'Halogen: adds across the double bond'],
      g: ['Ethene + hydrogen gives?', 'ethane', 'C₂H₄ + H₂ → C₂H₆.', 'ethane|c2h6|c₂h₆'] },
  },
};
