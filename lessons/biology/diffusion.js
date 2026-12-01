/* Lesson: Diffusion and exchange surfaces (AQA GCSE Biology 8461, 4.1.3.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // particles: many on the left of the membrane, few on the right
  var dots = [];
  [[1.2, 1.4], [2.1, 2.6], [1.0, 3.6], [2.6, 4.4], [1.6, 5.2], [3.3, 1.8], [3.6, 3.4], [2.8, 3.0], [1.4, 2.2], [3.4, 5.4], [2.2, 4.0], [0.8, 4.8]].forEach(function (p) { dots.push({ t: 'circle', c: p, r: 0.2, fill: 'greenSoft', color: G }); });
  [[6.2, 2.0], [7.4, 4.6], [8.2, 2.8]].forEach(function (p) { dots.push({ t: 'circle', c: p, r: 0.2, fill: 'greenSoft', color: G }); });
  var LESSON = {
    id: 'diffusion',
    subject: 'biology',
    title: 'Diffusion and exchange surfaces',
    spec: ['4.1.3.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What diffusion is' },
      { id: 'a-1', type: 'p', lines: ['Particles in a gas or a solution are always moving randomly',
        'Where there are more of them, more move away than move back',
        '>so there is a <b>net movement</b> from where they are more concentrated to where they are less concentrated',
        'The difference in concentration between two places is the <b>concentration gradient</b>',
        '>diffusion goes <b>down</b> the gradient, and needs no energy from the cell'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 440, h: 230, view: [0, 9.6, 0, 6.6],
        items: [
          { t: 'seg', a: [4.8, 0.3], b: [4.8, 6.3], color: M, w: 3, dash: true },
        ].concat(dots, [
          { t: 'vec', a: [3.9, 6.1], b: [6.2, 6.1], color: B, label: 'net movement', pos: 'n' },
        ]) },
        callouts: [
          { at: [2.0, 3.2], lines: ['Higher concentration'] },
          { at: [4.8, 0.8], lines: ['A cell membrane: small molecules such as oxygen pass through it'] },
          { at: [7.4, 4.6], lines: ['Lower concentration', '>particles still move both ways, but more move this way'] },
        ],
        alt: 'Particles crowded on the left of a membrane and sparse on the right, with an arrow showing net movement from left to right.' },
      { id: 'a-2', type: 'p', lines: ['Examples in living things',
        '>oxygen diffuses from the air in the alveoli into the blood; carbon dioxide diffuses the other way (gas exchange)',
        '>carbon dioxide diffuses into leaves for photosynthesis',
        '>urea diffuses from cells into the blood plasma, to be removed by the kidneys'] },

      { id: 'b-h', type: 'h', text: 'What changes the rate' },
      { id: 'b-1', type: 'p', lines: ['<b>Concentration gradient</b>: the steeper (bigger difference), the faster',
        '<b>Temperature</b>: the hotter, the faster',
        '>particles have more kinetic energy, so they move faster',
        '<b>Surface area</b> of the membrane: the larger, the faster',
        '>more particles can cross at the same time',
        'Also <b>distance</b>: the thinner the membrane (the shorter the diffusion path), the faster'] },

      { id: 'c-h', type: 'h', text: 'Surface area to volume ratio' },
      { id: 'c-1', type: 'p', lines: ['A cell takes in substances through its <b>surface</b>, but needs them for its whole <b>volume</b>',
        '>as an object gets bigger, its volume grows faster than its surface area',
        '>>so its surface area to volume ratio gets smaller'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Cubes', lines: ['Cube of side 1 cm: surface area $6 \\times 1^2 = 6$ cm², volume $1^3 = 1$ cm³',
        '>ratio $6 : 1$',
        'Cube of side 2 cm: surface area $6 \\times 2^2 = 24$ cm², volume $2^3 = 8$ cm³',
        '>ratio $24 : 8 = 3 : 1$',
        'Cube of side 3 cm: $54 : 27 = 2 : 1$',
        'The bigger the cube, the smaller the ratio'] },
      { id: 'c-2', type: 'p', lines: ['A <b>single-celled organism</b> has a large surface area to volume ratio',
        '>diffusion across its surface is enough to supply its whole volume',
        'A large <b>multicellular</b> organism has a small surface area to volume ratio',
        '>diffusion across its outer surface is far too slow, and too far, for the cells inside',
        '>>so it needs <b>exchange surfaces</b> (lungs, gut, gills, leaves) and a <b>transport system</b> (blood, xylem and phloem)'] },

      { id: 'd-h', type: 'h', text: 'Exchange surfaces' },
      { id: 'd-1', type: 'p', lines: ['An exchange surface is more effective if it has',
        '>a <b>large surface area</b>',
        '>a <b>thin membrane</b>, giving a short diffusion path',
        '>in animals, an <b>efficient blood supply</b>, which keeps the concentration gradient steep',
        '>in animals for gas exchange, <b>ventilation</b>, which brings fresh air or water'] },
      { id: 'd-2', type: 'p', lines: ['<b>Small intestine</b>: millions of <b>villi</b> give a huge surface area',
        '>a wall one cell thick; a good blood supply (capillaries) carries digested food away',
        '<b>Lungs</b>: millions of <b>alveoli</b> give a huge surface area',
        '>walls one cell thick; a dense network of capillaries; breathing ventilates them',
        '<b>Fish gills</b>: many <b>gill filaments</b>, each covered in thin plates (lamellae), give a large surface area',
        '>thin surface, a good blood supply, and water flowing over them all the time',
        '<b>Roots</b>: root hair cells give a large surface area for absorbing water and mineral ions',
        '<b>Leaves</b>: flat and thin, with air spaces inside and <b>stomata</b> on the underside for gases to diffuse in and out'] },
      { id: 'd-3', type: 'p', lines: ['In sport, drinks can be <b>isotonic</b> (the same concentration as body fluids), to replace water and ions lost in sweat',
        '>high-energy drinks also contain sugar, to supply energy for respiration'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Diffusion</b>: the spreading out of the particles of any substance in solution, or particles of a gas, resulting in a net movement from an area of higher concentration to an area of lower concentration',
        '<b>Concentration gradient</b>: the difference in concentration between two areas'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Say “net movement”, “from higher to lower concentration” and “down the concentration gradient”',
        'For an exchange surface, name the feature and link it: “many villi, giving a large surface area, so more absorption”',
        'Blood supply: say it keeps the concentration gradient steep (high), not just “brings blood”'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Define diffusion.', scheme: 'B1 for (net) movement / spreading of particles (of a gas or in solution). B1 for from a higher concentration to a lower concentration. Both "net" and direction needed for 2.' },
      { id: 'q2', marks: 3, tex: 'Give three factors that affect the rate of diffusion, and say how each one changes it.', scheme: 'B1 each, with direction: larger concentration gradient → faster; higher temperature → faster; larger surface area (of membrane) → faster; (accept thinner membrane / shorter distance → faster).' },
      { id: 'q3', marks: 3, tex: 'Calculate the surface area to volume ratio of a cube with sides of 3 cm. Give your answer as a ratio in its simplest form.', scheme: 'M1 for surface area = 6 × 9 = 54 cm². M1 for volume = 27 cm³. A1 for 2 : 1.' },
      { id: 'q4', marks: 3, tex: 'Explain why a large multicellular organism needs a transport system, but a single-celled organism does not.', scheme: 'B1 for single-celled organism has a large surface area to volume ratio. B1 for (so) diffusion across its surface is enough to supply the whole cell / the distance is short. B1 for multicellular organism has a small surface area to volume ratio / diffusion distance to inner cells is too great, so it needs exchange surfaces and a transport system.' },
      { id: 'q5', marks: 4, tex: 'Explain how the alveoli in the lungs are adapted for efficient gas exchange.', scheme: 'B1 each, feature with its link, max 4: many alveoli give a large surface area; walls one cell thick / thin, giving a short diffusion path; dense network of capillaries / good blood supply, keeping a steep concentration gradient; ventilation (breathing) brings fresh air / maintains the gradient; moist surface for gases to dissolve.' },
      { id: 'q6', marks: 3, tex: 'Explain how the small intestine is adapted for absorbing digested food.', scheme: 'B1 for villi (and microvilli) give a large surface area. B1 for thin wall / one cell thick, giving a short diffusion distance. B1 for good blood supply / capillaries carry absorbed molecules away, keeping a steep concentration gradient.' },
      { id: 'q7', marks: 2, tex: 'Give two ways fish gills are adapted for gas exchange.', scheme: 'B1 each, any two: many gill filaments / lamellae, large surface area; thin surface / short diffusion distance; good blood supply; constant flow of water (ventilation).' },
      { id: 'q8', marks: 1, tex: 'Name one waste product that diffuses from body cells into the blood plasma.', scheme: 'Answer urea (accept carbon dioxide). B1.' },
      { id: 'q9', marks: 2, tex: 'Explain why diffusion is faster at a higher temperature.', scheme: 'B1 for particles have more (kinetic) energy. B1 for move faster / more quickly (so spread faster).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
