// Check: Forces and elasticity
module.exports = {
  lesson: 'elasticity',
  plan: ['pex.forces', 'pex.elastic', 'pex.hooke', 'pex.k', 'pex.graph', 'pex.limit', 'pex.rp6'],
  C: {
    'pex.forces': { t: 'More than one force to change shape', main: 'PEX-1a', spare: 'PEX-1b', mis: 'PH-DEFORM' },
    'pex.elastic': { t: 'Elastic and inelastic deformation', main: 'PEX-2a', spare: 'PEX-2b', mis: 'PH-DEFORM' },
    'pex.hooke': { t: 'F = ke', main: 'PEX-3a', spare: 'PEX-3b', mis: 'PH-CM' },
    'pex.k': { t: 'Finding the spring constant', main: 'PEX-4a', spare: 'PEX-4b', mis: 'PH-EXT' },
    'pex.graph': { t: 'The force–extension graph', main: 'PEX-5a', spare: 'PEX-5b', mis: 'PH-HOOKEGRAPH' },
    'pex.limit': { t: 'Limit of proportionality and elastic limit', main: 'PEX-6a', spare: 'PEX-6b', mis: 'PH-LIMIT' },
    'pex.rp6': { t: 'Required practical 6', main: 'PEX-7a', spare: 'PEX-7b', mis: 'PH-RP6' },
  },
  Q: {
    'PEX-1a': { k: 'text', q: 'Why must more than one force act on a stationary object to stretch it?', marks: 1,
      pts: [{ m: 'one force alone would just move the object', any: ['one|single force move|moves|accelerate', 'would move', 'just move'], mis: 'PH-DEFORM' }],
      good: ['One force on its own would just make the object move, not change its shape.'],
      bad: [['To make it stronger.', 0]] },
    'PEX-1b': { k: 'pick', q: 'To stretch a spring hanging from a clamp, the forces acting are', o: [['the weight pulling down and the clamp pulling up', true], ['only the weight pulling down', 'PH-DEFORM', 'With only one force it would fall'], ['only the clamp pulling up', 'PH-DEFORM', 'A pull at each end is needed']] },

    'PEX-2a': { k: 'pick', q: 'A spring returns to its original length when the load is removed. It was', o: [['elastically deformed', true], ['inelastically deformed', 'PH-DEFORM', 'Inelastic means it would not return'], ['not deformed', 'PH-DEFORM', 'It was stretched, then returned']] },
    'PEX-2b': { k: 'pick', q: 'Which is an example of inelastic deformation?', o: [['a lump of clay squashed into a new shape', true], ['a rubber band stretched then released', 'PH-DEFORM', 'It returns to its shape: elastic'], ['a diving board bending then springing back', 'PH-DEFORM', 'It returns to its shape: elastic']] },

    'PEX-3a': { k: 'num', q: 'A spring with spring constant `50` N/m is stretched by `0.12` m. Calculate the force.', unit: 'N', a: [6], w: { '416.7': ['PH-CM', 'Divided instead of multiplying'], '600': ['PH-CM', 'Used 12 cm, not 0.12 m'] } },
    'PEX-3b': { k: 'num', q: 'A spring has a spring constant of `25` N/m. A `5.0` N force stretches it. Calculate the extension in metres.', unit: 'm', a: [0.2], w: { '125': ['PH-CM', 'Multiplied instead of dividing'], '5': ['PH-CM', 'Divided k by F'] } },

    'PEX-4a': { k: 'num', q: 'A `6.0` N force stretches a spring by `15` cm. Calculate the spring constant.', unit: 'N/m', a: [40], w: { '0.4': ['PH-CM', 'Used 15 cm, not 0.15 m'], '0.025': ['PH-CM', 'Divided extension by force'] } },
    'PEX-4b': { k: 'num', q: 'A spring is `10.0` cm long. A `4.0` N load makes it `18.0` cm long. Calculate its spring constant.', unit: 'N/m', a: [50], w: { '22.2': ['PH-EXT', 'Used the length 18 cm, not the 8 cm extension'], '0.5': ['PH-CM', 'Used 8 cm, not 0.08 m'] } },

    'PEX-5a': { k: 'pick', q: 'A graph of force (y) against extension (x) for a spring is a straight line through the origin. Its gradient is', o: [['the spring constant', true], ['the extension', 'PH-HOOKEGRAPH', 'Gradient = force ÷ extension = k'], ['the energy stored', 'PH-HOOKEGRAPH', 'The energy is the area under the line']] },
    'PEX-5b': { k: 'pick', q: 'On a force–extension graph, a steeper line means the spring is', o: [['stiffer (larger k)', true], ['easier to stretch', 'PH-HOOKEGRAPH', 'Steeper: more force for each metre'], ['past its elastic limit', 'PH-LIMIT', 'Past the limit, the line curves']] },

    'PEX-6a': { k: 'text', q: 'What is meant by the limit of proportionality?', marks: 1,
      pts: [{ m: 'the point beyond which force is no longer proportional to extension', any: ['beyond|after|past force|extension not|no_longer proportional', 'no_longer|not proportional', 'curves|curve|bends'], mis: 'PH-LIMIT' }],
      good: ['The point beyond which the extension is no longer proportional to the force.'],
      bad: [['When the spring breaks.', 0]] },
    'PEX-6b': { k: 'pick', q: 'A spring stretched past its elastic limit will', o: [['not return to its original length', true], ['always snap', 'PH-LIMIT', 'It is permanently stretched, not necessarily broken'], ['still obey F = ke', 'PH-LIMIT', 'Past the limit, F is not proportional to e']] },

    'PEX-7a': { k: 'text', q: 'In Required practical 6, why is a pointer and eye level used to read the length?', marks: 1,
      pts: [{ m: 'to avoid parallax error', any: ['parallax', 'accurate|accurately read|reading'], mis: 'PH-RP6' }],
      good: ['To avoid parallax error when reading the ruler.'],
      bad: [['To see the spring.', 0]] },
    'PEX-7b': { k: 'pick', q: 'In Required practical 6, the dependent variable is', o: [['the extension of the spring', true], ['the force (mass added)', 'PH-RP6', 'The force is changed on purpose: independent'], ['the spring used', 'PH-RP6', 'The same spring is kept: control']] },
  },
  MIS: {
    'PH-DEFORM': { t: 'Mixes up elastic and inelastic deformation', check: 'PEX-2b',
      clash: 'Squeeze a ball of clay and let go. Does it spring back?',
      teach: ['Changing the shape of a still object needs more than one force', 'Elastic: returns to its original shape when the forces are removed', 'Inelastic (plastic): stays deformed'],
      g: ['A spring springs back to its length. Elastic or inelastic?', 'elastic', 'It returned to its original shape.', 'elastically|elastic deformation'] },
    'PH-HOOKEGRAPH': { t: 'Misreads the force–extension graph', check: 'PEX-5a',
      clash: 'Gradient is change in y ÷ change in x. Here that is force ÷ extension. What is that?',
      teach: ['Force (y) against extension (x): straight line through the origin while F ∝ e', 'Gradient = k (only with force on the y-axis)', 'Steeper means stiffer; curving means past the limit of proportionality'],
      g: ['Force `10` N at extension `0.2` m on a straight line. What is k in N/m?', '50', '`10 ÷ 0.2`.'] },
    'PH-RP6': { t: 'Unsure of the method or variables in Required practical 6', check: 'PEX-7b',
      clash: 'Which do you choose, the masses or the stretch?',
      teach: ['Independent: force (masses added, F = mg). Dependent: extension. Control: same spring', 'Extension = new length − original length', 'Pointer at eye level avoids parallax; check the original length at the end'],
      g: ['What is the independent variable in Required practical 6?', 'force', 'The masses are added on purpose.', 'the force|weight|mass|masses|load'] },
  },
};
