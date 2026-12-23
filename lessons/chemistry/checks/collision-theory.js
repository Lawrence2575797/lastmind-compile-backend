// Check: Collision theory and catalysts
module.exports = {
  lesson: 'collision-theory',
  plan: ['kct.collide', 'kct.conc', 'kct.surface', 'kct.temp', 'kct.cat', 'kct.notused', 'kct.profile'],
  C: {
    'kct.collide': { t: 'Collisions with at least the activation energy', main: 'KCT-1a', spare: 'KCT-1b', mis: 'CHM-COLLIDE' },
    'kct.conc': { t: 'Concentration and pressure: more frequent collisions', main: 'KCT-2a', spare: 'KCT-2b', mis: 'CHM-COLLIDE' },
    'kct.surface': { t: 'Surface area: more particles exposed', main: 'KCT-3a', spare: 'KCT-3b', mis: 'CHM-COLLIDE' },
    'kct.temp': { t: 'Temperature: frequency and energy of collisions', main: 'KCT-4a', spare: 'KCT-4b', mis: 'CHM-TEMPRATE' },
    'kct.cat': { t: 'A catalyst gives a lower activation energy pathway', main: 'KCT-5a', spare: 'KCT-5b', mis: 'CHM-CATALYST' },
    'kct.notused': { t: 'A catalyst is not used up', main: 'KCT-6a', spare: 'KCT-6b', mis: 'CHM-CATALYST' },
    'kct.profile': { t: 'Catalysts on a reaction profile', main: 'KCT-7a', spare: 'KCT-7b', mis: 'CHM-CATALYST' },
  },
  Q: {
    'KCT-1a': { k: 'text', q: 'What two things must happen for particles to react?', marks: 2,
      pts: [{ m: 'they must collide', any: ['collide|collision|collisions|hit'] }, { m: 'with at least the activation energy (enough energy)', any: ['activation energy', 'enough|sufficient|minimum energy'], mis: 'CHM-COLLIDE' }],
      good: ['They must collide, with at least the activation energy.'],
      bad: [['They must be hot.', 0], ['They must collide.', 1]] },
    'KCT-1b': { k: 'pick', q: 'Why do most collisions not lead to a reaction?', o: [['they do not have enough energy', true], ['the particles are too small', 'CHM-COLLIDE', 'It is about energy'], ['the particles stick together', 'CHM-COLLIDE', 'They bounce apart without enough energy']] },

    'KCT-2a': { k: 'text', q: 'Explain why a more concentrated acid reacts faster.', marks: 2,
      pts: [{ m: 'more particles in the same volume', any: ['more particles|ions|molecules', 'particles closer|crowded'], mis: 'CHM-COLLIDE' },
        { m: 'so more frequent collisions', any: ['more frequent|often collisions|collide', 'collisions per second', 'frequency'], mis: 'CHM-COLLIDE', not: [['more energy', 'faster particles', 'move faster'], 'CHM-COLLIDE', 'Concentration does not change the energy of particles', 'always'] }],
      good: ['There are more acid particles in the same volume, so there are more frequent collisions.'],
      bad: [['The particles have more energy.', 0], ['There are more particles in the same volume.', 1]] },
    'KCT-2b': { k: 'pick', q: 'Increasing the pressure of a gas reaction speeds it up because', o: [['particles are closer together, so collide more often', true], ['particles have more energy', 'CHM-COLLIDE', 'Pressure does not change the energy'], ['the activation energy falls', 'CHM-CATALYST', 'Only a catalyst does that']] },

    'KCT-3a': { k: 'pick', q: 'Why does magnesium powder react faster than a ribbon of the same mass?', o: [['more surface area, so more frequent collisions', true], ['the powder has more energy', 'CHM-COLLIDE', 'Same particles, more exposed'], ['the powder has a lower activation energy', 'CHM-CATALYST', 'It is the surface area']] },
    'KCT-3b': { k: 'pick', q: 'Cutting a cube into smaller pieces', o: [['increases the surface area to volume ratio', true], ['decreases the surface area', 'CHM-SAV', 'Cutting exposes new faces'], ['changes the mass', 'CHM-SAV', 'The mass is the same']] },

    'KCT-4a': { k: 'text', q: 'Explain why increasing the temperature increases the rate of reaction.', marks: 2,
      pts: [{ m: 'particles move faster, so collide more frequently', any: ['faster|quicker', 'frequent|frequently|often', 'frequency'], mis: 'CHM-TEMPRATE' },
        { m: 'more collisions have energy greater than or equal to the activation energy', any: ['activation energy', 'enough|sufficient energy', 'more energy'], mis: 'CHM-TEMPRATE' }],
      good: ['The particles move faster so collide more frequently, and more of the collisions have at least the activation energy.'],
      bad: [['The particles collide more.', 0], ['The particles move faster and collide more frequently.', 1]] },
    'KCT-4b': { k: 'pick', q: 'Which effect of raising the temperature matters more?', o: [['more collisions have at least the activation energy', true], ['collisions happen more often', 'CHM-TEMPRATE', 'That effect is smaller'], ['the activation energy falls', 'CHM-CATALYST', 'Temperature does not change it']] },

    'KCT-5a': { k: 'pick', q: 'How does a catalyst speed up a reaction?', o: [['it provides a pathway with a lower activation energy', true], ['it gives the particles more energy', 'CHM-CATALYST', 'It lowers the energy needed'], ['it increases the temperature', 'CHM-CATALYST', 'It gives a different route']] },
    'KCT-5b': { k: 'pick', q: 'Which catalyst decomposes hydrogen peroxide?', o: [['manganese(IV) oxide', true], ['iron', 'CHM-CATALYST', 'Iron is used in the Haber process'], ['sodium chloride', 'CHM-CATALYST', 'Different reactions need different catalysts']] },

    'KCT-6a': { k: 'pick', q: 'How could you show a catalyst is not used up?', o: [['filter, dry and reweigh it: the mass is unchanged', true], ['see that the reaction gets hot', 'CHM-CATALYST', 'That says nothing about the catalyst'], ['measure the gas volume', 'CHM-CATALYST', 'Weigh the catalyst before and after']] },
    'KCT-6b': { k: 'pick', q: 'Why are catalysts used in industry?', o: [['reactions run fast at lower temperatures, saving energy and money', true], ['they increase the amount of product at the end', 'CHM-CATALYST', 'They change the rate only'], ['they are used up and sold', 'CHM-CATALYST', 'They are not used up']] },

    'KCT-7a': { k: 'pick', q: 'On a reaction profile, what does adding a catalyst change?', o: [['the activation energy is lower', true], ['the products are lower', 'CHM-CATALYST', 'The overall energy change stays the same'], ['the reactants are higher', 'CHM-CATALYST', 'Only the hump changes']] },
    'KCT-7b': { k: 'pick', q: 'Does a catalyst change the overall energy change of a reaction?', o: [['no', true], ['yes, it makes it more exothermic', 'CHM-CATALYST', 'Reactant and product energies stay the same'], ['yes, it makes it endothermic', 'CHM-CATALYST', 'Only the activation energy changes']] },
  },
  MIS: {
    'CHM-COLLIDE': { t: 'Explains rate without frequency of collisions, or says particles gain energy', check: 'KCT-2b',
      clash: 'A more crowded room makes people bump into each other more often. Does it make each person move faster?',
      teach: ['Particles must collide with at least the activation energy', 'Concentration, pressure, surface area: more frequent collisions', 'They do not give particles more energy'],
      g: ['Why does powder react faster than lumps?', 'more surface area, so more frequent collisions', 'More particles exposed.', 'surface|frequent|often'] },
    'CHM-TEMPRATE': { t: 'Gives only one effect of temperature', check: 'KCT-4b',
      clash: 'A 10 °C rise often doubles the rate, yet barely changes how fast particles move. What else must change?',
      teach: ['Faster particles: more frequent collisions', 'More collisions with at least the activation energy', 'The second effect is the bigger one'],
      g: ['Give the bigger effect of raising the temperature.', 'more collisions have enough energy', 'More reach the activation energy.', 'activation|enough energy|energy'] },
    'CHM-CATALYST': { t: 'Thinks a catalyst adds energy, is used up, or changes the energy change', check: 'KCT-5a',
      clash: 'The catalyst is filtered off afterwards with the same mass. Could it have given energy away?',
      teach: ['A catalyst provides a pathway with lower activation energy', 'It is not used up', 'It does not change the overall energy change'],
      g: ['What does a catalyst lower?', 'the activation energy', 'A different pathway.', 'activation'] },
  },
};
