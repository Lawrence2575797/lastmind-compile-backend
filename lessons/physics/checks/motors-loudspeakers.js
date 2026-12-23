// Check: Electric motors and loudspeakers
module.exports = {
  lesson: 'motors-loudspeakers',
  plan: ['pml.turn', 'pml.commutator', 'pml.vertical', 'pml.faster', 'pml.speaker', 'pml.ac', 'pml.loud'],
  C: {
    'pml.turn': { t: 'Why a coil turns', main: 'PML-1a', spare: 'PML-1b', mis: 'PH-COIL' },
    'pml.commutator': { t: 'The split-ring commutator', main: 'PML-2a', spare: 'PML-2b', mis: 'PH-COMMUTATOR' },
    'pml.vertical': { t: 'No turning effect at right angles', main: 'PML-3a', spare: 'PML-3b', mis: 'PH-COIL' },
    'pml.faster': { t: 'Faster, or the other way', main: 'PML-4a', spare: 'PML-4b', mis: 'PH-COIL' },
    'pml.speaker': { t: 'How a loudspeaker works', main: 'PML-5a', spare: 'PML-5b', mis: 'PH-SPEAKER' },
    'pml.ac': { t: 'Why a loudspeaker needs a.c.', main: 'PML-6a', spare: 'PML-6b', mis: 'PH-SPEAKER' },
    'pml.loud': { t: 'Louder and higher', main: 'PML-7a', spare: 'PML-7b', mis: 'PH-PITCH' },
  },
  Q: {
    'PML-1a': { k: 'text', q: 'Explain why a coil carrying a current in a magnetic field rotates.', marks: 3,
      pts: [{ m: 'the current flows in opposite directions in the two sides', any: ['opposite directions', 'up one side down other', 'opposite ways'], mis: 'PH-COIL' },
        { m: 'so the forces on the two sides are in opposite directions', any: ['forces opposite', 'one up one down', 'opposite forces'], mis: 'PH-COIL' },
        { m: 'giving a turning effect (moment)', any: ['turning effect|moment', 'moment'], mis: 'PH-COIL' }],
      good: ['The current goes in opposite directions in the two sides, so the forces on them are opposite, one up and one down, which gives a moment that turns the coil.'],
      bad: [['The magnet pulls it round.', 0], ['The forces on the sides are opposite.', 1]] },
    'PML-1b': { k: 'pick', q: 'On a motor diagram, a cross in a wire means the current is', o: [['going into the page', true], ['coming out of the page', 'PH-COIL', 'A dot is out of the page'], ['zero', 'PH-COIL', 'It shows direction']] },

    'PML-2a': { k: 'text', q: 'What does the split-ring commutator do in a d.c. motor?', marks: 2,
      pts: [{ m: 'it reverses the current in the coil every half turn', any: ['reverses|swaps|switches current|connections', 'every half turn', 'half turn'], mis: 'PH-COMMUTATOR' },
        { m: 'so the coil keeps turning in the same direction', any: ['same direction', 'keeps turning|rotating', 'continues turning|rotating'], mis: 'PH-COMMUTATOR' }],
      good: ['It reverses the current in the coil every half turn, so the coil keeps turning in the same direction.'],
      bad: [['It holds the coil.', 0], ['It reverses the current every half turn.', 1]] },
    'PML-2b': { k: 'pick', q: 'Without a commutator, a d.c. motor coil would', o: [['turn half a turn and then rock to a stop', true], ['spin faster', 'PH-COMMUTATOR', 'The forces would start turning it back'], ['turn the other way forever', 'PH-COMMUTATOR', 'It would stop after half a turn']] },

    'PML-3a': { k: 'pick', q: 'When the plane of the coil is at right angles to the field, the forces on its sides', o: [['have no turning effect, but the coil’s motion carries it on', true], ['have the biggest turning effect', 'PH-COIL', 'The forces then pass through the axle'], ['disappear', 'PH-COIL', 'The forces are still there; their moment is zero']] },
    'PML-3b': { k: 'pick', q: 'A d.c. motor gets past the dead point because', o: [['its momentum carries it on, and the commutator then reverses the current', true], ['the current is switched off there', 'PH-COMMUTATOR', 'The commutator swaps the current'], ['the field reverses', 'PH-COMMUTATOR', 'The magnet’s field does not change']] },

    'PML-4a': { k: 'pick', q: 'Which would make a motor turn faster?', o: [['a larger current', true], ['a weaker magnet', 'PH-COIL', 'A stronger magnet speeds it up'], ['fewer turns on the coil', 'PH-COIL', 'More turns speeds it up']] },
    'PML-4b': { k: 'pick', q: 'How can a motor be made to turn the opposite way?', o: [['reverse the current or the magnetic field', true], ['reverse both the current and the field', 'PH-FLHR', 'Reversing both leaves it turning the same way'], ['use a larger current', 'PH-COIL', 'That makes it faster, not reversed']] },

    'PML-5a': { k: 'text', q: 'Explain how a loudspeaker produces sound.', marks: 3,
      pts: [{ m: 'an alternating current flows in the coil, which is in the field of a permanent magnet', any: ['current coil', 'coil magnet|field', 'alternating current|ac'], mis: 'PH-SPEAKER' },
        { m: 'there is a force on the coil that reverses as the current reverses, so it moves in and out', any: ['force coil', 'in & out', 'back & forth', 'force reverses'], mis: 'PH-SPEAKER' },
        { m: 'the cone vibrates the air, making pressure variations (a sound wave)', any: ['cone vibrates', 'vibrate|vibrates air', 'pressure variations|waves', 'sound wave'], mis: 'PH-SPEAKER' }],
      good: ['An alternating current in the coil, which sits in a permanent magnet’s field, causes a force that keeps reversing, so the coil and cone move in and out and make the air vibrate as a sound wave.'],
      bad: [['It makes noise.', 0], ['The coil is in a magnetic field, so there is a force on the coil.', 2]] },
    'PML-5b': { k: 'pick', q: 'A loudspeaker turns', o: [['variations in current into pressure variations in sound waves', true], ['sound waves into current', 'PH-SPEAKER', 'That is a microphone'], ['current into light', 'PH-SPEAKER', 'It makes sound']] },

    'PML-6a': { k: 'pick', q: 'A loudspeaker is connected to a d.c. supply. The cone', o: [['moves once and then stays still, so there is no continuous sound', true], ['vibrates normally', 'PH-SPEAKER', 'With d.c. the force never reverses'], ['vibrates faster', 'PH-SPEAKER', 'It does not vibrate at all']] },
    'PML-6b': { k: 'pick', q: 'A `440` Hz alternating current passes through a loudspeaker. The cone vibrates at', o: [['`440` Hz', true], ['`220` Hz', 'PH-SPEAKER', 'The cone vibrates at the current’s frequency'], ['`880` Hz', 'PH-SPEAKER', 'Same frequency as the current']] },

    'PML-7a': { k: 'pick', q: 'To make a loudspeaker louder', o: [['increase the size of the current', true], ['increase the frequency of the current', 'PH-PITCH', 'That raises the pitch'], ['use d.c.', 'PH-SPEAKER', 'D.c. gives no sound']] },
    'PML-7b': { k: 'pick', q: 'To give a higher pitch from a loudspeaker', o: [['increase the frequency of the current', true], ['increase the size of the current', 'PH-PITCH', 'That makes it louder'], ['use a stronger magnet', 'PH-PITCH', 'That affects loudness, not pitch']] },
  },
  MIS: {
    'PH-COIL': { t: 'Cannot explain why a motor coil turns', check: 'PML-1b',
      clash: 'Push up on one side of a wheel and down on the other. What happens?',
      teach: ['Current goes opposite ways in the two sides of the coil', 'So the forces are opposite: a moment turns the coil', 'Faster: more current, stronger magnet, more turns'],
      g: ['Are the forces on the two sides of the coil in the same or opposite directions?', 'opposite', 'The currents are opposite.', 'opposite directions'] },
    'PH-COMMUTATOR': { t: 'Unsure what the commutator does', check: 'PML-2b',
      clash: 'After half a turn the left side becomes the right side. Which way would its force push now?',
      teach: ['Split-ring commutator reverses the current in the coil every half turn', 'So each side is always pushed the same way and the coil keeps turning'],
      g: ['How often does the commutator reverse the current?', 'every half turn', 'Twice per rotation.', 'half turn|each half turn|half a turn'] },
    'PH-SPEAKER': { t: 'Unsure how a loudspeaker works', check: 'PML-5b',
      clash: 'If the force on the coil never changed direction, could the cone keep vibrating?',
      teach: ['A.c. in a coil in a permanent magnet’s field', 'Force reverses with the current: coil and cone move in and out', 'Cone vibrates the air at the current’s frequency'],
      g: ['Does a loudspeaker need a.c. or d.c.?', 'a.c.', 'The force must keep reversing.', 'ac|alternating|alternating current'] },
  },
};
