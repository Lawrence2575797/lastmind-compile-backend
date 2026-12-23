// Check: Wave speed and Required practical 8
module.exports = {
  lesson: 'wave-speed',
  plan: ['pws.eq', 'pws.calc', 'pws.units', 'pws.medium', 'pws.echo', 'pws.ripple', 'pws.string'],
  C: {
    'pws.eq': { t: 'Why v = fλ', main: 'PWS-1a', spare: 'PWS-1b', mis: 'PH-VFL' },
    'pws.calc': { t: 'Using v = fλ', main: 'PWS-2a', spare: 'PWS-2b', mis: 'PH-VFL' },
    'pws.units': { t: 'kHz, MHz and cm', main: 'PWS-3a', spare: 'PWS-3b', mis: 'PH-PREFIX' },
    'pws.medium': { t: 'Frequency stays the same in a new medium', main: 'PWS-4a', spare: 'PWS-4b', mis: 'PH-FREQSAME' },
    'pws.echo': { t: 'Speed of sound by echoes', main: 'PWS-5a', spare: 'PWS-5b', mis: 'PH-ECHO' },
    'pws.ripple': { t: 'Required practical 8: ripple tank', main: 'PWS-6a', spare: 'PWS-6b', mis: 'PH-RP8' },
    'pws.string': { t: 'Required practical 8: waves on a string', main: 'PWS-7a', spare: 'PWS-7b', mis: 'PH-RP8' },
  },
  Q: {
    'PWS-1a': { k: 'pick', q: 'Why does wave speed = frequency × wavelength?', o: [['`f` waves pass each second, each `λ` long, so the wave moves `fλ` metres each second', true], ['frequency and wavelength are the same thing', 'PH-VFL', 'They are different quantities'], ['because speed = distance × time', 'PH-SVT', 'Speed = distance ÷ time']] },
    'PWS-1b': { k: 'pick', q: 'For waves of the same speed, a higher frequency means', o: [['a shorter wavelength', true], ['a longer wavelength', 'PH-VFL', 'v = fλ: if f goes up, λ goes down'], ['a faster wave', 'PH-VFL', 'The speed is the same']] },

    'PWS-2a': { k: 'num', q: 'A sound has a frequency of `660` Hz and a wavelength of `0.50` m. Calculate its speed.', unit: 'm/s', a: [330], w: { '1320': ['PH-VFL', 'Multiply f by λ, do not divide'], '0.00076': ['PH-VFL', 'Multiply f by λ'] } },
    'PWS-2b': { k: 'num', q: 'A water wave travels at `2.0` m/s with a frequency of `4.0` Hz. Calculate its wavelength.', unit: 'm', a: [0.5], w: { '8': ['PH-VFL', 'λ = v ÷ f'], '2': ['PH-VFL', 'λ = v ÷ f = 2.0 ÷ 4.0'] } },

    'PWS-3a': { k: 'num', q: 'A radio wave has a frequency of `100` MHz and travels at `3.0 × 10^8` m/s. Calculate its wavelength.', unit: 'm', a: [3], w: { '3000000': ['PH-PREFIX', '100 MHz is 1.0 × 10⁸ Hz'], '0.003': ['PH-PREFIX', '1 MHz = 1 000 000 Hz'] } },
    'PWS-3b': { k: 'num', q: 'Ripples have a wavelength of `1.5` cm and a frequency of `12` Hz. Calculate their speed in m/s.', unit: 'm/s', a: [0.18], w: { '18': ['PH-PREFIX', 'Change 1.5 cm to 0.015 m first'], '8': ['PH-VFL', 'Multiply f by λ'] } },

    'PWS-4a': { k: 'pick', q: 'When a wave passes from one medium into another, which stays the same?', o: [['the frequency', true], ['the speed', 'PH-FREQSAME', 'Speed depends on the medium'], ['the wavelength', 'PH-FREQSAME', 'Wavelength changes with speed']] },
    'PWS-4b': { k: 'pick', q: 'A wave slows down as it enters shallower water. Its wavelength', o: [['decreases', true], ['increases', 'PH-FREQSAME', 'Frequency is fixed, so λ falls with v'], ['stays the same', 'PH-FREQSAME', 'λ = v ÷ f, and v has fallen']] },

    'PWS-5a': { k: 'num', q: 'A student stands `85` m from a wall. The time between a clap and its echo is `0.50` s. Calculate the speed of sound.', unit: 'm/s', a: [340], w: { '170': ['PH-ECHO', 'The sound goes there and back: 170 m'], '42.5': ['PH-ECHO', 'Divide distance by time'] } },
    'PWS-5b': { k: 'pick', q: 'Why are 20 claps timed instead of one?', o: [['it reduces the effect of reaction time on the result', true], ['sound is faster with more claps', 'PH-ECHO', 'The speed of sound does not change'], ['one clap is too quiet', 'PH-ECHO', 'It is about timing accuracy']] },

    'PWS-6a': { k: 'text', q: 'In a ripple tank, how can the wavelength be measured accurately?', marks: 2,
      pts: [{ m: 'measure across several waves (e.g. 10)', any: ['several|many|ten|10 waves', 'across waves', 'several|many|ten|10 wavelengths'], mis: 'PH-RP8' },
        { m: 'then divide by the number of waves', any: ['divide|divided number', 'divide|divided'], mis: 'PH-RP8' }],
      good: ['Measure the distance across 10 waves on the paper below and divide by 10.'],
      bad: [['Use a ruler.', 0], ['Measure across 10 waves.', 1]] },
    'PWS-6b': { k: 'pick', q: 'In a ripple tank, the frequency is found by', o: [['counting the waves passing a point in 10 s and dividing by 10', true], ['measuring the distance between waves', 'PH-RP8', 'That is the wavelength'], ['measuring the depth of water', 'PH-RP8', 'Depth is a control variable']] },

    'PWS-7a': { k: 'num', q: 'On a vibrating string, 3 loops cover `0.90` m at `40` Hz. Calculate the wave speed.', unit: 'm/s', a: [24], w: { '12': ['PH-RP8', 'Each loop is half a wavelength: λ = 0.60 m'], '36': ['PH-RP8', '3 loops = 1.5 wavelengths, so λ = 0.60 m'] } },
    'PWS-7b': { k: 'pick', q: 'On a vibrating string, one loop is', o: [['half a wavelength', true], ['one wavelength', 'PH-RP8', 'Two loops make one wavelength'], ['the amplitude', 'PH-AMP', 'It is a length along the string']] },
  },
  MIS: {
    'PH-VFL': { t: 'Rearranges v = fλ wrongly', check: 'PWS-1b',
      clash: 'More waves each second at the same speed: are they longer or shorter?',
      teach: ['v = f × λ', 'λ = v ÷ f; f = v ÷ λ', 'Same speed: higher f, shorter λ'],
      g: ['v = `10` m/s, f = `5` Hz. λ in m?', '2', '`10 ÷ 5`.'] },
    'PH-PREFIX': { t: 'Forgets to convert kHz, MHz or cm', check: 'PWS-3b',
      clash: 'Is 100 MHz a hundred waves a second, or a hundred million?',
      teach: ['1 kHz = 1000 Hz; 1 MHz = 1 000 000 Hz', '1 cm = 0.01 m', 'Convert before using v = fλ'],
      g: ['`2` kHz in Hz?', '2000', 'Multiply by 1000.'] },
    'PH-FREQSAME': { t: 'Thinks frequency changes in a new medium', check: 'PWS-4a',
      clash: 'The source sets how many waves arrive each second. Can the boundary change that?',
      teach: ['Frequency stays the same at a boundary', 'Speed changes, so wavelength changes in proportion'],
      g: ['A wave enters water and speeds up. Does its frequency change?', 'no', 'Only speed and wavelength change.', 'it does not|stays same|same'] },
    'PH-ECHO': { t: 'Forgets the echo goes there and back', check: 'PWS-5a',
      clash: 'The clap reaches the wall, then comes back. How far has it gone?',
      teach: ['Echo distance = 2 × distance to wall', 'Speed = 2d ÷ time', 'Time many claps to reduce reaction-time error'],
      g: ['Wall `50` m away. How far does the echo sound travel, in m?', '100', 'There and back.'] },
    'PH-RP8': { t: 'Unsure of Required practical 8', check: 'PWS-7b',
      clash: 'Each loop on the string goes up then back to the line. Is that a full wave?',
      teach: ['Ripple tank: measure across many waves and divide; count waves in 10 s for f', 'String: each loop is half a wavelength', 'Speed = f × λ; should be the same at each frequency'],
      g: ['How many loops make one wavelength on a string?', '2', 'Each loop is half a wavelength.', 'two'] },
  },
};
