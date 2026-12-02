/* Lesson: Electrolysis of molten compounds and extracting aluminium (AQA GCSE Chemistry 8462, 4.4.3.1 to 4.4.3.3, 4.4.3.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var cell = [
    { t: 'rect', x0: 2.05, y0: 0.65, x1: 7.95, y1: 3.8, fill: 'navySoft', color: 'navySoft', w: 0.5 },
    { t: 'poly', pts: [[2, 5], [2, 0.6], [8, 0.6], [8, 5]], open: true, color: 'ink', w: 2 },
    { t: 'rect', x0: 3.2, y0: 1.4, x1: 3.6, y1: 5.6, fill: 'mutedSoft', color: 'ink', w: 1.6 },
    { t: 'rect', x0: 6.4, y0: 1.4, x1: 6.8, y1: 5.6, fill: 'mutedSoft', color: 'ink', w: 1.6 },
    { t: 'poly', pts: [[3.4, 5.6], [3.4, 6.4], [4.7, 6.4]], open: true, color: 'ink', w: 1.8 },
    { t: 'poly', pts: [[5.0, 6.4], [6.6, 6.4], [6.6, 5.6]], open: true, color: 'ink', w: 1.8 },
    { t: 'seg', a: [4.7, 6.15], b: [4.7, 6.65], color: 'ink', w: 3 },
    { t: 'seg', a: [5.0, 5.95], b: [5.0, 6.85], color: 'ink', w: 1.8 },
    { t: 'text', at: [4.85, 7.15], text: 'd.c. supply', color: 'ink', small: true },
    { t: 'text', at: [1.2, 5.3], text: 'cathode (−)', color: G, small: true },
    { t: 'text', at: [8.8, 5.3], text: 'anode (+)', color: 'red', small: true },
  ];
  var molten = cell.concat([
    { t: 'vec', a: [5.6, 2.8], b: [4.0, 2.8], color: G, label: 'Pb²⁺', pos: 'n' },
    { t: 'vec', a: [4.4, 1.6], b: [6.0, 1.6], color: 'red', label: 'Br⁻', pos: 's' },
    { t: 'text', at: [5, 0.2], text: 'molten lead bromide', color: 'ink', small: true },
  ]);

  var LESSON = {
    id: 'electrolysis-molten',
    subject: 'chemistry',
    title: 'Electrolysis of molten compounds and extracting aluminium',
    spec: ['4.4.3.1', '4.4.3.2', '4.4.3.3', '4.4.3.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Ionic compounds are lattices of positive and negative ions',
        '>in the solid the ions cannot move; when melted (molten) or dissolved they can',
        'Opposite charges attract',
        'Metals form positive ions; non-metals form negative ions',
        'Oxidation is loss of electrons, reduction is gain (Higher)'] },

      { id: 'b-h', type: 'h', text: 'How electrolysis works' },
      { id: 'b-1', type: 'p', lines: ['A molten or dissolved ionic compound is the <b>electrolyte</b>: its ions are free to move',
        'Two <b>electrodes</b> are dipped in and connected to a direct current (d.c.) supply',
        '>the negative electrode is the <b>cathode</b>; the positive electrode is the <b>anode</b>',
        '<b>Positive ions</b> are attracted to the <b>cathode</b>, where they <b>gain electrons</b>',
        '<b>Negative ions</b> are attracted to the <b>anode</b>, where they <b>lose electrons</b>',
        '>so the compound is broken down (decomposed) into its elements'] },
      { id: 'b-fig', type: 'fig', geo: { w: 400, h: 305, view: [0, 10, -0.2, 7.4], items: molten },
        alt: 'Electrolysis cell. Two electrodes dip into molten lead bromide in a container, connected to a d.c. supply. The left electrode is the cathode, negative; lead ions move towards it. The right electrode is the anode, positive; bromide ions move towards it.' },

      { id: 'c-h', type: 'h', text: 'Molten compounds' },
      { id: 'c-1', type: 'p', lines: ['A molten binary compound (two elements) gives the <b>metal at the cathode</b> and the <b>non-metal at the anode</b>',
        'Molten lead bromide, PbBr₂',
        '>cathode: lead (a silvery liquid that collects at the bottom)',
        '>anode: bromine (brown vapour)',
        'Inert electrodes (graphite or platinum) are used so they do not react',
        'Safety: lead compounds are toxic and bromine is toxic and corrosive, so this is a demonstration done in a fume cupboard'] },
      { id: 'c-2', type: 'p', lines: ['Half equations (Higher)',
        '>cathode: Pb²⁺ + 2e⁻ → Pb (gain of electrons: <b>reduction</b>)',
        '>anode: 2Br⁻ → Br₂ + 2e⁻ (loss of electrons: <b>oxidation</b>)'] },

      { id: 'd-h', type: 'h', text: 'Extracting aluminium' },
      { id: 'd-1', type: 'p', lines: ['Aluminium is more reactive than carbon, so it is extracted by electrolysis of <b>aluminium oxide</b>, Al₂O₃',
        'Aluminium oxide melts at over 2000 °C',
        '>it is dissolved in molten <b>cryolite</b> instead, which lowers the operating temperature to about 950 °C',
        '>>this saves energy and money',
        'Cathode: <b>aluminium</b> forms and sinks to the bottom, where it is tapped off',
        'Anode (made of carbon): <b>oxygen</b> forms',
        '>the oxygen reacts with the hot carbon anode to make carbon dioxide',
        '>>so the anodes burn away and must be <b>replaced</b> regularly',
        'The process is expensive: large amounts of electricity to melt the electrolyte and produce the current'] },
      { id: 'd-2', type: 'p', lines: ['Half equations (Higher)',
        '>cathode: Al³⁺ + 3e⁻ → Al',
        '>anode: 2O²⁻ → O₂ + 4e⁻',
        '>anode reaction: C + O₂ → CO₂'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Electrolysis</b>: breaking down an ionic compound, molten or in solution, using electricity',
        '<b>Electrolyte</b>: the liquid or solution containing free ions. <b>Cathode</b> negative, <b>anode</b> positive',
        'Aluminium: Al₂O₃ in molten cryolite; Al at cathode, O₂ at anode, carbon anodes replaced'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Positive ions go to the negative electrode: “PANiC” (Positive Anode, Negative is Cathode)',
        'Why cryolite: lowers the melting point, so less energy is needed',
        'Why anodes are replaced: they react with oxygen to form carbon dioxide',
        'Half equations: electrons on the right for oxidation, on the left for reduction'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain why solid sodium chloride cannot be electrolysed but molten sodium chloride can.', scheme: 'B1 in the solid the ions are fixed / cannot move. B1 when molten the ions are free to move (to the electrodes).' },
      { id: 'q2', marks: 2, tex: 'Name the products at each electrode when molten zinc chloride is electrolysed.', scheme: 'B1 cathode: zinc. B1 anode: chlorine.' },
      { id: 'q3', marks: 2, tex: 'Why is aluminium oxide dissolved in cryolite?', scheme: 'B1 to lower the melting point / operating temperature. B1 so less energy is needed (reduces cost).' },
      { id: 'q4', marks: 2, tex: 'Explain why the carbon anodes must be replaced regularly.', scheme: 'B1 oxygen is produced at the anode. B1 it reacts with the carbon to form carbon dioxide, so the anode wears away.' },
      { id: 'q5', marks: 2, tex: '(Higher) Write half equations for the electrolysis of molten aluminium oxide.', scheme: 'B1 Al³⁺ + 3e⁻ → Al. B1 2O²⁻ → O₂ + 4e⁻.' },
      { id: 'q6', marks: 2, tex: '(Higher) In the electrolysis of molten lead bromide, which ions are oxidised? Explain.', scheme: 'B1 bromide ions. B1 they lose electrons (2Br⁻ → Br₂ + 2e⁻).' },
      { id: 'q7', marks: 4, tex: 'Explain how electrolysis of molten lead bromide produces lead and bromine.', scheme: 'B1 when molten the ions are free to move. B1 positive lead ions move to the cathode and gain electrons (are reduced) to form lead. B1 negative bromide ions move to the anode. B1 and lose electrons (are oxidised) to form bromine.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
