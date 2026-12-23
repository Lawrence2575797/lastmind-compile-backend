// Check: The generator effect
module.exports = {
  lesson: 'generator-effect',
  plan: ['pgn.induce', 'pgn.circuit', 'pgn.bigger', 'pgn.oppose', 'pgn.alternator', 'pgn.dynamo', 'pgn.mic'],
  C: {
    'pgn.induce': { t: 'Inducing a p.d.', main: 'PGN-1a', spare: 'PGN-1b', mis: 'PH-INDUCE' },
    'pgn.circuit': { t: 'Induced p.d. and induced current', main: 'PGN-2a', spare: 'PGN-2b', mis: 'PH-INDUCE' },
    'pgn.bigger': { t: 'A larger induced p.d.', main: 'PGN-3a', spare: 'PGN-3b', mis: 'PH-INDUCE' },
    'pgn.oppose': { t: 'The induced field opposes the change', main: 'PGN-4a', spare: 'PGN-4b', mis: 'PH-OPPOSE' },
    'pgn.alternator': { t: 'The alternator', main: 'PGN-5a', spare: 'PGN-5b', mis: 'PH-ALTDYN' },
    'pgn.dynamo': { t: 'The dynamo', main: 'PGN-6a', spare: 'PGN-6b', mis: 'PH-ALTDYN' },
    'pgn.mic': { t: 'The moving-coil microphone', main: 'PGN-7a', spare: 'PGN-7b', mis: 'PH-SPEAKER' },
  },
  Q: {
    'PGN-1a': { k: 'pick', q: 'A magnet is held still inside a coil. The induced p.d. is', o: [['zero', true], ['steady and large', 'PH-INDUCE', 'There is no movement or change'], ['alternating', 'PH-INDUCE', 'Nothing is changing, so nothing is induced']] },
    'PGN-1b': { k: 'text', q: 'What is the generator effect?', marks: 2,
      pts: [{ m: 'a potential difference is induced across a conductor', any: ['pd|voltage|potential induced', 'induced pd|voltage|current', 'induces|induce'], mis: 'PH-INDUCE' },
        { m: 'when it moves relative to a magnetic field, or the field through it changes', any: ['moves relative|through|in field', 'field changes', 'moving|moves|changing|changes'], mis: 'PH-INDUCE' }],
      good: ['A potential difference is induced across a conductor when it moves relative to a magnetic field, or when the field through it changes.'],
      bad: [['A magnet makes electricity.', 0], ['A p.d. is induced.', 1]] },

    'PGN-2a': { k: 'pick', q: 'A wire is moved through a magnetic field but is not part of a complete circuit. There is', o: [['an induced p.d., but no current', true], ['an induced current, but no p.d.', 'PH-INDUCE', 'A current needs a complete circuit'], ['nothing induced', 'PH-INDUCE', 'The p.d. is still induced across its ends']] },
    'PGN-2b': { k: 'pick', q: 'A magnet is pushed into a coil, and the meter flicks right. When it is pulled out, the meter', o: [['flicks left', true], ['flicks right again', 'PH-INDUCE', 'Reversing the movement reverses the p.d.'], ['stays at zero', 'PH-INDUCE', 'Moving it out still induces a p.d.']] },

    'PGN-3a': { k: 'text', q: 'Give two ways to increase the p.d. induced when a magnet moves into a coil.', marks: 2,
      pts: [{ m: 'move the magnet faster', any: ['faster|quicker|quickly', 'speed increase'], mis: 'PH-INDUCE' },
        { m: 'use a stronger magnet or more turns on the coil', any: ['stronger magnet', 'more turns|coils|loops', 'stronger'], mis: 'PH-INDUCE' }],
      good: ['Move the magnet faster and use a coil with more turns.'],
      bad: [['Use a bigger meter.', 0], ['Move it faster.', 1]] },
    'PGN-3b': { k: 'pick', q: 'Which would reverse the direction of the induced p.d.?', o: [['turning the magnet round so the other pole goes in', true], ['moving the magnet faster', 'PH-INDUCE', 'That makes it larger'], ['using more turns', 'PH-INDUCE', 'That makes it larger']] },

    'PGN-4a': { k: 'pick', q: 'A north pole is pushed into a coil, inducing a current. The near end of the coil becomes', o: [['a north pole, which repels the magnet', true], ['a south pole, which attracts the magnet', 'PH-OPPOSE', 'The induced field opposes the change'], ['not magnetic', 'PH-OPPOSE', 'The induced current makes its own field']] },
    'PGN-4b': { k: 'pick', q: 'Work must be done to push a magnet into a coil in a complete circuit because', o: [['the induced current’s field opposes the movement', true], ['the coil is heavy', 'PH-OPPOSE', 'It is the magnetic opposition'], ['the magnet loses energy as heat', 'PH-OPPOSE', 'The work done is transferred electrically']] },

    'PGN-5a': { k: 'pick', q: 'An alternator produces a.c. because', o: [['each side of the coil cuts the field in the opposite direction every half turn, and slip rings keep the connections fixed', true], ['it has a split-ring commutator', 'PH-ALTDYN', 'That is a dynamo, giving d.c.'], ['the magnet reverses', 'PH-ALTDYN', 'The coil turns; the magnet stays still']] },
    'PGN-5b': { k: 'pick', q: 'An alternator is turned faster. The output p.d.', o: [['has a larger peak and a higher frequency', true], ['has a larger peak but the same frequency', 'PH-ALTDYN', 'Faster turning also raises the frequency'], ['stays the same', 'PH-INDUCE', 'Faster cutting induces more']] },

    'PGN-6a': { k: 'pick', q: 'A dynamo gives d.c. because', o: [['a split-ring commutator swaps the connections every half turn', true], ['it uses slip rings', 'PH-ALTDYN', 'Slip rings give a.c.'], ['the coil does not turn', 'PH-ALTDYN', 'The coil turns in both']] },
    'PGN-6b': { k: 'pick', q: 'The induced p.d. in a turning coil is greatest when the coil is', o: [['parallel to the field, so its sides cut the lines fastest', true], ['at right angles to the field', 'PH-ALTDYN', 'Then the sides move along the lines: zero'], ['not moving', 'PH-INDUCE', 'No movement, no p.d.']] },

    'PGN-7a': { k: 'text', q: 'Explain how a moving-coil microphone works.', marks: 3,
      pts: [{ m: 'sound waves make the diaphragm vibrate', any: ['diaphragm vibrate|vibrates|vibrating', 'sound vibrates|vibrate'], mis: 'PH-SPEAKER' },
        { m: 'the attached coil moves in and out of a magnet’s field', any: ['coil moves|move', 'coil field|magnet', 'in & out'], mis: 'PH-SPEAKER' },
        { m: 'a varying p.d. is induced in the coil', any: ['induced|induces|induce', 'pd|current|voltage varies'], mis: 'PH-INDUCE' }],
      good: ['Sound waves make the diaphragm vibrate, so the coil attached to it moves in and out of the magnet’s field, which induces a p.d. that varies like the sound.'],
      bad: [['It records sound.', 0], ['The diaphragm vibrates and the coil moves.', 2]] },
    'PGN-7b': { k: 'pick', q: 'A moving-coil microphone turns', o: [['pressure variations of sound into variations in current', true], ['current into sound', 'PH-SPEAKER', 'That is a loudspeaker'], ['sound into light', 'PH-SPEAKER', 'It makes an electrical signal']] },
  },
  MIS: {
    'PH-INDUCE': { t: 'Unsure when a p.d. is induced', check: 'PGN-1a',
      clash: 'A magnet sits still in a coil. Is anything changing?',
      teach: ['A p.d. is induced only when a conductor moves relative to a field, or the field changes', 'A current flows only if the circuit is complete', 'Larger: faster, stronger magnet, more turns; reverse the movement or poles to reverse it'],
      g: ['A magnet stays still in a coil. Is a p.d. induced?', 'no', 'Nothing is changing.', 'not|none|zero'] },
    'PH-OPPOSE': { t: 'Thinks the induced field helps the change', check: 'PGN-4a',
      clash: 'If the coil attracted the magnet in, it would pull itself faster and make energy for free. Can that happen?',
      teach: ['The induced current’s field opposes the change that made it', 'Push a north pole in: the near end becomes north', 'So work is done, transferred electrically'],
      g: ['A north pole is pushed in. Is the near end of the coil N or S?', 'N', 'It repels the magnet.', 'north|n pole|north pole'] },
    'PH-ALTDYN': { t: 'Mixes up alternators and dynamos', check: 'PGN-6a',
      clash: 'Slip rings keep each end joined to the same brush. What happens when the side’s motion reverses?',
      teach: ['Alternator: slip rings, a.c. output', 'Dynamo: split-ring commutator, d.c. output', 'Peak when the coil is parallel to the field; zero at right angles'],
      g: ['Which generator uses slip rings?', 'alternator', 'It gives a.c.', 'an alternator|ac generator'] },
  },
};
