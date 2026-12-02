/* Lesson: The life cycle of a star (AQA GCSE Physics 8463, 4.8.1.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'star-life-cycle',
    subject: 'physics',
    title: 'The life cycle of a star',
    spec: ['4.8.1.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Nebula → protostar → fusion starts → stable',
        'Fusion in the core gives the outward force; gravity pulls inwards',
        'Elements are defined by proton number; fusion makes heavier nuclei'] },

      { id: 'b-h', type: 'h', text: 'The cycle depends on mass' },
      { id: 'b-1', type: 'p', lines: ['All stars: <b>nebula → protostar → main sequence</b>',
        '>main sequence: hydrogen fuses to helium and forces balance; the longest stage',
        'About the size of the Sun: → <b>red giant → white dwarf → black dwarf</b>',
        'Much bigger than the Sun: → <b>red super giant → supernova → neutron star or black hole</b>'] },
      { id: 'b-fig', type: 'fig', geo: { w: 720, h: 264, view: [0, 18.6, 0, 6.2], items: [{ t: 'rect', x0: 0.15, y0: 2.65, x1: 2.25, y1: 3.55, fill: 'mutedSoft', color: 'muted', round: 6 }, { t: 'text', at: [1.2, 3.1], text: 'nebula', color: 'ink' }, { t: 'rect', x0: 2.95, y0: 2.65, x1: 5.45, y1: 3.55, fill: 'white', color: 'ink', round: 6 }, { t: 'text', at: [4.2, 3.1], text: 'protostar', color: 'ink' }, { t: 'rect', x0: 6.2, y0: 2.65, x1: 9.4, y1: 3.55, fill: 'greenSoft', color: 'green', round: 6 }, { t: 'text', at: [7.8, 3.1], text: 'main sequence', color: 'ink' }, { t: 'rect', x0: 10, y0: 4.55, x1: 12.4, y1: 5.45, fill: 'redSoft', color: 'red', round: 6 }, { t: 'text', at: [11.2, 5], text: 'red giant', color: 'ink' }, { t: 'rect', x0: 12.9, y0: 4.55, x1: 15.5, y1: 5.45, fill: 'white', color: 'ink', round: 6 }, { t: 'text', at: [14.2, 5], text: 'white dwarf', color: 'ink' }, { t: 'seg', a: [12.45, 5], b: [12.85, 5], color: 'ink', arrow: true, w: 1.6 }, { t: 'seg', a: [15.55, 5], b: [16, 5], color: 'ink', arrow: true, w: 1.6 }, { t: 'rect', x0: 16.05, y0: 4.55, x1: 18.55, y1: 5.45, fill: 'mutedSoft', color: 'ink', round: 6 }, { t: 'text', at: [17.3, 5], text: 'black dwarf', color: 'ink' }, { t: 'rect', x0: 9.6, y0: 0.75, x1: 13, y1: 1.65, fill: 'redSoft', color: 'red', round: 6 }, { t: 'text', at: [11.3, 1.2], text: 'red super giant', color: 'ink' }, { t: 'rect', x0: 13.5, y0: 0.75, x1: 15.9, y1: 1.65, fill: 'white', color: 'ink', round: 6 }, { t: 'text', at: [14.7, 1.2], text: 'supernova', color: 'ink' }, { t: 'seg', a: [13.05, 1.2], b: [13.45, 1.2], color: 'ink', arrow: true, w: 1.6 }, { t: 'seg', a: [15.95, 1.4], b: [16.2, 1.7], color: 'ink', arrow: true, w: 1.6 }, { t: 'seg', a: [15.95, 1], b: [16.2, 0.7], color: 'ink', arrow: true, w: 1.6 }, { t: 'rect', x0: 16.2, y0: 1.45, x1: 18.6, y1: 2.35, fill: 'mutedSoft', color: 'ink', round: 6 }, { t: 'text', at: [17.4, 1.9], text: 'neutron star', color: 'ink' }, { t: 'rect', x0: 16.2, y0: 0.05, x1: 18.6, y1: 0.95, fill: 'mutedSoft', color: 'ink', round: 6 }, { t: 'text', at: [17.4, 0.5], text: 'black hole', color: 'ink' }, { t: 'seg', a: [2.25, 3.1], b: [2.95, 3.1], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [5.45, 3.1], b: [6.2, 3.1], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [8.8, 3.55], b: [9.9, 4.7], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [8.8, 2.65], b: [9.9, 1.5], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [7, 4.8], text: 'about the size of the Sun', color: 'navy' }, { t: 'text', at: [6.8, 1.4], text: 'much bigger than the Sun', color: 'navy' }] }, alt: 'Flow chart: nebula to protostar to main sequence, then two branches for Sun-sized stars and much bigger stars.' },

      { id: 'c-h', type: 'h', text: 'A star like the Sun' },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Why each change happens', lines: ['Hydrogen in the core starts to run out: less fusion, so less outward force',
        'Gravity wins: the core contracts and gets hotter, hot enough to fuse <b>helium into heavier elements</b>',
        'The outer layers expand and cool (look redder): <b>red giant</b>',
        'Fusion stops; the outer layers drift away and the hot core shrinks: <b>white dwarf</b>',
        'With no more fusion it cools and fades: <b>black dwarf</b>'] },

      { id: 'd-h', type: 'h', text: 'A star much bigger than the Sun' },
      { id: 'd-pr', type: 'box', kind: 'practical', ordered: true, title: 'Why each change happens', lines: ['Hydrogen runs out; the star expands to a <b>red super giant</b>',
        'The greater mass makes the core hot enough to fuse elements up to <b>iron</b>',
        'Fusion to elements heavier than iron does not release energy, so fusion stops',
        'The core collapses suddenly and the outer layers explode: <b>supernova</b>',
        'The remaining core is a <b>neutron star</b>, or, if the mass is large enough, a <b>black hole</b>',
        '><b>black hole</b>: gravity so strong that not even light escapes'] },

      { id: 'e-h', type: 'h', text: 'Where the elements come from' },
      { id: 'e-1', type: 'p', lines: ['Fusion in stars produces naturally occurring elements, <b>up to iron</b>',
        'Elements <b>heavier than iron</b> are produced in a <b>supernova</b>',
        'A supernova <b>distributes</b> the elements throughout the universe',
        '>they form new nebulae, stars and planets; so the Earth’s heavy elements came from earlier stars'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Main sequence</b>: stable, hydrogen fusing to helium, forces balanced',
        '<b>Supernova</b>: explosion of a massive star; makes and spreads heavy elements'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Learn both paths in order; the <b>mass</b> decides which',
        'Up to iron in stars; heavier in a supernova',
        'Say balanced forces for the main sequence'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What determines the life cycle that a star follows?', scheme: 'B1 its mass (size).' },
      { id: 'q2', marks: 2, tex: 'Name the stages after the main sequence for a star the size of the Sun, in order.', scheme: 'M1 red giant then white dwarf. A1 then black dwarf.' },
      { id: 'q3', marks: 3, tex: 'Name the stages after the main sequence for a star much more massive than the Sun.', scheme: 'B1 red super giant. B1 supernova. B1 neutron star or black hole.' },
      { id: 'q4', marks: 2, tex: 'Explain why a main sequence star is stable.', scheme: 'B1 the inward pull of gravity. B1 is balanced by the outward force from fusion energy.' },
      { id: 'q5', marks: 2, tex: 'Explain how elements heavier than iron are formed and spread.', scheme: 'B1 formed in a supernova. B1 the explosion distributes them throughout the universe.' },
      { id: 'q6', marks: 3, tex: 'Explain why a star becomes a red giant.', scheme: 'B1 hydrogen in the core runs out. B1 the core contracts and gets hotter and fuses helium. B1 the outer layers expand and cool.' },
      { id: 'q7', marks: 2, tex: 'What is a black hole?', scheme: 'B1 the remains of a very massive star with very strong gravity. B1 from which not even light can escape.' },
      { id: 'q8', marks: 4, tex: 'Compare the life cycle of a star like the Sun with that of a much more massive star.', scheme: 'B1 both begin as nebula, protostar, main sequence. B1 Sun: red giant, white dwarf, black dwarf. B1 massive: red super giant, supernova, neutron star or black hole. B1 only the massive star explodes / makes elements heavier than iron.' },
      { id: 'q9', marks: 6, tex: 'Describe the life cycle of a star much more massive than the Sun, explaining the changes in terms of forces and fusion.', scheme: 'Levels marking. Indicative content: nebula pulled together by gravity; protostar, temperature rises; fusion of hydrogen to helium, main sequence; inward gravity balanced by outward force from fusion; hydrogen runs out, forces unbalanced; expands to red super giant; helium and heavier elements fuse up to iron; fusion stops, core collapses, supernova explosion; heavier elements made and spread; neutron star or black hole left. Level 3 (5–6): correct stages with changes explained by forces and fusion. Level 2 (3–4): most stages with some explanation. Level 1 (1–2): some stages named.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
