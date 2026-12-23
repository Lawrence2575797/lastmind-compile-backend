// Check: The motor effect
module.exports = {
  lesson: 'motor-effect',
  plan: ['pmt.force', 'pmt.angle', 'pmt.flhr', 'pmt.reverse', 'pmt.bil', 'pmt.findb', 'pmt.units'],
  C: {
    'pmt.force': { t: 'A current in a field feels a force', main: 'PMT-1a', spare: 'PMT-1b', mis: 'PH-MOTOR' },
    'pmt.angle': { t: 'Right angles: biggest force', main: 'PMT-2a', spare: 'PMT-2b', mis: 'PH-MOTOR' },
    'pmt.flhr': { t: 'Fleming’s left-hand rule', main: 'PMT-3a', spare: 'PMT-3b', mis: 'PH-FLHR' },
    'pmt.reverse': { t: 'Reversing the force', main: 'PMT-4a', spare: 'PMT-4b', mis: 'PH-FLHR' },
    'pmt.bil': { t: 'F = BIl', main: 'PMT-5a', spare: 'PMT-5b', mis: 'PH-BIL' },
    'pmt.findb': { t: 'Finding B', main: 'PMT-6a', spare: 'PMT-6b', mis: 'PH-BIL' },
    'pmt.units': { t: 'Tesla, and length in the field', main: 'PMT-7a', spare: 'PMT-7b', mis: 'PH-PREFIX' },
  },
  Q: {
    'PMT-1a': { k: 'text', q: 'Why does a wire carrying a current in a magnetic field feel a force?', marks: 2,
      pts: [{ m: 'the current makes its own magnetic field around the wire', any: ['current makes|produces|creates field', 'own field', 'field around wire'], mis: 'PH-MOTOR' },
        { m: 'which interacts with the magnet’s field (stronger one side, weaker the other)', any: ['interact|interacts|combine|combines', 'stronger side|one side', 'two fields'], mis: 'PH-MOTOR' }],
      good: ['The current makes a magnetic field around the wire, which combines with the magnet’s field, stronger on one side and weaker on the other, so the wire is pushed.'],
      bad: [['Magnets attract wires.', 0], ['The current makes a field.', 1]] },
    'PMT-1b': { k: 'pick', q: 'A magnet exerts a force on a current-carrying wire. The wire', o: [['exerts an equal and opposite force on the magnet', true], ['exerts no force on the magnet', 'PH-THIRDPAIR', 'Newton’s third law: forces come in pairs'], ['exerts a smaller force on the magnet', 'PH-THIRDPAIR', 'The forces are equal']] },

    'PMT-2a': { k: 'pick', q: 'The force on a current-carrying wire in a field is greatest when the wire is', o: [['at right angles to the field', true], ['parallel to the field', 'PH-MOTOR', 'Parallel gives zero force'], ['at `45°` to the field', 'PH-MOTOR', 'Greatest at 90°']] },
    'PMT-2b': { k: 'pick', q: 'A wire lies parallel to a magnetic field and carries a current. The force on it is', o: [['zero', true], ['the largest possible', 'PH-MOTOR', 'Largest at right angles'], ['along the wire', 'PH-MOTOR', 'There is no force when parallel']] },

    'PMT-3a': { k: 'pick', q: 'In Fleming’s left-hand rule, the first finger shows', o: [['the field (N to S)', true], ['the current', 'PH-FLHR', 'The second finger is current'], ['the motion', 'PH-FLHR', 'The thumb is motion']] },
    'PMT-3b': { k: 'pick', q: 'In Fleming’s left-hand rule, the thumb shows', o: [['the direction of the force (motion)', true], ['the field', 'PH-FLHR', 'The first finger is field'], ['the current', 'PH-FLHR', 'The second finger is current']] },

    'PMT-4a': { k: 'pick', q: 'Both the current and the field are reversed. The force on the wire', o: [['stays in the same direction', true], ['reverses', 'PH-FLHR', 'Two reversals cancel out'], ['becomes zero', 'PH-FLHR', 'It still has a force, same direction']] },
    'PMT-4b': { k: 'pick', q: 'Only the current is reversed. The force', o: [['reverses', true], ['stays the same', 'PH-FLHR', 'Reversing one of them reverses the force'], ['doubles', 'PH-FLHR', 'Only its direction changes']] },

    'PMT-5a': { k: 'num', q: '`0.50` m of wire carries `4.0` A at right angles to a field of `0.25` T. Calculate the force on it.', unit: 'N', a: [0.5], w: { '2': ['PH-BIL', 'Include B: F = 0.25 × 4.0 × 0.50'], '8': ['PH-BIL', 'Multiply all three: B × I × l'] } },
    'PMT-5b': { k: 'pick', q: 'In `F = BIl`, `B` is', o: [['the magnetic flux density, in tesla', true], ['the current, in amps', 'PH-BIL', 'I is the current'], ['the length of wire', 'PH-BIL', 'l is the length']] },

    'PMT-6a': { k: 'num', q: 'A force of `0.060` N acts on `5.0` cm of wire carrying `3.0` A at right angles to a field. Calculate B.', unit: 'T', a: [0.4], w: { '0.004': ['PH-PREFIX', 'Use l = 0.050 m, not 5.0'], '0.009': ['PH-BIL', 'B = F ÷ (I × l)'] } },
    'PMT-6b': { k: 'num', q: 'A wire carries `2.0` A in a `0.50` T field. The force on `0.20` m of it is? (at right angles)', unit: 'N', a: [0.2], w: { '0.05': ['PH-BIL', 'Multiply: F = B × I × l'], '20': ['PH-BIL', 'F = 0.50 × 2.0 × 0.20'] } },

    'PMT-7a': { k: 'pick', q: 'In `F = BIl`, the length `l` is', o: [['the length of wire inside the field, in metres', true], ['the whole length of the wire', 'PH-BIL', 'Only the part in the field feels the force'], ['the length in centimetres', 'PH-PREFIX', 'Use metres']] },
    'PMT-7b': { k: 'pick', q: 'The unit of magnetic flux density is the', o: [['tesla (T)', true], ['newton (N)', 'PH-BIL', 'That is force'], ['weber per amp', 'PH-BIL', 'It is the tesla']] },
  },
  MIS: {
    'PH-MOTOR': { t: 'Unsure why or when a wire feels a force', check: 'PMT-2b',
      clash: 'The wire’s circular field and the magnet’s straight field: where do they add, and where do they cancel?',
      teach: ['A current makes a field; it combines with the magnet’s field', 'The wire is pushed from the stronger side to the weaker', 'Largest force at right angles; zero when parallel'],
      g: ['Wire parallel to the field: what is the force?', '0', 'No force when parallel.', 'zero|none|no force'] },
    'PH-FLHR': { t: 'Muddles Fleming’s left-hand rule', check: 'PMT-3a',
      clash: 'FBI: First finger, seCond finger, thuMb. Which is which?',
      teach: ['Left hand, fingers at right angles', 'First finger: Field; seCond: Current; thuMb: Motion', 'Reverse one: force reverses; reverse both: no change'],
      g: ['Which finger shows current?', 'second', 'seCond finger: Current.', 'second finger|middle|middle finger'] },
    'PH-BIL': { t: 'Uses F = BIl wrongly', check: 'PMT-5b',
      clash: 'Twice the current, twice the length: how many times the force?',
      teach: ['F = B × I × l (wire at right angles)', 'B in tesla, I in A, l in m (only inside the field)', 'B = F ÷ (I × l)'],
      g: ['B = `1` T, I = `2` A, l = `3` m. F in N?', '6', '`1 × 2 × 3`.'] },
  },
};
