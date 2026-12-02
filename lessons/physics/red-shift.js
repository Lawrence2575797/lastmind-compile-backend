/* Lesson: Red-shift and the Big Bang (AQA GCSE Physics 8463, 4.8.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'red-shift',
    subject: 'physics',
    title: 'Red-shift and the Big Bang',
    spec: ['4.8.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Light is a wave: red has the longest visible wavelength, blue and violet the shortest',
        'Galaxies are very large groups of stars, far away',
        'A theory is accepted when evidence supports it'] },

      { id: 'b-h', type: 'h', text: 'Red-shift' },
      { id: 'b-1', type: 'p', lines: ['Light from most <b>distant galaxies</b> has a <b>longer wavelength</b> than expected',
        '>the dark lines in the spectrum are moved towards the red end: <b>red-shift</b>',
        '>it happens because the galaxies are <b>moving away</b> from us'] },
      { id: 'b-fig', type: 'fig', geo: { w: 520, h: 213, view: [0, 12, 0, 4.4], items: [{ t: 'rect', x0: 1.5, y0: 2.9, x1: 10.5, y1: 3.8, fill: 'mutedSoft', color: 'ink' }, { t: 'rect', x0: 1.5, y0: 0.9, x1: 10.5, y1: 1.8, fill: 'mutedSoft', color: 'ink' }, { t: 'seg', a: [3, 2.9], b: [3, 3.8], color: 'ink', w: 3 }, { t: 'seg', a: [4.4, 0.9], b: [4.4, 1.8], color: 'ink', w: 3 }, { t: 'seg', a: [3.1, 2.75], b: [4.3, 1.95], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [4.6, 2.9], b: [4.6, 3.8], color: 'ink', w: 3 }, { t: 'seg', a: [6, 0.9], b: [6, 1.8], color: 'ink', w: 3 }, { t: 'seg', a: [4.7, 2.75], b: [5.9, 1.95], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [6.4, 2.9], b: [6.4, 3.8], color: 'ink', w: 3 }, { t: 'seg', a: [7.8, 0.9], b: [7.8, 1.8], color: 'ink', w: 3 }, { t: 'seg', a: [6.5, 2.75], b: [7.7, 1.95], color: 'red', arrow: true, w: 1.6 }, { t: 'text', at: [6, 4.15], text: 'nearby source', color: 'ink' }, { t: 'text', at: [6, 0.5], text: 'distant galaxy', color: 'ink' }, { t: 'text', at: [1.2, 0.5], text: 'blue end', color: 'navy' }, { t: 'text', at: [10.8, 0.5], text: 'red end', color: 'red' }] }, alt: 'Two spectra with dark lines: for the distant galaxy all the lines have moved towards the red end.' },
      { id: 'b-2', type: 'p', lines: ['The <b>further away</b> a galaxy is, the <b>bigger</b> its red-shift, so the <b>faster</b> it is moving away'] },
      { id: 'b-fig2', type: 'fig', plot: { w: 400, h: 280, x: [0, 10], y: [0, 10], stepX: 20, stepY: 20, gridX: 1, gridY: 1, noTicks: true, xLabel: 'distance of galaxy', yLabel: 'speed', dots: [{ at: [1, 1.3] }, { at: [2, 1.7] }, { at: [3, 3.2] }, { at: [4, 3.7] }, { at: [5, 5.3] }, { at: [6, 5.8] }, { at: [7, 7.2] }, { at: [8, 7.8] }], polylines: [{ pts: [[0, 0], [9, 9]], color: 'green' }] }, alt: 'Graph of speed moving away against distance of galaxy: points scattered about a straight line through the origin.' },
      { id: 'b-3', type: 'p', lines: ['What it shows: space itself is <b>expanding</b>',
        '>a balloon with dots: as it is blown up every dot moves away from every other, and dots further apart separate faster',
        '>so we need not be at the centre'] },

      { id: 'c-h', type: 'h', text: 'The Big Bang theory' },
      { id: 'c-1', type: 'p', lines: ['The universe began from a <b>very small region</b> that was <b>extremely hot and dense</b>, and has expanded ever since'] },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'How red-shift supports it', lines: ['Distant galaxies are red-shifted, so they are moving away',
        'The more distant, the faster',
        'So the universe is expanding',
        'Going back in time, everything was closer together: a very small, hot, dense start'] },

      { id: 'd-h', type: 'h', text: 'What is still not understood' },
      { id: 'd-1', type: 'p', lines: ['Since 1998, observations of <b>supernovae</b> suggest that distant galaxies are receding <b>ever faster</b>: the expansion is speeding up',
        '<b>Dark energy</b>: suggested to explain this',
        '<b>Dark matter</b>: suggested because galaxies rotate too fast for the mass we can see to hold them together',
        '>neither is yet understood',
        'Scientists use observations to arrive at theories, and change them when new evidence does not fit'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Red-shift</b>: increase in the observed wavelength of light from most distant galaxies',
        '<b>Big Bang</b>: the universe began from a very small, extremely hot, dense region'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Red-shift: wavelength <b>increases</b> (frequency decreases)',
        'Two separate facts: moving away; further = faster',
        'It is evidence that supports the theory, not proof'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is meant by red-shift?', scheme: 'B1 the observed wavelength of light from distant galaxies is longer than expected.' },
      { id: 'q2', marks: 2, tex: 'What two things does red-shift tell us about distant galaxies?', scheme: 'B1 they are moving away from us. B1 the further away, the faster they move.' },
      { id: 'q3', marks: 2, tex: 'State the Big Bang theory.', scheme: 'B1 the universe began from a very small region. B1 that was extremely hot and dense (and has expanded since).' },
      { id: 'q4', marks: 3, tex: 'Explain how red-shift provides evidence that the universe is expanding.', scheme: 'B1 light from distant galaxies is red-shifted, so they are moving away. B1 more distant galaxies have a greater red-shift / move faster. B1 so space (the universe) is expanding.' },
      { id: 'q5', marks: 2, tex: 'Galaxy X has a larger red-shift than galaxy Y. Compare their distances and speeds.', scheme: 'B1 X is further away. B1 X is moving away faster.' },
      { id: 'q6', marks: 2, tex: 'What did observations of supernovae since 1998 suggest?', scheme: 'B1 distant galaxies are receding ever faster. B1 so the expansion of the universe is speeding up.' },
      { id: 'q7', marks: 3, tex: 'Explain why scientists have suggested that dark matter exists, and why they are still unsure.', scheme: 'B1 galaxies rotate faster than expected from the mass that can be seen. B1 so there must be extra mass that is not seen. B1 it has not been detected directly / is not understood.' },
      { id: 'q8', marks: 4, tex: 'Explain how observations of galaxies led scientists to the Big Bang theory.', scheme: 'B1 light from galaxies is red-shifted, so galaxies are moving away. B1 more distant galaxies move faster. B1 so the universe is expanding. B1 so in the past it was much smaller, hotter and denser: it started from a very small region.' },
      { id: 'q9', marks: 3, tex: 'Describe a model using a balloon that shows the expansion of the universe, and give one limitation.', scheme: 'B1 dots on a balloon stand for galaxies, the rubber for space. B1 as it is blown up every dot moves away from every other. B1 limitation: e.g. the dots themselves get bigger / the surface is two-dimensional.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
