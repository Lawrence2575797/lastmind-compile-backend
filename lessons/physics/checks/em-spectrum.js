// Check: The electromagnetic spectrum
module.exports = {
  lesson: 'em-spectrum',
  plan: ['pem.what', 'pem.order', 'pem.freq', 'pem.calc', 'pem.absorb', 'pem.radio', 'pem.hazard'],
  C: {
    'pem.what': { t: 'What all EM waves share', main: 'PEM-1a', spare: 'PEM-1b', mis: 'PH-EMSPEED' },
    'pem.order': { t: 'The order of the spectrum', main: 'PEM-2a', spare: 'PEM-2b', mis: 'PH-EMORDER' },
    'pem.freq': { t: 'Wavelength and frequency across the spectrum', main: 'PEM-3a', spare: 'PEM-3b', mis: 'PH-EMORDER' },
    'pem.calc': { t: 'Using v = fλ with light', main: 'PEM-4a', spare: 'PEM-4b', mis: 'PH-VFL' },
    'pem.absorb': { t: 'Absorbed, transmitted, refracted or reflected', main: 'PEM-5a', spare: 'PEM-5b', mis: 'PH-EMSPEED' },
    'pem.radio': { t: 'Radio waves and currents', main: 'PEM-6a', spare: 'PEM-6b', mis: 'PH-RADIO' },
    'pem.hazard': { t: 'Ionising EM waves', main: 'PEM-7a', spare: 'PEM-7b', mis: 'PH-EMORDER' },
  },
  Q: {
    'PEM-1a': { k: 'pick', q: 'All electromagnetic waves', o: [['are transverse and travel at the same speed in a vacuum', true], ['are longitudinal', 'PH-TRANSLONG', 'They are all transverse'], ['travel at different speeds in a vacuum', 'PH-EMSPEED', 'All travel at 3.0 × 10⁸ m/s in a vacuum']] },
    'PEM-1b': { k: 'pick', q: 'The speed of electromagnetic waves in a vacuum is', o: [['`3.0 × 10^8` m/s', true], ['`330` m/s', 'PH-EMSPEED', 'That is sound in air'], ['fastest for visible light', 'PH-EMSPEED', 'All EM waves have the same speed in a vacuum']] },

    'PEM-2a': { k: 'pick', q: 'Which is in order of increasing wavelength?', o: [['gamma, X-ray, ultraviolet, visible', true], ['radio, microwave, infrared, visible', 'PH-EMORDER', 'That is decreasing wavelength'], ['visible, ultraviolet, infrared, radio', 'PH-EMORDER', 'Infrared is longer than visible; ultraviolet shorter']] },
    'PEM-2b': { k: 'pick', q: 'Which lies between microwaves and visible light?', o: [['infrared', true], ['ultraviolet', 'PH-EMORDER', 'Ultraviolet is beyond violet'], ['X-rays', 'PH-EMORDER', 'X-rays are beyond ultraviolet']] },

    'PEM-3a': { k: 'pick', q: 'Which has the highest frequency?', o: [['gamma rays', true], ['radio waves', 'PH-EMORDER', 'Radio has the lowest frequency'], ['visible light', 'PH-EMORDER', 'Gamma is at the high-frequency end']] },
    'PEM-3b': { k: 'pick', q: 'Blue light has a shorter wavelength than red light. So blue light has', o: [['a higher frequency', true], ['a lower frequency', 'PH-VFL', 'Same speed: shorter λ means higher f'], ['a faster speed', 'PH-EMSPEED', 'All light has the same speed in a vacuum']] },

    'PEM-4a': { k: 'pick', q: 'Blue light has a wavelength of `4.0 × 10^-7` m and travels at `3.0 × 10^8` m/s. Its frequency is', o: [['`7.5 × 10^14` Hz', true], ['`1.2 × 10^2` Hz', 'PH-VFL', 'That is v × λ; frequency is v ÷ λ'], ['`1.3 × 10^-15` Hz', 'PH-VFL', 'That is λ ÷ v; frequency is v ÷ λ']] },
    'PEM-4b': { k: 'num', q: 'A microwave has a frequency of `1.0 × 10^10` Hz. Calculate its wavelength (`v = 3.0 × 10^8` m/s).', unit: 'm', a: [0.03], w: { '33.3': ['PH-VFL', 'λ = v ÷ f'] } },

    'PEM-5a': { k: 'pick', q: 'When electromagnetic waves are absorbed by a substance', o: [['energy is transferred to it, and its temperature can rise', true], ['the waves are destroyed with no effect', 'PH-CONSERVE', 'The energy is transferred to the substance'], ['the substance becomes radioactive', 'PH-IRRCONT', 'Absorbing EM waves does not make it radioactive']] },
    'PEM-5b': { k: 'pick', q: 'Different wavelengths of EM radiation', o: [['can be absorbed, transmitted, reflected or refracted differently by the same material', true], ['are all treated the same by a material', 'PH-EMSPEED', 'Glass transmits light but absorbs ultraviolet'], ['are always all absorbed', 'PH-EMSPEED', 'Some are transmitted or reflected']] },

    'PEM-6a': { k: 'pick', q: 'Radio waves can be produced by', o: [['oscillating charges in an electrical circuit', true], ['nuclei decaying', 'PH-RADIO', 'That gives gamma rays'], ['electrons dropping energy levels in atoms', 'PH-RADIO', 'That gives visible and nearby radiation']] },
    'PEM-6b': { k: 'text', q: 'What happens when radio waves are absorbed by a wire aerial?', marks: 1,
      pts: [{ m: 'they induce an alternating current of the same frequency as the wave', any: ['induce|induces|create|creates|produce alternating|ac current', 'current same frequency', 'alternating current'], mis: 'PH-RADIO' }],
      good: ['They induce an alternating current in the aerial with the same frequency as the radio wave.'],
      bad: [['They make sound.', 0]] },

    'PEM-7a': { k: 'pick', q: 'Which electromagnetic waves are ionising?', o: [['ultraviolet, X-rays and gamma rays', true], ['radio and microwaves', 'PH-EMORDER', 'Low frequency waves are not ionising'], ['infrared and visible', 'PH-EMORDER', 'Ionising starts at ultraviolet']] },
    'PEM-7b': { k: 'text', q: 'Give one hazard of exposure to ultraviolet radiation.', marks: 1,
      pts: [{ m: 'skin cancer, premature skin ageing, sunburn or eye damage', any: ['skin cancer', 'cancer', 'ageing|aging|age', 'sunburn|burn', 'eye|eyes|blind'], mis: 'PH-EMORDER' }],
      good: ['It can cause skin cancer.', 'It ages the skin prematurely.'],
      bad: [['It makes you hot.', 0]] },
  },
  MIS: {
    'PH-EMSPEED': { t: 'Thinks EM waves travel at different speeds in a vacuum', check: 'PEM-1b',
      clash: 'Light from a distant star and the radio waves it sends: do they arrive at different times?',
      teach: ['All EM waves are transverse', 'All travel at 3.0 × 10⁸ m/s in a vacuum', 'They differ in wavelength and frequency; materials treat them differently'],
      g: ['Do X-rays and radio waves travel at the same speed in a vacuum?', 'yes', 'All EM waves do.', 'same|they do'] },
    'PH-EMORDER': { t: 'Gets the order of the spectrum wrong', check: 'PEM-2b',
      clash: 'Infra means below red; ultra means beyond violet. Where does each sit?',
      teach: ['Long λ, low f → short λ, high f: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma', 'Ionising: ultraviolet, X-ray, gamma'],
      g: ['Which has the longest wavelength in the EM spectrum?', 'radio', 'Radio waves.', 'radio waves'] },
    'PH-RADIO': { t: 'Unsure how radio waves link to circuits', check: 'PEM-6a',
      clash: 'A transmitter has charges shaking back and forth. What wave comes out?',
      teach: ['Oscillating charges in a circuit produce radio waves', 'Absorbed radio waves induce an alternating current of the same frequency'],
      g: ['A radio wave is absorbed by an aerial. What does it induce?', 'alternating current', 'Of the same frequency as the wave.', 'current|ac|an alternating current'] },
  },
};
