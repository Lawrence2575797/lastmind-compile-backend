// Check: Series and parallel circuits
module.exports = {
  lesson: 'series-parallel',
  plan: ['psp.sI', 'psp.sV', 'psp.sR', 'psp.scalc', 'psp.pV', 'psp.pI', 'psp.pR', 'psp.house'],
  C: {
    'psp.sI': { t: 'Series: the same current everywhere', main: 'PSP-1a', spare: 'PSP-1b', mis: 'PH-SERIES' },
    'psp.sV': { t: 'Series: the p.d. is shared', main: 'PSP-2a', spare: 'PSP-2b', mis: 'PH-SERIES' },
    'psp.sR': { t: 'Series: resistances add', main: 'PSP-3a', spare: 'PSP-3b', mis: 'PH-PARALLEL' },
    'psp.scalc': { t: 'Working through a series circuit', main: 'PSP-4a', spare: 'PSP-4b', mis: 'PH-SERIES' },
    'psp.pV': { t: 'Parallel: the same p.d. across each branch', main: 'PSP-5a', spare: 'PSP-5b', mis: 'PH-PARA' },
    'psp.pI': { t: 'Parallel: branch currents add', main: 'PSP-6a', spare: 'PSP-6b', mis: 'PH-PARA' },
    'psp.pR': { t: 'Parallel: total resistance less than the smallest', main: 'PSP-7a', spare: 'PSP-7b', mis: 'PH-PARALLEL' },
    'psp.house': { t: 'Why houses are wired in parallel', main: 'PSP-8a', spare: 'PSP-8b', mis: 'PH-PARA' },
  },
  Q: {
    'PSP-1a': { k: 'pick', q: 'Three lamps are in series. The current through the first is `0.2` A. The current through the third is', o: [['`0.2` A', true], ['less than `0.2` A', 'PH-USEDUP', 'Current is not used up'], ['`0.6` A', 'PH-SERIES', 'Currents add in parallel branches, not in series']] },
    'PSP-1b': { k: 'pick', q: 'In a series circuit, the current is', o: [['the same through each component', true], ['shared between the components', 'PH-SERIES', 'The p.d. is shared; the current is the same'], ['biggest near the cell', 'PH-USEDUP', 'It is the same all the way round']] },

    'PSP-2a': { k: 'num', q: 'A `9.0` V battery is connected to two lamps in series. One lamp has `5.5` V across it. What is the p.d. across the other?', unit: 'V', a: [3.5], w: { '9': ['PH-SERIES', 'In series the p.d. is shared'], '14.5': ['PH-SERIES', 'Added instead of subtracting'] } },
    'PSP-2b': { k: 'pick', q: 'In series, the component with the bigger resistance gets', o: [['the bigger share of the p.d.', true], ['the smaller share of the p.d.', 'PH-SERIES', 'V = IR with the same I: bigger R, bigger V'], ['the same p.d. as the others', 'PH-SERIES', 'The share depends on the resistance']] },

    'PSP-3a': { k: 'num', q: 'Resistors of `4` Ω, `6` Ω and `10` Ω are in series. What is the total resistance?', unit: 'Ω', a: [20], w: { '1.94': ['PH-PARALLEL', 'That is the parallel total'], '6.67': ['PH-PARALLEL', 'Took the mean, not the sum'] } },
    'PSP-3b': { k: 'text', q: 'Explain why adding a resistor in series increases the total resistance.', marks: 1,
      pts: [{ m: 'the charge has to pass through every resistor, so each one makes it harder to flow', any: ['charge|current|electrons go|pass|through every|each|all|both|more resistor|resistors', 'more resistors|resistance pass|through', 'harder flow'], mis: 'PH-PARALLEL' }],
      good: ['The charge has to pass through every resistor, so each one makes it harder to flow.'],
      bad: [['There are more paths.', 0]] },

    'PSP-4a': { k: 'num', q: 'A `12` V supply is connected to `2` Ω and `4` Ω resistors in series. Calculate the current.', unit: 'A', a: [2], w: { '6': ['PH-SERIES', 'Used only the 2 Ω resistor'], '3': ['PH-SERIES', 'Used only the 4 Ω resistor'], '72': ['PH-VIR', 'Multiplied instead of dividing'] } },
    'PSP-4b': { k: 'num', q: 'A `6.0` V supply is connected to `10` Ω and `20` Ω resistors in series. Calculate the p.d. across the `20` Ω resistor.', unit: 'V', a: [4], w: { '6': ['PH-SERIES', 'The p.d. is shared in series'], '2': ['PH-SERIES', 'That is the p.d. across the 10 Ω resistor'], '3': ['PH-SERIES', 'Shared it equally; the share depends on R'] } },

    'PSP-5a': { k: 'pick', q: 'Two lamps are in parallel with a `6` V battery. The p.d. across each lamp is', o: [['`6` V', true], ['`3` V', 'PH-PARA', 'Sharing is for series; in parallel each branch gets the full p.d.'], ['`12` V', 'PH-PARA', 'Each branch has the same p.d. as the supply']] },
    'PSP-5b': { k: 'num', q: 'A `12` V supply is connected across a `6` Ω resistor and a `3` Ω resistor in parallel. Calculate the current through the `3` Ω resistor.', unit: 'A', a: [4], w: { '1.33': ['PH-PARA', 'Added the resistances as if in series'], '2': ['PH-PARA', 'Used the 6 Ω branch'], '6': ['PH-PARA', 'That is the total current'] } },

    'PSP-6a': { k: 'num', q: 'Branch currents in a parallel circuit are `0.5` A, `0.3` A and `0.2` A. What is the current from the supply?', unit: 'A', a: [1], w: { '0.33': ['PH-PARA', 'Took the mean'], '0.5': ['PH-PARA', 'Took the biggest branch only'] } },
    'PSP-6b': { k: 'pick', q: 'In a parallel circuit, the current from the supply is', o: [['the sum of the branch currents', true], ['the same as each branch current', 'PH-PARA', 'That is true in series'], ['shared equally between branches', 'PH-PARA', 'Each branch current depends on its resistance']] },

    'PSP-7a': { k: 'pick', q: 'A `10` Ω resistor and a `20` Ω resistor are in parallel. The total resistance is', o: [['less than `10` Ω', true], ['`30` Ω', 'PH-PARALLEL', 'That is them in series'], ['`15` Ω', 'PH-PARALLEL', 'In parallel it is less than the smallest']] },
    'PSP-7b': { k: 'text', q: 'Explain why adding a resistor in parallel decreases the total resistance.', marks: 2,
      pts: [{ m: 'it gives the charge another path', any: ['another|extra|more path|paths|route|branch|way'], mis: 'PH-PARALLEL' },
        { m: 'so more current flows for the same p.d.', any: ['more|bigger|greater|larger total current', 'current increase|increases|rises'], mis: 'PH-PARALLEL' }],
      good: ['It gives the charge another path, so more total current flows for the same p.d., and R = V ÷ I is smaller.'],
      bad: [['There is more resistance.', 0], ['It adds another path.', 1]] },

    'PSP-8a': { k: 'text', q: 'Give two reasons why lights in a house are wired in parallel.', marks: 2,
      pts: [{ m: 'each gets the full mains p.d.', any: ['full|same|whole pd|potential_difference|voltage|mains|230', 'same voltage'], mis: 'PH-PARA' },
        { m: 'each can be switched on and off on its own, and if one breaks the others still work', any: ['switched|switch separately|independently|own|individually', 'one breaks|fails|blows others|rest still work|on', 'others still work|on'], mis: 'PH-PARA' }],
      good: ['Each light gets the full mains p.d., and each can be switched on and off on its own; if one breaks, the others still work.'],
      bad: [['It is cheaper.', 0], ['If one breaks, the others still work.', 1]] },
    'PSP-8b': { k: 'pick', q: 'A string of fairy lights all go out when one bulb breaks. They are wired', o: [['in series', true], ['in parallel', 'PH-PARA', 'In parallel the other branches would still work'], ['with no cell', 'PH-LOOP', 'The broken bulb leaves a gap in the only loop']] },
  },
  MIS: {
    'PH-SERIES': { t: 'Thinks the current is shared in series, or the p.d. is not', check: 'PSP-1b',
      clash: 'In one single loop, does every coulomb go through every lamp?',
      teach: ['Series: the same current through each component', 'The supply p.d. is shared; the bigger resistance gets the bigger share', 'Total resistance = sum'],
      g: ['A `6` V battery and two identical lamps in series. What is the p.d. across each, in V?', '3', 'The 6 V is shared equally.'] },
    'PH-PARA': { t: 'Thinks the p.d. is shared in parallel, or the currents are not added', check: 'PSP-6b',
      clash: 'Each branch is joined straight across the cell. So what p.d. does each one get?',
      teach: ['Parallel: the same p.d. across each branch as the supply', 'Total current = sum of the branch currents', 'Each branch works on its own: if one breaks, the others still work'],
      g: ['Branches carry `2` A and `3` A. What is the supply current, in A?', '5', 'Branch currents add.'] },
  },
};
