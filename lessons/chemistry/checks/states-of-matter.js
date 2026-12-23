// Check: States of matter and state symbols
module.exports = {
  lesson: 'states-of-matter',
  plan: ['ksm.model', 'ksm.change', 'ksm.forces', 'ksm.predict', 'ksm.limits', 'ksm.symbols'],
  C: {
    'ksm.model': { t: 'Particles in solids, liquids and gases', main: 'KSM-1a', spare: 'KSM-1b', mis: 'CHM-STATES' },
    'ksm.change': { t: 'Melting and boiling take in energy; freezing and condensing give it out', main: 'KSM-2a', spare: 'KSM-2b', mis: 'CHM-STATES' },
    'ksm.forces': { t: 'Stronger forces between particles, higher melting point', main: 'KSM-3a', spare: 'KSM-3b', mis: 'CHM-STATES' },
    'ksm.predict': { t: 'Predicting the state from melting and boiling points', main: 'KSM-4a', spare: 'KSM-4b', mis: 'CHM-PREDSTATE' },
    'ksm.limits': { t: 'What the particle model leaves out', main: 'KSM-5a', spare: 'KSM-5b', mis: 'CHM-STATES' },
    'ksm.symbols': { t: 'State symbols (s), (l), (g), (aq)', main: 'KSM-6a', spare: 'KSM-6b', mis: 'CHM-AQ' },
  },
  Q: {
    'KSM-1a': { k: 'pick', q: 'In a liquid, the particles are', o: [['touching, randomly arranged, moving around each other', true], ['far apart and moving quickly', 'CHM-STATES', 'That is a gas'], ['in a regular pattern, vibrating in place', 'CHM-STATES', 'That is a solid']] },
    'KSM-1b': { k: 'text', q: 'Explain why a gas can be compressed but a liquid cannot.', marks: 1,
      pts: [{ m: 'gas particles are far apart (with space between), liquid particles are touching', any: ['gas far apart|spread', 'space|spaces|gaps between', 'liquid touching|close', 'far apart'], mis: 'CHM-STATES' }],
      good: ['In a gas the particles are far apart, so they can be pushed closer, but in a liquid they are already touching.'],
      bad: [['Gases are lighter.', 0]] },

    'KSM-2a': { k: 'pick', q: 'When a liquid boils, energy is', o: [['transferred to it, to overcome the forces between particles', true], ['given out by it', 'CHM-STATES', 'That is condensing'], ['used to break the particles apart into atoms', 'CHM-STATES', 'The particles stay the same: a physical change']] },
    'KSM-2b': { k: 'pick', q: 'Melting ice is', o: [['a physical change: the water molecules are unchanged', true], ['a chemical change: new substances form', 'CHM-STATES', 'Ice and water are both H₂O'], ['a reaction that makes hydrogen', 'CHM-STATES', 'No bonds in the molecules break']] },

    'KSM-3a': { k: 'text', q: 'Substance A melts at `801` °C and substance B at `−7` °C. What does this tell you about the forces between their particles?', marks: 1,
      pts: [{ m: 'the forces between particles in A are much stronger', any: ['a stronger', 'stronger forces a', 'b weaker', 'forces stronger'], mis: 'CHM-STATES', not: [['b stronger'], 'CHM-STATES', 'Higher melting point means stronger forces', 'always'] }],
      good: ['The forces between the particles in A are much stronger than in B.'],
      bad: [['B has stronger forces.', 0]] },
    'KSM-3b': { k: 'pick', q: 'A high melting point means', o: [['a lot of energy is needed to overcome strong forces', true], ['the forces between particles are weak', 'CHM-STATES', 'Weak forces need little energy'], ['the substance is a gas', 'CHM-PREDSTATE', 'It is a solid until that high temperature']] },

    'KSM-4a': { k: 'pick', q: 'Ethanol melts at `−114` °C and boils at `78` °C. What state is it at `25` °C?', o: [['liquid', true], ['solid', 'CHM-PREDSTATE', '25 °C is above its melting point'], ['gas', 'CHM-PREDSTATE', '25 °C is below its boiling point']] },
    'KSM-4b': { k: 'pick', q: 'Chlorine melts at `−101` °C and boils at `−34` °C. What state is it at `−50` °C?', o: [['liquid', true], ['gas', 'CHM-PREDSTATE', '−50 is below −34, so it has not boiled'], ['solid', 'CHM-PREDSTATE', '−50 is above −101, so it has melted']] },

    'KSM-5a': { k: 'pick', q: 'Which is a limitation of drawing particles as solid spheres?', o: [['atoms are mostly empty space, and the forces are not shown', true], ['it shows the forces too strongly', 'CHM-STATES', 'The forces are not shown at all'], ['particles are really cubes', 'CHM-STATES', 'The problem is what the spheres leave out']] },
    'KSM-5b': { k: 'pick', q: 'The simple particle model does not show', o: [['that particles in a substance can be different sizes', true], ['that particles in a solid are close together', 'CHM-STATES', 'It does show that'], ['that gas particles move', 'CHM-STATES', 'It does show that']] },

    'KSM-6a': { k: 'pick', q: 'What does (aq) mean?', o: [['dissolved in water', true], ['a liquid', 'CHM-AQ', 'Liquid is (l); (aq) is a solution in water'], ['a gas', 'CHM-AQ', 'Gas is (g)']] },
    'KSM-6b': { k: 'pick', q: 'Which state symbol is right for salt dissolved in water?', o: [['NaCl(aq)', true], ['NaCl(l)', 'CHM-AQ', 'Liquid salt would be molten, at 801 °C'], ['NaCl(s)', 'CHM-AQ', 'Dissolved is not solid']] },
  },
  MIS: {
    'CHM-STATES': { t: 'Gets the particle model or changes of state wrong', check: 'KSM-1a',
      clash: 'Water poured into a jug takes the jug’s shape but not its whole space. What are its particles doing?',
      teach: ['Solid: regular, touching, vibrating; liquid: random, touching, moving; gas: far apart, fast', 'Melting and boiling need energy to overcome forces', 'Stronger forces: higher melting and boiling points'],
      g: ['In which state are particles far apart?', 'gas', 'Gases spread out and can be compressed.', 'gas'] },
    'CHM-PREDSTATE': { t: 'Predicts the wrong state from melting and boiling points', check: 'KSM-4a',
      clash: 'Water melts at 0 °C and boils at 100 °C. At 20 °C it is a liquid. Where does 20 sit between those two numbers?',
      teach: ['Below the melting point: solid', 'Between melting and boiling points: liquid', 'Above the boiling point: gas; watch negative numbers'],
      g: ['A substance melts at `−20` °C and boils at `5` °C. What state is it at `20` °C?', 'gas', 'Above its boiling point.', 'gas'] },
    'CHM-AQ': { t: 'Writes (l) for a solution', check: 'KSM-6a',
      clash: 'Salt water is a liquid, but the salt in it is not melted. How do you show salt dissolved in water?',
      teach: ['(s) solid, (l) liquid, (g) gas', '(aq) dissolved in water', 'Water itself is (l); things dissolved in it are (aq)'],
      g: ['What state symbol goes after hydrochloric acid, HCl dissolved in water?', '(aq)', 'It is a solution.', 'aq'] },
  },
};
