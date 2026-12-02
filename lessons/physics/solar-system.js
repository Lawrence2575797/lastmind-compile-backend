/* Lesson: Our solar system (AQA GCSE Physics 8463, 4.8.1.1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'solar-system',
    subject: 'physics',
    title: 'Our solar system',
    spec: ['4.8.1.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Gravity is a force of attraction between all masses',
        'A mass in a gas cloud has gravitational potential energy; falling together raises its kinetic energy',
        'Nuclear fusion: small nuclei join to make a larger nucleus, with energy released'] },

      { id: 'b-h', type: 'h', text: 'What is in the solar system' },
      { id: 'b-1', type: 'p', lines: ['<b>One star</b>: the Sun',
        '<b>Eight planets</b>, in order from the Sun',
        '>Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune',
        '<b>Dwarf planets</b> (such as Pluto), which orbit the Sun',
        '<b>Natural satellites</b>: moons that orbit planets',
        'Also asteroids and comets'] },
      { id: 'b-fig', type: 'fig', geo: { w: 600, h: 184, view: [0, 13, 0, 3.4], items: [{ t: 'circle', c: [0.9, 1.8], r: 0.8, fill: 'redSoft', color: 'red' }, { t: 'text', at: [0.9, 1.8], text: 'Sun', color: 'red' }, { t: 'circle', c: [2.4, 1.8], r: 0.12, fill: 'mutedSoft', color: 'ink' }, { t: 'text', at: [2.4, 3], text: 'Mercury', color: 'ink' }, { t: 'circle', c: [3.7, 1.8], r: 0.2, fill: 'mutedSoft', color: 'ink' }, { t: 'text', at: [3.7, 0.6], text: 'Venus', color: 'ink' }, { t: 'circle', c: [4.9, 1.8], r: 0.21, fill: 'mutedSoft', color: 'ink' }, { t: 'text', at: [4.9, 3], text: 'Earth', color: 'ink' }, { t: 'circle', c: [6, 1.8], r: 0.15, fill: 'mutedSoft', color: 'ink' }, { t: 'text', at: [6, 0.6], text: 'Mars', color: 'ink' }, { t: 'circle', c: [7.5, 1.8], r: 0.62, fill: 'greenSoft', color: 'ink' }, { t: 'text', at: [7.5, 3], text: 'Jupiter', color: 'ink' }, { t: 'circle', c: [9.2, 1.8], r: 0.52, fill: 'greenSoft', color: 'ink' }, { t: 'text', at: [9.2, 0.6], text: 'Saturn', color: 'ink' }, { t: 'circle', c: [10.8, 1.8], r: 0.36, fill: 'greenSoft', color: 'ink' }, { t: 'text', at: [10.8, 3], text: 'Uranus', color: 'ink' }, { t: 'circle', c: [12.2, 1.8], r: 0.35, fill: 'greenSoft', color: 'ink' }, { t: 'text', at: [12.2, 0.6], text: 'Neptune', color: 'ink' }] }, alt: 'The Sun with the eight planets in order.' },
      { id: 'b-2', type: 'p', lines: ['Not to scale. The Sun and solar system are a very small part of the <b>Milky Way galaxy</b>',
        '>galaxy: a very large group of stars held together by gravity',
        'Sizes in order: moon, planet, star, solar system, galaxy, universe'] },

      { id: 'c-h', type: 'h', text: 'How the Sun formed' },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Steps', lines: ['A cloud of dust and gas (<b>nebula</b>) is <b>pulled together by gravity</b>',
        'As it collapses, particles speed up and collide: temperature and density rise, forming a <b>protostar</b>',
        'When it is hot and dense enough, <b>fusion</b> of hydrogen into helium starts',
        'Fusion releases energy, which keeps the core hot',
        'The outward force from the energy released balances the inward pull of gravity, so the star is <b>stable</b>'] },
      { id: 'c-fig', type: 'fig', geo: { w: 480, h: 278, view: [0, 11, 0, 6], items: [{ t: 'circle', c: [5.5, 3], r: 1.5, fill: 'redSoft', color: 'red' }, { t: 'seg', a: [7.48, 4.98], b: [6.631, 4.131], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [3.52, 4.98], b: [4.369, 4.131], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [3.52, 1.02], b: [4.369, 1.869], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [7.48, 1.02], b: [6.631, 1.869], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [7.1, 3], b: [8.3, 3], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [5.5, 4.6], b: [5.5, 5.8], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [3.9, 3], b: [2.7, 3], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [5.5, 1.4], b: [5.5, 0.2], color: 'green', arrow: true, w: 2.4 }, { t: 'text', at: [8.5, 3], text: 'outwards: energy from fusion', color: 'green', pos: 'e', dx: -4 }, { t: 'text', at: [3.2, 5.2], text: 'inwards: gravity', color: 'navy', pos: 'w' }] }, alt: 'A stable star with gravity arrows pulling inwards and fusion pressure arrows pushing outwards, equal in size.' },
      { id: 'c-1', type: 'p', lines: ['The leftover dust and gas formed the planets'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Nebula</b>: cloud of dust and gas. <b>Protostar</b>: forming star, before fusion',
        'Stable star: inward gravity balanced by the outward force from fusion'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Chain: gravity → collapse → hotter → fusion → balance',
        'Moons orbit planets; planets orbit the Sun',
        'Fusion, not fission, and not burning'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'How many planets are there in the solar system?', scheme: 'B1 eight.' },
      { id: 'q2', marks: 2, tex: 'What is the difference between a planet and a moon?', scheme: 'B1 a planet orbits a star. B1 a moon is a natural satellite that orbits a planet.' },
      { id: 'q3', marks: 2, tex: 'What is a galaxy, and which galaxy contains the Sun?', scheme: 'B1 a very large group of stars (held together by gravity). B1 the Milky Way.' },
      { id: 'q4', marks: 2, tex: 'Why does the temperature rise as a nebula collapses?', scheme: 'B1 gravity pulls the particles together so they speed up (gravitational to kinetic energy). B1 they collide, raising the temperature.' },
      { id: 'q5', marks: 3, tex: 'Explain why the Sun is stable.', scheme: 'B1 gravity pulls inwards. B1 energy from fusion gives an outward force. B1 the two are balanced.' },
      { id: 'q6', marks: 2, tex: 'List in order of increasing size: galaxy, planet, universe, star, solar system.', scheme: 'M1 planet, star, solar system at the start in that order. A1 planet, star, solar system, galaxy, universe.' },
      { id: 'q7', marks: 4, tex: 'Describe how the Sun formed from a nebula.', scheme: 'B1 cloud of dust and gas pulled together by gravity. B1 becomes hotter and denser, forming a protostar. B1 hot enough for hydrogen nuclei to fuse into helium. B1 energy from fusion balances gravity, so it becomes stable.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
