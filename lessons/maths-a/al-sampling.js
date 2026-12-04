/* Lesson: Sampling and the large data set (Edexcel A level 9MA0, S1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-sampling',
    subject: 'maths-a',
    title: 'Sampling and the large data set',
    spec: ['S1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Populations and samples' },
      { id: 'a-1', type: 'p', lines: ['The <b>population</b> is everything you want to know about; a <b>census</b> measures all of it',
        '>census: completely accurate, but slow, costly, and impossible if testing destroys the item (testing bulbs until they fail)',
        'A <b>sample</b> is a selection from the population: cheaper and quicker, but it may not represent the population',
        '>a larger sample usually varies less from one sample to the next',
        'A <b>sampling frame</b> is the list of sampling units the sample is drawn from (e.g. a list of all students)',
        '>a <b>sampling unit</b> is one individual member that can be sampled'] },

      { id: 'b-h', type: 'h', text: 'Random methods (need a sampling frame)' },
      { id: 'b-1', type: 'p', lines: ['<b>Simple random</b>: number every unit, choose with a random number generator; every sample of size $n$ equally likely',
        '>free of bias, but needs a full list and can be slow for a large population',
        '<b>Systematic</b>: choose every $k$th item from the list, $k = \\dfrac{\\text{population}}{\\text{sample size}}$, starting at a random point among the first $k$',
        '>quick and simple, but biased if the list has a pattern that repeats every $k$',
        '<b>Stratified</b>: split the population into groups (strata) and sample each in proportion to its size',
        '>reflects the population’s structure, but the strata must be clearly defined'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Stratified sample', lines: ['$48$ Year 12 and $72$ Year 13 students; sample of $20$',
        '>Year 12: $\\dfrac{48}{120} \\times 20 = 8$; Year 13: $\\dfrac{72}{120} \\times 20 = 12$',
        '>then choose $8$ and $12$ by simple random sampling within each year'] },

      { id: 'c-h', type: 'h', text: 'Non-random methods' },
      { id: 'c-1', type: 'p', lines: ['<b>Quota</b>: the interviewer fills set numbers in each group (e.g. $10$ men aged $20$–$29$), choosing whoever is available',
        '>no sampling frame needed and quick, but the interviewer’s choice can bias it; non-responses are replaced',
        '<b>Opportunity</b> (convenience): use whoever is available when the sample is taken',
        '>easy and cheap, but unlikely to represent the population'] },

      { id: 'd-h', type: 'h', text: 'The large data set' },
      { id: 'd-1', type: 'p', lines: ['Edexcel’s large data set is weather data from the Met Office: five UK stations and three overseas, for May to October in $1987$ and $2015$',
        '>variables include daily mean temperature (°C), total rainfall (mm), total sunshine (hours), mean wind speed (knots, also given on the Beaufort scale), cloud cover (oktas), humidity and pressure',
        '>“tr” means a trace of rain, less than $0.05$ mm; “n/a” means the value is missing',
        'Exam questions expect you to know what the variables mean and what values are sensible, and to comment on cleaning (missing values, trace values)'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Give an advantage <b>and</b> a disadvantage in context',
        'Explain why a method is not random (e.g. not every unit can be chosen)',
        'Stratified sizes: round sensibly so the total is right'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'A factory tests the lifetime of light bulbs by running them until they fail. Explain why a census is not suitable.', scheme: 'B1 testing destroys every bulb. B1 so no bulbs would be left to sell (also slow and costly).' },
      { id: 'q2', marks: 3, tex: 'A college has $48$ Year 12 and $72$ Year 13 students. Describe how to take a stratified sample of $20$ students.', scheme: 'M1 proportional allocation. A1 8 from Year 12 and 12 from Year 13. B1 select within each year by simple random sampling (number the list, random number generator).' },
      { id: 'q3', marks: 3, tex: 'Describe how to take a systematic sample of $30$ days from the $184$ days in the large data set for one station, and give one disadvantage.', scheme: 'B1 k = 184/30 ≈ 6, take every 6th day. B1 start at a random day among the first 6. B1 e.g. may be biased if there is a pattern in the data (or misses weather events between days).' },
      { id: 'q4', marks: 2, tex: 'Give one advantage and one disadvantage of quota sampling compared with stratified sampling.', scheme: 'B1 advantage: no sampling frame needed / quick. B1 disadvantage: not random, so may be biased by the interviewer’s choice.' },
      { id: 'q5', marks: 2, tex: 'In the large data set, some daily rainfall values are recorded as “tr”. State what this means and how you might treat it when calculating a mean.', scheme: 'B1 a trace: less than 0.05 mm of rain. B1 treat as 0 (or a small value such as 0.025 mm), stated.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
