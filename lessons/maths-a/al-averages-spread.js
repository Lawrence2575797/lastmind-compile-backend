/* Lesson: Measures of location and spread (Edexcel A level 9MA0, S2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-averages-spread',
    subject: 'maths-a',
    title: 'Measures of location and spread',
    spec: ['S2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Location' },
      { id: 'a-1', type: 'p', lines: ['Mean $\\bar{x} = \\dfrac{\\sum x}{n}$, or $\\dfrac{\\sum fx}{\\sum f}$ for a frequency table',
        '>uses every value, but is pulled by extreme values',
        'Median: the middle value; not affected by extreme values',
        'Mode: the most common value or class; the only average for qualitative data'] },
      { id: 'a-2', type: 'p', lines: ['Quartiles for a list of $n$ values (Edexcel’s method)',
        '>$Q_1$: work out $\\tfrac{n}{4}$; if not a whole number round up and take that value; if whole, average that value and the next',
        '>median uses $\\tfrac{n}{2}$, $Q_3$ uses $\\tfrac{3n}{4}$, the same way',
        '>$3, 5, 6, 7, 8, 9, 10, 12, 25$ ($n = 9$): $Q_1$ is the $3$rd value, $6$; median the $5$th, $8$; $Q_3$ the $7$th, $10$',
        'Percentiles split the data into $100$ parts: the $10$th to $90$th interpercentile range is $P_{90} - P_{10}$'] },

      { id: 'b-h', type: 'h', text: 'Grouped data: interpolation' },
      { id: 'b-1', type: 'p', lines: ['For a grouped continuous table, assume values are spread evenly through each class',
        '>lengths (cm) $0$–$10$: $5$, $10$–$20$: $12$, $20$–$30$: $8$, $30$–$50$: $5$, so $n = 30$',
        '>median is the $15$th value: $5$ values before the $10$–$20$ class, so $10$ more into $12$',
        '>median $\\approx 10 + \\dfrac{10}{12} \\times 10 = 18.3$ cm',
        '>$Q_1$ ($7.5$th) $\\approx 12.1$; $Q_3$ ($22.5$th) $\\approx 26.9$; IQR $\\approx 14.8$',
        'Estimated mean uses midpoints: $\\dfrac{5 \\times 5 + 12 \\times 15 + 8 \\times 25 + 5 \\times 40}{30} = \\dfrac{605}{30} = 20.2$ cm'] },

      { id: 'c-h', type: 'h', text: 'Spread: variance and standard deviation' },
      { id: 'c-1', type: 'p', lines: ['Range and IQR $= Q_3 - Q_1$ (IQR ignores the extremes)',
        'Variance: the mean of the squared distances from the mean',
        '>$\\sigma^2 = \\dfrac{\\sum(x - \\bar{x})^2}{n} = \\dfrac{\\sum x^2}{n} - \\bar{x}^2$ (“mean of the squares minus square of the mean”)',
        '>standard deviation $\\sigma = \\sqrt{\\text{variance}}$, in the same units as the data',
        '>$S_{xx} = \\sum x^2 - \\dfrac{(\\sum x)^2}{n}$, so $\\sigma^2 = \\dfrac{S_{xx}}{n}$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'From summary statistics', lines: ['$n = 20$, $\\sum x = 360$, $\\sum x^2 = 6820$',
        '>$\\bar{x} = 18$',
        '>$\\sigma^2 = \\dfrac{6820}{20} - 18^2 = 341 - 324 = 17$, $\\sigma = 4.12$',
        'For the grouped lengths: $\\sum fx^2 = 15\\,825$, $\\sigma = \\sqrt{\\dfrac{15\\,825}{30} - 20.17^2} = 11.0$ cm'] },

      { id: 'd-h', type: 'h', text: 'Coding' },
      { id: 'd-1', type: 'p', lines: ['If $y = \\dfrac{x - a}{b}$, then $\\bar{y} = \\dfrac{\\bar{x} - a}{b}$ and $\\sigma_y = \\dfrac{\\sigma_x}{b}$',
        '>adding or subtracting moves the mean but not the spread',
        '>dividing by $b$ divides both the mean and the standard deviation',
        '>$y = \\dfrac{x - 100}{5}$, $\\bar{y} = 2.4$, $\\sigma_y = 1.5$: $\\bar{x} = 100 + 5 \\times 2.4 = 112$, $\\sigma_x = 7.5$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Use your calculator’s statistics mode to check, but show the formula',
        'Grouped results are estimates: say so',
        'Coding: the subtraction has no effect on $\\sigma$'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'For $20$ values, $\\sum x = 360$ and $\\sum x^2 = 6820$. Find the mean and standard deviation.', scheme: 'B1 mean 18. M1 6820/20 − 18². A1 σ = √17 = 4.12.' },
      { id: 'q2', marks: 4, tex: 'Lengths, $x$ cm, of $30$ leaves: $0 \\leq x < 10$: $5$; $10 \\leq x < 20$: $12$; $20 \\leq x < 30$: $8$; $30 \\leq x < 50$: $5$. Estimate the mean and standard deviation.', scheme: 'B1 midpoints 5, 15, 25, 40. M1 Σfx = 605, mean 20.2. M1 Σfx² = 15 825, 15 825/30 − 20.17². A1 σ = 11.0 cm.' },
      { id: 'q3', marks: 4, tex: 'For the leaf data in the previous question, use interpolation to estimate the median and the interquartile range.', scheme: 'M1 15th value in 10–20 class. A1 median 18.3. M1 Q1 = 10 + 2.5/12 × 10 = 12.1 and Q3 = 20 + 5.5/8 × 10 = 26.9. A1 IQR 14.8 cm.' },
      { id: 'q4', marks: 3, tex: 'Data are coded using $y = \\dfrac{x - 100}{5}$. The coded data have mean $2.4$ and standard deviation $1.5$. Find the mean and standard deviation of $x$.', scheme: 'M1 x = 5y + 100. A1 mean 112. A1 sd 7.5.' },
      { id: 'q5', marks: 3, tex: 'Find the median and quartiles of $3, 5, 6, 7, 8, 9, 10, 12, 25$.', scheme: 'B1 median 8. B1 Q1 = 6. B1 Q3 = 10.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
