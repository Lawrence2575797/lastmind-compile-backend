/* Lesson: Osmosis (AQA GCSE Biology 8461, 4.1.3.2, Required practical 3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var results = [[0, 12.0], [0.2, 5.0], [0.4, -3.2], [0.6, -10.0], [0.8, -15.6], [1.0, -19.2]];
  var LESSON = {
    id: 'osmosis',
    subject: 'biology',
    title: 'Osmosis',
    spec: ['4.1.3.2', 'RP3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['<b>Diffusion</b>: net movement of particles from a higher to a lower concentration',
        'A <b>solution</b> is a solute (such as sugar or salt) dissolved in water',
        '>a <b>dilute</b> solution has little solute and a lot of water',
        '>a <b>concentrated</b> solution has a lot of solute and less water',
        'A <b>partially permeable membrane</b> lets small molecules such as water through, but not larger ones such as sugar',
        '>cell membranes are partially permeable'] },

      { id: 'b-h', type: 'h', text: 'Osmosis' },
      { id: 'b-1', type: 'p', lines: ['<b>Osmosis</b> is the diffusion of <b>water</b> from a <b>dilute</b> solution to a <b>concentrated</b> solution through a <b>partially permeable membrane</b>',
        '>water moves to where there is less water (more solute)',
        '>the solute cannot cross, so only water moves'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 440, h: 250, view: [0, 10, 0, 6.6],
        items: [
          { t: 'rect', x0: 0.4, y0: 0.4, x1: 9.6, y1: 5.4, fill: 'navySoft', color: B },
          { t: 'seg', a: [5, 0.4], b: [5, 5.4], color: 'ink', w: 3, dash: true },
          { t: 'circle', c: [1.8, 2.2], r: 0.45, fill: 'redSoft', color: 'red' },
          { t: 'circle', c: [6.4, 1.6], r: 0.45, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [7.6, 3.4], r: 0.45, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [8.6, 1.8], r: 0.45, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [6.6, 4.4], r: 0.45, fill: 'redSoft', color: 'red' },
          { t: 'vec', a: [3.6, 6.0], b: [6.4, 6.0], color: B, label: 'water moves this way', pos: 'n' },
        ] },
        callouts: [
          { at: [2.6, 3.6], lines: ['Dilute solution: more water, little sugar'] },
          { at: [5, 1.0], lines: ['Partially permeable membrane: water can pass, sugar cannot'] },
          { at: [7.6, 3.4], lines: ['Concentrated solution: more sugar molecules, less water'] },
        ],
        alt: 'A container divided by a partially permeable membrane. The left side is a dilute solution with one sugar molecule; the right is concentrated with many. An arrow shows water moving from left to right.' },

      { id: 'c-h', type: 'h', text: 'Osmosis in cells' },
      { id: 'c-1', type: 'p', lines: ['<b>Animal cells</b> have no cell wall',
        '>in pure water, water enters by osmosis; the cell swells and may burst',
        '>in a concentrated solution, water leaves; the cell shrivels',
        '<b>Plant cells</b> have a strong cell wall',
        '>in pure water, water enters; the vacuole swells and pushes on the wall: the cell becomes <b>turgid</b> (firm), which supports the plant',
        '>in a concentrated solution, water leaves; the cell becomes <b>flaccid</b> (soft) and the plant wilts',
        '>>if a lot of water leaves, the membrane pulls away from the wall: the cell is <b>plasmolysed</b>',
        '>the wall stops the plant cell bursting'] },

      { id: 'd-h', type: 'h', text: 'Required practical 3: osmosis in potato' },
      { id: 'd-box', type: 'box', kind: 'practical', title: 'Method', ordered: true, lines: ['Use a cork borer to cut potato cylinders of the same diameter; cut them to the same length',
        'Blot each one dry and record its mass on a balance',
        'Put one cylinder in each of a range of sugar (or salt) solutions, e.g. 0.0, 0.2, 0.4, 0.6, 0.8 and 1.0 mol/dm³, the same volume in each',
        'Leave them for the same time (e.g. 24 hours) at the same temperature',
        'Remove, blot gently to remove surface water, and reweigh',
        'Calculate the percentage change in mass for each; repeat and take means'] },
      { id: 'd-eq', type: 'eq', tex: '\\text{\\% change in mass} = \\dfrac{\\text{final mass} - \\text{initial mass}}{\\text{initial mass}} \\times 100' },
      { id: 'd-1', type: 'p', lines: ['Why <b>percentage</b> change? The cylinders do not start at exactly the same mass, so percentages make them comparable',
        'Why blot? Water on the surface would add to the mass without having entered the cells',
        'Variables',
        '>independent: concentration of the solution',
        '>dependent: change in mass',
        '>control: size and type of potato, volume of solution, time, temperature'] },
      { id: 'd-fig', type: 'fig', plot: {
        x: [0, 1.1], y: [-22, 16], w: 500, h: 330, stepX: 0.2, stepY: 5, gridX: 0.1, gridY: 5, xLabel: 'concentration (mol/dm³)', yLabel: '% change',
        polylines: [{ pts: results, color: G, dots: true }],
        dots: [{ at: [0.32, 0], color: B }] },
        callouts: [
          { at: [0, 12], lines: ['Gained mass: water moved <b>into</b> the potato', '>the solution was more dilute than the cell sap'] },
          { at: [0.32, 0], lines: ['No change in mass: no net movement of water', '>the solution has the same concentration as the cell sap, about 0.32 mol/dm³'] },
          { at: [1.0, -19.2], lines: ['Lost mass: water moved <b>out</b>', '>the solution was more concentrated'] },
        ],
        alt: 'Percentage change in mass of potato against sugar concentration: +12% at 0, falling through zero at about 0.32 mol/dm³ to −19% at 1.0.' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Percentage change', lines: ['2.50 g to 2.80 g: $\\dfrac{2.80 - 2.50}{2.50} \\times 100 = +12\\%$',
        '2.40 g to 2.10 g: $\\dfrac{2.10 - 2.40}{2.40} \\times 100 = -12.5\\%$',
        'A loss is negative: keep the sign'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Osmosis</b>: the diffusion of water from a dilute solution to a concentrated solution through a partially permeable membrane',
        '<b>Partially permeable membrane</b>: a membrane that allows some molecules (such as water) through but not others',
        '<b>Turgid</b>: a plant cell swollen and firm with water, its contents pressing on the cell wall'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Never say water moves from a high to a low “concentration” without saying what concentration: say dilute to concentrated (solution)',
        'Osmosis is always about <b>water</b>, never about the solute moving',
        'From a graph: where the line crosses zero, there is no net movement, so the concentrations inside and outside are equal'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Define osmosis.', scheme: 'B1 for diffusion / movement of water. B1 for from a dilute solution to a concentrated solution. B1 for through a partially permeable membrane.' },
      { id: 'q2', marks: 2, tex: 'A potato cylinder’s mass changed from 2.50 g to 2.80 g. Calculate the percentage change in mass.', scheme: 'M1 for (2.80 − 2.50) ÷ 2.50 × 100. A1 for 12% (no + sign needed).' },
      { id: 'q3', marks: 2, tex: 'Another cylinder went from 2.40 g to 2.10 g. Calculate its percentage change in mass.', scheme: 'M1 for (2.10 − 2.40) ÷ 2.40 × 100. A1 for −12.5%. Sign needed for A1.' },
      { id: 'q4', marks: 3, tex: 'Explain why potato cylinders placed in pure water gain mass.', scheme: 'B1 for water moves into the potato cells by osmosis. B1 for (pure) water is more dilute than the cell sap / cytoplasm. B1 for through the partially permeable cell membrane.' },
      { id: 'q5', marks: 2, tex: 'Explain why students calculate percentage change in mass rather than change in mass.', scheme: 'B1 for the cylinders had different starting masses. B1 for so results can be compared fairly.' },
      { id: 'q6', marks: 2, tex: 'Explain why the cylinders are blotted dry before they are reweighed.', scheme: 'B1 for to remove excess / surface water (solution). B1 for which would increase the mass without having entered the cells / would make results inaccurate.' },
      { id: 'q7', marks: 2, tex: 'In a graph of % change in mass against concentration, the line crosses zero at 0.32 mol/dm³. What does this tell you?', scheme: 'B1 for no net movement of water at this concentration. B1 for the concentration of the potato cell sap / cytoplasm is about 0.32 mol/dm³ (equal to the solution).' },
      { id: 'q8', marks: 4, tex: 'Compare what happens to an animal cell and a plant cell placed in pure water.', scheme: 'B1 for both take in water by osmosis. B1 for the animal cell swells and may burst. B1 for the plant cell becomes turgid / swells. B1 for the cell wall stops the plant cell bursting.' },
      { id: 'q9', marks: 6, tex: 'Describe a method to find out how the concentration of sugar solution affects the mass of potato tissue.', scheme: 'Levels marked. Level 3 (5–6): a complete method that would give valid results, including control variables and how results are processed. Level 2 (3–4): a method with key steps, lacking some detail. Level 1 (1–2): some relevant points. Indicative content: cork borer for same-diameter cylinders; cut to the same length; blot and weigh; range of concentrations (e.g. 0–1.0 mol/dm³); same volume of solution; same time (e.g. 24 h); same temperature; remove, blot, reweigh; calculate % change in mass; repeat and mean; plot % change against concentration.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
