/* Lesson: Nuclear fission and fusion (AQA GCSE Physics 8463, 4.4.4.1, 4.4.4.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'fission-fusion',
    subject: 'physics',
    title: 'Nuclear fission and fusion',
    spec: ['4.4.4.1', '4.4.4.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Nucleus: protons and neutrons; positive, so nuclei repel each other',
        'Neutrons have no charge, so they can enter a nucleus easily',
        'Kinetic energy: fast particles have a lot',
        'Energy can come from the mass of nuclei: a little mass can become a lot of energy'] },

      { id: 'b-h', type: 'h', text: 'Nuclear fission' },
      { id: 'b-1', type: 'p', lines: ['<b>Fission</b>: a large, unstable nucleus (e.g. uranium-235 or plutonium-239) <b>splits</b>',
        'Spontaneous fission is rare; usually the nucleus first <b>absorbs a neutron</b>'] },
      { id: 'b-pr', type: 'box', kind: 'practical', ordered: true, title: 'What happens', lines: ['A slow neutron is absorbed by a uranium nucleus',
        'The nucleus becomes unstable and splits into <b>two smaller nuclei</b>, roughly equal in size',
        '<b>Two or three neutrons</b> are also emitted, plus <b>gamma rays</b>',
        'Energy is released; the fission products carry it as <b>kinetic energy</b>'] },
      { id: 'b-fig', type: 'fig', geo: { w: 560, h: 298, view: [0, 12, 0, 6], items: [{ t: 'dot', at: [0.6, 3], color: 'navy', r: 6 }, { t: 'seg', a: [0.8, 3], b: [1.9, 3], color: 'navy', arrow: true, w: 2.4 }, { t: 'circle', c: [2.7, 3], r: 0.6, fill: 'redSoft', color: 'red' }, { t: 'text', at: [2.7, 2.2], text: 'U-235', color: 'red' }, { t: 'seg', a: [3.4, 3], b: [4.3, 3], color: 'ink', arrow: true, w: 2.4 }, { t: 'circle', c: [5.1, 3.9], r: 0.42, fill: 'greenSoft', color: 'green' }, { t: 'circle', c: [5.1, 2], r: 0.42, fill: 'greenSoft', color: 'green' }, { t: 'dot', at: [6.2, 3], color: 'navy', r: 6 }, { t: 'dot', at: [6.2, 4.4], color: 'navy', r: 6 }, { t: 'dot', at: [6.2, 1.5], color: 'navy', r: 6 }, { t: 'seg', a: [6.4, 4.5], b: [8.1, 5.1], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [6.4, 3], b: [8.1, 3], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [6.4, 1.4], b: [8.1, 0.8], color: 'navy', arrow: true, w: 2.4 }, { t: 'circle', c: [8.8, 5.2], r: 0.5, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [8.8, 3], r: 0.5, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [8.8, 0.75], r: 0.5, fill: 'redSoft', color: 'red' }, { t: 'text', at: [8.8, 3.9], text: '', color: 'ink' }, { t: 'seg', a: [9.4, 3], b: [10.6, 3], color: 'ink', arrow: true, w: 2.4 }, { t: 'text', at: [10.8, 3], text: 'and so on', color: 'ink', pos: 'e', dx: -12 }, { t: 'text', at: [5.1, 0.8], text: 'neutrons', color: 'navy' }] }, alt: 'Fission: a neutron strikes a uranium nucleus which splits into two smaller nuclei and three neutrons, each of which can cause further fission, a chain reaction.' },
      { id: 'b-2', type: 'p', lines: ['<b>Chain reaction</b>: the neutrons released are absorbed by other uranium nuclei, which split and release more neutrons',
        '<b>Uncontrolled</b>: every neutron goes on, so a <b>nuclear explosion</b> (a bomb)',
        '<b>Controlled</b> in a reactor: the number of neutrons that cause fission is kept steady, so energy comes at a steady rate',
        '>(<b>control rods</b> absorb neutrons; a <b>moderator</b> slows neutrons so that they are absorbed more easily)'] },

      { id: 'c-h', type: 'h', text: 'Nuclear fusion' },
      { id: 'c-1', type: 'p', lines: ['<b>Fusion</b>: two light nuclei <b>join</b> to make a heavier nucleus'] },
      { id: 'c-fig', type: 'fig', geo: { w: 520, h: 197, view: [0, 12, 0, 4], items: [{ t: 'circle', c: [1.4, 2], r: 0.45, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [3.8, 2], r: 0.45, fill: 'redSoft', color: 'red' }, { t: 'seg', a: [1.9, 2], b: [2.5, 2], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [3.3, 2], b: [2.7, 2], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [4.6, 2], b: [6, 2], color: 'ink', arrow: true, w: 2.4 }, { t: 'circle', c: [7.2, 2], r: 0.6, fill: 'greenSoft', color: 'green' }, { t: 'text', at: [7.2, 1.1], text: 'heavier nucleus', color: 'green' }, { t: 'text', at: [2.6, 1.2], text: 'light nuclei', color: 'red' }, { t: 'seg', a: [7.9, 2.2], b: [9.4, 3], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [10.3, 3.2], text: 'energy released', color: 'navy' }, { t: 'text', at: [5.3, 2.5], text: 'fuse', color: 'ink' }] }, alt: 'Two light hydrogen nuclei moving together and joining into one heavier helium nucleus, with energy released.' },
      { id: 'c-2', type: 'p', lines: ['Some of the mass is converted to <b>energy</b>, transferred as radiation',
        'It powers the Sun and stars: hydrogen fusing to helium',
        'Needs <b>very high temperature and pressure</b>',
        '>nuclei are positive and <b>repel</b>; they must move very fast to get close enough for the strong nuclear attraction',
        'Hard to do on Earth: containing material at such high temperatures needs more energy than has yet been produced for long'] },

      { id: 'd-h', type: 'h', text: 'Comparing' },
      { id: 'd-1', type: 'p', lines: ['Fission: large nucleus splits; used in power stations; produces radioactive waste',
        'Fusion: small nuclei join; not yet practical; helium product, little long-lived waste, abundant fuel'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Fission</b>: a large nucleus splits into two smaller nuclei, releasing neutrons, gamma rays and energy',
        '<b>Fusion</b>: light nuclei join to form a heavier nucleus, some mass converted to energy',
        '<b>Chain reaction</b>: neutrons from one fission cause further fissions'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Fission splits, fusion joins”: do not mix them up',
        'Say neutron absorbed <b>before</b> the split, and two or three released after',
        'Both release energy because some mass is converted to energy'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is nuclear fusion?', scheme: 'B1 light nuclei joining to make a heavier nucleus.' },
      { id: 'q2', marks: 2, tex: 'Name two products, other than the two smaller nuclei, of the fission of uranium-235.', scheme: 'B1 neutrons (two or three). B1 gamma rays (energy).' },
      { id: 'q3', marks: 3, tex: 'Describe how a fission chain reaction happens.', scheme: 'B1 a neutron is absorbed by a uranium nucleus, which splits. B1 releasing two or three neutrons. B1 these are absorbed by other nuclei, causing further fissions.' },
      { id: 'q4', marks: 2, tex: 'Why are neutrons used to start fission?', scheme: 'B1 they have no charge. B1 so are not repelled by the nucleus / are easily absorbed.' },
      { id: 'q5', marks: 2, tex: 'Explain why very high temperatures are needed for fusion.', scheme: 'B1 nuclei are positively charged and repel. B1 they must move very fast (high kinetic energy) to get close enough to fuse.' },
      { id: 'q6', marks: 2, tex: 'How is the chain reaction in a nuclear reactor kept under control?', scheme: 'B1 control rods absorb some of the neutrons. B1 so that the number causing fission (on average one from each) stays steady.' },
      { id: 'q7', marks: 2, tex: 'What is the difference between a controlled and an uncontrolled chain reaction?', scheme: 'B1 controlled: fission at a steady rate, energy released steadily (reactor). B1 uncontrolled: rate increases rapidly, causing an explosion.' },
      { id: 'q8', marks: 4, tex: 'Compare fission and fusion.', scheme: 'B1 fission: large nucleus splits into two smaller ones. B1 fusion: small nuclei join into a larger one. B1 both release energy from conversion of mass. B1 fission is used in power stations / produces radioactive waste; fusion occurs in stars, needs very high temperature and pressure.' },
      { id: 'q9', marks: 6, tex: 'Explain how energy is released in a fission reactor and in the Sun, and why power stations do not yet use fusion.', scheme: 'Levels marking. Indicative content: fission: neutron absorbed by uranium or plutonium, splits into two smaller nuclei, two or three neutrons, gamma rays, kinetic energy; neutrons cause further fission, chain reaction controlled by rods; energy heats water for steam; Sun: hydrogen nuclei fuse to form helium, mass converted to energy, radiated; needs high temperature and pressure because positive nuclei repel; on Earth these conditions are very hard to maintain and contain, cost and net energy; advantages of fusion: abundant fuel, less long-lived waste. Level 3 (5–6): both explained with mechanism and a clear reason for the difficulty. Level 2 (3–4): most of one process or parts of both. Level 1 (1–2): simple relevant statements.' },
      { id: 'q10', marks: 3, tex: 'Explain why very high temperatures and pressures are needed for nuclear fusion.', scheme: 'B1 nuclei are positively charged and repel each other. B1 a high temperature gives them enough kinetic energy to get close enough to fuse. B1 a high pressure / density means collisions between nuclei happen often.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
