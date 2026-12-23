// Check: Particle motion and gas pressure
module.exports = {
  lesson: 'gas-pressure',
  plan: ['pgp.motion', 'pgp.cause', 'pgp.temp', 'pgp.explain', 'pgp.average', 'pgp.uses'],
  C: {
    'pgp.motion': { t: 'Random motion of gas particles', main: 'PGP-1a', spare: 'PGP-1b', mis: 'PH-GASP' },
    'pgp.cause': { t: 'Pressure from collisions with the walls', main: 'PGP-2a', spare: 'PGP-2b', mis: 'PH-GASP' },
    'pgp.temp': { t: 'Hotter gas, higher pressure', main: 'PGP-3a', spare: 'PGP-3b', mis: 'PH-GASP' },
    'pgp.explain': { t: 'More often and harder', main: 'PGP-4a', spare: 'PGP-4b', mis: 'PH-OFTEN' },
    'pgp.average': { t: 'Temperature and average kinetic energy', main: 'PGP-5a', spare: 'PGP-5b', mis: 'PH-INTERNAL' },
    'pgp.uses': { t: 'Heated and cooled containers', main: 'PGP-6a', spare: 'PGP-6b', mis: 'PH-OFTEN' },
  },
  Q: {
    'PGP-1a': { k: 'pick', q: 'Gas particles move', o: [['randomly, in all directions, at a range of speeds', true], ['all in the same direction', 'PH-GASP', 'The motion is random'], ['only when heated', 'PH-GASP', 'They are always moving']] },
    'PGP-1b': { k: 'pick', q: 'Pressure is', o: [['force ÷ area', true], ['force × area', 'PH-GASP', 'Divide the force by the area'], ['area ÷ force', 'PH-GASP', 'It is force on each square metre']] },

    'PGP-2a': { k: 'text', q: 'Explain how a gas exerts a pressure on the walls of its container.', marks: 2,
      pts: [{ m: 'particles collide with the walls', any: ['particles|molecules collide|hit|bump walls|container|sides', 'collisions walls|container'], mis: 'PH-GASP' },
        { m: 'each collision exerts a force; force ÷ area is the pressure', any: ['force', 'push|pushes'], mis: 'PH-GASP' }],
      good: ['The particles collide with the walls, and each collision pushes on the wall with a force; the total force on each unit of area is the pressure.'],
      bad: [['The gas is squashed.', 0], ['The particles hit the walls.', 1]] },
    'PGP-2b': { k: 'pick', q: 'The total force from gas pressure acts', o: [['at right angles to the walls', true], ['only on the bottom of the container', 'PH-GASP', 'Particles hit every wall'], ['along the walls', 'PH-GASP', 'It acts at right angles to each surface']] },

    'PGP-3a': { k: 'pick', q: 'A sealed can of gas is heated. Its volume does not change. The pressure', o: [['increases', true], ['decreases', 'PH-GASP', 'Faster particles hit the walls harder and more often'], ['stays the same', 'PH-GASP', 'Temperature affects the collisions']] },
    'PGP-3b': { k: 'pick', q: 'A sealed bottle of air is put in a fridge. The pressure inside', o: [['falls', true], ['rises', 'PH-GASP', 'Cooler: fewer, gentler collisions'], ['stays the same', 'PH-GASP', 'Temperature affects the collisions']] },

    'PGP-4a': { k: 'text', q: 'Explain why the pressure of a gas in a sealed container increases when it is heated.', marks: 3,
      pts: [{ m: 'the particles move faster (more kinetic energy)', any: ['faster|quicker', 'speed increase|increases|rises', 'more kinetic energy', 'kinetic energy increase|increases|higher|rise'], mis: 'PH-OFTEN', not: [['particles expand|bigger|grow'], 'PH-PARTICLE', 'The particles do not get bigger', 'always'] },
        { m: 'they hit the walls more often', any: ['more often|frequently|frequent', 'more collisions per|each second', 'collide more'], mis: 'PH-OFTEN' },
        { m: 'and with more force', any: ['more force|forcefully', 'harder', 'bigger|greater|larger force'], mis: 'PH-OFTEN' }],
      good: ['The particles move faster, so they hit the walls more often and with more force, so the pressure increases.'],
      bad: [['The particles expand.', 0], ['The particles move faster.', 1]] },
    'PGP-4b': { k: 'pick', q: 'When a gas at fixed volume is heated, the particles hit the walls', o: [['more often and harder', true], ['more often, but with the same force', 'PH-OFTEN', 'Faster particles also hit harder'], ['less often, but harder', 'PH-OFTEN', 'Faster particles reach the walls more often']] },

    'PGP-5a': { k: 'pick', q: 'The temperature of a gas is related to', o: [['the average kinetic energy of its particles', true], ['the size of its particles', 'PH-PARTICLE', 'Particle size does not change'], ['the number of particles', 'PH-INTERNAL', 'It is about how fast they move']] },
    'PGP-5b': { k: 'pick', q: 'A gas gets hotter. Which is true?', o: [['the average speed rises, though some particles are still slow', true], ['every particle is faster than before', 'PH-INTERNAL', 'It is the average that rises; there is still a range'], ['the particles stop colliding', 'PH-GASP', 'They collide more']] },

    'PGP-6a': { k: 'text', q: 'Why can an aerosol can burst if it is left in a fire?', marks: 2,
      pts: [{ m: 'the gas gets hotter, so its pressure rises', any: ['pressure increase|increases|rises|rise|higher|builds', 'pressure'], mis: 'PH-OFTEN' },
        { m: 'because the particles hit the walls more often and harder', any: ['more often|frequently', 'frequently', 'harder', 'more force', 'faster'], mis: 'PH-OFTEN' }],
      good: ['The gas gets hotter, so the particles move faster and hit the walls more often and harder, so the pressure rises until the can bursts.'],
      bad: [['The can melts.', 0], ['The pressure rises.', 1]] },
    'PGP-6b': { k: 'pick', q: 'A car tyre’s pressure is higher after a long drive because', o: [['the air inside is warmer', true], ['more air has got in', 'PH-GASP', 'The amount of air is unchanged'], ['the particles are bigger', 'PH-PARTICLE', 'Particles do not grow']] },
  },
  MIS: {
    'PH-GASP': { t: 'Unsure what causes gas pressure', check: 'PGP-2b',
      clash: 'Nothing is pushing the inside of a balloon except the air. What is the air doing?',
      teach: ['Gas particles move randomly at high speed', 'They collide with the walls; each collision is a tiny force', 'Total force at right angles to the wall ÷ area = pressure'],
      g: ['What do gas particles collide with to make pressure?', 'the walls', 'The walls of the container.', 'walls|container|sides'] },
    'PH-OFTEN': { t: 'Gives only half the collision explanation', check: 'PGP-4b',
      clash: 'Faster particles: do they reach the walls more often, hit harder, or both?',
      teach: ['Hotter → particles faster', '→ hit the walls more often', '→ and with more force', '→ pressure rises (at fixed volume)'],
      g: ['Heating a gas makes its particles hit the walls more often and with more what?', 'force', 'They are moving faster.', 'more force|harder'] },
  },
};
