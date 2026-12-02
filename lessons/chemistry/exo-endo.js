/* Lesson: Exothermic and endothermic reactions, Required practical 4 (AQA GCSE Chemistry 8462, 4.5.1.1, 4.5.1.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // a reaction profile: flat reactants, a hump of height h above the midpoint, flat products
  var profile = function (r, p, h) {
    return function (x) {
      var t = Math.min(1, Math.max(0, (x - 2) / 4));
      return r + (p - r) * (1 - Math.cos(Math.PI * t)) / 2 + h * Math.sin(Math.PI * t);
    };
  };
  var LESSON = {
    id: 'exo-endo',
    subject: 'chemistry',
    title: 'Exothermic and endothermic reactions',
    spec: ['4.5.1.1', '4.5.1.2', 'RP4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Energy is conserved: it is transferred, never made or destroyed',
        '>in a reaction, energy moves between the chemicals and their <b>surroundings</b> (the solvent, the container, the air)',
        'Temperature measures how hot the surroundings are: a rise means energy has been transferred to them',
        'Neutralisation: acid + alkali → salt + water'] },

      { id: 'b-h', type: 'h', text: 'Two directions of energy transfer' },
      { id: 'b-1', type: 'p', lines: ['<b>Exothermic</b>: energy is transferred <b>to</b> the surroundings, so the temperature of the surroundings <b>rises</b>',
        '>combustion, most oxidation reactions, neutralisation, respiration',
        '>uses: self-heating cans, hand warmers',
        '<b>Endothermic</b>: energy is taken <b>in from</b> the surroundings, so the temperature <b>falls</b>',
        '>thermal decomposition, citric acid + sodium hydrogencarbonate, photosynthesis',
        '>uses: some sports injury cold packs',
        'The total energy of the chemicals and surroundings stays the same'] },

      { id: 'c-h', type: 'h', text: 'Reaction profiles' },
      { id: 'c-1', type: 'p', lines: ['A <b>reaction profile</b> shows the energy of the reactants and products',
        '>exothermic: products are <b>lower</b> in energy than reactants (the difference went to the surroundings)',
        '>endothermic: products are <b>higher</b> than reactants',
        'Particles must collide with enough energy to react',
        '>the minimum energy needed is the <b>activation energy</b>: the hump between reactants and the top of the curve'] },
      { id: 'c-fig', type: 'fig', plots: [
        { x: [0, 8], y: [0, 6], w: 260, h: 220, noTicks: true, xLabel: 'progress', yLabel: 'energy',
          curves: [{ fn: profile(3, 1.2, 2.2), color: 'red' }],
          lines: [{ from: [3.5, 3], to: [3.5, 4.4], color: B, arrow: true }, { from: [1.5, 3], to: [7.4, 3], color: M, dash: true }, { from: [7, 3], to: [7, 1.25], color: G, arrow: true }],
          labels: [{ at: [0.7, 3.5], text: 'reactants', color: 'ink', pos: 'e' }, { at: [5.6, 0.85], text: 'products', color: 'ink', pos: 'c' }, { at: [3.5, 5.1], text: 'activation energy', color: B, pos: 'c' }, { at: [7.1, 2.1], text: 'given out', color: G, pos: 'w' }] },
        { x: [0, 8], y: [0, 6], w: 260, h: 220, noTicks: true, xLabel: 'progress', yLabel: 'energy',
          curves: [{ fn: profile(1.2, 3, 2.2), color: B }],
          lines: [{ from: [4.5, 1.2], to: [4.5, 4.4], color: B, arrow: true }, { from: [1.5, 1.2], to: [7.4, 1.2], color: M, dash: true }, { from: [7, 1.2], to: [7, 2.95], color: 'red', arrow: true }],
          labels: [{ at: [1, 0.85], text: 'reactants', color: 'ink', pos: 'e' }, { at: [6.9, 3.5], text: 'products', color: 'ink', pos: 'c' }, { at: [4.5, 5.1], text: 'activation energy', color: B, pos: 'c' }, { at: [7.1, 2.1], text: 'taken in', color: 'red', pos: 'w' }] },
      ], alt: 'Two reaction profiles. Left, exothermic: products lower than reactants, with an arrow showing energy given out, and an activation energy hump. Right, endothermic: products higher than reactants, with an arrow showing energy taken in.' },

      { id: 'd-pr', type: 'box', kind: 'practical', ordered: true, title: 'Required practical 4: temperature change when an alkali neutralises an acid', lines: ['Put a polystyrene cup inside a beaker (so it does not tip over)',
        'Measure 30 cm³ of dilute hydrochloric acid into the cup with a measuring cylinder; record its temperature',
        'Add 5 cm³ of sodium hydroxide solution, put on a lid with a hole for the thermometer, stir, and record the highest temperature reached',
        'Repeat, adding 5 cm³ at a time, up to 40 cm³ in total',
        'Repeat the whole experiment and find mean temperatures',
        'Plot highest temperature against volume of sodium hydroxide; draw two straight lines of best fit and find where they cross'] },
      { id: 'd-1', type: 'p', lines: ['Why: polystyrene is an insulator and the lid reduces energy lost to the air, so the temperature change measured is closer to the true value',
        'Variables: <b>independent</b>: volume of sodium hydroxide added; <b>dependent</b>: highest temperature; <b>control</b>: volume and concentration of acid, concentration of alkali, the cup, starting temperature',
        'The same method compares other reactions: e.g. different metals with acid, or different masses of a metal carbonate'] },
      { id: 'd-fig', type: 'fig', plot: {
        x: [0, 40], y: [18, 34], w: 500, h: 290, stepX: 5, stepY: 2, gridX: 5, gridY: 1, xLabel: 'volume of NaOH added (cm³)', yLabel: 'temperature (°C)',
        lines: [{ from: [0, 20], to: [27, 32.96], color: G }, { from: [18, 32.52], to: [40, 29], color: G }],
        dots: [{ at: [0, 20], color: B }, { at: [5, 22.4], color: B }, { at: [10, 24.8], color: B }, { at: [15, 27.2], color: B }, { at: [20, 29.6], color: B }, { at: [25, 31.0], color: B }, { at: [30, 30.6], color: B }, { at: [35, 29.8], color: B }, { at: [40, 29.0], color: B }],
        labels: [{ at: [24, 33.2], text: 'lines cross at about 24 cm³', color: G, pos: 'c' }] },
        alt: 'Temperature against volume of sodium hydroxide. It rises in a straight line from 20 °C as alkali is added, then falls slowly after neutralisation. Two lines of best fit cross at about 24 cm³ and 31.5 °C.' },
      { id: 'd-2', type: 'p', lines: ['Reading the graph',
        '>rising: each portion of alkali neutralises more acid, so more energy is released',
        '>the lines cross at the volume that <b>exactly neutralises</b> the acid (about 24 cm³ here)',
        '>falling: no acid is left, so adding cooler alkali just cools the mixture'] },
      { id: 'd-safe', type: 'box', kind: 'practical', title: 'Hazards and safety', lines: ['Hydrochloric acid and sodium hydroxide: irritant to eyes and skin → wear eye protection; wash off splashes',
        'Glass thermometers break: stir gently, do not use the thermometer as a stirrer if a glass rod is available; tell the teacher about breakages',
        'The cup can tip: stand it in a beaker'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Exothermic</b>: transfers energy to the surroundings; temperature rises',
        '<b>Endothermic</b>: takes in energy from the surroundings; temperature falls',
        '<b>Activation energy</b>: the minimum energy particles need to collide with to react'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['On profiles, the activation energy arrow goes from the <b>reactants</b> level to the peak',
        'The overall energy change arrow goes from reactants to products',
        'Explain improvements to the practical: insulate (lid, polystyrene), stir, use a more precise thermometer or a temperature probe'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'When ammonium nitrate dissolves in water, the temperature falls from 20 °C to 12 °C. Is this exothermic or endothermic? Explain.', scheme: 'B1 endothermic. B1 the temperature (of the surroundings) falls / energy is taken in from the surroundings.' },
      { id: 'q2', marks: 2, tex: 'Give two examples of exothermic reactions.', scheme: 'B1 each, any two: combustion; oxidation; neutralisation; respiration; metal + acid.' },
      { id: 'q3', marks: 2, tex: 'Sketch a reaction profile for an exothermic reaction, labelling the activation energy.', scheme: 'B1 products drawn lower than reactants with a hump between. B1 activation energy arrow from reactant level to the peak.' },
      { id: 'q4', marks: 2, tex: 'Why is a polystyrene cup with a lid used in the temperature change practical?', scheme: 'B1 polystyrene is an (thermal) insulator / lid stops energy loss to the air. B1 so less energy is lost and the temperature change is more accurate.' },
      { id: 'q5', marks: 3, tex: 'In the practical, identify the independent variable, the dependent variable and two control variables.', scheme: 'B1 independent: volume of alkali (sodium hydroxide) added. B1 dependent: (maximum) temperature. B1 any two control: volume of acid; concentration of acid; concentration of alkali; type of cup / insulation; starting temperature.' },
      { id: 'q6', marks: 2, tex: 'Explain why the temperature falls when more alkali is added after neutralisation.', scheme: 'B1 all the acid has reacted, so no more energy is released. B1 the added alkali is at a lower temperature, so it cools the mixture.' },
      { id: 'q7', marks: 1, tex: 'Define activation energy.', scheme: 'B1 the minimum amount of energy that particles must have (when they collide) to react.' },
      { id: 'q8', marks: 6, tex: 'Plan an investigation into how the temperature change depends on the volume of sodium hydroxide solution added to dilute hydrochloric acid.', scheme: 'Levels marking. Indicative content: 30 cm³ of acid in a polystyrene cup inside a beaker; record its starting temperature; add alkali in 5 cm³ portions, stir and record the highest steady temperature each time; use a lid; continue to 40 cm³; repeat and take means; control the concentration and volume of the acid, the concentration of the alkali, starting temperatures and cup; plot temperature against volume, draw two lines of best fit and read off the maximum; polystyrene and a lid reduce heat transfer; safety: eye protection, sodium hydroxide irritant, stand the cup in a beaker. Level 3 (5–6): a workable method with measurements, controls and how the result is found. Level 2 (3–4): a method giving some valid results. Level 1 (1–2): simple relevant steps.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
