// Check: Circuits, charge and current
module.exports = {
  lesson: 'circuits-charge',
  plan: ['pcc.loop', 'pcc.meters', 'pcc.current', 'pcc.qit', 'pcc.units', 'pcc.same', 'pcc.find'],
  C: {
    'pcc.loop': { t: 'A circuit needs a closed loop and a p.d.', main: 'PCC-1a', spare: 'PCC-1b', mis: 'PH-LOOP' },
    'pcc.meters': { t: 'Ammeter in series, voltmeter in parallel', main: 'PCC-2a', spare: 'PCC-2b', mis: 'PH-METER' },
    'pcc.current': { t: 'Current is the rate of flow of charge', main: 'PCC-3a', spare: 'PCC-3b', mis: 'PH-USEDUP' },
    'pcc.qit': { t: 'Q = It', main: 'PCC-4a', spare: 'PCC-4b', mis: 'PH-SECONDS' },
    'pcc.units': { t: 'Minutes and milliamps first', main: 'PCC-5a', spare: 'PCC-5b', mis: 'PH-SECONDS' },
    'pcc.same': { t: 'The current is the same all round one loop', main: 'PCC-6a', spare: 'PCC-6b', mis: 'PH-USEDUP' },
    'pcc.find': { t: 'Finding current or time from charge', main: 'PCC-7a', spare: 'PCC-7b', mis: 'PH-SECONDS' },
  },
  Q: {
    'PCC-1a': { k: 'pick', q: 'A lamp, a cell and a switch are wired in a loop. The switch is open. Is there a current?', o: [['no: the loop is not closed', true], ['yes: the cell still pushes charge', 'PH-LOOP', 'Charge only flows round a closed loop'], ['only near the cell', 'PH-LOOP', 'With a gap anywhere, no charge flows anywhere']] },
    'PCC-1b': { k: 'text', q: 'State the two things a circuit needs for a current to flow.', marks: 2,
      pts: [{ m: 'a closed loop (complete circuit)', any: ['closed|complete|full loop|circuit', 'no gap|gaps'], mis: 'PH-LOOP' },
        { m: 'a source of potential difference, such as a cell', any: ['potential_difference|pd|voltage|cell|battery|supply|source'], mis: 'PH-LOOP' }],
      good: ['A closed loop and a source of potential difference such as a cell.'],
      bad: [['Wires.', 0], ['A battery.', 1]] },

    'PCC-2a': { k: 'pick', q: 'To measure the current through a lamp, the ammeter is connected', o: [['in series with the lamp', true], ['in parallel with the lamp', 'PH-METER', 'A voltmeter goes in parallel; an ammeter is in the loop'], ['anywhere outside the circuit', 'PH-METER', 'The current must flow through the ammeter']] },
    'PCC-2b': { k: 'pick', q: 'A voltmeter measuring the p.d. across a resistor is connected', o: [['in parallel with the resistor', true], ['in series with the resistor', 'PH-METER', 'Voltmeters go across a component'], ['next to the cell only', 'PH-METER', 'It goes across the component it measures']] },

    'PCC-3a': { k: 'text', q: 'Define electric current.', marks: 1,
      pts: [{ m: 'the rate of flow of (electric) charge', any: ['rate flow charge', 'charge flow|flows|passing per|each|every second', 'flow charge per second'], mis: 'PH-USEDUP', not: [['flow electricity'], 'PH-USEDUP', 'Say charge, not electricity', 'say'] }],
      good: ['Current is the rate of flow of electric charge.'],
      bad: [['The flow of electricity.', 0]] },
    'PCC-3b': { k: 'pick', q: 'In a metal wire, the charge is carried by', o: [['electrons', true], ['protons', 'PH-USEDUP', 'Protons are fixed in the nuclei'], ['atoms', 'PH-USEDUP', 'Only the free electrons move']] },

    'PCC-4a': { k: 'num', q: 'A current of `2.0` A flows for `30` s. Calculate the charge that flows.', unit: 'C', a: [60], w: { '15': ['PH-SECONDS', 'Divided instead of multiplying'], '0.067': ['PH-SECONDS', 'Divided the wrong way round'] } },
    'PCC-4b': { k: 'pick', q: 'A current of `1` A means', o: [['`1` C of charge passes each second', true], ['`1` J of energy each second', 'PH-USEDUP', 'That is a watt'], ['`1` electron each second', 'PH-USEDUP', 'An ampere is a coulomb each second']] },

    'PCC-5a': { k: 'num', q: 'A current of `0.25` A flows for `4` minutes. Calculate the charge.', unit: 'C', a: [60], w: { '1': ['PH-SECONDS', 'Used 4 minutes, not 240 s'], '16': ['PH-SECONDS', 'Divided time by current'] } },
    'PCC-5b': { k: 'num', q: 'A current of `50` mA flows for `20` s. Calculate the charge.', unit: 'C', a: [1], w: { '1000': ['PH-SECONDS', 'Used 50 mA as 50 A'], '0.4': ['PH-SECONDS', 'Divided instead of multiplying'] } },

    'PCC-6a': { k: 'pick', q: 'In a single loop with a cell and two lamps, the current is `0.3` A before the lamps. After both lamps it is', o: [['`0.3` A', true], ['`0.15` A', 'PH-USEDUP', 'Current is not used up by the lamps'], ['`0` A', 'PH-USEDUP', 'The same current flows all the way round']] },
    'PCC-6b': { k: 'text', q: 'Explain why the current is the same at every point in a single loop.', marks: 2,
      pts: [{ m: 'charge cannot pile up or be lost', any: ['charge not|cannot|cant pile|build|lost|disappear|stored|used', 'charge conserved'], mis: 'PH-USEDUP' },
        { m: 'so whatever flows in must flow out (current is not used up)', any: ['flows in flows out', 'in out', 'not used_up|used', 'same charge every point|everywhere|per second'], mis: 'PH-USEDUP', not: [['current used_up|used'], 'PH-USEDUP', 'It is energy that is transferred; current is not used up', 'always'] }],
      good: ['Charge cannot pile up or get lost, so whatever flows into a component must flow out of it; current is not used up.'],
      bad: [['The current is used up by the lamps.', 0]] },

    'PCC-7a': { k: 'num', q: '`72` C passes a point in `60` s. Calculate the current.', unit: 'A', a: [1.2], w: { '4320': ['PH-SECONDS', 'Multiplied instead of dividing'], '0.83': ['PH-SECONDS', 'Divided the wrong way round'] } },
    'PCC-7b': { k: 'num', q: 'How long does it take `500` C to pass at a current of `2.5` A?', unit: 's', a: [200], w: { '1250': ['PH-SECONDS', 'Multiplied instead of dividing'], '0.005': ['PH-SECONDS', 'Divided the wrong way round'] } },
  },
  MIS: {
    'PH-LOOP': { t: 'Thinks current can flow without a complete loop', check: 'PCC-1a',
      clash: 'If there is a gap, where would the charge go?',
      teach: ['Charge only flows round a closed loop', 'It needs a source of potential difference, such as a cell, to push it'],
      g: ['A wire is broken. Does any current flow in that loop?', 'no', 'The loop is not closed.', 'none|no current'] },
    'PH-METER': { t: 'Puts the ammeter or voltmeter in the wrong way', check: 'PCC-2b',
      clash: 'Does the ammeter count charge going through it, or compare two points?',
      teach: ['Ammeter: in series, so the current flows through it', 'Voltmeter: in parallel, across the component, to compare two points'],
      g: ['Which meter goes in parallel?', 'voltmeter', 'It measures the p.d. across a component.', 'the voltmeter|a voltmeter'] },
    'PH-USEDUP': { t: 'Thinks current is used up in a circuit', check: 'PCC-6a',
      clash: 'If current was used up, where would the charge go?',
      teach: ['Current is the rate of flow of charge (carried by electrons in a wire)', 'In one loop the current is the same everywhere', 'Energy is transferred by the components; the current is not used up'],
      g: ['The current into a lamp is `0.2` A. What is the current out of it?', '0.2', 'The same: charge is not used up.'] },
  },
};
