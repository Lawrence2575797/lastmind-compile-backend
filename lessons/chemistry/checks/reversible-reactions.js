// Check: Reversible reactions and equilibrium
module.exports = {
  lesson: 'reversible-reactions',
  plan: ['krr.both', 'krr.example', 'krr.energy', 'krr.water', 'krr.closed', 'krr.rates', 'krr.amounts'],
  C: {
    'krr.both': { t: 'Reversible reactions go both ways: ⇌', main: 'KRR-1a', spare: 'KRR-1b', mis: 'CHM-REVERSE' },
    'krr.example': { t: 'Ammonium chloride ⇌ ammonia + hydrogen chloride', main: 'KRR-2a', spare: 'KRR-2b', mis: 'CHM-REVERSE' },
    'krr.energy': { t: 'Same energy each way, opposite direction', main: 'KRR-3a', spare: 'KRR-3b', mis: 'CHM-REVENERGY' },
    'krr.water': { t: 'Copper sulfate and water: a test for water', main: 'KRR-4a', spare: 'KRR-4b', mis: 'CHM-REVENERGY' },
    'krr.closed': { t: 'Equilibrium needs a closed system', main: 'KRR-5a', spare: 'KRR-5b', mis: 'CHM-EQUIL' },
    'krr.rates': { t: 'At equilibrium the rates are equal', main: 'KRR-6a', spare: 'KRR-6b', mis: 'CHM-EQUIL' },
    'krr.amounts': { t: 'Amounts constant, not equal: dynamic', main: 'KRR-7a', spare: 'KRR-7b', mis: 'CHM-EQUIL' },
  },
  Q: {
    'KRR-1a': { k: 'pick', q: 'What does the symbol ⇌ show?', o: [['a reversible reaction', true], ['a reaction that has finished', 'CHM-REVERSE', 'It goes both ways'], ['a very fast reaction', 'CHM-REVERSE', 'It shows both directions']] },
    'KRR-1b': { k: 'pick', q: 'In a reversible reaction,', o: [['the products can react to make the reactants again', true], ['the products can never change back', 'CHM-REVERSE', 'That is an irreversible reaction'], ['nothing happens', 'CHM-REVERSE', 'It goes both ways']] },

    'KRR-2a': { k: 'pick', q: 'Ammonium chloride is heated in a tube. White solid reappears near the cool top. Why?', o: [['ammonia and hydrogen chloride recombine as they cool', true], ['the solid evaporates and condenses unchanged', 'CHM-REVERSE', 'It breaks down into two gases first'], ['a new compound forms', 'CHM-REVERSE', 'It re-forms ammonium chloride']] },
    'KRR-2b': { k: 'pick', q: 'What can change the direction of a reversible reaction?', o: [['changing the conditions, e.g. temperature', true], ['nothing', 'CHM-REVERSE', 'Conditions change the direction'], ['changing the name of the reactants', 'CHM-REVERSE', 'Conditions do']] },

    'KRR-3a': { k: 'pick', q: 'A forward reaction is exothermic, giving out `50` kJ. The reverse reaction', o: [['is endothermic, taking in `50` kJ', true], ['is exothermic, giving out `50` kJ', 'CHM-REVENERGY', 'The reverse is the opposite'], ['takes in `100` kJ', 'CHM-REVENERGY', 'The same amount each way']] },
    'KRR-3b': { k: 'pick', q: 'Heating blue hydrated copper sulfate to make white anhydrous copper sulfate is', o: [['endothermic', true], ['exothermic', 'CHM-REVENERGY', 'It needs heating'], ['neither', 'CHM-REVENERGY', 'It takes in energy']] },

    'KRR-4a': { k: 'text', q: 'Water is added to white anhydrous copper sulfate. What two things do you see?', marks: 2,
      pts: [{ m: 'it turns blue', any: ['blue'], mis: 'CHM-REVENERGY' }, { m: 'it gets hot (exothermic)', any: ['hot|warm|warms|heat|exothermic', 'temperature rises'], mis: 'CHM-REVENERGY', not: [['cold|cools|endothermic'], 'CHM-REVENERGY', 'Adding water is the exothermic direction', 'always'] }],
      good: ['It turns blue and gets hot.'],
      bad: [['It turns white and goes cold.', 0], ['It turns blue.', 1]] },
    'KRR-4b': { k: 'pick', q: 'White anhydrous copper sulfate turning blue is a test for', o: [['water', true], ['hydrogen', 'CHM-GASTEST', 'Hydrogen gives a squeaky pop'], ['carbon dioxide', 'CHM-GASTEST', 'Limewater tests for that']] },

    'KRR-5a': { k: 'pick', q: 'Why can a reaction in an open beaker that gives off a gas not reach equilibrium?', o: [['the gas escapes, so the reverse reaction cannot happen', true], ['it is too hot', 'CHM-EQUIL', 'It needs a closed system'], ['it reaches equilibrium quickly', 'CHM-EQUIL', 'A product escapes']] },
    'KRR-5b': { k: 'pick', q: 'A closed system is one where', o: [['nothing can get in or out', true], ['the reaction has stopped', 'CHM-EQUIL', 'Both reactions continue'], ['the lid is off', 'CHM-EQUIL', 'Closed means sealed']] },

    'KRR-6a': { k: 'text', q: 'What is meant by equilibrium?', marks: 1,
      pts: [{ m: 'the forward and reverse reactions happen at the same rate', any: ['same|equal rate|rates|speed', 'rates equal|same'], mis: 'CHM-EQUIL', not: [['amounts equal|same', 'same amount|amounts', 'equal amounts', 'stopped|stops'], 'CHM-EQUIL', 'The rates are equal, not the amounts', 'always'] }],
      good: ['The forward and reverse reactions occur at the same rate.'],
      bad: [['There are equal amounts of reactants and products.', 0]] },
    'KRR-6b': { k: 'pick', q: 'At the start of a reversible reaction, only reactants are present. What happens to the forward rate as time goes on?', o: [['it falls as reactants are used up', true], ['it rises', 'CHM-EQUIL', 'Fewer reactant particles: slower'], ['it stays the same', 'CHM-EQUIL', 'Reactants are used up']] },

    'KRR-7a': { k: 'pick', q: 'At equilibrium, the amounts of reactants and products are', o: [['constant, but not usually equal', true], ['always equal', 'CHM-EQUIL', 'Constant, not equal'], ['zero', 'CHM-EQUIL', 'Both are there']] },
    'KRR-7b': { k: 'pick', q: 'Why is it called a dynamic equilibrium?', o: [['both reactions are still happening', true], ['nothing is happening', 'CHM-EQUIL', 'Both keep going at the same rate'], ['the amounts keep changing', 'CHM-EQUIL', 'The amounts stay constant']] },
  },
  MIS: {
    'CHM-REVERSE': { t: 'Thinks reactions only go one way', check: 'KRR-2a',
      clash: 'The white solid vanished at the hot bottom and came back at the cool top. Where did it come from?',
      teach: ['Reversible: products can re-form reactants (⇌)', 'Conditions change the direction', 'NH₄Cl ⇌ NH₃ + HCl'],
      g: ['What symbol shows a reversible reaction?', '⇌', 'Two half arrows.', '⇌|<=>|double arrow|two arrows|half arrows'] },
    'CHM-REVENERGY': { t: 'Gets the energy of the reverse reaction wrong', check: 'KRR-3a',
      clash: 'Heating took energy in to drive the water out. When the water goes back in, where does that energy go?',
      teach: ['Forward exothermic → reverse endothermic', 'The same amount of energy each way', 'Water on anhydrous copper sulfate: blue and hot'],
      g: ['Forward reaction endothermic, `30` kJ. Reverse?', 'exothermic, 30 kJ', 'Opposite, same amount.', 'exothermic'] },
    'CHM-EQUIL': { t: 'Thinks equilibrium means equal amounts or a stopped reaction', check: 'KRR-7a',
      clash: 'At equilibrium both reactions still run. If the amounts stay the same, what must be equal?',
      teach: ['Closed system needed', 'Forward rate = reverse rate', 'Amounts constant, usually not equal; dynamic'],
      g: ['At equilibrium, what is equal?', 'the rates', 'Forward and reverse.', 'rate|rates|speed'] },
  },
};
