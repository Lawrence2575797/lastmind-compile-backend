// Check: Terminal velocity
module.exports = {
  lesson: 'terminal-velocity',
  plan: ['ptv.free', 'ptv.stages', 'ptv.terminal', 'ptv.parachute', 'ptv.graph', 'ptv.factors', 'ptv.estimate'],
  C: {
    'ptv.free': { t: 'Free fall without air', main: 'PTV-1a', spare: 'PTV-1b', mis: 'PH-HEAVY' },
    'ptv.stages': { t: 'Why the acceleration falls', main: 'PTV-2a', spare: 'PTV-2b', mis: 'PH-TERMINAL' },
    'ptv.terminal': { t: 'Terminal velocity', main: 'PTV-3a', spare: 'PTV-3b', mis: 'PH-TERMINAL' },
    'ptv.parachute': { t: 'Opening a parachute', main: 'PTV-4a', spare: 'PTV-4b', mis: 'PH-TERMINAL' },
    'ptv.graph': { t: 'The skydiver’s velocity–time graph', main: 'PTV-5a', spare: 'PTV-5b', mis: 'PH-VTGRAPH' },
    'ptv.factors': { t: 'What changes terminal velocity', main: 'PTV-6a', spare: 'PTV-6b', mis: 'PH-HEAVY' },
    'ptv.estimate': { t: 'Air resistance at terminal velocity', main: 'PTV-7a', spare: 'PTV-7b', mis: 'PH-TERMINAL' },
  },
  Q: {
    'PTV-1a': { k: 'pick', q: 'A hammer and a feather are dropped on the Moon, where there is no air. They', o: [['land at the same time', true], ['the hammer lands first', 'PH-HEAVY', 'With no air, all objects accelerate equally'], ['the feather floats away', 'PH-HEAVY', 'Gravity still acts on the feather']] },
    'PTV-1b': { k: 'pick', q: 'With no air resistance, a heavier object falls with', o: [['the same acceleration as a lighter one', true], ['a bigger acceleration', 'PH-HEAVY', 'Without air, all fall at 9.8 m/s²'], ['a smaller acceleration', 'PH-HEAVY', 'Mass does not change free-fall acceleration']] },

    'PTV-2a': { k: 'text', q: 'A skydiver jumps from a plane. Explain why their acceleration decreases as they speed up.', marks: 3,
      pts: [{ m: 'as speed increases, air resistance increases', any: ['speed|faster => air_resistance|drag increases|increase|bigger|more', 'air_resistance|drag increases|increase|bigger|more|grows'], mis: 'PH-TERMINAL' },
        { m: 'so the resultant force (weight − air resistance) decreases', any: ['resultant force decreases|decrease|smaller|less|falls|reduces', 'resultant smaller|less|decreases'], mis: 'PH-TERMINAL' },
        { m: 'so the acceleration decreases (F = ma)', any: ['acceleration decreases|decrease|smaller|less|falls|reduces'], mis: 'PH-TERMINAL' }],
      good: ['As their speed increases, air resistance increases, so the resultant force gets smaller, so their acceleration decreases.'],
      bad: [['Gravity gets weaker.', 0], ['Air resistance increases.', 1]] },
    'PTV-2b': { k: 'pick', q: 'Just after jumping, a skydiver’s acceleration is about `9.8` m/s² because', o: [['their speed is low, so air resistance is almost zero', true], ['their weight is largest then', 'PH-WEIGHT', 'Weight stays the same'], ['air resistance is greatest then', 'PH-TERMINAL', 'Air resistance grows with speed']] },

    'PTV-3a': { k: 'text', q: 'What is terminal velocity, and why does it happen?', marks: 2,
      pts: [{ m: 'the constant (maximum) velocity of a falling object', any: ['constant|steady|maximum|top velocity|speed', 'stops accelerating', 'no acceleration'], mis: 'PH-TERMINAL' },
        { m: 'reached when air resistance equals weight (resultant force zero)', any: ['air_resistance|drag equals|equal|balances|same weight', 'resultant force zero|0', 'forces balanced|balance'], mis: 'PH-TERMINAL', not: [['no force|forces act|acting'], 'PH-BALANCED', 'Forces still act; they balance', 'say'] }],
      good: ['It is the constant velocity a falling object reaches when air resistance equals its weight, so the resultant force is zero.'],
      bad: [['When it stops.', 0], ['When air resistance equals weight.', 1]] },
    'PTV-3b': { k: 'pick', q: 'At terminal velocity, the resultant force on a skydiver is', o: [['zero, and they are still moving', true], ['zero, so they stop', 'PH-BALANCED', 'Zero resultant means constant velocity, not stopped'], ['downwards', 'PH-TERMINAL', 'Then they would still be accelerating']] },

    'PTV-4a': { k: 'text', q: 'A skydiver at terminal velocity opens their parachute. Explain why they slow down.', marks: 2,
      pts: [{ m: 'air resistance increases above their weight', any: ['air_resistance|drag increases|bigger|greater|more weight', 'air_resistance|drag greater|bigger|more than weight', 'air_resistance|drag increases|increase'], mis: 'PH-TERMINAL' },
        { m: 'so there is a resultant force upwards, which decelerates them', any: ['resultant force up|upwards|upward', 'resultant upwards|up', 'decelerate|decelerates|deceleration'], mis: 'PH-TERMINAL' }],
      good: ['The parachute makes air resistance bigger than their weight, so there is a resultant force upwards that decelerates them.'],
      bad: [['The parachute pulls them up.', 0], ['Air resistance increases.', 1]] },
    'PTV-4b': { k: 'pick', q: 'After the parachute opens, the skydiver reaches', o: [['a new, lower terminal velocity', true], ['zero velocity in the air', 'PH-TERMINAL', 'Air resistance falls as they slow, until it equals weight again'], ['a higher terminal velocity', 'PH-TERMINAL', 'The larger area gives more air resistance at each speed']] },

    'PTV-5a': { k: 'pick', q: 'On a skydiver’s velocity–time graph before the parachute opens, the gradient', o: [['starts steep and decreases to zero', true], ['stays constant', 'PH-VTGRAPH', 'The acceleration falls as air resistance grows'], ['starts at zero and increases', 'PH-VTGRAPH', 'The acceleration is largest at the start']] },
    'PTV-5b': { k: 'pick', q: 'The flat part of a skydiver’s velocity–time graph shows', o: [['terminal velocity', true], ['the skydiver at rest', 'PH-VTGRAPH', 'A flat line above zero is constant velocity'], ['the greatest acceleration', 'PH-VTGRAPH', 'A flat line means zero acceleration']] },

    'PTV-6a': { k: 'text', q: 'Two skydivers of the same shape jump together. One has a larger mass. Explain which has the higher terminal velocity.', marks: 2,
      pts: [{ m: 'the heavier one', any: ['heavier', 'larger|bigger|greater mass'], mis: 'PH-HEAVY', not: [['lighter|smaller mass higher|faster'], 'PH-HEAVY', 'The heavier one needs more air resistance to balance', 'always'] },
        { m: 'greater weight needs more air resistance to balance, so a higher speed', any: ['greater|more|bigger weight', 'more air_resistance|drag', 'faster balance'], mis: 'PH-HEAVY' }],
      good: ['The heavier skydiver, because their greater weight needs more air resistance to balance it, which happens at a higher speed.'],
      bad: [['The lighter one.', 0], ['The heavier one.', 1]] },
    'PTV-6b': { k: 'pick', q: 'Which change gives a lower terminal velocity?', o: [['a larger area facing the air', true], ['a more streamlined shape', 'PH-HEAVY', 'Less air resistance gives a higher terminal velocity'], ['a larger mass', 'PH-HEAVY', 'More weight gives a higher terminal velocity']] },

    'PTV-7a': { k: 'num', q: 'A `70` kg skydiver falls at terminal velocity (`g = 9.8` N/kg). What is the air resistance on them?', unit: 'N', a: [686], w: { '70': ['PH-WEIGHT', 'Air resistance equals weight, in newtons'], '0': ['PH-BALANCED', 'Air resistance is not zero; it equals the weight'] } },
    'PTV-7b': { k: 'pick', q: 'A ball dropped in oil reaches terminal velocity sooner than in air because', o: [['the drag in the liquid is larger', true], ['the ball weighs more in oil', 'PH-WEIGHT', 'Its weight is the same'], ['there is no gravity in oil', 'PH-WEIGHT', 'Gravity still acts']] },
  },
  MIS: {
    'PH-HEAVY': { t: 'Thinks heavier things always fall faster, or gets terminal velocity factors backwards', check: 'PTV-1b',
      clash: 'On the Moon, with no air, does a hammer beat a feather?',
      teach: ['With no air, all objects fall at 9.8 m/s²', 'In air: bigger mass → more weight to balance → higher terminal velocity', 'Bigger area → more air resistance → lower terminal velocity'],
      g: ['Does a parachute raise or lower terminal velocity?', 'lower', 'More area, more air resistance.', 'lowers|reduces|lower it'] },
    'PH-TERMINAL': { t: 'Cannot explain the stages of a fall', check: 'PTV-3b',
      clash: 'At terminal velocity is the skydiver stopped, or moving at a steady speed?',
      teach: ['Start: only weight, acceleration 9.8 m/s²', 'Faster → more air resistance → smaller resultant → smaller acceleration', 'Air resistance = weight → zero resultant → terminal velocity', 'Parachute: air resistance > weight → decelerates to a lower terminal velocity'],
      g: ['At terminal velocity, what is the resultant force?', 'zero', 'Air resistance equals weight.', '0|none|nothing'] },
  },
};
