// Check: Measuring rates of reaction (RP5)
module.exports = {
  lesson: 'measuring-rates',
  plan: ['kmr.rate', 'kmr.ways', 'kmr.mean', 'kmr.graph', 'kmr.tangent', 'kmr.gas', 'kmr.cross', 'kmr.vars'],
  C: {
    'kmr.rate': { t: 'Rate: how fast reactants are used or products form', main: 'KMR-1a', spare: 'KMR-1b', mis: 'CHM-RATE' },
    'kmr.ways': { t: 'Following a reaction: gas, mass, cloudiness', main: 'KMR-2a', spare: 'KMR-2b', mis: 'CHM-RATE' },
    'kmr.mean': { t: 'Mean rate = quantity ÷ time', main: 'KMR-3a', spare: 'KMR-3b', mis: 'CHM-RATECALC' },
    'kmr.graph': { t: 'Steep at first, then levels off', main: 'KMR-4a', spare: 'KMR-4b', mis: 'CHM-RATEGRAPH' },
    'kmr.tangent': { t: 'Rate at a moment: tangent gradient', main: 'KMR-5a', spare: 'KMR-5b', mis: 'CHM-RATECALC' },
    'kmr.gas': { t: 'RP5a: volume of gas', main: 'KMR-6a', spare: 'KMR-6b', mis: 'CHM-RATE' },
    'kmr.cross': { t: 'RP5b: disappearing cross and 1/time', main: 'KMR-7a', spare: 'KMR-7b', mis: 'CHM-RATECALC' },
    'kmr.vars': { t: 'Variables and safety', main: 'KMR-8a', spare: 'KMR-8b', mis: 'CHM-RATE' },
  },
  Q: {
    'KMR-1a': { k: 'pick', q: 'The rate of reaction is', o: [['how quickly reactants are used up or products are formed', true], ['how much product is made in total', 'CHM-RATE', 'That is the amount, not how fast'], ['how hot the reaction gets', 'CHM-RATE', 'Rate is about speed']] },
    'KMR-1b': { k: 'pick', q: 'Which is a unit of rate?', o: [['cm³/s', true], ['cm³', 'CHM-RATE', 'That is a volume'], ['s', 'CHM-RATE', 'That is a time']] },

    'KMR-2a': { k: 'pick', q: 'Marble chips react with acid in a flask on a balance. Why does the mass fall?', o: [['carbon dioxide escapes', true], ['the marble is destroyed', 'CHM-MASSCHANGE', 'Atoms are not destroyed'], ['the acid evaporates', 'CHM-RATE', 'The gas product leaves']] },
    'KMR-2b': { k: 'pick', q: 'Which apparatus measures the volume of gas given off?', o: [['a gas syringe', true], ['a thermometer', 'CHM-RATE', 'That measures temperature'], ['a pipette', 'CHM-RATE', 'Pipettes measure liquids']] },

    'KMR-3a': { k: 'num', q: '`36` cm³ of gas forms in `45` s. Calculate the mean rate.', unit: 'cm³/s', a: [0.8], w: { '1.25': ['CHM-RATECALC', 'Divide the volume by the time'], '1620': ['CHM-RATECALC', 'Divide, do not multiply'] } },
    'KMR-3b': { k: 'num', q: 'The mass of a flask falls by `0.90` g in `60` s. Calculate the mean rate.', unit: 'g/s', a: [0.015], w: { '66.7': ['CHM-RATECALC', 'mass ÷ time'], '54': ['CHM-RATECALC', 'Divide, do not multiply'] } },

    'KMR-4a': { k: 'pick', q: 'On a graph of gas volume against time, when is the reaction fastest?', o: [['at the start, where the curve is steepest', true], ['at the end, where the curve is flat', 'CHM-RATEGRAPH', 'Flat means it has stopped'], ['in the middle', 'CHM-RATEGRAPH', 'It is fastest where it is steepest']] },
    'KMR-4b': { k: 'text', q: 'Explain why the curve levels off.', marks: 1,
      pts: [{ m: 'a reactant has been used up, so the reaction has stopped', any: ['used up|runs out|run out|ran out', 'reactant gone|finished', 'stopped|stops|finished|complete'], mis: 'CHM-RATEGRAPH' }],
      good: ['One of the reactants has been used up, so the reaction has stopped.'],
      bad: [['The reaction gets faster.', 0]] },

    'KMR-5a': { k: 'pick', q: 'How do you find the rate at a particular time from a curve?', o: [['draw a tangent there and find its gradient', true], ['read the volume at that time', 'CHM-RATECALC', 'That is the amount, not the rate'], ['divide the time by the volume', 'CHM-RATECALC', 'You need the gradient at that point']] },
    'KMR-5b': { k: 'num', q: 'A tangent passes through (`0` s, `10` cm³) and (`20` s, `50` cm³). What is its gradient?', unit: 'cm³/s', a: [2], w: { '0.5': ['CHM-RATECALC', 'Change in y ÷ change in x'], '2.5': ['CHM-RATECALC', 'Use the change in volume, 40'] } },

    'KMR-6a': { k: 'pick', q: 'In practical 5a, what is changed each time?', o: [['the concentration of the acid', true], ['the length of magnesium', 'CHM-RATE', 'That is kept the same'], ['the volume of gas', 'CHM-RATE', 'That is measured']] },
    'KMR-6b': { k: 'pick', q: 'Why must the bung be replaced quickly after adding the magnesium?', o: [['so no gas escapes before it is measured', true], ['so the acid does not boil', 'CHM-RATE', 'It is to catch all the gas'], ['to stop the reaction', 'CHM-RATE', 'It is to catch all the gas']] },

    'KMR-7a': { k: 'pick', q: 'In the disappearing cross practical, why does the cross disappear?', o: [['a precipitate of sulfur forms and makes it cloudy', true], ['the solution turns blue', 'CHM-RATE', 'It goes cloudy'], ['the ink dissolves', 'CHM-RATE', 'A solid, sulfur, forms']] },
    'KMR-7b': { k: 'num', q: 'The cross disappears after `40` s. Calculate 1 ÷ time as a measure of rate.', unit: 's⁻¹', a: [0.025], w: { '40': ['CHM-RATECALC', 'Rate is 1 ÷ time'], '0.25': ['CHM-RATECALC', '1 ÷ 40 = 0.025'] } },

    'KMR-8a': { k: 'pick', q: 'Why should the thiosulfate reaction be done in a well-ventilated room?', o: [['sulfur dioxide is produced, which is toxic', true], ['hydrogen is produced', 'CHM-RATE', 'This reaction gives sulfur dioxide'], ['it gets very hot', 'CHM-RATE', 'It is the toxic gas']] },
    'KMR-8b': { k: 'pick', q: 'Why is a light sensor better than your eye for the disappearing cross?', o: [['it does not rely on judgement, so it is more reliable', true], ['it makes the reaction faster', 'CHM-RATE', 'It only measures'], ['it changes the concentration', 'CHM-RATE', 'It only measures']] },
  },
  MIS: {
    'CHM-RATE': { t: 'Confuses the rate with the amount, or misreads the method', check: 'KMR-1a',
      clash: 'Two runs both make 60 cm³ of gas, one in 30 s and one in 2 minutes. Same amount: same rate?',
      teach: ['Rate: how quickly, an amount per second', 'Follow it by gas volume, mass lost, or cloudiness', 'Change one variable; keep the rest the same'],
      g: ['What unit would a rate measured by mass loss have?', 'g/s', 'Mass per second.', 'g/s|g s|grams per second'] },
    'CHM-RATECALC': { t: 'Divides the wrong way or reads the amount as the rate', check: 'KMR-3a',
      clash: '60 cm³ in 30 s: is that 2 cm³ each second or half a cm³?',
      teach: ['Mean rate = quantity ÷ time', 'Rate at a moment: gradient of a tangent', 'Disappearing cross: rate ∝ 1 ÷ time'],
      g: ['`30` cm³ in `10` s. Mean rate?', '3', '30 ÷ 10.'] },
    'CHM-RATEGRAPH': { t: 'Misreads a rate graph', check: 'KMR-4a',
      clash: 'At the start every reactant particle is still there. When would collisions be most frequent?',
      teach: ['Steepest at the start: most reactant particles', 'Gets less steep as reactants are used', 'Flat: a reactant has run out'],
      g: ['A volume–time curve has gone flat. What does that tell you?', 'the reaction has stopped', 'A reactant is used up.', 'stopped|finished|used up|run out|ran out'] },
  },
};
