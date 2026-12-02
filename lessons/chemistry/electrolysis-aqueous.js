/* Lesson: Electrolysis of aqueous solutions, Required practical 3 (AQA GCSE Chemistry 8462, 4.4.3.4, 4.4.3.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var cell = [
    { t: 'rect', x0: 2.05, y0: 0.65, x1: 7.95, y1: 3.8, fill: 'navySoft', color: 'navySoft', w: 0.5 },
    { t: 'poly', pts: [[2, 5], [2, 0.6], [8, 0.6], [8, 5]], open: true, color: 'ink', w: 2 },
    // inverted test tubes collect the gases
    { t: 'poly', pts: [[2.85, 1.6], [2.85, 4.4], [3.95, 4.4], [3.95, 1.6]], open: true, color: M, w: 1.6 },
    { t: 'poly', pts: [[6.05, 1.6], [6.05, 4.4], [7.15, 4.4], [7.15, 1.6]], open: true, color: M, w: 1.6 },
    { t: 'rect', x0: 3.25, y0: 1.0, x1: 3.55, y1: 3.2, fill: 'mutedSoft', color: 'ink', w: 1.6 },
    { t: 'rect', x0: 6.45, y0: 1.0, x1: 6.75, y1: 3.2, fill: 'mutedSoft', color: 'ink', w: 1.6 },
    { t: 'poly', pts: [[3.4, 1.0], [3.4, 0.25], [4.7, 0.25]], open: true, color: 'ink', w: 1.8 },
    { t: 'poly', pts: [[5.0, 0.25], [6.6, 0.25], [6.6, 1.0]], open: true, color: 'ink', w: 1.8 },
    { t: 'text', at: [3.4, 3.9], text: 'gas', color: G, small: true }, { t: 'text', at: [6.6, 3.9], text: 'gas', color: 'red', small: true },
    { t: 'seg', a: [4.7, 0.0], b: [4.7, 0.5], color: 'ink', w: 3 }, { t: 'seg', a: [5.0, -0.2], b: [5.0, 0.7], color: 'ink', w: 1.8 },
    { t: 'text', at: [6.0, -0.25], text: 'd.c. supply', color: 'ink', small: true },
    { t: 'text', at: [1.1, 2.2], text: 'cathode (−)', color: G, small: true },
    { t: 'text', at: [8.9, 2.2], text: 'anode (+)', color: 'red', small: true },
    { t: 'text', at: [5, 5.4], text: 'sodium chloride solution', color: 'ink', small: true },
    { t: 'text', at: [5, 2.6], text: 'Na⁺  H⁺', color: G, small: true }, { t: 'text', at: [5, 1.8], text: 'Cl⁻  OH⁻', color: 'red', small: true },
  ];

  var LESSON = {
    id: 'electrolysis-aqueous',
    subject: 'chemistry',
    title: 'Electrolysis of aqueous solutions',
    spec: ['4.4.3.4', '4.4.3.5', 'RP3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['In electrolysis, positive ions go to the cathode (−) and gain electrons; negative ions go to the anode (+) and lose electrons',
        'Reactivity series: K, Na, Li, Ca, Mg, Al, Zn, Fe, <b>H</b>, Cu, Ag, Au',
        'Gas tests: hydrogen gives a squeaky pop with a lit splint; oxygen relights a glowing splint; chlorine bleaches damp litmus paper'] },

      { id: 'b-h', type: 'h', text: 'Water adds its own ions' },
      { id: 'b-1', type: 'p', lines: ['Water is very slightly ionised: H₂O ⇌ H⁺ + OH⁻',
        '>so an aqueous solution contains the ions of the compound <b>and</b> H⁺ and OH⁻ ions',
        'At each electrode, two kinds of ion arrive, and only one is discharged'] },

      { id: 'c-h', type: 'h', text: 'The rules' },
      { id: 'c-1', type: 'p', lines: ['<b>At the cathode</b> (positive ions: metal ions and H⁺)',
        '>if the metal is <b>more reactive than hydrogen</b>, <b>hydrogen</b> gas is produced',
        '>>the metal ion stays in solution, because it holds on to its charge more strongly',
        '>if the metal is <b>less reactive than hydrogen</b> (e.g. copper, silver), the <b>metal</b> is deposited',
        '<b>At the anode</b> (negative ions and OH⁻)',
        '>if <b>halide ions</b> (Cl⁻, Br⁻, I⁻) are present, the <b>halogen</b> is produced',
        '>otherwise (e.g. sulfate, nitrate), <b>oxygen</b> is produced from the hydroxide ions'] },
      { id: 'c-fig', type: 'fig', geo: { w: 400, h: 309, view: [0, 10, -0.5, 7], items: cell },
        alt: 'Electrolysis of sodium chloride solution. Two graphite electrodes stand in the solution, each covered by an upturned test tube that collects the gas. The solution contains sodium and hydrogen ions, which go to the cathode, and chloride and hydroxide ions, which go to the anode.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Predicting products', lines: ['Sodium chloride solution: cathode <b>hydrogen</b> (Na is above H); anode <b>chlorine</b> (halide)',
        '>left in solution: Na⁺ and OH⁻, so sodium hydroxide',
        'Copper sulfate solution: cathode <b>copper</b> (Cu is below H); anode <b>oxygen</b> (no halide)',
        'Sodium sulfate solution: cathode hydrogen; anode oxygen (it is really water being split)',
        'Potassium bromide solution: cathode hydrogen; anode bromine'] },
      { id: 'c-2', type: 'p', lines: ['Half equations (Higher)',
        '>cathode: 2H⁺ + 2e⁻ → H₂; or Cu²⁺ + 2e⁻ → Cu',
        '>anode: 2Cl⁻ → Cl₂ + 2e⁻; or 4OH⁻ → O₂ + 2H₂O + 4e⁻'] },

      { id: 'd-pr', type: 'box', kind: 'practical', ordered: true, title: 'Required practical 3: products of electrolysis of solutions', lines: ['Pour about 50 cm³ of the solution (e.g. copper(II) chloride or sodium chloride) into a beaker',
        'Place two inert graphite (carbon) electrodes in the solution so they do not touch',
        'Connect them to a low-voltage d.c. supply (about 4 V)',
        'Fill two small test tubes with the solution and invert one over each electrode to collect any gas',
        'Switch on and watch each electrode for bubbles or a coating of metal',
        'Test any gas: squeaky pop (hydrogen), relights a glowing splint (oxygen), bleaches damp blue litmus (chlorine)',
        'Switch off, remove the electrodes and look for a metal coating (copper is pink-brown)',
        'Repeat with clean electrodes for each solution'] },
      { id: 'd-1', type: 'p', lines: ['Variables: <b>independent</b>: the solution; <b>dependent</b>: the products at each electrode; <b>control</b>: voltage, electrode material, concentration and volume of solution, time'] },
      { id: 'd-safe', type: 'box', kind: 'practical', title: 'Hazards and safety', lines: ['Chlorine is toxic: work in a well-ventilated room, run for only a few minutes, switch off once chlorine is detected; people with asthma take extra care',
        'Copper(II) chloride and copper sulfate: harmful / irritant → eye protection, avoid skin contact, wash hands',
        'Use low voltage only; do not touch electrodes while switched on',
        'Sodium hydroxide forms in the solution: irritant → eye protection'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Cathode: hydrogen unless the metal is less reactive than hydrogen',
        'Anode: oxygen unless a halide is present, then the halogen'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Say which ions are present first, including H⁺ and OH⁻ from water',
        'Explain choices with “more / less reactive than hydrogen” and “halide ions present”',
        'Practical questions: name the gas test and the positive result'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which two ions does water add to an aqueous electrolyte?', scheme: 'B1 H⁺ and OH⁻.' },
      { id: 'q2', marks: 2, tex: 'Name the products at the cathode and anode when copper(II) chloride solution is electrolysed.', scheme: 'B1 cathode: copper. B1 anode: chlorine.' },
      { id: 'q3', marks: 3, tex: 'Predict the products at each electrode when potassium nitrate solution is electrolysed. Explain the cathode product.', scheme: 'B1 cathode: hydrogen. B1 anode: oxygen. B1 potassium is more reactive than hydrogen (so hydrogen is discharged).' },
      { id: 'q4', marks: 2, tex: 'Describe how to test for the gas formed at the anode when sodium chloride solution is electrolysed, and the result.', scheme: 'B1 damp (blue) litmus paper. B1 is bleached (white); it may turn red first.' },
      { id: 'q5', marks: 2, tex: 'Give two safety precautions for the electrolysis of sodium chloride solution.', scheme: 'B1 each, any two: well-ventilated room / small scale; switch off soon after chlorine detected; eye protection; low voltage only; do not touch electrodes when on.' },
      { id: 'q6', marks: 2, tex: '(Higher) Write the half equation for the formation of oxygen at the anode.', scheme: 'B1 correct species: OH⁻ → O₂ + H₂O + e⁻. B1 balanced: 4OH⁻ → O₂ + 2H₂O + 4e⁻.' },
      { id: 'q7', marks: 3, tex: 'In the practical, identify the independent variable, the dependent variable and one control variable.', scheme: 'B1 independent: the (type of) solution / electrolyte. B1 dependent: the product at each electrode. B1 control (any one): voltage; electrode material; concentration; volume; time.' },
      { id: 'q8', marks: 4, tex: 'Sodium chloride solution is electrolysed. Name the product at each electrode, explain why sodium is not produced, and name the substance left in solution.', scheme: 'B1 hydrogen at the cathode. B1 chlorine at the anode. B1 sodium is more reactive than hydrogen, so hydrogen ions are discharged instead. B1 sodium hydroxide.' },
      { id: 'q9', marks: 6, tex: 'Plan an investigation to find the products at the electrodes when solutions of copper(II) chloride, sodium chloride and sodium sulfate are electrolysed. Include how you would identify the products and work safely.', scheme: 'Levels marking. Indicative content: put the solution in a beaker or cell with two inert (carbon) electrodes; low-voltage d.c. supply, e.g. 4 V; collect gases in small tubes over the electrodes; same volume, concentration, voltage and time for each; tests: lighted splint pops for hydrogen, glowing splint relights for oxygen, damp blue litmus bleached for chlorine; copper seen as a brown-pink solid; hypothesis from reactivity and halide rules; safety: chlorine toxic so ventilate and use a short time, eye protection, low voltage, electrodes must not touch. Level 3 (5–6): a workable method with controls, tests for the products and safety. Level 2 (3–4): a method with some tests or safety. Level 1 (1–2): simple relevant steps.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
