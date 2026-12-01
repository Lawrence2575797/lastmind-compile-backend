/* Lesson: Food chains and predator–prey cycles (AQA GCSE Biology 8461, 4.7.2.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var box = function (x, t, col) { return [{ t: 'rect', x0: x, y0: 1.0, x1: x + 3.6, y1: 2.8, fill: col, color: 'none', round: 10 }, { t: 'text', at: [x + 1.8, 1.9], text: t, color: 'ink', small: true }]; };
  var LESSON = {
    id: 'feeding-relationships',
    subject: 'biology',
    title: 'Food chains and predator–prey cycles',
    spec: ['4.7.2.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Producers' },
      { id: 'a-1', type: 'p', lines: ['Photosynthetic organisms are the <b>producers</b> of biomass for life on Earth',
        '>they make glucose by photosynthesis, using energy transferred by light, and use it to build their biomass',
        'Every food chain begins with a producer: usually a green plant or an alga'] },

      { id: 'b-h', type: 'h', text: 'Food chains' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 140, view: [0, 18, 0, 3.8],
        items: [].concat(box(0.1, 'grass', 'greenSoft'), box(4.7, 'rabbit', 'navySoft'), box(9.3, 'stoat', 'redSoft'), box(13.9, 'fox', 'redSoft'), [
          { t: 'vec', a: [3.8, 1.9], b: [4.6, 1.9], color: 'ink' }, { t: 'vec', a: [8.4, 1.9], b: [9.2, 1.9], color: 'ink' }, { t: 'vec', a: [13.0, 1.9], b: [13.8, 1.9], color: 'ink' },
          { t: 'text', at: [1.9, 3.3], text: 'producer', color: M, small: true }, { t: 'text', at: [6.5, 3.3], text: 'primary consumer', color: M, small: true }, { t: 'text', at: [11.1, 3.3], text: 'secondary consumer', color: M, small: true }, { t: 'text', at: [15.7, 3.3], text: 'tertiary consumer', color: M, small: true },
        ]) },
        alt: 'A food chain: grass, eaten by a rabbit, eaten by a stoat, eaten by a fox. Grass is the producer, the rabbit the primary consumer, the stoat the secondary consumer and the fox the tertiary consumer.' },
      { id: 'b-1', type: 'p', lines: ['Feeding relationships within a community can be shown by <b>food chains</b>',
        '>the arrows show the direction in which biomass (and energy) is transferred: “is eaten by”',
        'Producers are eaten by <b>primary consumers</b>, which may be eaten by <b>secondary consumers</b>, and these by <b>tertiary consumers</b>',
        'Consumers that kill and eat other animals are <b>predators</b>; those eaten are <b>prey</b>'] },

      { id: 'c-h', type: 'h', text: 'Predator–prey cycles' },
      { id: 'c-fig', type: 'fig', plot: {
        x: [0, 20], y: [0, 10], w: 520, h: 300, noTicks: true, xLabel: 'time', yLabel: 'population',
        curves: [{ fn: function (t) { return 6 + 3 * Math.sin(t * 0.7); }, color: G }, { fn: function (t) { return 3 + 1.6 * Math.sin(t * 0.7 - 1.2); }, color: 'red' }],
        labels: [{ at: [2.4, 9.4], text: 'prey (hares)', color: G, pos: 'e' }, { at: [5.4, 5.0], text: 'predators (lynx)', color: 'red', pos: 'e' }] },
        callouts: [
          { at: [2.24, 9.0], lines: ['More prey means more food: the predator population rises, a little later'] },
          { at: [6.6, 4.4], lines: ['More predators eat more prey, so the prey population falls; then the predators, short of food, fall too'] },
        ],
        alt: 'Two wave-shaped population curves. The prey population rises and falls; the predator population rises and falls in the same pattern, a little later and at lower numbers.' },
      { id: 'c-1', type: 'p', lines: ['In a stable community the numbers of predators and prey rise and fall in <b>cycles</b>',
        '>prey increase → more food for predators → predators increase',
        '>more predators eat more prey → prey decrease',
        '>less food for predators → predators decrease → prey can increase again',
        'The predator peak comes <b>after</b> the prey peak, because it takes time for predators to breed',
        'There are usually fewer predators than prey'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Producer</b>: an organism that makes its own food by photosynthesis (a green plant or alga), at the start of a food chain',
        '<b>Primary consumer</b>: an animal that eats producers (a herbivore)',
        '<b>Predator</b>: a consumer that kills and eats other animals',
        '<b>Prey</b>: an animal that is eaten by a predator'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Arrows point from the food to the eater',
        'Predator–prey graphs: describe the pattern, then explain each change with food supply and being eaten',
        'Say why the predator peak lags behind the prey peak'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Why does every food chain begin with a producer?', scheme: 'B1 for producers make their own food / glucose by photosynthesis. B1 for they produce the biomass that is passed to consumers.' },
      { id: 'q2', marks: 3, tex: 'In the food chain grass → rabbit → stoat → fox, identify the producer, the primary consumer and the secondary consumer.', scheme: 'B1 for grass is the producer. B1 for rabbit is the primary consumer. B1 for stoat is the secondary consumer.' },
      { id: 'q3', marks: 1, tex: 'What do the arrows in a food chain show?', scheme: 'B1 for the direction of transfer of biomass / energy (what is eaten by what).' },
      { id: 'q4', marks: 4, tex: 'Explain the pattern of a predator–prey cycle.', scheme: 'B1 for prey increase so more food for predators. B1 for predators increase. B1 for more prey are eaten so prey decrease. B1 for less food so predators decrease (and the cycle repeats).' },
      { id: 'q5', marks: 2, tex: 'Explain why the peak in the predator population comes after the peak in the prey population.', scheme: 'B1 for predators need time to breed / reproduce. B1 for after the food supply increases.' },
      { id: 'q6', marks: 2, tex: 'What is the difference between a predator and prey?', scheme: 'B1 for a predator kills and eats other animals. B1 for prey are the animals that are eaten.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
