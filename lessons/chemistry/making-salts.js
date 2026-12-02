/* Lesson: Making soluble salts, Required practical 1 (AQA GCSE Chemistry 8462, 4.4.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'making-salts',
    subject: 'chemistry',
    title: 'Making soluble salts',
    spec: ['4.4.2.3', 'RP1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['acid + metal oxide → salt + water; acid + metal carbonate → salt + water + carbon dioxide',
        'Sulfuric acid makes sulfates: CuO + H₂SO₄ → CuSO₄ + H₂O',
        '<b>Filtration</b> separates an insoluble solid from a liquid',
        '<b>Crystallisation</b>: evaporate some of the solvent, then let the solution cool so crystals form'] },

      { id: 'b-h', type: 'h', text: 'The idea' },
      { id: 'b-1', type: 'p', lines: ['To make a pure, dry soluble salt you react an acid with an <b>insoluble</b> solid: a metal, metal oxide or carbonate',
        'Add the solid <b>in excess</b>',
        '>when solid stops dissolving and stays at the bottom, <b>all the acid has reacted</b>',
        '>so the solution contains only the salt and water',
        'The leftover solid is insoluble, so it is removed by filtering',
        'Then the salt is crystallised from the solution'] },

      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Required practical 1: copper sulfate crystals from copper(II) oxide', lines: ['Measure about 40 cm³ of dilute sulfuric acid into a beaker with a measuring cylinder',
        'Warm the acid gently in a water bath (about 50 °C) so the reaction is faster; do not boil it',
        'Add copper(II) oxide a spatula at a time, stirring, until some stays undissolved (black solid remains): it is now in excess',
        'Filter the mixture through filter paper in a funnel into a conical flask, to remove the excess copper oxide',
        'Pour the blue filtrate into an evaporating basin and heat it on a water bath until about half the water has evaporated, or crystals start to form at the edge',
        'Leave the solution in a cool place for a day or two so crystals form',
        'Remove the crystals and pat them dry between filter papers'] },
      { id: 'c-1', type: 'p', lines: ['Why each step',
        '>warming: faster reaction (more frequent, more energetic collisions)',
        '>excess oxide: makes sure no acid is left in the product',
        '>filtering: the leftover oxide is insoluble, so it stays on the paper',
        '>not evaporating to dryness: slow cooling gives larger, purer crystals, and the water of crystallisation is kept; heating to dryness can make the solid spit and decompose',
        'The same method works with a metal carbonate: excess is reached when the <b>fizzing stops</b>'] },
      { id: 'c-safe', type: 'box', kind: 'practical', title: 'Hazards and safety', lines: ['Sulfuric acid: irritant / corrosive to eyes and skin → wear eye protection; wash splashes off with water',
        'Copper(II) oxide and copper sulfate: harmful if swallowed, irritant → avoid skin contact, wash hands',
        'Hot apparatus and spitting liquid: use a water bath, do not heat to dryness, let the basin cool before touching',
        'Use a water bath rather than a direct flame on the acid so it does not boil'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Soluble salt method: acid + excess insoluble base → filter off excess → crystallise the filtrate',
        'Excess is used so all the acid reacts'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Six-mark method questions are marked on a logical order: react → excess → filter → evaporate → crystallise → dry',
        'Give the reason for each step if asked to “explain”',
        'Name the apparatus: filter funnel and paper, evaporating basin, water bath'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Name the acid and base you would react to make zinc chloride.', scheme: 'B1 hydrochloric acid with zinc oxide (or zinc carbonate / zinc).' },
      { id: 'q2', marks: 2, tex: 'Why is the copper oxide added in excess, and how can you tell it is in excess?', scheme: 'B1 to make sure all the acid reacts / is used up. B1 solid remains undissolved / no more dissolves.' },
      { id: 'q3', marks: 1, tex: 'Why is the mixture filtered?', scheme: 'B1 to remove the excess (unreacted) copper oxide.' },
      { id: 'q4', marks: 2, tex: 'Why should the solution not be heated until all the water has gone?', scheme: 'B1 crystals form better / larger when cooled slowly (water of crystallisation kept). B1 heating to dryness can cause spitting / decompose the salt.' },
      { id: 'q5', marks: 6, tex: 'Describe how to make pure, dry crystals of copper sulfate from copper carbonate and dilute sulfuric acid. Include safety precautions.', scheme: 'Levels marking. Indicative content: measure acid into beaker; warm gently; add copper carbonate a spatula at a time until fizzing stops / solid remains (excess); filter to remove excess carbonate; heat filtrate in evaporating basin (on water bath) to concentrate / until crystals start forming; leave to cool and crystallise; pat dry with filter paper. Safety: eye protection, acid irritant, do not heat to dryness, hot apparatus. Level 3 (5–6): clear, logical, complete method with excess, filter, crystallise and a safety point. Level 2 (3–4): most steps in order, may miss one key step. Level 1 (1–2): some relevant steps, not in a workable order.' },
      { id: 'q6', marks: 2, tex: 'Give two hazards in this practical and how to reduce the risk from each.', scheme: 'B1 each (hazard + precaution), any two: sulfuric acid irritant / corrosive → eye protection; copper compounds harmful → avoid contact, wash hands; hot apparatus / spitting → use water bath, do not heat to dryness, allow to cool.' },
      { id: 'q7', marks: 4, tex: 'A student makes copper sulfate from copper oxide and sulfuric acid. Identify the variable that is in excess, and explain how the method makes sure the crystals are (a) not contaminated with acid, (b) not contaminated with copper oxide, (c) dry.', scheme: 'B1 copper oxide is in excess. B1 (a) excess oxide means all the acid has reacted. B1 (b) the unreacted copper oxide is filtered out. B1 (c) the crystals are left to dry in a warm place / patted dry with filter paper.' },
      { id: 'q8', marks: 4, tex: 'Plan how to make a pure, dry sample of zinc sulfate crystals from zinc and dilute sulfuric acid.', scheme: 'B1 add zinc to warm acid until no more bubbles / zinc is in excess. B1 filter off the excess zinc. B1 heat the solution to evaporate some of the water / to the point of crystallisation, and leave to cool. B1 filter the crystals and dry them.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
