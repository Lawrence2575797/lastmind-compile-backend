/* Lesson: Orbital motion and satellites (AQA GCSE Physics 8463, 4.8.1.3, 4.8.1.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'orbital-motion',
    subject: 'physics',
    title: 'Orbital motion and satellites',
    spec: ['4.8.1.3', '4.8.1.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Velocity is speed in a given direction',
        'A resultant force changes velocity: speed or direction',
        'Circumference of a circle $= 2 \\pi r$; speed = distance ÷ time'] },

      { id: 'b-h', type: 'h', text: 'What keeps things in orbit' },
      { id: 'b-1', type: 'p', lines: ['<b>Gravity</b> provides the force that keeps planets and satellites (natural and artificial) in circular orbits',
        '>the force acts <b>towards the centre</b> of the orbit',
        '<b>Planets</b> orbit the Sun; <b>moons</b> orbit planets; <b>artificial satellites</b> (made by people) orbit the Earth',
        'Similar: all held by gravity. Different: what they orbit; natural or made'] },
      { id: 'b-fig', type: 'fig', geo: { w: 420, h: 245, view: [0, 11, 0, 6], items: [{ t: 'circle', c: [5, 3], r: 2.4, fill: 'none', color: 'muted' }, { t: 'circle', c: [5, 3], r: 0.7, fill: 'greenSoft', color: 'green' }, { t: 'text', at: [5, 3], text: 'Earth', color: 'green' }, { t: 'dot', at: [7.4, 3], color: 'ink' }, { t: 'seg', a: [7.4, 3], b: [7.4, 5.2], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [7.4, 3], b: [5.9, 3], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [7.7, 4.9], text: 'velocity', color: 'red', pos: 'e' }, { t: 'text', at: [6.55, 2.55], text: 'gravity', color: 'navy' }, { t: 'text', at: [7.7, 2.9], text: 'satellite', color: 'ink', pos: 'e' }] }, alt: 'Earth with a satellite in circular orbit: velocity arrow along the tangent and gravity arrow towards the centre.' },

      { id: 'c-h', type: 'h', text: 'Constant speed, changing velocity (Higher)' },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Why', lines: ['Gravity acts at right angles to the motion, so it does not change the speed',
        'But it changes the <b>direction</b> all the time',
        'Velocity includes direction, so the velocity changes, although speed is constant',
        'A changing velocity is an <b>acceleration</b>, towards the centre'] },

      { id: 'd-h', type: 'h', text: 'Radius and speed (Higher)' },
      { id: 'd-1', type: 'p', lines: ['For a <b>stable orbit</b>, if the speed changes, the radius must change',
        '>smaller radius: stronger gravity, so a <b>higher speed</b> is needed',
        '>larger radius: weaker gravity, so a <b>lower speed</b>'] },
      { id: 'd-fig', type: 'fig', geo: { w: 460, h: 262, view: [0, 12, 0, 6.4], items: [{ t: 'circle', c: [5.5, 3.2], r: 1.5, fill: 'none', color: 'muted' }, { t: 'circle', c: [5.5, 3.2], r: 2.8, fill: 'none', color: 'muted' }, { t: 'circle', c: [5.5, 3.2], r: 0.6, fill: 'greenSoft', color: 'green' }, { t: 'dot', at: [4, 3.2], color: 'ink' }, { t: 'seg', a: [4, 3.2], b: [4, 5.3], color: 'red', arrow: true, w: 2.4 }, { t: 'dot', at: [8.3, 3.2], color: 'ink' }, { t: 'seg', a: [8.3, 3.2], b: [8.3, 4.4], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [3.2, 6.1], text: 'close: faster', color: 'red' }, { t: 'text', at: [8.6, 4.6], text: 'far: slower', color: 'navy', pos: 'e' }] }, alt: 'Two orbits around the Earth: the inner satellite has a longer velocity arrow than the outer one.' },

      { id: 'e-h', type: 'h', text: 'Calculating orbital speed' },
      { id: 'e-eq', type: 'eq', tex: 'v = \\frac{2 \\pi r}{T}' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A satellite orbits at radius 42 000 km in 24 hours',
        '>$r = 4.2 \\times 10^7$ m, $T = 24 \\times 3600 = 86\\,400$ s',
        '>$v = 2 \\pi \\times 4.2 \\times 10^7 \\div 86\\,400 =$ <b>3100 m/s</b> (2 s.f.)'] },
      { id: 'e-1', type: 'p', lines: ['Radius is from the <b>centre</b> of the Earth: add the Earth’s radius to the height'] },
      { id: 'e-ex2', type: 'box', kind: 'example', title: 'Uses of artificial satellites', lines: ['Communications, weather, navigation, observing the Earth and space'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Gravity gives the force towards the centre',
        '(Higher) Circular orbit: constant speed, changing velocity',
        '(Higher) Stable orbit: smaller radius, higher speed'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Changing direction, so changing velocity, so accelerating”',
        'Orbit radius = planet radius + height',
        'Change the speed → the radius must change'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What force keeps a satellite in orbit?', scheme: 'B1 gravity (gravitational force).' },
      { id: 'q2', marks: 2, tex: 'Give one similarity and one difference between a moon and an artificial satellite.', scheme: 'B1 both orbit a planet (held by gravity). B1 a moon is natural; an artificial satellite is made by people.' },
      { id: 'q3', marks: 2, tex: 'In which direction does the force on an orbiting planet act, and what provides it?', scheme: 'B1 towards the centre of the orbit (the Sun). B1 gravity.' },
      { id: 'q4', marks: 3, tex: '(Higher) Explain how a satellite moving at constant speed can be accelerating.', scheme: 'B1 its direction is changing all the time. B1 velocity includes direction, so velocity changes. B1 a change in velocity is an acceleration.' },
      { id: 'q5', marks: 3, tex: '(Higher) A satellite is moved to a stable orbit of smaller radius. Explain how its speed must change.', scheme: 'B1 gravity is stronger closer to the planet. B1 so a greater force towards the centre acts. B1 so it must move faster to stay in a stable orbit.' },
      { id: 'q6', marks: 3, tex: 'The Moon orbits at a radius of $3.8 \\times 10^8$ m in 27 days. Calculate its speed.', scheme: 'M1 T = 27 × 24 × 3600 = 2 332 800 s. M1 2π × 3.8 × 10⁸ ÷ 2 332 800. A1 1000 m/s (1020).' },
      { id: 'q7', marks: 4, tex: 'A satellite orbits 600 km above the Earth’s surface in 97 minutes. The Earth’s radius is 6400 km. Calculate its orbital speed.', scheme: 'M1 radius 7000 km = 7.0 × 10⁶ m. M1 T = 97 × 60 = 5820 s. M1 2π × 7.0 × 10⁶ ÷ 5820. A1 7600 m/s (7560).' },
      { id: 'q8', marks: 4, tex: '(Higher) Two planets orbit the same star. Planet P is much closer to the star than planet Q. Compare their speeds and the times for one orbit, with reasons.', scheme: 'B1 P moves faster. B1 because gravity from the star is stronger closer in. B1 P’s orbit is a shorter distance. B1 so P takes less time for one orbit.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
