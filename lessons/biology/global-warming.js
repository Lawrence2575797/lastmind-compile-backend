/* Lesson: Global warming and maintaining biodiversity (AQA GCSE Biology 8461, 4.7.3.5, 4.7.3.6). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'global-warming',
    subject: 'biology',
    title: 'Global warming and maintaining biodiversity',
    spec: ['4.7.3.5', '4.7.3.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What is causing global warming' },
      { id: 'a-1', type: 'p', lines: ['Levels of <b>carbon dioxide</b> and <b>methane</b> in the atmosphere are increasing, and contribute to global warming',
        '>these greenhouse gases absorb energy radiated from the Earth’s surface and re-radiate it, warming the atmosphere',
        'Sources',
        '>carbon dioxide: burning fossil fuels; deforestation (burning, decay, less photosynthesis); destroying peat',
        '>methane: cattle; rice fields; landfill; anaerobic decay'] },
      { id: 'a-2', type: 'p', lines: ['How we know: the scientific consensus about global warming and climate change is based on systematic reviews of thousands of <b>peer-reviewed</b> publications',
        '>peer review: other scientists check the work before it is published, so it is more reliable',
        'Uncertainty remains about how large some effects will be, and where'] },

      { id: 'b-h', type: 'h', text: 'Biological consequences' },
      { id: 'b-1', type: 'p', lines: ['Loss of habitat',
        '>low-lying areas are flooded as sea levels rise (ice melts, and sea water expands as it warms)',
        'Changes in the distribution of species',
        '>species move to areas where temperature or rainfall now suits them; some can no longer survive where they were',
        '>e.g. some species move further north, or higher up mountains',
        'Changes to migration patterns',
        '>birds migrate at different times or to different places',
        'Reduced biodiversity',
        '>species that cannot move or adapt quickly enough may become extinct',
        '>coral reefs bleach and die as the sea warms and becomes more acidic'] },

      { id: 'c-h', type: 'h', text: 'Maintaining biodiversity' },
      { id: 'c-1', type: 'p', lines: ['Scientists and concerned citizens have put in place programmes to reduce the negative effects of humans on ecosystems and biodiversity',
        '><b>breeding programmes</b> for endangered species (e.g. in zoos, then released)',
        '><b>protection and regeneration</b> of rare habitats (e.g. nature reserves, replanting peat bogs)',
        '><b>reintroduction of field margins and hedgerows</b> in farms where only one type of crop is grown',
        '>>they provide habitats and food for many species (insects, birds, small mammals)',
        '><b>reduction of deforestation</b> and of carbon dioxide emissions by some governments',
        '><b>recycling</b> resources rather than dumping waste in landfill'] },
      { id: 'c-2', type: 'p', lines: ['Each comes with conflicting pressures',
        '>hedgerows take land from crops and cost farmers money',
        '>reducing deforestation affects jobs and income in poorer countries',
        '>breeding programmes are expensive, and the habitat may no longer exist for release',
        '>recycling costs money and energy'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Global warming</b>: the increase in the Earth’s average temperature, caused by increasing levels of greenhouse gases (carbon dioxide and methane)',
        '<b>Peer review</b>: the checking of scientific work by other scientists before it is published',
        '<b>Biodiversity</b>: the variety of all the different species of organisms on Earth, or within an ecosystem'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Name both gases: carbon dioxide <b>and</b> methane',
        'Consequences must be biological: habitat loss, distribution, migration, biodiversity. Not just “it gets hotter”',
        'Evaluate a programme: benefit for biodiversity, then a cost or conflict, then a conclusion'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Name the two gases whose increasing levels are contributing to global warming.', scheme: 'B1 for carbon dioxide. B1 for methane.' },
      { id: 'q2', marks: 2, tex: 'Give one source of each of these gases.', scheme: 'B1 for carbon dioxide: burning fossil fuels / deforestation / peat destruction. B1 for methane: cattle / rice fields / landfill / anaerobic decay.' },
      { id: 'q3', marks: 4, tex: 'Describe four biological consequences of global warming.', scheme: 'B1 each, max 4: loss of habitat when low-lying areas flood; changes in distribution of species (to suitable temperature / rainfall); changes to migration patterns; reduced biodiversity / extinction; coral bleaching.' },
      { id: 'q4', marks: 2, tex: 'Why is the scientific consensus on global warming considered reliable?', scheme: 'B1 for based on (systematic reviews of) thousands of publications. B1 for which are peer reviewed / checked by other scientists.' },
      { id: 'q5', marks: 4, tex: 'Describe four ways in which biodiversity can be maintained.', scheme: 'B1 each, max 4: breeding programmes for endangered species; protection / regeneration of rare habitats; reintroducing field margins and hedgerows; reducing deforestation; reducing carbon dioxide emissions; recycling instead of landfill.' },
      { id: 'q6', marks: 4, tex: 'Evaluate the reintroduction of hedgerows on farms that grow only one crop.', scheme: 'B1 for provides habitats / food for many species. B1 for increases biodiversity (e.g. predators of pests, pollinators). B1 for a disadvantage: less land for crops / costs the farmer money. B1 for a justified conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
