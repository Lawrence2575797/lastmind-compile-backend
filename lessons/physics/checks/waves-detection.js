// Check: Ultrasound, echo sounding and seismic waves
module.exports = {
  lesson: 'waves-detection',
  plan: ['pwx.ultra', 'pwx.depth', 'pwx.uses', 'pwx.echo', 'pwx.ps', 'pwx.core'],
  C: {
    'pwx.ultra': { t: 'Ultrasound and partial reflection', main: 'PWX-1a', spare: 'PWX-1b', mis: 'PH-ULTRA' },
    'pwx.depth': { t: 'Distance to a boundary', main: 'PWX-2a', spare: 'PWX-2b', mis: 'PH-ECHO' },
    'pwx.uses': { t: 'Uses of ultrasound', main: 'PWX-3a', spare: 'PWX-3b', mis: 'PH-ULTRA' },
    'pwx.echo': { t: 'Echo sounding', main: 'PWX-4a', spare: 'PWX-4b', mis: 'PH-ECHO' },
    'pwx.ps': { t: 'P-waves and S-waves', main: 'PWX-5a', spare: 'PWX-5b', mis: 'PH-SEISMIC' },
    'pwx.core': { t: 'Evidence for the liquid outer core', main: 'PWX-6a', spare: 'PWX-6b', mis: 'PH-SEISMIC' },
  },
  Q: {
    'PWX-1a': { k: 'pick', q: 'Ultrasound is sound with a frequency', o: [['above `20` kHz', true], ['below `20` Hz', 'PH-ULTRA', 'That is infrasound'], ['between `20` Hz and `20` kHz', 'PH-ULTRA', 'That is the range humans hear']] },
    'PWX-1b': { k: 'text', q: 'How does ultrasound produce an image of a fetus?', marks: 2,
      pts: [{ m: 'it is partly reflected at each boundary between different tissues', any: ['partly|partially reflected|reflects', 'reflected boundary|boundaries', 'reflect|reflects|reflected'], mis: 'PH-ULTRA' },
        { m: 'the time for each echo to return shows how deep the boundary is', any: ['time|times echo|return|returns', 'time distance|depth', 'how far|deep'], mis: 'PH-ULTRA' }],
      good: ['It is partly reflected at each boundary between different tissues, and the time for each echo to return shows how deep that boundary is.'],
      bad: [['It takes a photo.', 0], ['It reflects off the baby.', 1]] },

    'PWX-2a': { k: 'num', q: 'An ultrasound pulse returns from a boundary in tissue after `0.00010` s. The speed of ultrasound in tissue is `1500` m/s. How deep is the boundary?', unit: 'm', a: [0.075], w: { '0.15': ['PH-ECHO', 'That is there and back: halve it'], '15000000': ['PH-ECHO', 'Multiply speed by time'] } },
    'PWX-2b': { k: 'pick', q: 'In `distance = (v × t) ÷ 2`, why divide by 2?', o: [['the pulse travels to the boundary and back', true], ['the speed halves in tissue', 'PH-ECHO', 'It is because of the return journey'], ['only half the pulse reflects', 'PH-ULTRA', 'It is the journey there and back']] },

    'PWX-3a': { k: 'pick', q: 'Why is ultrasound used instead of X-rays to scan a fetus?', o: [['it is not ionising, so does not harm the fetus', true], ['it is more penetrating', 'PH-ULTRA', 'It is chosen because it is not ionising'], ['it is an electromagnetic wave', 'PH-ULTRA', 'Ultrasound is a sound wave']] },
    'PWX-3b': { k: 'pick', q: 'Ultrasound can find cracks inside a metal beam because', o: [['a crack is a boundary, so some ultrasound reflects from it early', true], ['the crack absorbs all the ultrasound', 'PH-ULTRA', 'It reflects part of the wave'], ['ultrasound melts the metal', 'PH-ULTRA', 'It does not heat the metal']] },

    'PWX-4a': { k: 'num', q: 'A ship sends a sound pulse down. It returns from the sea bed after `0.20` s. The speed of sound in water is `1500` m/s. Calculate the depth.', unit: 'm', a: [150], w: { '300': ['PH-ECHO', 'Halve it: the pulse goes down and back'], '7500': ['PH-ECHO', 'Multiply speed by time, then halve'] } },
    'PWX-4b': { k: 'pick', q: 'A fish shoal appears on an echo sounder as an echo that returns', o: [['sooner than the echo from the sea bed', true], ['later than the echo from the sea bed', 'PH-ECHO', 'The shoal is closer, so the echo returns sooner'], ['at the same time as the sea bed echo', 'PH-ECHO', 'It is at a different depth']] },

    'PWX-5a': { k: 'pick', q: 'S-waves are', o: [['transverse, and travel only through solids', true], ['longitudinal, and travel through solids and liquids', 'PH-SEISMIC', 'Those are P-waves'], ['transverse, and travel through liquids', 'PH-SEISMIC', 'S-waves cannot pass through liquids']] },
    'PWX-5b': { k: 'pick', q: 'P-waves are', o: [['longitudinal, and travel through solids and liquids', true], ['transverse, and travel only through solids', 'PH-SEISMIC', 'Those are S-waves'], ['slower than S-waves', 'PH-SEISMIC', 'P-waves are faster']] },

    'PWX-6a': { k: 'text', q: 'S-waves are not detected on the far side of the Earth from an earthquake. What does this show, and why?', marks: 2,
      pts: [{ m: 'the outer core is liquid', any: ['outer core liquid', 'core liquid', 'liquid'], mis: 'PH-SEISMIC' },
        { m: 'S-waves cannot travel through liquids', any: ['s_waves|they cannot|cant|not travel|pass|go liquid|liquids', 'only solids', 'not liquids'], mis: 'PH-SEISMIC' }],
      good: ['The outer core is liquid, because S-waves cannot travel through liquids.'],
      bad: [['The core is solid.', 0], ['The outer core is liquid.', 1]] },
    'PWX-6b': { k: 'pick', q: 'The paths of P-waves bend inside the Earth because', o: [['their speed changes as the density and state change', true], ['the Earth is hollow', 'PH-SEISMIC', 'It is refraction from changing speed'], ['they reflect off the crust only', 'PH-SEISMIC', 'They refract as speed changes inside']] },
  },
  MIS: {
    'PH-ULTRA': { t: 'Unsure what ultrasound is or how it images', check: 'PWX-1a',
      clash: 'If ultrasound were completely reflected at the skin, could it show anything inside?',
      teach: ['Ultrasound: above 20 kHz, a sound wave, not ionising', 'Partly reflected at each boundary; the rest carries on', 'Echo time gives the depth of each boundary'],
      g: ['Is ultrasound ionising?', 'no', 'It is a sound wave.', 'not|it is not'] },
    'PH-SEISMIC': { t: 'Mixes up P- and S-waves or the core evidence', check: 'PWX-5a',
      clash: 'A wave that only goes through solids vanishes behind the core. What is the core made of?',
      teach: ['P-waves: longitudinal, faster, through solids and liquids', 'S-waves: transverse, only through solids', 'S-wave shadow → liquid outer core; P-waves bend as speed changes'],
      g: ['Which seismic waves cannot pass through liquid?', 'S-waves', 'They are transverse.', 's waves|s|swaves|s-wave'] },
  },
};
