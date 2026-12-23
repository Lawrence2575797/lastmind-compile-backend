// Check: Exothermic and endothermic reactions (RP4)
module.exports = {
  lesson: 'exo-endo',
  plan: ['kxe.exo', 'kxe.endo', 'kxe.examples', 'kxe.profile', 'kxe.ea', 'kxe.practical', 'kxe.graph'],
  C: {
    'kxe.exo': { t: 'Exothermic: energy to the surroundings, temperature rises', main: 'KXE-1a', spare: 'KXE-1b', mis: 'CHM-EXOENDO' },
    'kxe.endo': { t: 'Endothermic: energy taken in, temperature falls', main: 'KXE-2a', spare: 'KXE-2b', mis: 'CHM-EXOENDO' },
    'kxe.examples': { t: 'Examples and uses', main: 'KXE-3a', spare: 'KXE-3b', mis: 'CHM-EXOENDO' },
    'kxe.profile': { t: 'Reaction profiles', main: 'KXE-4a', spare: 'KXE-4b', mis: 'CHM-PROFILE' },
    'kxe.ea': { t: 'Activation energy', main: 'KXE-5a', spare: 'KXE-5b', mis: 'CHM-PROFILE' },
    'kxe.practical': { t: 'Required practical 4: insulate, lid, stir', main: 'KXE-6a', spare: 'KXE-6b', mis: 'CHM-EXOPRAC' },
    'kxe.graph': { t: 'Reading the neutralisation graph', main: 'KXE-7a', spare: 'KXE-7b', mis: 'CHM-EXOPRAC' },
  },
  Q: {
    'KXE-1a': { k: 'text', q: 'What is an exothermic reaction?', marks: 1,
      pts: [{ m: 'one that transfers energy to the surroundings (so the temperature rises)', any: ['energy|heat to|into|out surroundings', 'transfers|releases|gives energy|heat', 'temperature rises|increases|goes up'], mis: 'CHM-EXOENDO', not: [['takes in|absorbs', 'temperature falls|decreases|drops'], 'CHM-EXOENDO', 'That is endothermic', 'always'] }],
      good: ['A reaction that transfers energy to the surroundings, so the temperature rises.'],
      bad: [['A reaction that takes in energy.', 0]] },
    'KXE-1b': { k: 'pick', q: 'The temperature of a solution rises from `21` °C to `34` °C during a reaction. The reaction is', o: [['exothermic', true], ['endothermic', 'CHM-EXOENDO', 'A rise means energy went to the surroundings'], ['neither', 'CHM-EXOENDO', 'The temperature changed']] },

    'KXE-2a': { k: 'pick', q: 'In an endothermic reaction, the temperature of the surroundings', o: [['falls', true], ['rises', 'CHM-EXOENDO', 'Energy is taken in from the surroundings'], ['stays the same', 'CHM-EXOENDO', 'Energy is taken from them']] },
    'KXE-2b': { k: 'pick', q: 'In an endothermic reaction, is energy destroyed?', o: [['no: it moves from the surroundings into the chemicals', true], ['yes: that is why it gets cold', 'CHM-EXOENDO', 'Energy is conserved'], ['yes, and some is made', 'CHM-EXOENDO', 'Energy is never made or destroyed']] },

    'KXE-3a': { k: 'pick', q: 'Which reaction is endothermic?', o: [['thermal decomposition', true], ['combustion', 'CHM-EXOENDO', 'Burning gives out energy'], ['neutralisation', 'CHM-EXOENDO', 'Neutralisation warms up']] },
    'KXE-3b': { k: 'pick', q: 'A sports injury cold pack uses', o: [['an endothermic reaction', true], ['an exothermic reaction', 'CHM-EXOENDO', 'Hand warmers use exothermic ones'], ['combustion', 'CHM-EXOENDO', 'Burning is hot']] },

    'KXE-4a': { k: 'pick', q: 'On the reaction profile for an exothermic reaction, the products are', o: [['lower in energy than the reactants', true], ['higher in energy than the reactants', 'CHM-PROFILE', 'That is endothermic'], ['at the same level as the reactants', 'CHM-PROFILE', 'Energy went to the surroundings']] },
    'KXE-4b': { k: 'pick', q: 'On a reaction profile, the overall energy change arrow goes from', o: [['the reactants level to the products level', true], ['the reactants to the peak', 'CHM-PROFILE', 'That is the activation energy'], ['the peak to the products', 'CHM-PROFILE', 'It compares reactants and products']] },

    'KXE-5a': { k: 'text', q: 'What is activation energy?', marks: 1,
      pts: [{ m: 'the minimum energy particles need (when they collide) to react', any: ['minimum|least|lowest energy', 'energy needed|need react|reaction|start'], mis: 'CHM-PROFILE' }],
      good: ['The minimum energy that particles must have when they collide in order to react.'],
      bad: [['The energy given out.', 0]] },
    'KXE-5b': { k: 'pick', q: 'On a reaction profile, the activation energy is the height from', o: [['the reactants to the top of the curve', true], ['the products to the top of the curve', 'CHM-PROFILE', 'It is measured from the reactants'], ['the reactants to the products', 'CHM-PROFILE', 'That is the overall energy change']] },

    'KXE-6a': { k: 'text', q: 'In the neutralisation practical, why is a polystyrene cup with a lid used?', marks: 1,
      pts: [{ m: 'it insulates and reduces energy lost to the surroundings, so the temperature change is accurate', any: ['insulate|insulates|insulator|insulation', 'reduce|reduces|less|stop|prevent energy|heat lost|loss', 'less heat|energy lost|loss'], mis: 'CHM-EXOPRAC' }],
      good: ['Polystyrene is an insulator and the lid reduces energy lost to the air.'],
      bad: [['So it does not break.', 0]] },
    'KXE-6b': { k: 'pick', q: 'In required practical 4, what is the independent variable?', o: [['the volume of sodium hydroxide added', true], ['the highest temperature', 'CHM-EXOPRAC', 'That is measured: dependent'], ['the volume of acid', 'CHM-EXOPRAC', 'That is kept the same']] },

    'KXE-7a': { k: 'pick', q: 'On the graph of highest temperature against volume of alkali, where the two lines cross shows', o: [['the volume that exactly neutralises the acid', true], ['the boiling point', 'CHM-EXOPRAC', 'It is the neutralisation point'], ['when the reaction started', 'CHM-EXOPRAC', 'It is where all the acid has reacted']] },
    'KXE-7b': { k: 'pick', q: 'Why does the temperature fall after the lines cross?', o: [['no acid is left, so cooler alkali just cools the mixture', true], ['the reaction becomes endothermic', 'CHM-EXOENDO', 'There is no more reaction'], ['the thermometer breaks', 'CHM-EXOPRAC', 'No more acid to react']] },
  },
  MIS: {
    'CHM-EXOENDO': { t: 'Mixes up exothermic and endothermic', check: 'KXE-1b',
      clash: 'A hand warmer heats your hands. Is energy going out of it into you, or in?',
      teach: ['Exothermic: energy out to the surroundings, temperature rises', 'Endothermic: energy in from the surroundings, temperature falls', 'Energy is always conserved'],
      g: ['Burning fuel: exothermic or endothermic?', 'exothermic', 'Energy goes to the surroundings.', 'exothermic'] },
    'CHM-PROFILE': { t: 'Misreads a reaction profile', check: 'KXE-4a',
      clash: 'In an exothermic reaction energy leaves the chemicals. Do the products end up higher or lower than the reactants?',
      teach: ['Exothermic: products below reactants; endothermic: above', 'Activation energy: reactants up to the peak', 'Overall change: reactants to products'],
      g: ['Products higher than reactants. Exothermic or endothermic?', 'endothermic', 'Energy was taken in.', 'endothermic'] },
    'CHM-EXOPRAC': { t: 'Gets the temperature-change practical wrong', check: 'KXE-6b',
      clash: 'Energy leaking out of the cup makes the temperature rise look smaller. What stops the leak?',
      teach: ['Polystyrene cup and lid: insulation, less energy lost', 'Independent: volume of alkali; dependent: highest temperature', 'Lines cross at the volume that just neutralises the acid'],
      g: ['What is measured each time in the practical?', 'the highest temperature', 'That is the dependent variable.', 'temperature'] },
  },
};
