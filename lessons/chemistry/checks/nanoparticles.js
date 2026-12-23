// Check: Nanoparticles
module.exports = {
  lesson: 'nanoparticles',
  plan: ['knp.sizes', 'knp.convert', 'knp.ratio', 'knp.calc', 'knp.why', 'knp.uses', 'knp.risks'],
  C: {
    'knp.sizes': { t: 'Nanoparticles, fine and coarse particles', main: 'KNP-1a', spare: 'KNP-1b', mis: 'CHM-NANOSIZE' },
    'knp.convert': { t: 'Converting nm to m', main: 'KNP-2a', spare: 'KNP-2b', mis: 'CHM-NANOSIZE' },
    'knp.ratio': { t: 'Smaller particles: bigger surface area to volume ratio', main: 'KNP-3a', spare: 'KNP-3b', mis: 'CHM-SAV' },
    'knp.calc': { t: 'Calculating the ratio for a cube', main: 'KNP-4a', spare: 'KNP-4b', mis: 'CHM-SAV' },
    'knp.why': { t: 'Why nanoparticles behave differently', main: 'KNP-5a', spare: 'KNP-5b', mis: 'CHM-SAV' },
    'knp.uses': { t: 'Uses of nanoparticles', main: 'KNP-6a', spare: 'KNP-6b', mis: 'CHM-NANORISK' },
    'knp.risks': { t: 'Risks of nanoparticles', main: 'KNP-7a', spare: 'KNP-7b', mis: 'CHM-NANORISK' },
  },
  Q: {
    'KNP-1a': { k: 'pick', q: 'How big are nanoparticles?', o: [['`1`–`100` nm', true], ['`100`–`2500` nm', 'CHM-NANOSIZE', 'That is fine particles (PM2.5)'], ['`2.5`–`10` µm', 'CHM-NANOSIZE', 'That is coarse particles (dust)']] },
    'KNP-1b': { k: 'pick', q: 'Soot particles are `500` nm across. They are', o: [['fine particles', true], ['nanoparticles', 'CHM-NANOSIZE', 'Nanoparticles are under 100 nm'], ['coarse particles', 'CHM-NANOSIZE', 'Coarse is 2.5 µm and above']] },

    'KNP-2a': { k: 'pick', q: '`50` nm in metres is', o: [['`5 × 10^(-8)` m', true], ['`5 × 10^(-9)` m', 'CHM-NANOSIZE', '50 nm is 50 × 10⁻⁹ m'], ['`5 × 10^(-6)` m', 'CHM-NANOSIZE', '1 nm is 10⁻⁹ m']] },
    'KNP-2b': { k: 'num', q: 'How many nanometres are in `1` µm?', a: [1000], w: { '100': ['CHM-NANOSIZE', 'Each step is × 1000'], '1000000': ['CHM-NANOSIZE', 'That is nm in 1 mm'] } },

    'KNP-3a': { k: 'pick', q: 'As the side of a cube gets smaller, its surface area to volume ratio', o: [['increases', true], ['decreases', 'CHM-SAV', 'Volume falls faster than surface area'], ['stays the same', 'CHM-SAV', 'Ratio = 6 ÷ side, so it changes']] },
    'KNP-3b': { k: 'pick', q: 'A cube’s side decreases by a factor of `10`. Its surface area to volume ratio', o: [['increases by a factor of `10`', true], ['increases by a factor of `100`', 'CHM-SAV', 'Ratio = 6/a: it is inversely proportional to a'], ['decreases by a factor of `10`', 'CHM-SAV', 'Smaller cubes have a larger ratio']] },

    'KNP-4a': { k: 'num', q: 'A cube has sides of `2` nm. Calculate its surface area to volume ratio.', unit: 'per nm', a: [3], w: { '0.333': ['CHM-SAV', 'Divide the surface area by the volume'], '24': ['CHM-SAV', 'That is the surface area alone: divide by the volume, 8'], '1.5': ['CHM-SAV', 'Surface area is 6 × 2², volume 2³'] } },
    'KNP-4b': { k: 'num', q: 'A cube has sides of `10` nm. What is its surface area?', unit: 'nm²', a: [600], w: { '100': ['CHM-SAV', 'A cube has 6 faces'], '1000': ['CHM-SAV', 'That is the volume'] } },

    'KNP-5a': { k: 'text', q: 'Explain why a smaller mass of nanoparticle catalyst can do the same job as a larger mass of normal powder.', marks: 2,
      pts: [{ m: 'nanoparticles have a much larger surface area to volume ratio', any: ['larger|bigger|higher|greater surface area', 'surface area volume ratio', 'surface area'], mis: 'CHM-SAV' },
        { m: 'so more of the atoms are at the surface, where the reaction happens', any: ['more atoms surface', 'surface react|reaction|reactions', 'more surface', 'more atoms'] }],
      good: ['Nanoparticles have a much larger surface area to volume ratio, so more of their atoms are at the surface where the reaction happens.'],
      bad: [['They are heavier.', 0], ['They have a larger surface area to volume ratio.', 1]] },
    'KNP-5b': { k: 'pick', q: 'Nanoparticles can have different properties from the same material in bulk because', o: [['a much larger fraction of their atoms are at the surface', true], ['they are made of different atoms', 'CHM-SAV', 'Same material, same atoms'], ['they are always magnetic', 'CHM-SAV', 'It is about the surface']] },

    'KNP-6a': { k: 'pick', q: 'Why are nanoparticles used in sun creams?', o: [['they block UV but are transparent, so leave no white marks', true], ['they make the cream smell nicer', 'CHM-NANORISK', 'They block UV invisibly'], ['they are cheaper than water', 'CHM-NANORISK', 'It is their UV blocking']] },
    'KNP-6b': { k: 'pick', q: 'Silver nanoparticles are used in wound dressings because they', o: [['are antibacterial', true], ['conduct electricity', 'CHM-NANORISK', 'They kill bacteria'], ['dissolve in blood', 'CHM-NANORISK', 'They kill bacteria']] },

    'KNP-7a': { k: 'text', q: 'Give one possible risk of using nanoparticles.', marks: 1,
      pts: [{ m: 'they may be breathed in or absorbed and enter cells; effects not fully known', any: ['breathed|inhaled|absorbed', 'enter cells|body|skin', 'not known|understood|unknown', 'harm health|environment', 'toxic|damage'], mis: 'CHM-NANORISK' }],
      good: ['They are so small they could be breathed in and enter cells.', 'Their effects on health are not yet fully understood.'],
      bad: [['They are too expensive.', 0]] },
    'KNP-7b': { k: 'pick', q: 'Why do some scientists want more testing of nanoparticles?', o: [['their effects on health and the environment are not yet fully understood', true], ['they are too big to use', 'CHM-NANORISK', 'They are tiny'], ['they never work', 'CHM-NANORISK', 'They work; the risks are unknown']] },
  },
  MIS: {
    'CHM-NANOSIZE': { t: 'Gets the sizes or units of small particles wrong', check: 'KNP-1a',
      clash: '1 µm is 1000 nm. A dust particle of 5 µm is how many nanometres?',
      teach: ['Nanoparticles 1–100 nm; fine 100–2500 nm; coarse 2.5–10 µm', '1 nm = 10⁻⁹ m', '1 µm = 1000 nm'],
      g: ['Is a particle `30` nm across a nanoparticle?', 'yes', 'Between 1 and 100 nm.', 'yes'] },
    'CHM-SAV': { t: 'Gets the surface area to volume ratio the wrong way round', check: 'KNP-3a',
      clash: 'Cut a sugar cube into many tiny cubes. Is there more surface, less, or the same, for the same amount of sugar?',
      teach: ['Surface area of a cube 6a², volume a³', 'Ratio = 6 ÷ a: smaller cube, bigger ratio', 'Side ÷ 10 → ratio × 10'],
      g: ['What is the surface area to volume ratio of a `1` nm cube?', '6', '6 ÷ 1.'] },
    'CHM-NANORISK': { t: 'Gets the uses or risks of nanoparticles wrong', check: 'KNP-7b',
      clash: 'A particle small enough to block UV invisibly is small enough to pass through skin. Is that a use, a risk, or both?',
      teach: ['Uses: medicine, electronics, sun creams, antibacterial dressings, catalysts', 'Risks: can enter the body and cells', 'Effects not fully known: more research needed'],
      g: ['Give one use of nanoparticles.', 'sun cream', 'They block UV invisibly.', 'sun|cream|catalyst|medicine|drug|electronics|deodorant|dressing'] },
  },
};
