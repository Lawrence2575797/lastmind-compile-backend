/* Lesson: Communities, competition and interdependence (AQA GCSE Biology 8461, 4.7.1.1, 4.7.1.2, 4.7.1.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'communities',
    subject: 'biology',
    title: 'Communities, competition and interdependence',
    spec: ['4.7.1.1', '4.7.1.2', '4.7.1.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Levels of organisation in an ecosystem' },
      { id: 'a-1', type: 'p', lines: ['<b>Individual</b>: a single organism',
        '<b>Population</b>: all the organisms of one species living in a habitat',
        '<b>Community</b>: the populations of different species living in a habitat',
        '<b>Habitat</b>: the place where an organism lives',
        '<b>Ecosystem</b>: the interaction of a community of living organisms (<b>biotic</b>) with the non-living (<b>abiotic</b>) parts of their environment'] },

      { id: 'b-h', type: 'h', text: 'Competition' },
      { id: 'b-1', type: 'p', lines: ['To survive and reproduce, organisms need a supply of materials from their surroundings and from other living organisms',
        '>when these are in short supply, organisms <b>compete</b> for them',
        '<b>Plants</b> compete with each other for <b>light</b>, <b>space</b>, <b>water</b> and <b>mineral ions</b> from the soil',
        '<b>Animals</b> compete with each other for <b>food</b>, <b>mates</b> and <b>territory</b>',
        'Competition can be between members of the same species, or between different species that need the same resource'] },

      { id: 'c-h', type: 'h', text: 'Interdependence' },
      { id: 'c-1', type: 'p', lines: ['Within a community each species depends on other species for food, shelter, pollination, seed dispersal and so on',
        '>if one species is removed, it can affect the whole community: this is <b>interdependence</b>',
        '>e.g. if bees disappeared, many plants would not be pollinated, so fewer fruits and seeds, so less food for birds',
        'A <b>stable community</b> is one where all the species and environmental factors are in balance, so that population sizes remain fairly constant',
        '>e.g. ancient woodland, tropical rainforest'] },

      { id: 'd-h', type: 'h', text: 'Abiotic factors' },
      { id: 'd-1', type: 'p', lines: ['<b>Abiotic</b> (non-living) factors which can affect a community',
        '>light intensity',
        '>temperature',
        '>moisture levels',
        '>soil pH and mineral content',
        '>wind intensity and direction',
        '>carbon dioxide levels for plants',
        '>oxygen levels for aquatic animals',
        'e.g. less light under a dense tree canopy: fewer plants can photosynthesise enough, so fewer grow on the forest floor',
        'e.g. less oxygen in polluted water: fewer fish and insect larvae survive'] },

      { id: 'e-h', type: 'h', text: 'Biotic factors' },
      { id: 'e-1', type: 'p', lines: ['<b>Biotic</b> (living) factors which can affect a community',
        '>availability of food',
        '>new predators arriving',
        '>new pathogens',
        '>one species outcompeting another, so the numbers are no longer sufficient to breed',
        'e.g. grey squirrels, introduced from America, outcompeted red squirrels for food and carry a virus that kills reds'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Ecosystem</b>: the interaction of a community of living organisms (biotic) with the non-living (abiotic) parts of their environment',
        '<b>Community</b>: all the populations of different species living in a habitat',
        '<b>Population</b>: all the organisms of one species in a habitat',
        '<b>Interdependence</b>: the way species in a community depend on each other for food, shelter, pollination, seed dispersal and so on',
        '<b>Stable community</b>: one in which all the species and environmental factors are in balance, so population sizes remain fairly constant'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Plants: light, space, water, mineral ions. Animals: food, mates, territory',
        'For a change in a factor, follow the chain: factor changes → one population changes → those that depend on it change',
        'Abiotic = non-living; biotic = living'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Define an ecosystem.', scheme: 'B1 for the interaction of a community of living organisms with the non-living parts of their environment.' },
      { id: 'q2', marks: 4, tex: 'Name two things plants compete for, and two things animals compete for.', scheme: 'B1 each, max 2 for plants: light; space; water; mineral ions. B1 each, max 2 for animals: food; mates; territory.' },
      { id: 'q3', marks: 3, tex: 'Explain what is meant by interdependence, using an example.', scheme: 'B1 for species depend on each other (for food, shelter, pollination, seed dispersal). B1 for removing one species can affect the whole community. B1 for a valid example with consequence, e.g. loss of bees reduces pollination, so fewer seeds / fruits for other animals.' },
      { id: 'q4', marks: 3, tex: 'Give three abiotic factors that affect a community.', scheme: 'B1 each, any three: light intensity; temperature; moisture levels; soil pH / mineral content; wind intensity or direction; carbon dioxide levels; oxygen levels in water.' },
      { id: 'q5', marks: 3, tex: 'Give three biotic factors that affect a community.', scheme: 'B1 each, any three: availability of food; new predators; new pathogens; one species outcompeting another.' },
      { id: 'q6', marks: 3, tex: 'Explain why fewer plants grow on the floor of a dense forest than in a clearing.', scheme: 'B1 for less light (reaches the forest floor) because trees block it. B1 for less photosynthesis. B1 for so less glucose / growth; plants compete for light.' },
      { id: 'q7', marks: 2, tex: 'What is a stable community?', scheme: 'B1 for species and environmental factors are in balance. B1 for so population sizes remain fairly constant.' },
      { id: 'q8', marks: 3, tex: 'A new predator is introduced to an island. Suggest how this could affect the community.', scheme: 'B1 for numbers of its prey decrease. B1 for other species that eat the same prey have less food / decrease. B1 for species eaten by the prey may increase (or the prey species could become extinct).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
