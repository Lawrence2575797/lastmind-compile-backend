/* Lesson: Half-life (AQA GCSE Physics 8463, 4.4.2.3, 4.4.3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'half-life',
    subject: 'physics',
    title: 'Half-life',
    spec: ['4.4.2.3', '4.4.3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Radioactive decay is random, but with many nuclei the total behaves predictably',
        'Count-rate is in counts per second or minute',
        'Ratios and fractions: half of a half is a quarter'] },

      { id: 'b-h', type: 'h', text: 'What half-life means' },
      { id: 'b-1', type: 'p', lines: ['<b>Half-life</b>: the time taken for',
        '>the <b>number of nuclei</b> of the isotope in a sample to <b>halve</b>',
        '>or for the <b>activity / count-rate</b> to fall to <b>half</b> its starting value',
        'Each isotope has its own half-life, from tiny fractions of a second to billions of years',
        'It is <b>not</b> half the time for the sample to decay completely: the sample keeps halving'] },
      { id: 'b-fig', type: 'fig', plot: { w: 500, h: 300, x: [0, 8], y: [0, 900], stepX: 2, stepY: 100, gridX: 1, gridY: 50, xLabel: 'time (hours)', yLabel: 'count-rate (per min)', polylines: [{ pts: [[0, 800], [0.195, 747.721], [0.39, 698.858], [0.585, 653.189], [0.78, 610.504], [0.975, 570.608], [1.17, 533.319], [1.365, 498.468], [1.56, 465.893], [1.755, 435.448], [1.95, 406.992], [2.145, 380.395], [2.34, 355.537], [2.535, 332.303], [2.73, 310.588], [2.925, 290.291], [3.12, 271.321], [3.315, 253.59], [3.51, 237.019], [3.705, 221.53], [3.9, 207.053], [4.095, 193.522], [4.29, 180.876], [4.485, 169.056], [4.68, 158.008], [4.875, 147.683], [5.07, 138.032], [5.265, 129.012], [5.46, 120.581], [5.655, 112.701], [5.85, 105.336], [6.045, 98.453], [6.24, 92.019], [6.435, 86.005], [6.63, 80.385], [6.825, 75.132], [7.02, 70.222], [7.215, 65.633], [7.41, 61.344], [7.605, 57.335], [7.8, 53.589]], color: 'red' }], dots: [{ at: [0, 800], color: 'navy', label: '800', pos: 'e' }, { at: [2, 400], color: 'navy', label: '400', pos: 'ne' }, { at: [4, 200], color: 'navy', label: '200', pos: 'ne' }, { at: [6, 100], color: 'navy', label: '100', pos: 'ne' }], lines: [{ from: [0, 400], to: [2, 400], color: 'muted', dash: true }, { from: [2, 400], to: [2, 0], color: 'muted', dash: true }] }, alt: 'Decay curve with a half-life of 2 hours: 800 counts, then 400 at 2 hours, 200 at 4 hours, 100 at 6 hours.' },
      { id: 'b-2', type: 'p', lines: ['Reading it: start at any count, go to half of it, read across and down: time difference = half-life'] },

      { id: 'c-h', type: 'h', text: 'Calculations' },
      { id: 'c-1', type: 'p', lines: ['Number of half-lives = total time ÷ half-life',
        'Halve that many times'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: count-rate', lines: ['Count-rate 640 per minute; half-life 3 days. After 12 days:',
        '>12 ÷ 3 = 4 half-lives',
        '>640 → 320 → 160 → 80 → <b>40 per minute</b>'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Worked example: finding half-life', lines: ['Count-rate falls from 960 to 120 in 15 hours',
        '>960 → 480 → 240 → 120: 3 half-lives',
        '>half-life = 15 ÷ 3 = <b>5 hours</b>'] },
      { id: 'c-2', type: 'p', lines: ['Net decline (Higher): after $n$ half-lives the fraction left is $\\left(\\tfrac{1}{2}\\right)^n$',
        '>ratio of starting to final: after 4 half-lives <b>16 : 1</b>',
        '>the fraction that has <b>decayed</b> after $n$ half-lives is $1 - \\left(\\tfrac{1}{2}\\right)^n$',
        'Always subtract background radiation first if it is part of the reading'] },
      { id: 'c-ex3', type: 'box', kind: 'example', title: 'Worked example: background', lines: ['A counter reads 210 at the start and 60 after 8 days; background is 10 per minute',
        '>corrected: 200 and 50; that is 2 half-lives',
        '>half-life = <b>4 days</b>'] },

      { id: 'd-h', type: 'h', text: 'Choosing an isotope by half-life' },
      { id: 'd-1', type: 'p', lines: ['A longer half-life: activity stays high for a long time, so the risk lasts longer',
        'A short half-life: high activity at first that soon falls',
        '>a medical tracer needs a half-life of a few hours: long enough to do the scan, short enough that little stays in the body',
        '>smoke alarm: a long half-life, so it does not need replacing',
        'Nuclear waste with long half-lives must be stored safely for thousands of years'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Half-life</b>: the time for the number of radioactive nuclei in a sample (or the count-rate) to halve'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Write the halvings in a row with arrows, then count the arrows',
        'Check whether a question asks what is <b>left</b> or what has <b>decayed</b>',
        'From a graph: read two different starting points to check'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Define half-life.', scheme: 'B1 the time for half of the nuclei in a sample to decay. B1 or for the activity / count-rate to fall to half.' },
      { id: 'q2', marks: 2, tex: 'A source has a count-rate of 400 per second and a half-life of 6 hours. What is its count-rate after 12 hours?', scheme: 'M1 two half-lives. A1 100 per second.' },
      { id: 'q3', marks: 2, tex: 'The count-rate of a source falls from 900 to 225 in 40 minutes. Find its half-life.', scheme: 'M1 two half-lives. A1 20 minutes.' },
      { id: 'q4', marks: 3, tex: '(Higher) A sample has a mass of 64 g of a radioactive isotope with half-life 5 years. Find the mass that remains after 25 years, and the ratio of the starting mass to the mass left.', scheme: 'M1 25 ÷ 5 = 5 half-lives. A1 64 ÷ 2⁵ = 2.0 g. A1 32 : 1.' },
      { id: 'q5', marks: 1, tex: 'Two sources have half-lives of 2 hours and 20 years. Which will have an activity that falls most quickly?', scheme: 'B1 the one with the half-life of 2 hours.' },
      { id: 'q6', marks: 3, tex: 'A detector reads 95 counts per minute from a sample at the start and 35 after 12 hours. The background count is 15 per minute. Find the half-life.', scheme: 'M1 95 − 15 = 80 and 35 − 15 = 20. M1 80 → 40 → 20, two half-lives. A1 6 hours.' },
      { id: 'q7', marks: 4, tex: 'A medical tracer with a half-life of 6 hours is injected with an activity of 480 MBq. Find its activity after 24 hours and the fraction that has decayed, and explain why a half-life of 6 hours is suitable.', scheme: 'M1 four half-lives. A1 30 MBq. A1 15/16 has decayed. B1 long enough to carry out the scan but short enough that the patient is not exposed for long.' },
      { id: 'q8', marks: 2, tex: 'Explain why radioactive waste with a long half-life is a problem.', scheme: 'B1 it stays highly active / radioactive for a long time. B1 so it must be stored safely for thousands of years.' },
      { id: 'q9', marks: 3, tex: 'A source has an activity of 1600 Bq and a half-life of 6.0 hours. Calculate its activity after one day.', scheme: 'M1 24 ÷ 6.0 = 4 half-lives. M1 1600 ÷ 2⁴. A1 100 Bq.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
