// Check: Sound waves and hearing
module.exports = {
  lesson: 'sound-waves',
  plan: ['psw.travel', 'psw.vacuum', 'psw.ear', 'psw.range', 'psw.pitch', 'psw.speeds'],
  C: {
    'psw.travel': { t: 'How sound travels', main: 'PSW-1a', spare: 'PSW-1b', mis: 'PH-SOUND' },
    'psw.vacuum': { t: 'No sound in a vacuum', main: 'PSW-2a', spare: 'PSW-2b', mis: 'PH-SOUND' },
    'psw.ear': { t: 'How the ear works', main: 'PSW-3a', spare: 'PSW-3b', mis: 'PH-HEARING' },
    'psw.range': { t: 'The range of human hearing', main: 'PSW-4a', spare: 'PSW-4b', mis: 'PH-HEARING' },
    'psw.pitch': { t: 'Pitch and loudness', main: 'PSW-5a', spare: 'PSW-5b', mis: 'PH-PITCH' },
    'psw.speeds': { t: 'Sound in different materials', main: 'PSW-6a', spare: 'PSW-6b', mis: 'PH-FREQSAME' },
  },
  Q: {
    'PSW-1a': { k: 'pick', q: 'Sound travels fastest through', o: [['solids', true], ['gases', 'PH-SOUND', 'Particles are far apart in a gas'], ['a vacuum', 'PH-SOUND', 'Sound cannot travel through a vacuum']] },
    'PSW-1b': { k: 'pick', q: 'Sound is made by', o: [['vibrations, passed on through a medium as longitudinal waves', true], ['electromagnetic waves', 'PH-SOUND', 'Sound needs particles to vibrate'], ['transverse waves in air', 'PH-TRANSLONG', 'Sound is longitudinal']] },

    'PSW-2a': { k: 'text', q: 'Why can sound not travel through space?', marks: 1,
      pts: [{ m: 'space is a vacuum: there are no particles to vibrate', any: ['no particles|molecules|medium|air', 'vacuum', 'nothing vibrate'], mis: 'PH-SOUND' }],
      good: ['Space is a vacuum, so there are no particles to pass on the vibrations.'],
      bad: [['It is too cold.', 0]] },
    'PSW-2b': { k: 'pick', q: 'A bell rings inside a jar as the air is pumped out. The sound', o: [['gets quieter until it can hardly be heard', true], ['gets louder', 'PH-SOUND', 'Fewer particles to carry the sound'], ['stays the same', 'PH-SOUND', 'Sound needs a medium']] },

    'PSW-3a': { k: 'text', q: 'Describe how sound waves in air are turned into nerve signals.', marks: 3,
      pts: [{ m: 'the sound waves make the eardrum vibrate', any: ['eardrum vibrate|vibrates|vibrating', 'eardrum'], mis: 'PH-HEARING' },
        { m: 'small bones pass the vibrations to the inner ear', any: ['bones|ossicles', 'inner ear|cochlea'], mis: 'PH-HEARING' },
        { m: 'the inner ear turns them into nerve signals to the brain', any: ['nerve|electrical signals|impulses', 'brain'], mis: 'PH-HEARING' }],
      good: ['The sound waves make the eardrum vibrate, small bones pass the vibrations to the inner ear, and the inner ear turns them into nerve signals that go to the brain.'],
      bad: [['The ear hears it.', 0], ['The eardrum vibrates.', 1]] },
    'PSW-3b': { k: 'pick', q: 'The ear can only hear a limited range of frequencies because', o: [['turning sound into vibrations of solids works only over a limited range', true], ['high-frequency sound is too quiet', 'PH-PITCH', 'It is about frequency, not loudness'], ['the brain ignores some sounds', 'PH-HEARING', 'It is the eardrum and bones that limit it']] },

    'PSW-4a': { k: 'pick', q: 'The range of human hearing is about', o: [['`20` Hz to `20` kHz', true], ['`20` Hz to `20 000` kHz', 'PH-HEARING', 'The top is 20 kHz = 20 000 Hz'], ['`2` Hz to `200` Hz', 'PH-HEARING', 'Far too narrow']] },
    'PSW-4b': { k: 'pick', q: 'The upper limit of a person’s hearing usually', o: [['falls with age and exposure to loud sound', true], ['rises with age', 'PH-HEARING', 'It narrows with age'], ['never changes', 'PH-HEARING', 'It narrows with age and loud sounds']] },

    'PSW-5a': { k: 'pick', q: 'A sound gets higher in pitch. Its', o: [['frequency increases', true], ['amplitude increases', 'PH-PITCH', 'Amplitude affects loudness'], ['speed increases', 'PH-PITCH', 'The speed in air stays the same']] },
    'PSW-5b': { k: 'pick', q: 'Two traces on an oscilloscope have the same number of waves, but one is taller. The taller one is', o: [['louder, with the same pitch', true], ['higher pitched', 'PH-PITCH', 'Same number of waves: same frequency and pitch'], ['quieter', 'PH-PITCH', 'Bigger amplitude is louder']] },

    'PSW-6a': { k: 'num', q: 'A `1000` Hz sound travels through steel at `5000` m/s. Calculate its wavelength in steel.', unit: 'm', a: [5], w: { '0.2': ['PH-VFL', 'λ = v ÷ f = 5000 ÷ 1000'], '0.33': ['PH-FREQSAME', 'That is in air; use the speed in steel'] } },
    'PSW-6b': { k: 'pick', q: 'A sound passes from air into water. Its frequency', o: [['stays the same, and its wavelength increases', true], ['increases', 'PH-FREQSAME', 'Frequency does not change at a boundary'], ['stays the same, and its wavelength decreases', 'PH-FREQSAME', 'It speeds up in water, so λ gets longer']] },
  },
  MIS: {
    'PH-SOUND': { t: 'Unsure how sound travels or needs a medium', check: 'PSW-1a',
      clash: 'Astronauts on a spacewalk use radios to talk. Why not just shout?',
      teach: ['Sound: vibrations passed through a medium as longitudinal waves', 'Fastest in solids, then liquids, then gases', 'No particles in a vacuum, so no sound'],
      g: ['Can sound travel through a vacuum?', 'no', 'There are no particles to vibrate.', 'it cannot|cannot'] },
    'PH-HEARING': { t: 'Unsure how hearing works or its limits', check: 'PSW-4a',
      clash: 'A dog whistle is silent to people. Why can a dog hear it?',
      teach: ['Eardrum vibrates → small bones → inner ear → nerve signals', 'Works only over a limited frequency range', 'Human hearing: 20 Hz to 20 kHz; narrows with age'],
      g: ['What is the highest frequency most young people can hear?', '20 kHz', 'About 20 000 Hz.', '20000 hz|20 000 hz|20khz|20000'] },
    'PH-PITCH': { t: 'Mixes up pitch and loudness', check: 'PSW-5b',
      clash: 'Turn up the volume on a song: does the singer’s note get higher?',
      teach: ['Pitch depends on frequency: higher f, higher pitch', 'Loudness depends on amplitude: bigger amplitude, louder'],
      g: ['What property of a sound wave sets its loudness?', 'amplitude', 'Bigger amplitude, louder.', 'the amplitude'] },
  },
};
