// Check: Moments, levers and gears
module.exports = {
  lesson: 'moments',
  plan: ['pmo.def', 'pmo.calc', 'pmo.longer', 'pmo.principle', 'pmo.balance', 'pmo.lever', 'pmo.gears'],
  C: {
    'pmo.def': { t: 'Moment: the turning effect of a force', main: 'PMO-1a', spare: 'PMO-1b', mis: 'PH-MOMENT' },
    'pmo.calc': { t: 'M = Fd', main: 'PMO-2a', spare: 'PMO-2b', mis: 'PH-MOMENT' },
    'pmo.longer': { t: 'Longer distance, less force', main: 'PMO-3a', spare: 'PMO-3b', mis: 'PH-MOMENT' },
    'pmo.principle': { t: 'The principle of moments', main: 'PMO-4a', spare: 'PMO-4b', mis: 'PH-BALANCEM' },
    'pmo.balance': { t: 'Balancing a seesaw', main: 'PMO-5a', spare: 'PMO-5b', mis: 'PH-BALANCEM' },
    'pmo.lever': { t: 'Levers as force multipliers', main: 'PMO-6a', spare: 'PMO-6b', mis: 'PH-BALANCEM' },
    'pmo.gears': { t: 'Gears', main: 'PMO-7a', spare: 'PMO-7b', mis: 'PH-GEARS' },
  },
  Q: {
    'PMO-1a': { k: 'pick', q: 'A moment is', o: [['the turning effect of a force', true], ['a short time', 'PH-MOMENT', 'In physics it means a turning effect'], ['the momentum of an object', 'PH-MOMENT', 'Momentum is mass × velocity']] },
    'PMO-1b': { k: 'pick', q: 'The distance used to calculate a moment is', o: [['the perpendicular distance from the pivot to the line of the force', true], ['the length of the object', 'PH-MOMENT', 'Measure from the pivot to the force'], ['any distance along the object', 'PH-MOMENT', 'It must be perpendicular to the force']] },

    'PMO-2a': { k: 'num', q: 'A `30` N force acts at right angles `0.25` m from the nut on a spanner. Calculate the moment.', unit: 'N m', a: [7.5], w: { '120': ['PH-MOMENT', 'Divided instead of multiplying'], '750': ['PH-MOMENT', 'Used 25 cm as 25 m'] } },
    'PMO-2b': { k: 'num', q: 'A door handle is `0.80` m from the hinge. A moment of `12` N m is needed to open it. What force is needed at the handle?', unit: 'N', a: [15], w: { '9.6': ['PH-MOMENT', 'Multiplied instead of dividing'], '0.067': ['PH-MOMENT', 'Divided d by M'] } },

    'PMO-3a': { k: 'text', q: 'Why is it easier to undo a tight nut with a longer spanner?', marks: 2,
      pts: [{ m: 'the force acts further from the pivot', any: ['further|longer|larger|bigger distance', 'further pivot|nut', 'distance increase|increases|larger|bigger'], mis: 'PH-MOMENT' },
        { m: 'so the same moment needs less force (M = Fd)', any: ['less|smaller force', 'bigger|larger|more moment', 'moment increase|increases'], mis: 'PH-MOMENT' }],
      good: ['The force acts further from the pivot, so the same moment needs a smaller force.'],
      bad: [['It is stronger.', 0], ['It is further from the nut.', 1]] },
    'PMO-3b': { k: 'pick', q: 'A force acts along a line straight through the pivot. Its moment is', o: [['zero', true], ['as large as possible', 'PH-MOMENT', 'Its perpendicular distance from the pivot is zero'], ['equal to the force', 'PH-MOMENT', 'M = F × 0 = 0']] },

    'PMO-4a': { k: 'text', q: 'State the principle of moments.', marks: 2,
      pts: [{ m: 'for an object in equilibrium (balanced)', any: ['equilibrium|balanced|balance', 'not turning'], mis: 'PH-BALANCEM' },
        { m: 'total clockwise moment = total anticlockwise moment', any: ['clockwise & anticlockwise', 'clockwise equal|equals|same anticlockwise'], mis: 'PH-BALANCEM' }],
      good: ['For an object in equilibrium, the total clockwise moment about a pivot equals the total anticlockwise moment.'],
      bad: [['Moments are forces.', 0], ['Clockwise equals anticlockwise.', 1]] },
    'PMO-4b': { k: 'pick', q: 'A balanced seesaw has', o: [['equal clockwise and anticlockwise moments', true], ['equal weights on each side', 'PH-BALANCEM', 'Different weights balance at different distances'], ['no forces on it', 'PH-BALANCED', 'Forces act; their moments balance']] },

    'PMO-5a': { k: 'num', q: 'A `400` N child sits `1.5` m from the pivot of a seesaw. How far from the pivot on the other side must a `300` N child sit to balance it?', unit: 'm', a: [2], w: { '1.125': ['PH-BALANCEM', 'The lighter child must sit further out'], '1.5': ['PH-BALANCEM', 'Different weights need different distances'] } },
    'PMO-5b': { k: 'num', q: 'A `200` N weight is `0.60` m from a pivot. What weight at `0.40` m on the other side balances it?', unit: 'N', a: [300], w: { '133.3': ['PH-BALANCEM', 'Closer to the pivot needs a bigger weight'], '200': ['PH-BALANCEM', 'Different distances need different weights'] } },

    'PMO-6a': { k: 'num', q: 'A crowbar lifts a `600` N load `0.10` m from the pivot. The effort is applied `0.60` m from the pivot. Calculate the effort force.', unit: 'N', a: [100], w: { '3600': ['PH-BALANCEM', 'The effort is further out, so it is smaller'], '60': ['PH-BALANCEM', 'Balance moments: 600 × 0.10 = F × 0.60'] } },
    'PMO-6b': { k: 'pick', q: 'A lever is a force multiplier when', o: [['the effort is further from the pivot than the load', true], ['the load is further from the pivot than the effort', 'PH-BALANCEM', 'Then the effort must be bigger than the load'], ['the pivot is in the middle, always', 'PH-BALANCEM', 'It depends on the distances']] },

    'PMO-7a': { k: 'pick', q: 'Two meshed gears turn in', o: [['opposite directions', true], ['the same direction', 'PH-GEARS', 'Meshed teeth push each other the opposite way'], ['no particular direction', 'PH-GEARS', 'They always turn opposite ways']] },
    'PMO-7b': { k: 'pick', q: 'A small gear drives a larger gear. The larger gear turns', o: [['more slowly, with a bigger moment', true], ['faster, with a bigger moment', 'PH-GEARS', 'Bigger gears turn more slowly'], ['faster, with a smaller moment', 'PH-GEARS', 'The same force at a larger radius gives a bigger moment']] },
  },
  MIS: {
    'PH-MOMENT': { t: 'Uses the wrong distance or rearranges M = Fd wrongly', check: 'PMO-1b',
      clash: 'Pushing a door near its hinge is hard. Why?',
      teach: ['Moment = force × perpendicular distance from the pivot; M = F d, in N m', 'Bigger force or further from the pivot → bigger moment', 'A force through the pivot has no moment'],
      g: ['`20` N at `0.5` m from the pivot. Moment in N m?', '10', '`20 × 0.5`.'] },
    'PH-BALANCEM': { t: 'Thinks balance needs equal forces, not equal moments', check: 'PMO-4b',
      clash: 'An adult and a small child can balance on a seesaw. How?',
      teach: ['Principle of moments: in equilibrium, clockwise = anticlockwise', 'F₁ d₁ = F₂ d₂', 'A smaller force must be further from the pivot', 'Levers: small effort far out balances a big load close in'],
      g: ['`100` N at `2` m balances a weight at `1` m. What weight, in N?', '200', '`100 × 2 = W × 1`.'] },
    'PH-GEARS': { t: 'Unsure how gears change turning effects', check: 'PMO-7b',
      clash: 'The same force at the teeth, but a bigger radius. Bigger or smaller moment?',
      teach: ['Gears transmit turning effects; meshed gears turn opposite ways', 'Larger gear: bigger moment, but turns more slowly', 'Smaller gear: smaller moment, turns faster'],
      g: ['Does a larger driven gear turn faster or slower than the small one driving it?', 'slower', 'It has more teeth to get round.', 'more slowly|slowly'] },
  },
};
