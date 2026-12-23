// Check: Transition metals
module.exports = {
  lesson: 'transition-metals',
  plan: ['ktm.where', 'ktm.compare', 'ktm.why', 'ktm.ions', 'ktm.colour', 'ktm.catalyst'],
  C: {
    'ktm.where': { t: 'The central block of the periodic table', main: 'KTM-1a', spare: 'KTM-1b', mis: 'CHM-TRANS' },
    'ktm.compare': { t: 'Compared with Group 1: harder, denser, higher melting, less reactive', main: 'KTM-2a', spare: 'KTM-2b', mis: 'CHM-TRANS' },
    'ktm.why': { t: 'Why their melting points are higher', main: 'KTM-3a', spare: 'KTM-3b', mis: 'CHM-TRANS' },
    'ktm.ions': { t: 'Ions with different charges, and Roman numerals', main: 'KTM-4a', spare: 'KTM-4b', mis: 'CHM-ROMAN' },
    'ktm.colour': { t: 'Coloured compounds', main: 'KTM-5a', spare: 'KTM-5b', mis: 'CHM-TRANS' },
    'ktm.catalyst': { t: 'Transition metals as catalysts', main: 'KTM-6a', spare: 'KTM-6b', mis: 'CHM-TRANS' },
  },
  Q: {
    'KTM-1a': { k: 'pick', q: 'Where are the transition metals in the periodic table?', o: [['the block between Groups 2 and 3', true], ['Group 1', 'CHM-TRANS', 'Those are the alkali metals'], ['the right-hand side', 'CHM-TRANS', 'That is mostly non-metals']] },
    'KTM-1b': { k: 'many', q: 'Tick every transition metal.', o: [['iron', true], ['copper', true], ['nickel', true], ['sodium', false, 'CHM-TRANS'], ['magnesium', false, 'CHM-TRANS']] },

    'KTM-2a': { k: 'text', q: 'Give two ways iron is different from sodium.', marks: 2,
      pts: [{ m: 'higher melting point', any: ['higher|greater melting|boiling', 'melting point higher'] }, { m: 'higher density', any: ['denser', 'higher|greater density', 'more dense', 'density higher'] }, { m: 'stronger or harder', any: ['stronger|harder|hard|strong'] }, { m: 'less reactive', any: ['less reactive|reactivity', 'not as reactive', 'lower reactivity'] }],
      good: ['Iron has a higher melting point and is less reactive.', 'Iron is denser and harder than sodium.'],
      bad: [['Iron is a metal.', 0], ['Iron has a higher melting point.', 1]] },
    'KTM-2b': { k: 'pick', q: 'Compared with sodium, iron reacts with cold water', o: [['very slowly: it rusts over time', true], ['faster, fizzing strongly', 'CHM-TRANS', 'Transition metals are much less reactive'], ['in the same way', 'CHM-TRANS', 'Sodium fizzes; iron only rusts slowly']] },

    'KTM-3a': { k: 'pick', q: 'Why do transition metals have higher melting points than Group 1 metals?', o: [['they give more electrons to the metallic bonding, so it is stronger', true], ['they have fewer protons', 'CHM-TRANS', 'They have more'], ['they are covalent', 'CHM-TRANS', 'They have metallic bonding']] },
    'KTM-3b': { k: 'pick', q: 'Which metal melts at about `1538` °C?', o: [['iron', true], ['sodium', 'CHM-TRANS', 'Sodium melts at 98 °C'], ['potassium', 'CHM-TRANS', 'Potassium melts below 100 °C']] },

    'KTM-4a': { k: 'pick', q: 'What is the charge on the iron ion in iron(III) oxide?', o: [['`3+`', true], ['`2+`', 'CHM-ROMAN', 'III is 3'], ['`3−`', 'CHM-ROMAN', 'Metal ions are positive']] },
    'KTM-4b': { k: 'pick', q: 'Copper forms Cu⁺ and Cu²⁺. This is', o: [['typical of a transition metal', true], ['typical of an alkali metal', 'CHM-TRANS', 'Alkali metals only form +1 ions'], ['because copper has isotopes', 'CHM-ROMAN', 'Isotopes do not change charge']] },

    'KTM-5a': { k: 'pick', q: 'Copper(II) sulfate solution is', o: [['blue', true], ['colourless', 'CHM-TRANS', 'Transition metal compounds are often coloured'], ['orange-brown', 'CHM-TRANS', 'That is iron(III)']] },
    'KTM-5b': { k: 'pick', q: 'A solid compound is pale green. Which ion might it contain?', o: [['iron(II)', true], ['sodium', 'CHM-TRANS', 'Sodium compounds are white'], ['potassium', 'CHM-TRANS', 'Group 1 compounds are white']] },

    'KTM-6a': { k: 'pick', q: 'Which metal is the catalyst in the Haber process?', o: [['iron', true], ['nickel', 'CHM-TRANS', 'Nickel is used to harden vegetable oils'], ['sodium', 'CHM-TRANS', 'Sodium is far too reactive']] },
    'KTM-6b': { k: 'text', q: 'Give two typical properties of transition metals that Group 1 metals do not have.', marks: 2,
      pts: [{ m: 'ions with different charges', any: ['different|more charges|ions', 'different charge', 'more than one ion|charge'] }, { m: 'coloured compounds', any: ['coloured|colored|colour|color'] }, { m: 'catalysts', any: ['catalyst|catalysts'] }],
      good: ['They form coloured compounds and act as catalysts.', 'They form ions with different charges and coloured compounds.'],
      bad: [['They are shiny.', 0], ['They are catalysts.', 1]] },
  },
  MIS: {
    'CHM-TRANS': { t: 'Gets the properties of transition metals wrong', check: 'KTM-1a',
      clash: 'Iron bridges stand in the rain for a hundred years. Would a sodium bridge?',
      teach: ['Central block of the table: Cr, Mn, Fe, Co, Ni, Cu', 'Harder, denser, higher melting, less reactive than Group 1', 'Ions of different charges, coloured compounds, catalysts'],
      g: ['Name the catalyst used in the Haber process.', 'iron', 'A transition metal.', 'iron|fe'] },
    'CHM-ROMAN': { t: 'Misreads the Roman numeral in a name', check: 'KTM-4a',
      clash: 'Iron(II) oxide is FeO and iron(III) oxide is Fe₂O₃. What do the numerals tell you?',
      teach: ['The Roman numeral is the charge on the metal ion', 'II = 2+, III = 3+', 'Transition metals can form more than one ion'],
      g: ['What is the charge on copper in copper(II) sulfate?', '2+', 'II is 2.', '2+|+2|2'] },
  },
};
