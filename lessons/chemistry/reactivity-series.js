/* Lesson: Metal oxides and the reactivity series (AQA GCSE Chemistry 8462, 4.4.1.1, 4.4.1.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'reactivity-series',
    subject: 'chemistry',
    title: 'Metal oxides and the reactivity series',
    spec: ['4.4.1.1', '4.4.1.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Metals react by <b>losing</b> outer electrons to form positive ions',
        'Group 1 metals react with water to make a hydroxide and hydrogen; reactivity rises down the group',
        'Word equations: reactants → products'] },

      { id: 'b-h', type: 'h', text: 'Metals and oxygen' },
      { id: 'b-1', type: 'p', lines: ['Metals react with oxygen to form <b>metal oxides</b>',
        '>2Mg + O₂ → 2MgO; 4Fe + 3O₂ → 2Fe₂O₃ (rust is a hydrated form)',
        'These are <b>oxidation</b> reactions: the metal <b>gains oxygen</b>',
        'The reverse, <b>losing oxygen</b>, is <b>reduction</b>',
        '>e.g. copper oxide heated with hydrogen: CuO + H₂ → Cu + H₂O; the copper oxide is reduced'] },

      { id: 'c-h', type: 'h', text: 'The reactivity series' },
      { id: 'c-1', type: 'p', lines: ['Metals are put in order by how vigorously they react with water and dilute acids',
        '>potassium, sodium, lithium, calcium, magnesium, (carbon), zinc, iron, (hydrogen), copper (then silver, gold)',
        '>carbon and hydrogen are non-metals included as reference points',
        'With <b>water</b>: K, Na, Li react with cold water (fizzing, hydrogen); Ca reacts steadily; Mg very slowly; Zn, Fe, Cu barely or not at all',
        'With <b>dilute acid</b> (making a salt and hydrogen): K, Na, Li dangerously fast; Ca, Mg vigorously; Zn and Fe more slowly; <b>copper does not react</b> (it is below hydrogen)'] },
      { id: 'c-2', type: 'p', lines: ['Why the order: reactivity depends on how easily the metal forms its <b>positive ion</b>',
        '>a metal high in the series loses its outer electrons easily',
        '>potassium loses its one outer electron more easily than magnesium loses its two'] },

      { id: 'd-h', type: 'h', text: 'Displacement' },
      { id: 'd-1', type: 'p', lines: ['A more reactive metal <b>displaces</b> a less reactive metal from a compound',
        '>magnesium + copper sulfate → magnesium sulfate + copper',
        '>>observations: the blue colour fades, a brown/pink solid forms on the magnesium, the mixture warms up',
        '>copper + magnesium sulfate → no reaction (copper is less reactive)',
        'You can use displacement results to put unfamiliar metals in order',
        '>the metal that displaces the most others is the most reactive'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Oxidation</b>: gain of oxygen. <b>Reduction</b>: loss of oxygen',
        'Reactivity of a metal is linked to its tendency to form positive ions',
        'Order: K, Na, Li, Ca, Mg, C, Zn, Fe, H, Cu'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Placing a new metal: use the observations given (more bubbles, more temperature rise = more reactive)',
        'Displacement: only happens if the free metal is <b>more</b> reactive than the metal in the compound',
        'In a fair comparison: same mass/surface area of metal, same concentration and volume of acid'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Zinc is heated in air to form zinc oxide. Write the word equation and say whether zinc is oxidised or reduced.', scheme: 'B1 zinc + oxygen → zinc oxide. B1 oxidised (gains oxygen).' },
      { id: 'q2', marks: 1, tex: 'Explain why copper does not react with dilute hydrochloric acid.', scheme: 'B1 copper is less reactive than hydrogen / below hydrogen in the reactivity series.' },
      { id: 'q3', marks: 3, tex: 'Iron is added to copper sulfate solution. Predict what you would see, and write the word equation.', scheme: 'B1 brown / pink solid (copper) forms (on the iron). B1 blue colour fades (solution turns pale green). B1 iron + copper sulfate → iron sulfate + copper.' },
      { id: 'q4', marks: 1, tex: 'Will copper react with zinc sulfate solution? Explain.', scheme: 'B1 no, because copper is less reactive than zinc so cannot displace it.' },
      { id: 'q5', marks: 3, tex: 'Metal X displaces iron from iron sulfate, but not zinc from zinc sulfate. Metal Y displaces nothing. Put X, Y, iron and zinc in order of reactivity, most reactive first.', scheme: 'B1 zinc above X. B1 X above iron. B1 Y least reactive (below iron): zinc, X, iron, Y.' },
      { id: 'q6', marks: 2, tex: 'Explain why potassium is more reactive than magnesium in terms of ions.', scheme: 'B1 reactivity depends on how easily a metal forms a positive ion / loses electrons. B1 potassium loses its (one) outer electron more easily than magnesium loses its two.' },
      { id: 'q7', marks: 6, tex: 'Plan an investigation, using displacement reactions, to put copper, magnesium, zinc and iron in order of reactivity.', scheme: 'Levels marking. Indicative content: use each metal and solutions of salts of the other metals (e.g. sulfates); put the same volume and concentration of each solution in separate test tubes or wells; add each metal in turn, the same size pieces; look for a colour change, a coating of metal or a temperature rise; record in a table; a more reactive metal displaces a less reactive one from its salt; the metal with most reactions is most reactive; control: volume, concentration, size of metal, temperature; safety: eye protection, copper sulfate harmful; expected order magnesium, zinc, iron, copper. Level 3 (5–6): a workable method with observations, a fair test and how the order is found. Level 2 (3–4): a method that would give some evidence for an order. Level 1 (1–2): simple relevant steps.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
