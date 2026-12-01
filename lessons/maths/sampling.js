/* Lesson: Sampling (Edexcel GCSE Higher, S1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'sampling',
    subject: 'maths',
    title: 'Sampling',
    spec: ['S1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Population and sample' },
      { id: 'a-1', type: 'p', lines: ['The <b>population</b> is everyone or everything you want to know about',
        '>all $1200$ students at a school',
        'A <b>census</b> asks the whole population; a <b>sample</b> asks part of it',
        '>a sample is quicker and cheaper',
        '>>and sometimes the only option: testing how long a battery lasts uses it up',
        '>but it gives an estimate, not the exact answer'] },

      { id: 'b-h', type: 'h', text: 'Bias' },
      { id: 'b-1', type: 'p', lines: ['A sample is <b>biased</b> if it does not fairly represent the population',
        '>asking people at a gym how often they exercise',
        '>an online survey about internet use',
        '>>both reach only a certain type of person',
        'A <b>random sample</b> gives every member the same chance of being chosen',
        '>number everyone, then pick numbers with a random number generator',
        'Bigger samples are more reliable'] },

      { id: 'c-h', type: 'h', text: 'Stratified sampling' },
      { id: 'c-1', type: 'p', lines: ['When the population is in groups, sample each group in proportion to its size',
        '>$$\\text{number from a group} = \\frac{\\text{group size}}{\\text{population}} \\times \\text{sample size}$$'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: '60 students from a school of 1200', lines: ['Year 7: $300$; Year 8: $260$; Year 9: $240$; Year 10: $220$; Year 11: $180$',
        '>Year 7: $\\dfrac{300}{1200} \\times 60 = 15$',
        '>Year 8: $\\dfrac{260}{1200} \\times 60 = 13$',
        '>Year 9: $12$; Year 10: $11$; Year 11: $9$',
        '>>check: $15 + 13 + 12 + 11 + 9 = 60$',
        'Round to whole people; if rounding breaks the total, adjust the group closest to rounding the other way'] },

      { id: 'd-h', type: 'h', text: 'Capture–recapture' },
      { id: 'd-1', type: 'p', lines: ['To estimate the size of an animal population that cannot be counted',
        '>catch some, tag them, release them',
        '>later, catch another sample and count how many are tagged',
        'The tagged fraction in the sample should match the tagged fraction in the whole population',
        '>$$\\frac{\\text{tagged in sample}}{\\text{sample size}} = \\frac{\\text{total tagged}}{N}$$'] },
      { id: 'd-ex1', type: 'box', kind: 'example', title: 'Fish in a lake', lines: ['$40$ fish are tagged and released. Later $50$ are caught, and $8$ of them are tagged.',
        '>$$\\begin{aligned} \\frac{8}{50} &= \\frac{40}{N} \\\\ N &= \\frac{40 \\times 50}{8} = 250 \\end{aligned}$$',
        'This assumes',
        '>the population does not change in between (no births, deaths or migration)',
        '>the tagged fish mix evenly and are as easy to catch as the others',
        '>tags are not lost'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Remember', ordered: true, lines: ['Sample: cheaper and quicker; census: exact but costly',
        'Random: every member has the same chance',
        'Stratified: group size $\\div$ population $\\times$ sample size',
        'Capture–recapture: $N = \\dfrac{\\text{first} \\times \\text{second}}{\\text{tagged in second}}$, and state the assumptions'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'A school has $1200$ students, $260$ of them in Year 8. A stratified sample of $60$ is taken. How many Year 8 students should be in it?', scheme: 'Answer 13. M1 for 260/1200 × 60. A1 for 13.' },
      { id: 'q2', marks: 2, tex: 'A club has $180$ men and $120$ women. A stratified sample of $40$ is chosen by gender. How many men are in the sample?', scheme: 'Answer 24. M1 for 180/300 × 40. A1 for 24.' },
      { id: 'q3', marks: 3, tex: '$40$ fish are caught, tagged and released. Later $50$ fish are caught, and $8$ are tagged. Estimate the number of fish in the lake.', scheme: 'Answer 250. M1 for 8/50 = 40/N or equivalent. M1 for 40 × 50 ÷ 8. A1 for 250.' },
      { id: 'q4', marks: 2, tex: 'Give two assumptions made in the capture–recapture method.', scheme: 'B1 each for any two of: population unchanged between samples; tagged animals mix evenly; tagged animals are as likely to be caught; tags are not lost.' },
      { id: 'q5', marks: 2, tex: 'To find out how much exercise adults in a town do, Ella asks $50$ people leaving a gym. Explain why her sample is biased, and suggest a better method.', scheme: 'B1 for gym users exercise more than most / not representative. B1 for a random sample of adults from the whole town (e.g. from the electoral roll).' },
      { id: 'q6', marks: 2, tex: 'Give one advantage and one disadvantage of taking a sample rather than a census.', scheme: 'B1 for advantage: cheaper / quicker / possible when testing destroys items. B1 for disadvantage: only an estimate / may be biased.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
