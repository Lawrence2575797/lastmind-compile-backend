/* Lesson: Plant disease and plant defences (AQA GCSE Biology 8461, 4.3.3.1, 4.3.3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'plant-disease',
    subject: 'biology',
    title: 'Plant disease and plant defences',
    spec: ['4.3.3.1', '4.3.3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What attacks plants' },
      { id: 'a-1', type: 'p', lines: ['Plants can be infected by viral, bacterial and fungal pathogens, and damaged by insects',
        'You need three examples',
        '><b>Tobacco mosaic virus</b> (viral): a mosaic pattern of discoloured leaves, so less photosynthesis and poorer growth',
        '><b>Black spot</b> (fungal): black or purple spots on rose leaves, which turn yellow and drop early; spread by water and wind',
        '><b>Aphids</b> (insects): suck sap from the phloem, taking the plant’s sugars; they can also spread viruses',
        '>>aphids can be controlled with insecticides, or biologically, by introducing ladybirds that eat them'] },

      { id: 'b-h', type: 'h', text: 'Ion deficiencies' },
      { id: 'b-1', type: 'p', lines: ['Plants also become ill when they lack mineral ions from the soil',
        '<b>Nitrate</b> ions are needed for <b>protein synthesis</b>, and so for growth',
        '>nitrate deficiency → <b>stunted growth</b>',
        '<b>Magnesium</b> ions are needed for making <b>chlorophyll</b>',
        '>magnesium deficiency → <b>chlorosis</b>: yellow leaves, because there is too little chlorophyll',
        '>>less chlorophyll means less photosynthesis',
        'Understanding deficiencies lets growers add the right fertilisers, giving plants the best conditions'] },

      { id: 'c-h', type: 'h', text: 'Detecting and identifying disease (Higher)' },
      { id: 'c-1', type: 'p', lines: ['Signs that a plant is diseased',
        '>stunted growth; spots on leaves; areas of decay (rot); growths; malformed stems or leaves; discoloration; the presence of pests',
        'Ways to identify the disease',
        '>a gardening manual or website',
        '>taking infected plants to a laboratory to identify the pathogen',
        '>testing kits that contain <b>monoclonal antibodies</b>, which bind to a specific pathogen'] },

      { id: 'd-h', type: 'h', text: 'How plants defend themselves' },
      { id: 'd-1', type: 'p', lines: ['<b>Physical</b> defences resist invasion by microorganisms',
        '>cellulose cell walls',
        '>a tough waxy cuticle on the leaves',
        '>layers of dead cells on the surface of stems (bark on trees), which fall off, taking pathogens with them',
        '<b>Chemical</b> defences',
        '>antibacterial chemicals (e.g. in mint and witch hazel)',
        '>poisons to deter herbivores (e.g. in tobacco, foxgloves and yew)',
        '<b>Mechanical</b> adaptations',
        '>thorns and hairs deter animals',
        '>leaves that droop or curl when touched (e.g. mimosa), dislodging insects',
        '>mimicry to trick animals (e.g. leaves with spots like butterfly eggs, so butterflies do not lay eggs there)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Chlorosis</b>: yellowing of leaves caused by a lack of chlorophyll, due to magnesium deficiency',
        '<b>Stunted growth</b>: growth that is reduced, due to nitrate deficiency (too little protein synthesis)'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Link each ion to what it makes: nitrate → protein → growth; magnesium → chlorophyll → photosynthesis',
        'Classify defences: physical (barriers), chemical (substances), mechanical (structures that deter or move)'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Explain why a plant lacking nitrate ions shows stunted growth.', scheme: 'B1 for nitrate ions are needed to make proteins / amino acids. B1 for proteins needed for growth / new cells. B1 for so less protein synthesis means less growth.' },
      { id: 'q2', marks: 3, tex: 'A plant has yellow leaves. Explain how a lack of magnesium could cause this, and the effect on the plant.', scheme: 'B1 for magnesium is needed to make chlorophyll. B1 for less chlorophyll so leaves are yellow (chlorosis). B1 for less photosynthesis / less glucose, so poorer growth.' },
      { id: 'q3', marks: 3, tex: '(Higher) Give three signs that a plant may be diseased.', scheme: 'B1 each, any three: stunted growth; spots on leaves; areas of decay / rot; growths; malformed stems or leaves; discoloration; presence of pests.' },
      { id: 'q4', marks: 3, tex: '(Higher) Describe three ways a plant disease can be identified.', scheme: 'B1 for gardening manual / website. B1 for take to a laboratory to identify the pathogen. B1 for testing kits containing monoclonal antibodies.' },
      { id: 'q5', marks: 3, tex: 'Describe three physical defences plants have against pathogens.', scheme: 'B1 each: cellulose cell walls; tough waxy cuticle on leaves; layers of dead cells / bark that fall off.' },
      { id: 'q6', marks: 2, tex: 'Give one chemical defence and one mechanical defence of plants.', scheme: 'B1 for chemical: antibacterial chemicals / poisons to deter herbivores. B1 for mechanical: thorns / hairs / leaves that droop or curl when touched / mimicry.' },
      { id: 'q7', marks: 2, tex: 'Explain how aphids damage plants.', scheme: 'B1 for they suck sap from the phloem / take the plant’s sugars. B1 for (so less food for growth) or they spread viruses / pathogens.' },
      { id: 'q8', marks: 2, tex: 'Compare tobacco mosaic virus and black spot.', scheme: 'B1 for TMV is a virus, black spot is a fungus. B1 for TMV causes a mosaic pattern of discoloration, black spot causes black or purple spots and leaves dropping (both reduce photosynthesis).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
