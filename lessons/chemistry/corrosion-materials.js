/* Lesson: Corrosion, alloys, ceramics, polymers and composites (AQA GCSE Chemistry 8462, 4.10.3.1 to 4.10.3.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var tubes = [];
  [[1.5, 'air + water', 'rusts'], [5, 'boiled water + oil layer', 'no rust'], [8.5, 'dry air + drying agent', 'no rust']].forEach(function (t) {
    var x = t[0];
    tubes.push({ t: 'poly', pts: [[x - 0.6, 5.4], [x - 0.6, 1.2], [x + 0.6, 1.2], [x + 0.6, 5.4]], open: true, color: 'ink', w: 2 });
  });
  tubes.push({ t: 'rect', x0: 0.92, y0: 1.22, x1: 2.08, y1: 2.8, fill: 'navySoft', color: 'navySoft', w: 0.5 },
    { t: 'rect', x0: 4.42, y0: 1.22, x1: 5.58, y1: 3.6, fill: 'navySoft', color: 'navySoft', w: 0.5 },
    { t: 'rect', x0: 4.42, y0: 3.6, x1: 5.58, y1: 4.0, fill: 'mutedSoft', color: M, w: 0.8 },
    { t: 'rect', x0: 7.92, y0: 1.22, x1: 9.08, y1: 1.7, fill: 'white', color: M, w: 0.8 },
    { t: 'rect', x0: 4.38, y0: 5.4, x1: 5.62, y1: 5.8, fill: 'mutedSoft', color: 'ink', w: 1.4 },
    { t: 'rect', x0: 7.88, y0: 5.4, x1: 9.12, y1: 5.8, fill: 'mutedSoft', color: 'ink', w: 1.4 });
  [1.5, 5, 8.5].forEach(function (x) { tubes.push({ t: 'seg', a: [x, 1.6], b: [x, 4.4], color: 'ink', w: 4 }); });
  [[1.5, 'air + water', 'rusts', 'red'], [5, 'no air', 'no rust', G], [8.5, 'no water', 'no rust', G]].forEach(function (t) {
    tubes.push({ t: 'text', at: [t[0], 0.75], text: t[1], color: 'ink', small: true }, { t: 'text', at: [t[0], 0.3], text: t[2], color: t[3], small: true });
  });

  var LESSON = {
    id: 'corrosion-materials',
    subject: 'chemistry',
    title: 'Corrosion, alloys, ceramics, polymers and composites',
    spec: ['4.10.3.1', '4.10.3.2', '4.10.3.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Reactivity series: zinc and magnesium are more reactive than iron',
        'Alloys are harder than pure metals because different-sized atoms distort the layers',
        'Polymers are long chains; intermolecular forces hold the chains together',
        'Oxidation: gain of oxygen (or loss of electrons)'] },

      { id: 'b-h', type: 'h', text: 'Corrosion and rusting' },
      { id: 'b-1', type: 'p', lines: ['<b>Corrosion</b> is the destruction of materials by chemical reactions with substances in the environment',
        '<b>Rusting</b> is the corrosion of iron and steel; it needs <b>both air (oxygen) and water</b>',
        '>iron + oxygen + water → hydrated iron(III) oxide (rust)',
        '>rust flakes off, exposing fresh iron underneath, so the corrosion continues'] },
      { id: 'b-fig', type: 'fig', geo: { w: 420, h: 280, view: [0, 10, 0, 6.2], items: tubes },
        alt: 'Three test tubes with iron nails. Left: nail in water open to air, it rusts. Middle: nail in boiled water under a layer of oil with a bung, no air, no rust. Right: nail in dry air with a drying agent and a bung, no water, no rust.' },
      { id: 'b-2', type: 'p', lines: ['The experiment: one variable is removed in each tube',
        '>boiling removes dissolved air; the oil layer stops air dissolving back in',
        '>anhydrous calcium chloride (drying agent) removes water vapour',
        'Only the nail with both air and water rusts'] },
      { id: 'b-3', type: 'p', lines: ['Preventing corrosion',
        '><b>barrier</b> methods keep out air and water: greasing, painting, plastic coating, electroplating with another metal',
        '><b>sacrificial protection</b>: attach a <b>more reactive metal</b>',
        '>>it reacts (corrodes) instead of the iron, because it loses electrons more easily',
        '>>blocks of magnesium or zinc on ships’ hulls and pipelines',
        '><b>galvanising</b>: coating with zinc gives both: a barrier, and sacrificial protection if scratched'] },

      { id: 'c-h', type: 'h', text: 'Alloys as useful materials' },
      { id: 'c-1', type: 'p', lines: ['<b>Bronze</b>: copper and tin (statues, medals)',
        '<b>Brass</b>: copper and zinc (musical instruments, fittings)',
        '<b>Gold</b> for jewellery is alloyed with silver, copper and zinc to make it harder',
        '>purity in <b>carats</b>: 24 carat is pure (100%); 18 carat is 18 ÷ 24 = 75% gold',
        '<b>Steels</b>: iron with carbon and/or other metals',
        '>high carbon steel: strong but brittle',
        '>low carbon steel: softer, easily shaped',
        '>stainless steel (with chromium and nickel): hard and resistant to corrosion',
        '<b>Aluminium alloys</b>: low density (aircraft)'] },

      { id: 'd-h', type: 'h', text: 'Ceramics, polymers and composites' },
      { id: 'd-1', type: 'p', lines: ['<b>Glass</b>',
        '>soda-lime glass: heat sand, sodium carbonate and limestone',
        '>borosilicate glass: sand and boron trioxide; melts at a higher temperature (ovenware, lab glass)',
        '<b>Clay ceramics</b> (pottery, bricks): shape wet clay, then heat in a furnace',
        '<b>Polymers</b>: properties depend on the monomers and the conditions',
        '>low density (LD) and high density (HD) poly(ethene) are made from the same monomer under different conditions (catalyst, temperature, pressure)',
        '><b>thermosoftening</b> polymers: separate chains, no cross-links; they <b>melt</b> when heated',
        '><b>thermosetting</b> polymers: chains joined by <b>cross-links</b>; they do <b>not melt</b> when heated',
        '<b>Composites</b>: one material (the <b>reinforcement</b>, fibres or fragments) in another (the <b>matrix</b> or binder)',
        '>examples: fibreglass, carbon fibre, concrete (aggregate in cement), wood (cellulose fibres in lignin)',
        '>properties depend on both: e.g. strong and light'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Rusting needs oxygen and water. Prevent by barriers or sacrificial protection (more reactive metal)',
        '<b>Thermosetting</b>: cross-linked, does not melt. <b>Thermosoftening</b>: no cross-links, melts',
        '<b>Composite</b>: reinforcement in a matrix'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Sacrificial protection: “zinc is more reactive than iron, so it oxidises instead of the iron”',
        'Rust experiment: say what each tube removes, and how',
        'Choosing materials: link the property to the use (low density → aircraft)'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'What two substances must be present for iron to rust?', scheme: 'B1 oxygen / air. B1 water.' },
      { id: 'q2', marks: 2, tex: 'In the rusting experiment, why is the water boiled and covered with oil?', scheme: 'B1 boiling removes dissolved air / oxygen. B1 oil stops air dissolving back into the water.' },
      { id: 'q3', marks: 3, tex: 'Explain how blocks of magnesium protect a steel ship from rusting.', scheme: 'B1 magnesium is more reactive than iron. B1 so magnesium is oxidised / corrodes instead of the iron. B1 sacrificial protection; the blocks are replaced.' },
      { id: 'q4', marks: 1, tex: 'What percentage of an 18 carat gold ring is gold?', scheme: 'B1 75%.' },
      { id: 'q5', marks: 2, tex: 'Explain why thermosetting polymers do not melt when heated.', scheme: 'B1 the polymer chains are joined by cross-links. B1 which hold the chains in place / strong bonds must be broken.' },
      { id: 'q6', marks: 2, tex: 'What is a composite? Give one example.', scheme: 'B1 a material of two (or more) materials: reinforcement in a matrix / binder. B1 example: fibreglass / carbon fibre / concrete / wood.' },
      { id: 'q7', marks: 2, tex: 'Give the metals in brass and in bronze.', scheme: 'B1 brass: copper and zinc. B1 bronze: copper and tin.' },
      { id: 'q8', marks: 4, tex: 'A steel bridge is painted; a steel bucket is galvanised. Explain how each method prevents rusting, and why the bucket is still protected when scratched.', scheme: 'B1 paint is a barrier that keeps out air and water. B1 the zinc coating is also a barrier. B1 zinc is more reactive than iron. B1 so when scratched the zinc oxidises instead of the iron (sacrificial protection).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
