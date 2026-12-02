/* Lesson: Chemical cells and fuel cells (AQA GCSE Chemistry 8462, 4.5.2.1, 4.5.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'cells-fuel-cells',
    subject: 'chemistry',
    title: 'Chemical cells and fuel cells',
    spec: ['4.5.2.1', '4.5.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Reactivity series: a more reactive metal loses electrons more easily',
        'An electric current is a flow of charge (electrons in a wire)',
        'An electrolyte contains ions that are free to move',
        'Oxidation is loss of electrons; reduction is gain (Higher)'] },

      { id: 'b-h', type: 'h', text: 'Cells' },
      { id: 'b-1', type: 'p', lines: ['A <b>cell</b> is made of two <b>different metals</b> dipped in an <b>electrolyte</b>, joined by a wire',
        '>the more reactive metal loses electrons more readily; they flow through the wire to the other metal',
        '>>a chemical reaction pushes a current: chemical energy → electrical energy',
        'The <b>voltage</b> depends on',
        '>the <b>difference in reactivity</b> of the two metals: the bigger the difference, the higher the voltage',
        '>the electrolyte used (and its concentration)',
        'Two identical metals give no voltage',
        'A <b>battery</b> is two or more cells connected in series, giving a bigger voltage'] },
      { id: 'b-2', type: 'p', lines: ['Non-rechargeable cells (e.g. alkaline batteries)',
        '>the reaction stops when one of the reactants is used up',
        'Rechargeable cells',
        '>the reaction is reversed when an external current is supplied'] },
      { id: 'b-ex', type: 'box', kind: 'practical', title: 'Investigating cell voltage', lines: ['Clean strips of two metals with emery paper; dip them into an electrolyte (e.g. sodium chloride solution) without touching',
        'Connect them to a voltmeter and record the voltage',
        'Change one metal each time; keep the electrolyte, its concentration and the distance between the metals the same',
        'Safety: eye protection; some metal salt solutions are harmful'] },

      { id: 'c-h', type: 'h', text: 'Hydrogen fuel cells' },
      { id: 'c-1', type: 'p', lines: ['A <b>fuel cell</b> is supplied with a fuel and oxygen (or air) and oxidises the fuel to produce a voltage',
        'In a hydrogen fuel cell: hydrogen + oxygen → water',
        '>2H₂ + O₂ → 2H₂O',
        'It keeps working as long as the fuel is supplied: nothing has to be recharged'] },
      { id: 'c-2', type: 'p', lines: ['Half equations (Higher), with an acid electrolyte',
        '>at the negative electrode: H₂ → 2H⁺ + 2e⁻ (hydrogen is <b>oxidised</b>)',
        '>at the positive electrode: O₂ + 4H⁺ + 4e⁻ → 2H₂O (oxygen is <b>reduced</b>)',
        'The electrons released flow through the external circuit: that is the current'] },

      { id: 'd-h', type: 'h', text: 'Fuel cells compared with rechargeable batteries' },
      { id: 'd-1', type: 'p', lines: ['Fuel cell advantages',
        '>the only product is <b>water</b>: no pollutants at the point of use',
        '>do not need recharging; fewer parts, so last longer',
        '>no toxic metal compounds to dispose of',
        'Fuel cell disadvantages',
        '>hydrogen is a gas: hard to store, needs high pressure or large tanks',
        '>hydrogen is <b>flammable</b>/explosive',
        '>hydrogen is often made from fossil fuels or by electrolysis using electricity from fossil fuels, so it is not pollution-free overall',
        'Batteries: easy to store and recharge, but contain toxic chemicals, have limited recharge cycles, and the electricity to charge them may come from fossil fuels'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Cell voltage depends on the metals (difference in reactivity) and the electrolyte',
        'Hydrogen fuel cell: hydrogen is oxidised to make water and produce a voltage'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Evaluate questions need advantages and disadvantages of both, then a judgement',
        'Do not say fuel cells are “completely clean”: think about where the hydrogen comes from',
        'Data on voltages: the metal pair furthest apart in the reactivity series gives the largest voltage'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Give two factors that affect the voltage of a chemical cell.', scheme: 'B1 the metals used / difference in reactivity between the metals. B1 the electrolyte (type or concentration).' },
      { id: 'q2', marks: 2, tex: 'Which pair gives the larger voltage, zinc and copper or iron and copper? Explain.', scheme: 'B1 zinc and copper. B1 zinc is more reactive than iron, so a bigger difference in reactivity from copper.' },
      { id: 'q3', marks: 1, tex: 'Why does a non-rechargeable cell eventually stop working?', scheme: 'B1 one of the reactants is used up.' },
      { id: 'q4', marks: 1, tex: 'What is the only product of a hydrogen fuel cell?', scheme: 'B1 water.' },
      { id: 'q5', marks: 4, tex: 'Evaluate the use of hydrogen fuel cells instead of rechargeable batteries in cars.', scheme: 'B1 advantage: only water produced / no pollutants at point of use. B1 advantage: no recharging / last longer / fewer toxic materials to dispose of. B1 disadvantage: hydrogen hard to store (gas, high pressure) / flammable / made using fossil fuels. B1 justified conclusion.' },
      { id: 'q6', marks: 2, tex: '(Higher) Write the half equations at each electrode of a hydrogen fuel cell (acid electrolyte).', scheme: 'B1 H₂ → 2H⁺ + 2e⁻. B1 O₂ + 4H⁺ + 4e⁻ → 2H₂O.' },
      { id: 'q7', marks: 4, tex: 'Compare a rechargeable battery with a non-rechargeable battery, explaining why one can be used again and the other cannot.', scheme: 'B1 both produce electricity from chemical reactions between electrodes and an electrolyte. B1 in a non-rechargeable cell the reaction stops when one reactant is used up. B1 in a rechargeable cell an external current is passed through it. B1 which reverses the reaction, re-forming the reactants.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
