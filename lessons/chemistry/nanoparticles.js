/* Lesson: Nanoparticles (AQA GCSE Chemistry 8462, 4.2.4.1, 4.2.4.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'nanoparticles',
    subject: 'chemistry',
    title: 'Nanoparticles',
    spec: ['4.2.4.1', '4.2.4.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Standard form: $10^{-9}$ is 0.000 000 001',
        'Units of length: 1 m = 1000 mm; 1 mm = 1000 µm (micrometres); 1 µm = 1000 nm (nanometres)',
        '>so 1 nm = $10^{-9}$ m',
        'A cube of side $a$ has surface area $6a^2$ (six square faces) and volume $a^3$',
        'Reactions happen at surfaces: particles must collide with the surface to react',
        'An atom is about $10^{-10}$ m (0.1 nm) across'] },

      { id: 'b-h', type: 'h', text: 'Sizes of particles' },
      { id: 'b-1', type: 'p', lines: ['<b>Nanoparticles</b>: 1–100 nm across',
        '>only a few hundred atoms',
        '<b>Fine particles</b> (PM2.5): 100–2500 nm across (0.1 to 2.5 µm), e.g. soot',
        '<b>Coarse particles</b> (PM10, dust): 2.5–10 µm across ($2.5\\times10^{-6}$ to $10^{-5}$ m)',
        'Nanoscience is the study of structures 1–100 nm in size'] },

      { id: 'c-h', type: 'h', text: 'Surface area to volume ratio' },
      { id: 'c-1', type: 'p', lines: ['As a particle gets smaller, its surface area gets smaller more slowly than its volume',
        '>so the <b>surface area to volume ratio increases</b>',
        'If the side of a cube decreases by a factor of 10, the surface area to volume ratio <b>increases by a factor of 10</b>',
        '>ratio = $\\dfrac{6a^2}{a^3} = \\dfrac{6}{a}$, so it is inversely proportional to the side'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: cubes of side 10 nm and 1 nm', lines: ['Side 10 nm',
        '>surface area $= 6 \\times 10^2 = 600$ nm²; volume $= 10^3 = 1000$ nm³',
        '>ratio $= 600 \\div 1000 = 0.6$ per nm',
        'Side 1 nm',
        '>surface area $= 6 \\times 1^2 = 6$ nm²; volume $= 1$ nm³',
        '>ratio $= 6$ per nm',
        'The side fell by a factor of 10, and the ratio rose by a factor of 10'] },
      { id: 'c-2', type: 'p', lines: ['Why it matters: a much larger fraction of the atoms are <b>at the surface</b>',
        '>so nanoparticles can have different properties from the same material in bulk',
        '>>e.g. smaller quantities are needed to be effective as a catalyst, because more surface is available to react'] },

      { id: 'd-h', type: 'h', text: 'Uses and risks' },
      { id: 'd-1', type: 'p', lines: ['Uses',
        '>medicine: drug delivery, targeting cells',
        '>electronics: very small components',
        '>cosmetics and sun creams: they block UV but are transparent, so do not leave white marks',
        '>deodorants and wound dressings: silver nanoparticles are antibacterial',
        '>catalysts: huge surface area',
        'Risks',
        '>they are so small they may be breathed in or absorbed through the skin and enter cells',
        '>their effects on health and the environment are not yet fully understood',
        '>>scientists argue more research and testing are needed before wider use'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Nanoparticles: 1–100 nm; fine 100–2500 nm; coarse 2.5–10 µm',
        'Side ÷ 10 → surface area to volume ratio × 10'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Show the surface area and volume separately, with units, before dividing',
        'Evaluate questions: give a benefit linked to surface area, and a risk linked to their size (entering the body), then a conclusion',
        'Unit conversions: nm → m multiply by $10^{-9}$'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is the size range of nanoparticles?', scheme: 'B1 1–100 nm (accept 1 × 10⁻⁹ to 1 × 10⁻⁷ m).' },
      { id: 'q2', marks: 1, tex: 'Write 50 nm in metres, in standard form.', scheme: 'B1 5 × 10⁻⁸ m.' },
      { id: 'q3', marks: 3, tex: 'Calculate the surface area to volume ratio of a cube of side 20 nm.', scheme: 'M1 surface area = 6 × 20² = 2400 nm². M1 volume = 20³ = 8000 nm³. A1 ratio = 0.3 (per nm).' },
      { id: 'q4', marks: 1, tex: 'A cube’s side is reduced from 20 nm to 2 nm. By what factor does its surface area to volume ratio change?', scheme: 'B1 increases by a factor of 10 (from 0.3 to 3).' },
      { id: 'q5', marks: 2, tex: 'Explain why less nanoparticle catalyst is needed than the same catalyst in large pieces.', scheme: 'B1 nanoparticles have a much higher surface area to volume ratio. B1 so more surface / more atoms at the surface are available for reactants to collide with.' },
      { id: 'q6', marks: 4, tex: 'Evaluate the use of nanoparticles in sun cream.', scheme: 'B1 benefit: better protection from UV / blocks UV. B1 benefit: transparent, no white marks, better coverage. B1 risk: may be absorbed through the skin into cells / effects on health not fully known / may harm the environment when washed off. B1 conclusion with justification (e.g. useful but more research needed).' },
      { id: 'q7', marks: 4, tex: 'A cube of side 10 nm is compared with a cube of side 100 nm. Calculate the surface area to volume ratio of each, and explain why nanoparticles make good catalysts.', scheme: 'B1 6 × 10² ÷ 10³ = 0.6 per nm. B1 6 × 100² ÷ 100³ = 0.06 per nm. B1 the smaller particle has ten times the ratio, so more of its atoms are at the surface. B1 so there are more frequent collisions with reactants / less catalyst is needed.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
