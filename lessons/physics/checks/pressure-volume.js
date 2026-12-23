// Check: Pressure and volume of a gas
module.exports = {
  lesson: 'pressure-volume',
  plan: ['ppv.why', 'ppv.law', 'ppv.calc', 'ppv.vol', 'ppv.work', 'ppv.method'],
  C: {
    'ppv.why': { t: 'Smaller volume, more collisions', main: 'PPV-1a', spare: 'PPV-1b', mis: 'PH-PV' },
    'ppv.law': { t: 'pV = constant, and its conditions', main: 'PPV-2a', spare: 'PPV-2b', mis: 'PH-PV' },
    'ppv.calc': { t: 'Finding the new pressure', main: 'PPV-3a', spare: 'PPV-3b', mis: 'PH-PVCALC' },
    'ppv.vol': { t: 'Finding the new volume', main: 'PPV-4a', spare: 'PPV-4b', mis: 'PH-PVCALC' },
    'ppv.work': { t: 'Work done on a gas warms it', main: 'PPV-5a', spare: 'PPV-5b', mis: 'PH-WORKGAS' },
    'ppv.method': { t: 'Investigating pV with a syringe', main: 'PPV-6a', spare: 'PPV-6b', mis: 'PH-PV' },
  },
  Q: {
    'PPV-1a': { k: 'text', q: 'A gas is squeezed into a smaller volume at constant temperature. Explain why its pressure increases.', marks: 2,
      pts: [{ m: 'the particles hit the walls more often', any: ['more often|frequently|frequent', 'more collisions'], mis: 'PH-PV', not: [['harder|more force|faster'], 'PH-PV', 'Temperature is constant, so they are no faster and hit no harder', 'say'] },
        { m: 'because they have less distance to travel between collisions (same speed)', any: ['less|shorter distance|space', 'closer walls', 'same speed', 'smaller volume|space'] }],
      good: ['The particles move at the same speed but have less distance to travel, so they hit the walls more often.'],
      bad: [['The particles hit harder.', 0], ['They hit the walls more often.', 1]] },
    'PPV-1b': { k: 'pick', q: 'A gas at constant temperature is allowed to expand. The pressure falls because', o: [['the particles hit the walls less often', true], ['the particles slow down', 'PH-PV', 'Same temperature, same speed'], ['particles are lost', 'PH-PV', 'It is a fixed mass of gas']] },

    'PPV-2a': { k: 'pick', q: '`pV` = constant is true for', o: [['a fixed mass of gas at constant temperature', true], ['any gas, whatever happens', 'PH-PV', 'Mass and temperature must stay the same'], ['a gas being heated', 'PH-PV', 'Temperature must be constant']] },
    'PPV-2b': { k: 'pick', q: 'The volume of a fixed mass of gas is halved at constant temperature. The pressure', o: [['doubles', true], ['halves', 'PH-PV', 'Pressure and volume change in opposite ways'], ['stays the same', 'PH-PV', 'pV stays constant, so p must change']] },

    'PPV-3a': { k: 'num', q: 'A gas at `100` kPa has a volume of `60` cm³. It is compressed to `20` cm³ at constant temperature. Calculate the new pressure.', unit: 'kPa', a: [300], w: { '33.3': ['PH-PVCALC', 'Divided the wrong way: smaller volume, higher pressure'], '1.2': ['PH-PVCALC', 'Multiplied the wrong pair'] } },
    'PPV-3b': { k: 'num', q: 'A gas at `200` kPa occupies `0.030` m³. It expands to `0.12` m³ at constant temperature. Calculate the new pressure.', unit: 'kPa', a: [50], w: { '800': ['PH-PVCALC', 'Bigger volume should give lower pressure'] } },

    'PPV-4a': { k: 'num', q: 'A bubble has a volume of `0.50` cm³ at `400` kPa. It rises to where the pressure is `100` kPa. Calculate its new volume.', unit: 'cm³', a: [2], w: { '0.125': ['PH-PVCALC', 'Lower pressure should give bigger volume'] } },
    'PPV-4b': { k: 'pick', q: 'Why do bubbles get bigger as they rise to the surface of a lake?', o: [['the pressure on them falls, so their volume increases', true], ['the water warms them', 'PH-PV', 'It is the pressure that changes'], ['more air gets into them', 'PH-PV', 'The mass of gas is fixed']] },

    'PPV-5a': { k: 'text', q: 'A bicycle pump gets warm when used. Explain why.', marks: 3,
      pts: [{ m: 'work is done on the gas (by the force moving the piston)', any: ['work done', 'work'], mis: 'PH-WORKGAS' },
        { m: 'this increases the internal energy of the gas', any: ['internal energy', 'particles speed|faster', 'particles kinetic energy', 'energy gas increase|increases'], mis: 'PH-WORKGAS' },
        { m: 'so its temperature rises', any: ['temperature rise|rises|increase|increases|higher', 'hotter|warmer|heats'] }],
      good: ['Work is done on the gas when the piston pushes it, which increases its internal energy, so the temperature rises.'],
      bad: [['Friction.', 0], ['Work is done on the gas.', 1]] },
    'PPV-5b': { k: 'pick', q: 'When a piston pushes into a gas quickly, the particles that hit it', o: [['bounce off faster, so the temperature rises', true], ['slow down, so it cools', 'PH-WORKGAS', 'The moving piston speeds them up'], ['stop moving', 'PH-WORKGAS', 'They gain kinetic energy']] },

    'PPV-6a': { k: 'text', q: 'In the syringe experiment, why wait a few seconds after each push before reading the pressure?', marks: 1,
      pts: [{ m: 'so the air returns to room temperature (temperature stays constant)', any: ['room temperature', 'temperature constant|same|returns|cool', 'cool|cools'], mis: 'PH-PV' }],
      good: ['So the air returns to room temperature, keeping the temperature constant.'],
      bad: [['So it is accurate.', 0]] },
    'PPV-6b': { k: 'pick', q: 'Which result supports `pV` = constant?', o: [['`p × V` is the same for each reading', true], ['`p + V` is the same for each reading', 'PH-PV', 'It is the product that is constant'], ['`p` and `V` both rise together', 'PH-PV', 'One rises as the other falls']] },
  },
  MIS: {
    'PH-PV': { t: 'Thinks squeezing makes particles faster, or forgets the conditions', check: 'PPV-2a',
      clash: 'If the temperature stays the same, are the particles going any faster?',
      teach: ['Fixed mass, constant temperature: pV = constant', 'Smaller volume → same speed, less distance → hit walls more often → higher pressure', 'Halve V, double p'],
      g: ['Volume doubles at constant temperature. What happens to pressure?', 'halves', 'pV stays constant.', 'it halves|half|halved'] },
    'PH-PVCALC': { t: 'Gets p₁V₁ = p₂V₂ upside down', check: 'PPV-3a',
      clash: 'Squeezed into a smaller volume: should the pressure come out bigger or smaller?',
      teach: ['p₁V₁ = p₂V₂', 'Work out p₁V₁ first, then divide by the new V (or new p)', 'Check: smaller V → bigger p'],
      g: ['`100` kPa × `10` cm³ = p₂ × `5` cm³. What is p₂ in kPa?', '200', '`1000 ÷ 5 = 200`.'] },
    'PH-WORKGAS': { t: 'Cannot link work done on a gas to its temperature', check: 'PPV-5b',
      clash: 'The piston moves into the gas with a force. Is work done on the gas?',
      teach: ['Compressing a gas: a force moves the wall, so work is done on it', 'That increases the internal energy', 'So the temperature can rise'],
      g: ['Doing work on a gas increases its what energy?', 'internal', 'The particles speed up.', 'internal energy'] },
  },
};
