/* Lesson: Sampling with quadrats and transects (AQA GCSE Biology 8461, 4.7.2.1, Required practical 9). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var quads = [];
  [[1.2, 5.6], [4.6, 2.0], [7.6, 6.4], [10.4, 3.0], [2.6, 1.0], [12.4, 6.0]].forEach(function (p) { quads.push({ t: 'rect', x0: p[0], y0: p[1], x1: p[0] + 1.2, y1: p[1] + 1.2, fill: 'none', color: B, w: 2 }); });
  var LESSON = {
    id: 'ecological-sampling',
    subject: 'biology',
    title: 'Sampling with quadrats and transects',
    spec: ['4.7.2.1', 'RP9'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Why sample?' },
      { id: 'a-1', type: 'p', lines: ['Ecologists cannot count every organism in a habitat, so they count samples and scale up',
        'They measure',
        '>the <b>abundance</b> of a species: how many there are',
        '>the <b>distribution</b> of a species: where it is found',
        'Two tools: <b>quadrats</b> (square frames, often 50 cm × 50 cm) and <b>transects</b> (a line across a habitat)'] },

      { id: 'b-h', type: 'h', text: 'Estimating population size with random quadrats' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 480, h: 260, view: [0, 15, 0, 8.4],
        items: [
          { t: 'rect', x0: 0.4, y0: 0.4, x1: 14.4, y1: 8.0, fill: 'greenSoft', color: G, w: 2 },
          { t: 'seg', a: [0.4, 0.4], b: [14.4, 0.4], color: M, w: 3 }, { t: 'seg', a: [0.4, 0.4], b: [0.4, 8.0], color: M, w: 3 },
        ].concat(quads) },
        callouts: [
          { at: [8.2, 7.0], lines: ['Quadrats placed at <b>random</b> coordinates', '>so the sample is not biased by where you choose to look'] },
          { at: [6.0, 0.4], lines: ['Two tape measures at right angles form the axes; random numbers give the coordinates'] },
        ],
        alt: 'A rectangular field with two tape measures along two edges, and six quadrats placed at random positions.' },
      { id: 'b-box', type: 'box', kind: 'practical', title: 'Method: population size', ordered: true, lines: ['Lay two tape measures at right angles along two edges of the area',
        'Use a random number generator to give a pair of coordinates',
        'Place the quadrat at those coordinates; count the number of the species (e.g. dandelions) inside it',
        'Repeat for at least 10 quadrats',
        'Calculate the mean number per quadrat',
        'Scale up to the whole area'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{population} = \\dfrac{\\text{mean number per quadrat}}{\\text{area of one quadrat}} \\times \\text{total area}' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Dandelions in a field', lines: ['Field 20 m × 30 m = 600 m²; quadrat 0.5 m × 0.5 m = 0.25 m²; mean 3 dandelions per quadrat',
        '>dandelions per m²: $\\dfrac{3}{0.25} = 12$',
        '>population: $12 \\times 600 = 7200$ dandelions',
        'Know the averages: <b>mean</b> (add up and divide), <b>median</b> (the middle value), <b>mode</b> (the most common)'] },

      { id: 'c-h', type: 'h', text: 'Distribution with a transect' },
      { id: 'c-box', type: 'box', kind: 'practical', title: 'Method: distribution', ordered: true, lines: ['Lay a tape measure (the transect line) across the area where a factor changes, e.g. from the shade of a tree into open ground',
        'Place a quadrat at regular intervals along the line (e.g. every 2 m)',
        'In each quadrat, count the species (or estimate its percentage cover)',
        'Measure the factor at each point (e.g. light intensity with a light meter, soil moisture, pH)',
        'Repeat the transect several times nearby and take means'] },
      { id: 'c-1', type: 'p', lines: ['Plot the number (or percentage cover) of the species and the factor against distance along the transect, to see if they are linked',
        'Validity and accuracy',
        '>more quadrats give a more representative sample',
        '>random placement avoids bias in the population estimate; regular intervals are used for a transect, because the factor changes along it',
        '>percentage cover is used for plants that are hard to count individually (grass, moss)',
        '>other factors (e.g. trampling, soil type) may also vary and affect the results'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Quadrat</b>: a square frame used to sample the organisms in an area',
        '<b>Transect</b>: a line across a habitat, along which organisms are sampled at intervals',
        '<b>Abundance</b>: how many of a species there are in an area',
        '<b>Distribution</b>: where a species is found in an area'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Population calculation: mean per quadrat → per m² → × total area. Watch the units: 50 cm × 50 cm is 0.25 m², not 2500',
        'Random quadrats for abundance; a transect for how distribution changes with a factor',
        'Always say how you make the placement random'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A field measures 20 m by 30 m. Students placed 10 quadrats, each 0.5 m × 0.5 m, at random and found a mean of 3 dandelions per quadrat. Estimate the number of dandelions in the field.', scheme: 'M1 for area of field = 600 m². M1 for area of quadrat = 0.25 m² (or 4 quadrats per m²). M1 for 3 ÷ 0.25 = 12 per m². A1 for 7200.' },
      { id: 'q2', marks: 2, tex: 'Explain why quadrats should be placed at random when estimating population size.', scheme: 'B1 for to avoid bias (in choosing where to sample). B1 for so the sample is representative of the whole area.' },
      { id: 'q3', marks: 2, tex: 'Describe how to place quadrats at random in a field.', scheme: 'B1 for two tape measures at right angles (as axes). B1 for random number generator to give coordinates.' },
      { id: 'q4', marks: 6, tex: 'Describe how you could investigate how the distribution of a plant species changes with distance from a tree.', scheme: 'Levels marked. Level 3 (5–6): a detailed, valid method with transect, regular quadrats, measurement of a factor and repeats. Level 2 (3–4): a workable method lacking some detail. Level 1 (1–2): some relevant points. Indicative content: lay a tape measure / transect from the tree into open ground; place quadrats at regular intervals (e.g. every metre); count the plants or estimate percentage cover in each; measure light intensity (light meter) / soil moisture at each point; repeat with more transects and calculate means; plot number against distance.' },
      { id: 'q5', marks: 1, tex: 'Why might ecologists estimate percentage cover instead of counting plants?', scheme: 'B1 for individual plants are hard to count / grow in clumps (e.g. grass, moss).' },
      { id: 'q6', marks: 3, tex: 'The numbers of daisies in 7 quadrats were 2, 5, 3, 3, 8, 4, 3. Find the mean, median and mode.', scheme: 'B1 for mean = 28 ÷ 7 = 4. B1 for median = 3. B1 for mode = 3.' },
      { id: 'q7', marks: 1, tex: 'Why do more quadrats give a better estimate?', scheme: 'B1 for the sample is more representative / reduces the effect of anomalous quadrats.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
