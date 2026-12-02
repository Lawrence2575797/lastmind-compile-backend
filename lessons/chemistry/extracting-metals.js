/* Lesson: Extracting metals, oxidation and reduction (AQA GCSE Chemistry 8462, 4.4.1.3, 4.4.1.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'extracting-metals',
    subject: 'chemistry',
    title: 'Extracting metals, oxidation and reduction',
    spec: ['4.4.1.3', '4.4.1.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Reactivity series: K, Na, Li, Ca, Mg, <b>C</b>, Zn, Fe, H, Cu, Ag, Au',
        'A more reactive element displaces a less reactive one from its compound',
        'Oxidation = gain of oxygen; reduction = loss of oxygen',
        'Metals form positive ions by losing electrons: Mg → Mg²⁺ + 2e⁻'] },

      { id: 'b-h', type: 'h', text: 'Where metals come from' },
      { id: 'b-1', type: 'p', lines: ['Unreactive metals such as <b>gold</b> are found in the Earth as the metal itself (native)',
        'Most metals are found as <b>compounds</b>, often oxides, in rocks called <b>ores</b>',
        '>an ore contains enough metal to make extraction worthwhile',
        'To get the metal, the compound must be <b>reduced</b>: oxygen removed'] },

      { id: 'c-h', type: 'h', text: 'Choosing the method' },
      { id: 'c-1', type: 'p', lines: ['The method depends on where the metal is in the reactivity series, compared with carbon',
        '<b>Less reactive than carbon</b> (zinc, iron, copper): heat the oxide with carbon',
        '>carbon is more reactive, so it takes the oxygen: it displaces the metal',
        '>2CuO + C → 2Cu + CO₂',
        '>2Fe₂O₃ + 3C → 4Fe + 3CO₂',
        '>>the metal oxide is reduced; the carbon is oxidised',
        '<b>More reactive than carbon</b> (aluminium, magnesium, sodium): carbon cannot reduce them',
        '>they are extracted by <b>electrolysis</b> of the molten compound, which needs a lot of electricity, so is expensive'] },

      { id: 'd-h', type: 'h', text: 'Oxidation and reduction as electrons (Higher)' },
      { id: 'd-1', type: 'p', lines: ['Oxidation and reduction can also be described by electrons',
        '><b>Oxidation Is Loss</b> of electrons; <b>Reduction Is Gain</b> (OIL RIG)',
        'Displacement: Mg + CuSO₄ → MgSO₄ + Cu',
        '>the sulfate ions do nothing: they are <b>spectator ions</b>, so leave them out',
        '>ionic equation: Mg + Cu²⁺ → Mg²⁺ + Cu',
        '>half equations',
        '>>Mg → Mg²⁺ + 2e⁻: magnesium loses electrons, it is <b>oxidised</b>',
        '>>Cu²⁺ + 2e⁻ → Cu: copper ions gain electrons, they are <b>reduced</b>',
        'Oxidation and reduction always happen together: a <b>redox</b> reaction'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Metals less reactive than carbon: reduce the oxide with carbon. More reactive than carbon: electrolysis',
        'Higher: oxidation is loss of electrons, reduction is gain of electrons'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Why can iron be extracted with carbon?” Carbon is more reactive than iron, so it removes the oxygen from iron oxide',
        'Half equations: check the charges balance on both sides',
        'Name what is oxidised and what is reduced as the particle: “Cu²⁺ ions are reduced”'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Why is gold found in the Earth as the metal itself?', scheme: 'B1 it is very unreactive.' },
      { id: 'q2', marks: 2, tex: 'Explain why zinc oxide can be reduced by carbon but aluminium oxide cannot.', scheme: 'B1 carbon is more reactive than zinc (so it can remove the oxygen / displace zinc). B1 aluminium is more reactive than carbon.' },
      { id: 'q3', marks: 2, tex: 'Copper oxide is heated with carbon: 2CuO + C → 2Cu + CO₂. Which substance is oxidised and which is reduced?', scheme: 'B1 carbon is oxidised (gains oxygen). B1 copper oxide is reduced (loses oxygen).' },
      { id: 'q4', marks: 1, tex: 'Why is extracting metals by electrolysis expensive?', scheme: 'B1 it uses large amounts of (electrical) energy / energy to melt the compound and for the current.' },
      { id: 'q5', marks: 3, tex: '(Higher) Zinc reacts with copper sulfate solution. Write the ionic equation and the two half equations.', scheme: 'B1 Zn + Cu²⁺ → Zn²⁺ + Cu. B1 Zn → Zn²⁺ + 2e⁻. B1 Cu²⁺ + 2e⁻ → Cu.' },
      { id: 'q6', marks: 2, tex: '(Higher) In terms of electrons, explain which species is oxidised when iron reacts with copper ions: Fe + Cu²⁺ → Fe²⁺ + Cu.', scheme: 'B1 iron (atoms) is oxidised. B1 because iron loses (two) electrons.' },
      { id: 'q7', marks: 4, tex: 'Explain why iron is extracted by heating its oxide with carbon but aluminium is extracted by electrolysis, and why electrolysis costs more.', scheme: 'B1 iron is less reactive than carbon. B1 so carbon can reduce iron oxide (remove its oxygen). B1 aluminium is more reactive than carbon, so carbon cannot reduce its oxide. B1 electrolysis needs large amounts of energy, to melt the compound and to produce the current.' },
      { id: 'q8', marks: 4, tex: '(Higher) Magnesium reacts with iron(II) sulfate solution. Write the ionic equation, the two half equations, and say which species is reduced.', scheme: 'B1 Mg + Fe²⁺ → Mg²⁺ + Fe. B1 Mg → Mg²⁺ + 2e⁻. B1 Fe²⁺ + 2e⁻ → Fe. B1 Fe²⁺ is reduced because it gains electrons.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
