/* Lesson: Collision theory, activation energy and catalysts (AQA GCSE Chemistry 8462, 4.6.1.2 to 4.6.1.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var profile = function (r, p, h) {
    return function (x) {
      var t = Math.min(1, Math.max(0, (x - 2) / 4));
      return r + (p - r) * (1 - Math.cos(Math.PI * t)) / 2 + h * Math.sin(Math.PI * t);
    };
  };
  var LESSON = {
    id: 'collision-theory',
    subject: 'chemistry',
    title: 'Collision theory, activation energy and catalysts',
    spec: ['4.6.1.2', '4.6.1.3', '4.6.1.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Particles in liquids and gases move randomly; heating makes them move faster',
        'Activation energy: the minimum energy colliding particles need to react',
        'Rate: how quickly products form; read from the gradient of a graph',
        'Surface area to volume ratio: smaller pieces have more surface for the same volume'] },

      { id: 'b-h', type: 'h', text: 'Collision theory' },
      { id: 'b-1', type: 'p', lines: ['For a reaction to happen, particles must <b>collide</b>',
        '>and the collision must have at least the <b>activation energy</b>',
        'Most collisions do not have enough energy and the particles just bounce apart',
        'So the rate depends on',
        '>the <b>frequency of collisions</b> (how many per second)',
        '>the <b>energy</b> of the collisions: what fraction have at least the activation energy',
        'Note: “frequency” means collisions per second, not just “more collisions”'] },

      { id: 'c-h', type: 'h', text: 'Factors that affect the rate' },
      { id: 'c-1', type: 'p', lines: ['<b>Concentration</b> of a solution (or <b>pressure</b> of a gas): higher',
        '>more particles in the same volume',
        '>>more frequent collisions → faster rate',
        '<b>Surface area</b> of a solid: larger (smaller pieces, powder)',
        '>more particles exposed at the surface to collide with',
        '>>more frequent collisions → faster rate',
        '<b>Temperature</b>: higher',
        '>particles move faster, so collide <b>more frequently</b>',
        '>and more of the collisions have <b>energy ≥ activation energy</b>',
        '>>the second effect is the bigger one: a small temperature rise gives a large rate increase',
        '<b>Catalyst</b>: added',
        '>provides a different pathway with a <b>lower activation energy</b>',
        '>>more collisions have enough energy → faster rate'] },

      { id: 'd-h', type: 'h', text: 'Catalysts' },
      { id: 'd-1', type: 'p', lines: ['A <b>catalyst</b> changes the rate of a reaction but is <b>not used up</b>',
        '>so it is not included in the word equation (it may be written over the arrow)',
        'Different reactions need different catalysts',
        '>manganese(IV) oxide for decomposing hydrogen peroxide; iron in the Haber process',
        '<b>Enzymes</b> are biological catalysts',
        'Catalysts save energy and money: reactions run fast at lower temperatures'] },
      { id: 'd-fig', type: 'fig', plot: {
        x: [0, 8], y: [0, 7], w: 420, h: 260, noTicks: true, xLabel: 'progress of reaction', yLabel: 'energy',
        curves: [{ fn: profile(3, 1.2, 3.2), color: B }, { fn: profile(3, 1.2, 1.4), color: G, dash: true }],
        labels: [{ at: [0.4, 3.3], text: 'reactants', color: 'ink', pos: 'e' }, { at: [6.4, 0.85], text: 'products', color: 'ink', pos: 'e' }, { at: [3.5, 5.85], text: 'without catalyst', color: B, pos: 'c' }, { at: [5.4, 3.6], text: 'with catalyst', color: G, pos: 'e' }] },
        alt: 'Reaction profile for an exothermic reaction with and without a catalyst. The catalysed pathway, dashed, has a much lower hump, so a lower activation energy. The reactant and product levels are the same.' },
      { id: 'd-2', type: 'p', lines: ['The catalyst lowers the hump; the energies of reactants and products, and so the overall energy change, stay the same'] },
      { id: 'd-ex', type: 'box', kind: 'practical', title: 'Investigating a catalyst', lines: ['Decompose hydrogen peroxide with different possible catalysts (e.g. manganese(IV) oxide, copper oxide); measure the volume of oxygen in a fixed time',
        'Filter, dry and reweigh the catalyst afterwards: its mass is unchanged, showing it is not used up',
        'Safety: hydrogen peroxide is an irritant → eye protection; manganese(IV) oxide is harmful'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Reactions need collisions with at least the activation energy',
        '<b>Catalyst</b>: speeds up a reaction without being used up, by providing a pathway with lower activation energy'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Temperature answers need <b>both</b> ideas: more frequent collisions and more collisions with enough energy',
        'Concentration, pressure, surface area: “more frequent collisions”, never “more energy”',
        'Catalysts do not “give particles more energy”'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'State two conditions needed for particles to react.', scheme: 'B1 they must collide. B1 with at least the activation energy (enough energy).' },
      { id: 'q2', marks: 3, tex: 'Explain why increasing the concentration of an acid increases the rate of reaction with magnesium.', scheme: 'B1 more (acid) particles in the same volume. B1 more frequent collisions. B1 (so) more successful collisions per second.' },
      { id: 'q3', marks: 3, tex: 'Explain why increasing the temperature increases the rate of a reaction.', scheme: 'B1 particles move faster / have more energy. B1 collide more frequently. B1 more collisions have energy equal to or greater than the activation energy (more successful collisions).' },
      { id: 'q4', marks: 2, tex: 'Explain why powdered marble reacts faster with acid than marble chips of the same mass.', scheme: 'B1 powder has a larger surface area (to volume ratio). B1 more frequent collisions (between acid particles and marble).' },
      { id: 'q5', marks: 2, tex: 'Explain how a catalyst increases the rate of reaction.', scheme: 'B1 provides a different pathway / reaction route with lower activation energy. B1 so more collisions have enough energy to react (more successful collisions).' },
      { id: 'q6', marks: 1, tex: 'How could you show that a catalyst is not used up in a reaction?', scheme: 'B1 measure its mass before and after (filter, dry, reweigh): mass is unchanged.' },
      { id: 'q7', marks: 1, tex: 'Why is a catalyst not shown in the word equation?', scheme: 'B1 it is not used up / not a reactant (chemically unchanged at the end).' },
      { id: 'q8', marks: 4, tex: 'Explain, using collision theory, why a reaction between zinc and sulfuric acid goes faster when the acid is warmed and when powdered zinc is used in place of lumps.', scheme: 'B1 warming: particles move faster so collide more often. B1 and more of the collisions have at least the activation energy. B1 powder has a larger surface area to volume ratio. B1 so collisions are more frequent.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
