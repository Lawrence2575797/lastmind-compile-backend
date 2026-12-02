/* Lesson: Purity, formulations and chromatography, Required practical 6 (AQA GCSE Chemistry 8462, 4.8.1.1 to 4.8.1.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var spot = function (x, rf, c) { return { t: 'circle', c: [x, 1.5 + 7 * rf], r: 0.28, fill: c === G ? 'greenSoft' : c === B ? 'navySoft' : 'redSoft', color: c, w: 1.6 }; };
  var chrom = [
    { t: 'rect', x0: 1, y0: 0.5, x1: 7, y1: 9.5, fill: 'white', color: 'ink', w: 2 },
    { t: 'seg', a: [1, 1.5], b: [7, 1.5], color: M, w: 1.4, dash: true },
    { t: 'seg', a: [1, 8.5], b: [7, 8.5], color: B, w: 1.4, dash: true },
    { t: 'text', at: [8.4, 8.5], text: 'solvent front', color: B, small: true },
    { t: 'text', at: [8.4, 1.5], text: 'start line', color: M, small: true },
    { t: 'text', at: [8.4, 1.1], text: '(pencil)', color: M, small: true },
    spot(2.5, 0.45, G), spot(4, 0.8, B), spot(5.5, 0.45, G), spot(5.5, 0.8, B), spot(5.5, 0.2, 'red'),
    { t: 'text', at: [2.5, 1.0], text: 'A', color: 'ink' }, { t: 'text', at: [4, 1.0], text: 'B', color: 'ink' }, { t: 'text', at: [5.5, 1.0], text: 'X', color: 'ink' },
    { t: 'vec', a: [6.6, 1.5], b: [6.6, 8.5], color: B, arrow: 'both' },
    { t: 'vec', a: [1.6, 1.5], b: [1.6, 4.65], color: G, arrow: 'both' },
  ];

  var LESSON = {
    id: 'purity-chromatography',
    subject: 'chemistry',
    title: 'Purity, formulations and chromatography',
    spec: ['4.8.1.1', '4.8.1.2', '4.8.1.3', 'RP6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A mixture contains substances not chemically joined, so they can be separated by physical methods',
        'Melting and boiling points depend on the forces between particles',
        'Substances dissolve to different extents in different solvents',
        'Dividing two lengths gives a ratio with no units'] },

      { id: 'b-h', type: 'h', text: 'Pure substances' },
      { id: 'b-1', type: 'p', lines: ['In chemistry, a <b>pure substance</b> is a single element or a single compound, not mixed with anything else',
        '>everyday “pure” means nothing added: “pure orange juice” is still a mixture',
        'A pure substance melts and boils at a <b>fixed, specific temperature</b>',
        '>impurities <b>lower</b> the melting point and make it melt over a <b>range</b>; they raise the boiling point',
        '>so melting and boiling points can tell pure from impure: pure water boils at exactly 100 °C'] },

      { id: 'c-h', type: 'h', text: 'Formulations' },
      { id: 'c-1', type: 'p', lines: ['A <b>formulation</b> is a mixture designed as a useful product',
        '>each component is in a <b>measured quantity</b> and does a specific job',
        'Examples: fuels, cleaning agents, paints, medicines, alloys, fertilisers, foods',
        '>a paint: pigment (colour) + binder (sticks it to the surface) + solvent (makes it spread)',
        'Formulations are identified from labels listing ingredients and their amounts'] },

      { id: 'd-h', type: 'h', text: 'Chromatography' },
      { id: 'd-1', type: 'p', lines: ['Separates the substances in a mixture so they can be identified',
        'There are two phases',
        '>the <b>stationary phase</b> does not move: the paper',
        '>the <b>mobile phase</b> moves through it: the solvent',
        'Each substance is shared between the phases: one that is more soluble in the solvent (or less attracted to the paper) travels further',
        '>so different substances separate into different spots',
        'A <b>pure</b> compound gives a <b>single spot</b> in all solvents; a mixture gives more than one'] },
      { id: 'd-eq', type: 'eq', tex: 'R_f = \\dfrac{\\text{distance moved by substance}}{\\text{distance moved by solvent}}' },
      { id: 'd-fig', type: 'fig', geo: { w: 380, h: 380, view: [0, 10, 0, 10], items: chrom },
        alt: 'A paper chromatogram. A pencil start line near the bottom and a solvent front near the top, 7.0 cm apart. Sample A gives one spot at Rf 0.45. Sample B gives one spot at Rf 0.80. Unknown X gives three spots: at 0.45 and 0.80, matching A and B, and one more at 0.20.' },
      { id: 'd-2', type: 'p', lines: ['Reading it',
        '>solvent moved 7.0 cm; A moved 3.15 cm, so $R_f$ = 3.15 ÷ 7.0 = <b>0.45</b>',
        '>X has three spots, so it is a mixture: it contains A and B (same $R_f$ values), plus one substance not tested',
        '$R_f$ values are always less than 1, and are compared with known values in the same solvent'] },

      { id: 'e-pr', type: 'box', kind: 'practical', ordered: true, title: 'Required practical 6: paper chromatography', lines: ['Draw a start line in <b>pencil</b> about 1.5 cm from the bottom of the chromatography paper',
        'Put a small spot of each sample (inks, food colourings) on the line, spaced apart; label them in pencil',
        'Pour solvent (water or ethanol) into a beaker to a depth <b>below the start line</b>',
        'Hang the paper so its bottom edge dips in the solvent; cover the beaker with a lid',
        'Remove the paper when the solvent is near the top; mark the solvent front in pencil at once',
        'Let it dry; measure the distance from the start line to the solvent front, and to the centre of each spot',
        'Calculate the $R_f$ value of each spot'] },
      { id: 'e-1', type: 'p', lines: ['Why each step',
        '>pencil: graphite is insoluble, so it will not run like ink would',
        '>solvent below the line: otherwise the samples dissolve into the solvent in the beaker',
        '>lid: stops the solvent evaporating, so the paper stays saturated with vapour',
        '>small spots: give clear, separate spots'] },
      { id: 'e-safe', type: 'box', kind: 'practical', title: 'Hazards and safety', lines: ['Ethanol (if used): highly flammable → no naked flames nearby; harmful vapour → ventilate',
        'Some inks and dyes are harmful or stain → avoid skin contact, eye protection'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Pure substance</b> (chemistry): a single element or compound; fixed melting and boiling point',
        '<b>Formulation</b>: a mixture designed as a useful product, components in measured quantities',
        '$R_f$ = distance moved by substance ÷ distance moved by solvent'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Measure to the <b>centre</b> of each spot, from the start line (not the paper edge)',
        'A substance that stays on the start line is insoluble in that solvent',
        'Matching spots: same $R_f$ in the same solvent → may be the same substance'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain the difference between the chemist’s and the everyday meaning of “pure”.', scheme: 'B1 chemistry: a single element or compound (not mixed with any other substance). B1 everyday: a natural substance with nothing added (may still be a mixture).' },
      { id: 'q2', marks: 2, tex: 'A sample of aspirin melts between 128 °C and 133 °C. Pure aspirin melts at 136 °C. What does this show? Explain.', scheme: 'B1 the sample is impure. B1 it melts below the pure value / over a range.' },
      { id: 'q3', marks: 2, tex: 'A spot moves 4.2 cm and the solvent moves 6.0 cm. Calculate the $R_f$ value.', scheme: 'M1 4.2 ÷ 6.0. A1 0.70.' },
      { id: 'q4', marks: 2, tex: 'Why is the start line drawn in pencil and placed above the solvent level?', scheme: 'B1 pencil (graphite) is insoluble so will not run / move with the solvent. B1 so the samples do not dissolve into the solvent in the beaker.' },
      { id: 'q5', marks: 1, tex: 'What is a formulation? Give one example.', scheme: 'B1 a mixture designed as a useful product with components in measured quantities; example: paint / medicine / fuel / alloy / fertiliser / cleaning agent / food.' },
      { id: 'q6', marks: 2, tex: 'An ink gives three spots on a chromatogram. What does this tell you, and how could you show a dye is pure?', scheme: 'B1 the ink is a mixture of (at least) three substances. B1 a pure dye gives a single spot (in different solvents).' },
      { id: 'q7', marks: 2, tex: 'Name the stationary and mobile phases in paper chromatography.', scheme: 'B1 stationary: paper. B1 mobile: solvent.' },
      { id: 'q8', marks: 6, tex: 'Plan a chromatography experiment to find out which food colourings are in an unknown mixture, and how to calculate their $R_f$ values.', scheme: 'Levels marking. Indicative content: draw a pencil start line about 2 cm from the bottom of the paper; spot the unknown and known colourings, small spots, labelled in pencil; stand the paper in solvent below the line with a lid; wait until the solvent nears the top; remove, mark the solvent front and dry; measure from the line to the centre of each spot and to the front; Rf = distance moved by substance ÷ distance moved by solvent; same colour and Rf as a known colouring identifies it; same paper, solvent and temperature for all; repeat; safety: solvent may be flammable or harmful, no flames, ventilate. Level 3 (5–6): a workable method with detail of why, the Rf calculation and the comparison. Level 2 (3–4): a method giving a usable chromatogram with part of the analysis. Level 1 (1–2): simple relevant steps.' },
      { id: 'q9', marks: 4, tex: 'On a chromatogram, dye P moves 3.6 cm and dye Q moves 6.3 cm. The solvent moves 9.0 cm. Calculate both $R_f$ values, and explain why the dyes move different distances.', scheme: 'B1 P: 3.6 ÷ 9.0 = 0.40. B1 Q: 6.3 ÷ 9.0 = 0.70. B1 the dyes are distributed differently between the stationary phase (paper) and the mobile phase (solvent). B1 Q spends more time in the mobile phase / is more soluble in the solvent, so moves further.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
