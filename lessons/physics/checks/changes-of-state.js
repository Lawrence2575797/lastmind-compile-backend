// Check: Changes of state and internal energy
module.exports = {
  lesson: 'changes-of-state',
  plan: ['pcs.internal', 'pcs.heat', 'pcs.physical', 'pcs.mass', 'pcs.evap', 'pcs.graph', 'pcs.slope'],
  C: {
    'pcs.internal': { t: 'Internal energy', main: 'PCS-1a', spare: 'PCS-1b', mis: 'PH-INTERNAL' },
    'pcs.heat': { t: 'Heating raises temperature or changes state', main: 'PCS-2a', spare: 'PCS-2b', mis: 'PH-FLAT' },
    'pcs.physical': { t: 'Changes of state are physical', main: 'PCS-3a', spare: 'PCS-3b', mis: 'PH-PHYSICAL' },
    'pcs.mass': { t: 'Mass is conserved', main: 'PCS-4a', spare: 'PCS-4b', mis: 'PH-PHYSICAL' },
    'pcs.evap': { t: 'Evaporation cools', main: 'PCS-5a', spare: 'PCS-5b', mis: 'PH-INTERNAL' },
    'pcs.graph': { t: 'Flat parts of a heating graph', main: 'PCS-6a', spare: 'PCS-6b', mis: 'PH-FLAT' },
    'pcs.slope': { t: 'Sloping parts and specific heat capacity', main: 'PCS-7a', spare: 'PCS-7b', mis: 'PH-DTHETA' },
  },
  Q: {
    'PCS-1a': { k: 'text', q: 'Define internal energy.', marks: 1,
      pts: [{ m: 'the total kinetic and potential energy of all the particles in a system', any: ['kinetic & potential', 'total energy particles'], mis: 'PH-INTERNAL' }],
      good: ['The total kinetic energy and potential energy of all the particles in a system.'],
      bad: [['How hot something is.', 0]] },
    'PCS-1b': { k: 'pick', q: 'Internal energy is', o: [['the total kinetic and potential energy of the particles', true], ['the same as temperature', 'PH-INTERNAL', 'Temperature relates to the average kinetic energy only'], ['only the kinetic energy of the particles', 'PH-INTERNAL', 'It includes the potential energy too']] },

    'PCS-2a': { k: 'pick', q: 'Heating a substance can do which two things?', o: [['raise its temperature or change its state', true], ['make its particles bigger or heavier', 'PH-PARTICLE', 'The particles stay the same size and mass'], ['create new particles or destroy them', 'PH-PHYSICAL', 'The number of particles does not change']] },
    'PCS-2b': { k: 'pick', q: 'When a substance’s temperature rises, its particles', o: [['move faster', true], ['get bigger', 'PH-PARTICLE', 'The particles stay the same size'], ['get hotter themselves', 'PH-PARTICLE', 'Say they move faster']] },

    'PCS-3a': { k: 'text', q: 'Why is melting a physical change, not a chemical change?', marks: 1,
      pts: [{ m: 'no new substance is made and it can be reversed', any: ['no new substance|substances|product', 'reversible|reversed|reverse|back|recover', 'same substance'], mis: 'PH-PHYSICAL' }],
      good: ['No new substance is made, and the substance gets back its original properties if it freezes again.'],
      bad: [['Because it gets hot.', 0]] },
    'PCS-3b': { k: 'pick', q: 'Which is a physical change?', o: [['water boiling', true], ['wood burning', 'PH-PHYSICAL', 'A new substance is made: chemical'], ['iron rusting', 'PH-PHYSICAL', 'A new substance is made: chemical']] },

    'PCS-4a': { k: 'pick', q: '`50` g of ice melts completely. The mass of water made is', o: [['`50` g', true], ['less than `50` g', 'PH-PHYSICAL', 'Mass is conserved: the number of particles is unchanged'], ['more than `50` g', 'PH-PHYSICAL', 'No particles are added']] },
    'PCS-4b': { k: 'pick', q: 'In a change of state, which does NOT change?', o: [['the mass', true], ['the density', 'PH-PHYSICAL', 'Spacing changes, so density changes'], ['the volume', 'PH-PHYSICAL', 'Spacing changes, so volume changes']] },

    'PCS-5a': { k: 'text', q: 'Explain why sweating cools you down.', marks: 2,
      pts: [{ m: 'the fastest (most energetic) particles escape from the surface', any: ['fastest|fast|faster|energetic|most energy particles|molecules escape|leave|evaporate', 'fastest escape|leave'], mis: 'PH-INTERNAL' },
        { m: 'so the average kinetic energy of those left falls: it is cooler', any: ['average kinetic energy falls|decreases|lower|drops', 'left|remaining slower|cooler|colder', 'left|remaining less energy', 'temperature falls|drops|decreases'], mis: 'PH-INTERNAL' }],
      good: ['The fastest particles escape from the surface of the sweat, so the average kinetic energy of the particles left falls and the skin is cooled.'],
      bad: [['Water is cold.', 0], ['The sweat evaporates.', 0]] },
    'PCS-5b': { k: 'pick', q: 'Evaporation happens', o: [['at any temperature, from the surface', true], ['only at the boiling point', 'PH-INTERNAL', 'Boiling is at one temperature; evaporation happens at any'], ['only in a gas', 'PH-INTERNAL', 'It is liquid particles escaping from the surface']] },

    'PCS-6a': { k: 'text', q: 'A heating graph for ice has a flat part at `0` °C. Explain why the temperature stays constant there.', marks: 2,
      pts: [{ m: 'the energy is changing the state (breaking forces between particles)', any: ['change|changing state', 'melting|melt', 'break|breaks|breaking|weaken|weakens forces|bonds'], mis: 'PH-FLAT' },
        { m: 'it increases the potential energy, not the kinetic energy', any: ['potential energy', 'not kinetic', 'kinetic energy same|constant|unchanged', 'kinetic energy not increase'], mis: 'PH-FLAT' }],
      good: ['The energy is changing the state by breaking the forces between particles, so it increases their potential energy, not their kinetic energy.'],
      bad: [['The heater stopped.', 0], ['The ice is melting.', 1]] },
    'PCS-6b': { k: 'pick', q: 'On a heating graph, the flat parts show', o: [['a change of state, with the temperature constant', true], ['the substance cooling down', 'PH-FLAT', 'Energy is still going in'], ['the particles moving faster', 'PH-FLAT', 'That is the sloping parts']] },

    'PCS-7a': { k: 'num', q: '`2.0` kg of water is heated with `168 000` J. The specific heat capacity of water is `4200` J/kg °C. Calculate the temperature rise.', unit: '°C', a: [20], w: { '80': ['PH-DTHETA', 'Forgot to divide by the mass'], '0.05': ['PH-DTHETA', 'Divided the wrong way up'] } },
    'PCS-7b': { k: 'pick', q: 'On a heating graph for water, the ice part is steeper than the liquid water part because', o: [['ice has a smaller specific heat capacity', true], ['ice has a bigger specific heat capacity', 'PH-SHCDEF', 'A bigger c would warm more slowly'], ['ice is changing state', 'PH-FLAT', 'Changing state is the flat part']] },
  },
  MIS: {
    'PH-INTERNAL': { t: 'Mixes up internal energy with temperature', check: 'PCS-1b',
      clash: 'Melting ice stays at 0 °C while energy goes in. Where does that energy go?',
      teach: ['Internal energy = total kinetic + potential energy of all the particles', 'Temperature relates to average kinetic energy only', 'Evaporation: the fastest particles escape, so those left are cooler'],
      g: ['Name the two kinds of energy in internal energy.', 'kinetic and potential', 'Kinetic from movement, potential from spacing and forces.', 'potential and kinetic'] },
    'PH-FLAT': { t: 'Thinks temperature must rise whenever energy goes in', check: 'PCS-6b',
      clash: 'A pan of water keeps boiling at 100 °C on a hot hob. Why not hotter?',
      teach: ['Sloping parts: temperature rising, kinetic energy increasing', 'Flat parts: changing state, potential energy increasing, temperature constant'],
      g: ['On a flat part, which energy of the particles is increasing?', 'potential', 'The energy breaks forces between particles.', 'potential energy'] },
    'PH-PHYSICAL': { t: 'Thinks changes of state make new substances or change mass', check: 'PCS-4b',
      clash: 'Freeze melted ice again: what do you get back?',
      teach: ['Changes of state are physical: no new substance; reversible', 'Mass is conserved: same number of particles', 'Volume and density do change, because spacing changes'],
      g: ['`10` g of water boils away completely. What mass of steam is made, in g?', '10', 'Mass is conserved.'] },
  },
};
