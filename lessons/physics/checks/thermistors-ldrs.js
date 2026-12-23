// Check: Thermistors, LDRs and sensing circuits
module.exports = {
  lesson: 'thermistors-ldrs',
  plan: ['ptl.therm', 'ptl.ldr', 'ptl.uses', 'ptl.chain', 'ptl.which', 'ptl.calc', 'ptl.method'],
  C: {
    'ptl.therm': { t: 'Thermistor: hotter, less resistance', main: 'PTL-1a', spare: 'PTL-1b', mis: 'PH-THERM' },
    'ptl.ldr': { t: 'LDR: brighter, less resistance', main: 'PTL-2a', spare: 'PTL-2b', mis: 'PH-THERM' },
    'ptl.uses': { t: 'Uses of thermistors and LDRs', main: 'PTL-3a', spare: 'PTL-3b', mis: 'PH-THERM' },
    'ptl.chain': { t: 'The chain in a sensing circuit', main: 'PTL-4a', spare: 'PTL-4b', mis: 'PH-CHAIN' },
    'ptl.which': { t: 'Which output switches a fan, heater or lamp', main: 'PTL-5a', spare: 'PTL-5b', mis: 'PH-CHAIN' },
    'ptl.calc': { t: 'The p.d. across the fixed resistor', main: 'PTL-6a', spare: 'PTL-6b', mis: 'PH-SERIES' },
    'ptl.method': { t: 'Measuring a thermistor’s resistance', main: 'PTL-7a', spare: 'PTL-7b', mis: 'PH-THERM' },
  },
  Q: {
    'PTL-1a': { k: 'pick', q: 'The temperature of a thermistor increases. Its resistance', o: [['decreases', true], ['increases', 'PH-THERM', 'That is a metal filament; a thermistor is the opposite'], ['stays the same', 'PH-THERM', 'A thermistor’s resistance depends on temperature']] },
    'PTL-1b': { k: 'text', q: 'Describe how the resistance of a thermistor depends on temperature.', marks: 1,
      pts: [{ m: 'as temperature increases, resistance decreases', any: ['temperature increase|increases|rise|rises|higher|hotter resistance decrease|decreases|falls|lower|less|drop', 'hotter lower|less resistance', 'resistance decrease|falls|lower temperature increase|rise|hotter'], mis: 'PH-THERM', not: [['temperature increase|rises|higher resistance increase|increases|rises|higher'], 'PH-THERM', 'It is the other way: hotter means less resistance', 'always'] }],
      good: ['As the temperature increases, the resistance of the thermistor decreases.'],
      bad: [['As the temperature increases, the resistance increases.', 0]] },

    'PTL-2a': { k: 'pick', q: 'It gets dark. The resistance of an LDR', o: [['increases', true], ['decreases', 'PH-THERM', 'Less light intensity: more resistance'], ['stays the same', 'PH-THERM', 'An LDR depends on light intensity']] },
    'PTL-2b': { k: 'text', q: 'Describe how the resistance of an LDR depends on light.', marks: 1,
      pts: [{ m: 'as light intensity increases, resistance decreases', any: ['light|brighter|intensity increase|increases|rise|higher|more resistance decrease|decreases|falls|lower|less', 'brighter lower|less resistance', 'dark|darker resistance increase|higher|more|rise'], mis: 'PH-THERM', not: [['light|brighter increase|more resistance increase|increases|higher|rises'], 'PH-THERM', 'Brighter light means less resistance', 'always'] }],
      good: ['As the light intensity increases, the resistance of the LDR decreases.'],
      bad: [['More light makes the resistance increase.', 0]] },

    'PTL-3a': { k: 'pick', q: 'Which component would be used in a circuit that switches street lights on at dusk?', o: [['an LDR', true], ['a thermistor', 'PH-THERM', 'A thermistor senses temperature, not light'], ['a diode', 'PH-DIODE', 'A diode only lets current one way']] },
    'PTL-3b': { k: 'pick', q: 'A thermistor would be used in', o: [['a fire alarm', true], ['a night light', 'PH-THERM', 'That senses light: an LDR'], ['a camera’s light meter', 'PH-THERM', 'That senses light: an LDR']] },

    'PTL-4a': { k: 'text', q: 'A thermistor is in series with a fixed resistor. The temperature rises. Explain what happens to the p.d. across the fixed resistor.', marks: 3,
      pts: [{ m: 'the thermistor’s resistance falls, so the total resistance falls', any: ['thermistor resistance fall|falls|decrease|decreases|lower|less', 'total resistance fall|falls|decrease|decreases|lower'], mis: 'PH-CHAIN' },
        { m: 'so the current increases', any: ['current increase|increases|rise|rises|bigger|higher|more'], mis: 'PH-CHAIN' },
        { m: 'so the p.d. across the fixed resistor increases (V = IR)', any: ['fixed|resistor increase|increases|rise|rises|higher|bigger|up', 'fixed resistor more|higher|bigger'], mis: 'PH-CHAIN' }],
      good: ['The thermistor’s resistance falls, so the total resistance falls and the current increases. So the p.d. across the fixed resistor increases.'],
      bad: [['The p.d. goes down.', 0], ['The thermistor’s resistance falls.', 1]] },
    'PTL-4b': { k: 'pick', q: 'In a series circuit of a fixed resistor and an LDR, the light gets brighter. The p.d. across the LDR', o: [['decreases', true], ['increases', 'PH-CHAIN', 'Its resistance falls, so its share of the p.d. falls'], ['stays the same', 'PH-CHAIN', 'Its share depends on its resistance']] },

    'PTL-5a': { k: 'pick', q: 'A heater must switch on when a room gets cold. The output should be taken across', o: [['the thermistor', true], ['the fixed resistor', 'PH-CHAIN', 'The fixed resistor’s p.d. rises when it is hotter'], ['the supply', 'PH-CHAIN', 'The supply p.d. does not change']] },
    'PTL-5b': { k: 'pick', q: 'A lamp must switch on when it gets dark. The output should be taken across', o: [['the LDR', true], ['the fixed resistor', 'PH-CHAIN', 'In the dark the LDR’s resistance and p.d. rise'], ['the lamp', 'PH-CHAIN', 'The output comes from the sensing pair']] },

    'PTL-6a': { k: 'num', q: 'A `6.0` V supply, a `200` Ω fixed resistor and a thermistor of `400` Ω are in series. Calculate the p.d. across the fixed resistor.', unit: 'V', a: [2], w: { '4': ['PH-SERIES', 'That is the p.d. across the thermistor'], '3': ['PH-SERIES', 'Shared it equally; the share depends on R'], '6': ['PH-SERIES', 'The supply p.d. is shared in series'] } },
    'PTL-6b': { k: 'num', q: 'The same circuit gets hot and the thermistor falls to `100` Ω. Calculate the new p.d. across the `200` Ω fixed resistor.', unit: 'V', a: [4], w: { '2': ['PH-SERIES', 'That is the p.d. across the thermistor'], '1.5': ['PH-SERIES', 'Used the wrong total resistance'] } },

    'PTL-7a': { k: 'text', q: 'When measuring a thermistor in a beaker of water, why is the water stirred and left before each reading?', marks: 1,
      pts: [{ m: 'so the thermistor is at the same temperature as the water', any: ['thermistor same|reach|at temperature', 'same temperature', 'temperature even|evenly|throughout'], mis: 'PH-THERM' }],
      good: ['So that the thermistor is at the same temperature as the water and the thermometer.'],
      bad: [['To cool it down.', 0]] },
    'PTL-7b': { k: 'pick', q: 'To find the thermistor’s resistance at each temperature you', o: [['divide the p.d. across it by the current through it', true], ['multiply the p.d. by the current', 'PH-VIR', 'That gives power; R = V ÷ I'], ['read it from the thermometer', 'PH-VIR', 'Use R = V ÷ I']] },
  },
  MIS: {
    'PH-THERM': { t: 'Gets the thermistor or LDR the wrong way round', check: 'PTL-1a',
      clash: 'A metal filament gets more resistant when hot. Is a thermistor the same, or the opposite?',
      teach: ['Thermistor: temperature up → resistance down', 'LDR: light intensity up → resistance down', 'Thermistors sense temperature (thermostats, fire alarms); LDRs sense light (night lights)'],
      g: ['An LDR is in bright light. Is its resistance high or low?', 'low', 'More light, less resistance.'] },
    'PH-CHAIN': { t: 'Jumps steps in the sensing-circuit chain', check: 'PTL-4b',
      clash: 'If one resistance falls, what happens to the current, and then to each p.d.?',
      teach: ['Sensor resistance changes → total resistance changes → current changes', 'P.d. across the fixed resistor = I × R, so it follows the current', 'The two p.d.s add up to the supply, so the sensor’s p.d. does the opposite', 'The sensor with more resistance gets more of the p.d.'],
      g: ['The current in the circuit rises. Does the p.d. across the fixed resistor rise or fall?', 'rise', 'V = IR, with R fixed.', 'rises|increases|goes up'] },
  },
};
