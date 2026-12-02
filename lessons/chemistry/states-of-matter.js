/* Lesson: States of matter and state symbols (AQA GCSE Chemistry 8462, 4.2.2.1, 4.2.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var ball = function (x, y) { return { t: 'circle', c: [x, y], r: 0.29, fill: 'navySoft', color: B, w: 1.6 }; };
  var items = [];
  // three containers
  [[0.5, 4.5], [5.5, 9.5], [10.5, 14.5]].forEach(function (b) { items.push({ t: 'poly', pts: [[b[0], 4.6], [b[0], 0.6], [b[1], 0.6], [b[1], 4.6]], open: true, color: 'ink', w: 2 }); });
  // solid: a regular grid, every particle touching its neighbours
  for (var r = 0; r < 5; r++) for (var k = 0; k < 6; k++) items.push(ball(0.81 + 0.62 * k, 0.92 + 0.6 * r));
  // liquid: touching, but in no pattern, and only filling the bottom
  [[5.85, 0.92], [6.5, 0.92], [7.1, 0.92], [7.75, 0.92], [8.4, 0.92], [9.1, 0.92],
   [6.1, 1.48], [6.78, 1.48], [7.45, 1.48], [8.1, 1.48], [8.8, 1.48],
   [5.9, 2.05], [6.5, 2.05], [7.25, 2.05], [8.5, 2.05]].forEach(function (p) { items.push(ball(p[0], p[1])); });
  // gas: far apart, moving fast in random directions
  [[11.1, 1.3], [12.6, 3.8], [13.8, 1.5], [11.5, 3.4], [13.4, 2.8], [12.3, 2.1]].forEach(function (p) { items.push(ball(p[0], p[1])); });
  items.push({ t: 'vec', a: [11.4, 1.5], b: [12.0, 1.9], color: G }, { t: 'vec', a: [12.9, 3.9], b: [13.6, 4.2], color: G }, { t: 'vec', a: [13.5, 1.4], b: [12.9, 1.0], color: G }, { t: 'vec', a: [11.4, 3.7], b: [11.0, 4.2], color: G });
  items.push({ t: 'text', at: [2.5, 5.05], text: 'solid', color: 'ink' }, { t: 'text', at: [7.5, 5.05], text: 'liquid', color: 'ink' }, { t: 'text', at: [12.5, 5.05], text: 'gas', color: 'ink' });

  var LESSON = {
    id: 'states-of-matter',
    subject: 'chemistry',
    title: 'States of matter and state symbols',
    spec: ['4.2.2.1', '4.2.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['All substances are made of tiny <b>particles</b>: atoms, molecules or ions',
        'Particles attract each other: there are <b>forces between particles</b>',
        'Heating transfers energy to the particles, so they move (or vibrate) faster',
        'Temperature scale: water melts at 0 °C and boils at 100 °C; room temperature is about 20–25 °C'] },

      { id: 'b-h', type: 'h', text: 'The particle model' },
      { id: 'b-1', type: 'p', lines: ['The three states are modelled as small solid spheres',
        '<b>Solid</b>: particles in a regular arrangement, touching, vibrating about fixed positions',
        '>strong forces hold them in place, so a solid has a fixed shape and volume',
        '<b>Liquid</b>: particles touching but randomly arranged, moving around each other',
        '>so a liquid flows and takes the shape of its container, but keeps its volume',
        '<b>Gas</b>: particles far apart, randomly arranged, moving quickly in all directions',
        '>forces between them are very weak, so a gas spreads to fill its container and can be compressed'] },
      { id: 'b-fig', type: 'fig', geo: { w: 560, h: 224.6, view: [0, 15, 0, 5.4], items: items },
        alt: 'Three containers. The solid has particles in a regular grid, all touching. The liquid has particles touching but jumbled, filling the bottom of the container. The gas has a few particles far apart with arrows showing them moving in different directions.' },

      { id: 'c-h', type: 'h', text: 'Changing state' },
      { id: 'c-1', type: 'p', lines: ['Melting (solid → liquid) and boiling (liquid → gas) happen at the <b>melting point</b> and <b>boiling point</b>',
        '>energy must be transferred <b>to</b> the substance to overcome the forces between particles',
        'Freezing and condensing are the reverse: energy is transferred <b>from</b> the substance',
        'The <b>stronger the forces between the particles</b>, the more energy is needed, so the higher the melting and boiling points',
        '>this is why the melting point tells you about the type of bonding and structure (next lessons)',
        'A change of state is a physical change: the particles themselves do not change'] },
      { id: 'c-2', type: 'p', lines: ['Predicting the state at a given temperature',
        '>below the melting point: <b>solid</b>',
        '>between the melting point and boiling point: <b>liquid</b>',
        '>above the boiling point: <b>gas</b>'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: bromine, mp −7 °C, bp 59 °C. State at 25 °C?', lines: ['25 °C is above the melting point (−7 °C), so it is not a solid',
        '25 °C is below the boiling point (59 °C), so it is not a gas',
        'Bromine is a <b>liquid</b> at 25 °C',
        'Watch negative numbers: −7 is higher than −20'] },

      { id: 'd-h', type: 'h', text: 'Limits of the model' },
      { id: 'd-1', type: 'p', lines: ['Particles are drawn as solid spheres, but atoms are mostly empty space with electrons',
        'The forces between particles are not shown',
        'Particles in a real substance are different sizes, and the model does not show how far apart gas particles really are'] },

      { id: 'e-h', type: 'h', text: 'State symbols' },
      { id: 'e-1', type: 'p', lines: ['Written after each formula in an equation',
        '>(s) solid; (l) liquid; (g) gas; (aq) <b>aqueous</b>, meaning dissolved in water',
        'Example: Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)',
        'Water itself is (l); a salt dissolved in it is (aq)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['The amount of energy needed to change state depends on the strength of the forces between the particles',
        'State symbols: (s), (l), (g), (aq)'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Explain the high melting point”: name the forces, say they are strong, and say a lot of energy is needed to overcome them',
        'For a liquid, the temperature must lie between the melting and boiling points',
        'Use (aq) for solutions, not (l)'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Describe the arrangement and movement of the particles in a liquid.', scheme: 'B1 particles touching / close together. B1 randomly arranged / no pattern. B1 move around each other / slide past each other.' },
      { id: 'q2', marks: 2, tex: 'Explain why gases can be compressed but solids cannot.', scheme: 'B1 gas particles are far apart (lots of space between them). B1 solid particles are touching / already close together, so cannot be pushed closer.' },
      { id: 'q3', marks: 1, tex: 'Ethanol melts at −114 °C and boils at 78 °C. What is its state at 100 °C?', scheme: 'B1 gas.' },
      { id: 'q4', marks: 1, tex: 'Mercury melts at −39 °C and boils at 357 °C. What is its state at 20 °C?', scheme: 'B1 liquid.' },
      { id: 'q5', marks: 2, tex: 'Substance A melts at 801 °C; substance B melts at −101 °C. What does this tell you about the forces between the particles in A and B?', scheme: 'B1 forces between particles in A are much stronger than in B. B1 more energy is needed to overcome them in A.' },
      { id: 'q6', marks: 2, tex: 'Give two limitations of the particle model.', scheme: 'B1 each, any two: particles are shown as solid spheres; forces between particles are not shown; particles are not all the same size / real distances are not shown; does not show movement / energy of particles.' },
      { id: 'q7', marks: 2, tex: 'Add state symbols: Zn + H₂SO₄ → ZnSO₄ + H₂. Zinc sulfate is dissolved in water.', scheme: 'B1 Zn(s), H₂(g). B1 H₂SO₄(aq), ZnSO₄(aq).' },
      { id: 'q8', marks: 4, tex: 'Explain, in terms of particles and forces, what happens when ice at −10 °C is heated until it becomes water at 20 °C.', scheme: 'B1 particles vibrate faster as the solid warms. B1 at the melting point (0 °C) the energy overcomes some of the forces between the particles. B1 so the temperature stays constant while it melts. B1 particles in the liquid can move past each other, and move faster as the water warms.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
