/* GCSE Chemistry (AQA 8462): the topics, and the lessons in each, in teaching order. (HT) in a spec point marks Higher-tier-only content inside a lesson.
   Each lesson is a file beside this one (lessons/chemistry/<id>.js). Each lesson assumes the lessons in its `needs` (and everything those need).
   practice: false keeps the old questions in the lesson files but leaves them out of the site: the lesson questions are in checks/ (as for maths, biology and physics).
   Built by scripts/build-lessons.js into lastmind-frontend/assets/lessons/chemistry/ (for the site) and src/constants/lessons/generated.ts (for the tutor). */
module.exports = {
  subject: 'chemistry',
  title: 'Chemistry',
  level: 'GCSE (AQA 8462)',
  ordered: true,
  practice: false,
  topics: [
    { id: 'atomic', title: 'Atomic structure and the periodic table', lessons: [
      { id: 'atoms-elements-compounds', title: 'Atoms, elements, compounds and equations', spec: ['4.1.1.1'], needs: [] },
      { id: 'mixtures-separation', title: 'Mixtures and separating them', spec: ['4.1.1.2'], needs: ['atoms-elements-compounds'] },
      { id: 'atomic-model', title: 'How the model of the atom developed', spec: ['4.1.1.3'], needs: ['atoms-elements-compounds'] },
      { id: 'subatomic-particles', title: 'Protons, neutrons, electrons and isotopes', spec: ['4.1.1.4', '4.1.1.5', '4.1.1.6'], needs: ['atomic-model'] },
      { id: 'electronic-structure', title: 'Electronic structure', spec: ['4.1.1.7'], needs: ['subatomic-particles'] },
      { id: 'periodic-table', title: 'The periodic table, metals and non-metals', spec: ['4.1.2.1', '4.1.2.2', '4.1.2.3'], needs: ['electronic-structure'] },
      { id: 'group-0-1', title: 'Group 0 and Group 1', spec: ['4.1.2.4', '4.1.2.5'], needs: ['periodic-table'] },
      { id: 'group-7', title: 'Group 7, the halogens', spec: ['4.1.2.6'], needs: ['periodic-table'] },
      { id: 'transition-metals', title: 'Transition metals', spec: ['4.1.3.1', '4.1.3.2'], needs: ['group-0-1'] },
    ] },
    { id: 'bonding', title: 'Bonding, structure and the properties of matter', lessons: [
      { id: 'states-of-matter', title: 'States of matter and state symbols', spec: ['4.2.2.1', '4.2.2.2'], needs: ['atoms-elements-compounds'] },
      { id: 'ionic-bonding', title: 'Ionic bonding and ionic compounds', spec: ['4.2.1.1', '4.2.1.2', '4.2.1.3', '4.2.2.3'], needs: ['electronic-structure', 'states-of-matter'] },
      { id: 'covalent-bonding', title: 'Covalent bonding and simple molecules', spec: ['4.2.1.4', '4.2.2.4', '4.2.2.5'], needs: ['electronic-structure', 'states-of-matter'] },
      { id: 'giant-covalent', title: 'Giant covalent structures: diamond, graphite, graphene and fullerenes', spec: ['4.2.2.6', '4.2.3.1', '4.2.3.2', '4.2.3.3'], needs: ['covalent-bonding'] },
      { id: 'metallic-bonding', title: 'Metallic bonding, metals and alloys', spec: ['4.2.1.5', '4.2.2.7', '4.2.2.8'], needs: ['states-of-matter', 'periodic-table'] },
      { id: 'nanoparticles', title: 'Nanoparticles', spec: ['4.2.4.1', '4.2.4.2'], needs: ['giant-covalent'] },
    ] },
    { id: 'quantitative', title: 'Quantitative chemistry', lessons: [
      { id: 'conservation-of-mass', title: 'Conservation of mass and relative formula mass', spec: ['4.3.1.1', '4.3.1.2', '4.3.1.3', '4.3.1.4'], needs: ['atoms-elements-compounds', 'subatomic-particles'] },
      { id: 'moles', title: 'Moles (Higher)', spec: ['4.3.2.1'], needs: ['conservation-of-mass'] },
      { id: 'reacting-masses', title: 'Reacting masses and limiting reactants (Higher)', spec: ['4.3.2.2', '4.3.2.3', '4.3.2.4'], needs: ['moles'] },
      { id: 'concentration', title: 'Concentration of solutions', spec: ['4.3.2.5', '4.3.4'], needs: ['conservation-of-mass'] },
      { id: 'yield-atom-economy', title: 'Percentage yield and atom economy', spec: ['4.3.3.1', '4.3.3.2'], needs: ['conservation-of-mass'] },
      { id: 'gas-volumes', title: 'Volumes of gases (Higher)', spec: ['4.3.5'], needs: ['moles'] },
    ] },
    { id: 'changes', title: 'Chemical changes', lessons: [
      { id: 'reactivity-series', title: 'Metal oxides and the reactivity series', spec: ['4.4.1.1', '4.4.1.2'], needs: ['group-0-1', 'ionic-bonding'] },
      { id: 'extracting-metals', title: 'Extracting metals, oxidation and reduction', spec: ['4.4.1.3', '4.4.1.4'], needs: ['reactivity-series'] },
      { id: 'acids-reactions', title: 'Reactions of acids', spec: ['4.4.2.1', '4.4.2.2'], needs: ['reactivity-series'] },
      { id: 'making-salts', title: 'Making soluble salts', spec: ['4.4.2.3', 'RP1'], needs: ['acids-reactions', 'mixtures-separation'] },
      { id: 'ph-strong-weak', title: 'pH, neutralisation, and strong and weak acids', spec: ['4.4.2.4', '4.4.2.6'], needs: ['acids-reactions'] },
      { id: 'titrations', title: 'Titrations', spec: ['4.4.2.5', '4.3.4', 'RP2'], needs: ['ph-strong-weak', 'concentration'] },
      { id: 'electrolysis-molten', title: 'Electrolysis of molten compounds and extracting aluminium', spec: ['4.4.3.1', '4.4.3.2', '4.4.3.3', '4.4.3.5'], needs: ['ionic-bonding', 'extracting-metals'] },
      { id: 'electrolysis-aqueous', title: 'Electrolysis of aqueous solutions', spec: ['4.4.3.4', '4.4.3.5', 'RP3'], needs: ['electrolysis-molten'] },
    ] },
    { id: 'energy', title: 'Energy changes', lessons: [
      { id: 'exo-endo', title: 'Exothermic and endothermic reactions', spec: ['4.5.1.1', '4.5.1.2', 'RP4'], needs: ['conservation-of-mass'] },
      { id: 'bond-energies', title: 'Bond energies (Higher)', spec: ['4.5.1.3'], needs: ['exo-endo', 'covalent-bonding'] },
      { id: 'cells-fuel-cells', title: 'Chemical cells and fuel cells', spec: ['4.5.2.1', '4.5.2.2'], needs: ['reactivity-series', 'exo-endo'] },
    ] },
    { id: 'rates', title: 'The rate and extent of chemical change', lessons: [
      { id: 'measuring-rates', title: 'Measuring rates of reaction', spec: ['4.6.1.1', 'RP5'], needs: ['conservation-of-mass', 'acids-reactions'] },
      { id: 'collision-theory', title: 'Collision theory, activation energy and catalysts', spec: ['4.6.1.2', '4.6.1.3', '4.6.1.4'], needs: ['measuring-rates', 'exo-endo'] },
      { id: 'reversible-reactions', title: 'Reversible reactions and equilibrium', spec: ['4.6.2.1', '4.6.2.2', '4.6.2.3'], needs: ['exo-endo'] },
      { id: 'le-chatelier', title: 'Changing the position of equilibrium (Higher)', spec: ['4.6.2.4', '4.6.2.5', '4.6.2.6', '4.6.2.7'], needs: ['reversible-reactions', 'collision-theory'] },
    ] },
    { id: 'organic', title: 'Organic chemistry', lessons: [
      { id: 'crude-oil-alkanes', title: 'Crude oil, alkanes and fractional distillation', spec: ['4.7.1.1', '4.7.1.2', '4.7.1.3'], needs: ['covalent-bonding', 'mixtures-separation'] },
      { id: 'cracking-alkenes', title: 'Cracking and alkenes', spec: ['4.7.1.4', '4.7.2.1', '4.7.2.2'], needs: ['crude-oil-alkanes'] },
      { id: 'alcohols-acids', title: 'Alcohols, carboxylic acids and esters', spec: ['4.7.2.3', '4.7.2.4'], needs: ['cracking-alkenes', 'ph-strong-weak'] },
      { id: 'polymers', title: 'Addition and condensation polymers', spec: ['4.7.3.1', '4.7.3.2', '4.7.3.3', '4.7.3.4'], needs: ['cracking-alkenes', 'alcohols-acids'] },
    ] },
    { id: 'analysis', title: 'Chemical analysis', lessons: [
      { id: 'purity-chromatography', title: 'Purity, formulations and chromatography', spec: ['4.8.1.1', '4.8.1.2', '4.8.1.3', 'RP6'], needs: ['mixtures-separation'] },
      { id: 'gas-tests', title: 'Tests for gases', spec: ['4.8.2.1', '4.8.2.2', '4.8.2.3', '4.8.2.4'], needs: ['acids-reactions'] },
      { id: 'identifying-ions', title: 'Identifying ions and instrumental analysis', spec: ['4.8.3.1', '4.8.3.2', '4.8.3.3', '4.8.3.4', '4.8.3.5', '4.8.3.6', '4.8.3.7', 'RP7'], needs: ['ionic-bonding', 'gas-tests'] },
    ] },
    { id: 'atmosphere', title: 'Chemistry of the atmosphere', lessons: [
      { id: 'atmosphere-evolution', title: 'How the atmosphere developed', spec: ['4.9.1.1', '4.9.1.2', '4.9.1.3', '4.9.1.4'], needs: ['crude-oil-alkanes'] },
      { id: 'greenhouse-climate', title: 'Greenhouse gases and climate change', spec: ['4.9.2.1', '4.9.2.2', '4.9.2.3', '4.9.2.4'], needs: ['atmosphere-evolution'] },
      { id: 'air-pollutants', title: 'Air pollutants from fuels', spec: ['4.9.3.1', '4.9.3.2'], needs: ['crude-oil-alkanes'] },
    ] },
    { id: 'resources', title: 'Using resources', lessons: [
      { id: 'potable-water', title: 'Resources, potable water and waste water', spec: ['4.10.1.1', '4.10.1.2', '4.10.1.3', 'RP8'], needs: ['mixtures-separation', 'electrolysis-aqueous'] },
      { id: 'lca-recycling', title: 'New ways to extract metals, life cycle assessment and recycling', spec: ['4.10.1.4', '4.10.2.1', '4.10.2.2'], needs: ['extracting-metals'] },
      { id: 'corrosion-materials', title: 'Corrosion, alloys, ceramics, polymers and composites', spec: ['4.10.3.1', '4.10.3.2', '4.10.3.3'], needs: ['metallic-bonding', 'polymers'] },
      { id: 'haber-npk', title: 'The Haber process and NPK fertilisers', spec: ['4.10.4.1', '4.10.4.2'], needs: ['le-chatelier', 'making-salts'] },
    ] },
  ],
};
