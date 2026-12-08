/* Lesson: Types of data and how to show them (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-data',
    subject: 'warwick-stats',
    title: 'Types of data and how to show them',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Why statistics in economics' },
      { id: 'a-1', type: 'p', lines: ['Economic theory says what <i>should</i> happen; data says what does',
        '>does a higher minimum wage cut jobs? does a degree raise pay? did quantitative easing lower long-term interest rates?',
        'We almost never see a whole population, only a <b>sample</b>; statistics is about learning about the population from the sample, and saying how sure we are',
        '<b>Population</b>: every unit we care about (all UK households)',
        '<b>Sample</b>: the ones we observe (about 17,000 households in the Family Resources Survey)',
        '<b>Parameter</b>: a number describing the population (mean UK household income); <b>statistic</b>: the same number worked out from the sample'] },

      { id: 'b-h', type: 'h', text: 'Kinds of variable' },
      { id: 'b-1', type: 'p', lines: ['<b>Categorical</b> (qualitative): the value is a group',
        '><b>nominal</b>: no order (region, industry, sex)',
        '><b>ordinal</b>: ordered but gaps mean nothing (credit ratings AAA, AA, A; “strongly agree … strongly disagree”)',
        '<b>Numerical</b> (quantitative): the value is a number that can be added and averaged',
        '><b>discrete</b>: counts (number of children, number of firms in an industry)',
        '><b>continuous</b>: any value in a range (income, height, inflation rate), even if it is rounded when recorded',
        'Interval vs ratio: temperature in °C has no true zero (20°C is not “twice as hot” as 10°C); income has a true zero, so ratios mean something',
        'What you are allowed to do depends on the kind: an average credit rating, or an average region, means nothing'] },

      { id: 'c-h', type: 'h', text: 'How data are arranged' },
      { id: 'c-1', type: 'p', lines: ['<b>Cross-section</b>: many units at one time (earnings of 10,000 workers in 2024)',
        '<b>Time series</b>: one unit over many periods (UK quarterly GDP since 1955)',
        '>observations are usually not independent: this quarter’s GDP is close to last quarter’s',
        '<b>Panel</b> (longitudinal): the same units followed over time (Understanding Society follows about 40,000 households each year)',
        '>lets you compare a person with themselves, removing fixed traits like ability',
        '<b>Experimental</b> data: the researcher assigns the treatment at random; <b>observational</b> data: people choose, so differences between groups may come from who chose',
        '>most economic data is observational, which is why “correlation is not causation” matters so much (last topic of the course)'] },

      { id: 'd-h', type: 'h', text: 'Charts for categorical data' },
      { id: 'd-1', type: 'p', lines: ['<b>Bar chart</b>: one bar per category, height = count or share; gaps between bars because categories are separate',
        '<b>Pie chart</b>: shares of a whole; only readable with a few slices, and comparing slice sizes is harder than comparing bar heights',
        'Example: UK employment by sector, roughly services 83%, production 9%, construction 7%, agriculture 1%',
        '>a pie works; a bar chart works better if you want to compare 2010 with 2024'] },

      { id: 'e-h', type: 'h', text: 'Frequency tables and histograms' },
      { id: 'e-1', type: 'p', lines: ['Continuous data is grouped into <b>classes</b>; the table gives how many fall in each',
        'In a <b>histogram</b> the <b>area</b> of each bar is the frequency, so the height is'] },
      { id: 'e-eq', type: 'eq', tex: '\\text{frequency density} = \\dfrac{\\text{frequency}}{\\text{class width}}' },
      { id: 'e-2', type: 'p', lines: ['With equal widths, height and area tell the same story; with unequal widths, plotting frequency as height makes wide classes look far too big',
        'Example: weekly pay of 200 workers (£)'] },
      { id: 'e-tab', type: 'eq', tex: '\\begin{array}{c|c|c|c} \\text{pay (£)} & \\text{workers} & \\text{width} & \\text{density} \\\\ \\hline 0\\text{–}200 & 20 & 200 & 0.10 \\\\ 200\\text{–}400 & 60 & 200 & 0.30 \\\\ 400\\text{–}600 & 70 & 200 & 0.35 \\\\ 600\\text{–}1000 & 40 & 400 & 0.10 \\\\ 1000\\text{–}2000 & 10 & 1000 & 0.01 \\end{array}' },
      { id: 'e-fig', type: 'fig', plot: { w: 460, h: 280, x: [0, 2000], y: [0, 0.4], stepX: 200, stepY: 0.1, gridX: 200, gridY: 0.05, xLabel: 'weekly pay (£)', yLabel: 'density', rects: [{ x0: 0, x1: 200, y0: 0, y1: 0.1 }, { x0: 200, x1: 400, y0: 0, y1: 0.3 }, { x0: 400, x1: 600, y0: 0, y1: 0.35 }, { x0: 600, x1: 1000, y0: 0, y1: 0.1, fill: 'navySoft', color: 'navy' }, { x0: 1000, x1: 2000, y0: 0, y1: 0.01, fill: 'navySoft', color: 'navy' }], labels: [{ at: [800, 0.1], text: '40 workers', color: 'navy', pos: 'n' }, { at: [1500, 0.05], text: '10 workers', color: 'navy', pos: 'n' }], lines: [{ from: [1500, 0.05], to: [1500, 0.014], color: 'navy' }] }, alt: 'Histogram of weekly pay with frequency density on the vertical axis. Bars: 0 to 200 at 0.10, 200 to 400 at 0.30, 400 to 600 at 0.35, 600 to 1000 at 0.10 and 1000 to 2000 at 0.01. The wide classes are low because their workers are spread over a wide range. The shape has a long right tail.' },
      { id: 'e-3', type: 'p', lines: ['The 600–1000 class has twice the workers of 0–200 but the same height: they are spread over twice the width',
        'The long tail to the right is typical of income and wealth: most people are bunched at lower values, a few earn far more (<b>positively</b> or <b>right-skewed</b>)',
        'Relative frequency (share instead of count) makes total area 1, which is exactly how a probability density works later in the course'] },

      { id: 'f-h', type: 'h', text: 'Cumulative frequency and the Lorenz curve' },
      { id: 'f-1', type: 'p', lines: ['<b>Cumulative frequency</b>: how many are at or below each value; read off the median (half way) and quartiles',
        '>from the table: 20 below 200, 80 below 400, 150 below 600: the median (100th worker) is in 400–600, about $400 + \\tfrac{20}{70} \\times 200 \\approx 457$',
        'A Lorenz curve plots the cumulative share of people against their cumulative share of income (Gini coefficient, Maths B definite integrals lesson)'] },

      { id: 'g-h', type: 'h', text: 'Time series and scatter plots' },
      { id: 'g-1', type: 'p', lines: ['A <b>time-series plot</b> puts time on the horizontal axis; look for trend, cycles, seasonal patterns and breaks',
        '>retail sales jump every December: compare with the same month last year or use seasonally adjusted figures',
        'A <b>log scale</b> makes equal growth rates look like equal slopes: UK real GDP has grown about 2% a year since 1950, a straight line on a log scale and a curve bending upwards on an ordinary one',
        'A <b>scatter plot</b> shows two numerical variables for each unit, e.g. GDP per head against life expectancy across countries; the first thing to look at before any correlation or regression'] },

      { id: 'h-h', type: 'h', text: 'Misleading charts' },
      { id: 'h-1', type: 'p', lines: ['A vertical axis that does not start at zero makes small changes look huge (a bar chart of unemployment going from 4.0% to 4.2%)',
        'Two axes on one chart can be scaled to make any two series look related',
        'Nominal figures over decades mostly show inflation: deflate to real terms first (index numbers lesson)',
        'Cherry-picked start dates: a share index “up 40%” from the bottom of a crash'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Categorical (nominal, ordinal) vs numerical (discrete, continuous)',
        'Cross-section, time series, panel; experimental vs observational',
        'Histogram: area = frequency, height = frequency density = frequency ÷ width',
        'Income-type data are right-skewed; log scales show growth rates'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['With unequal classes, always compute frequency density before drawing',
        'Say which kind of data each variable is before choosing a chart or a summary'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Classify each variable as nominal, ordinal, discrete or continuous: (a) a country’s sovereign credit rating; (b) the number of employees in a firm; (c) the UK region a household lives in; (d) annual inflation.', scheme: 'B1 (a) ordinal. B1 (b) discrete. B1 (c) nominal. B1 (d) continuous.' },
      { id: 'q2', marks: 6, tex: 'Explain the difference between cross-section, time-series and panel data, giving an economic example of each, and give one advantage of panel data.', scheme: 'B1 cross-section: many units at one time. B1 example. B1 time series: one unit over time. B1 example. B1 panel: same units followed over time, with example. B1 advantage: compare units with themselves, removing fixed unobserved traits (or see changes within a unit).' },
      { id: 'q3', marks: 8, tex: 'The weekly pay of 200 workers is grouped as 0–200 (20), 200–400 (60), 400–600 (70), 600–1000 (40), 1000–2000 (10). (a) Find the frequency density of each class. (b) Explain why a chart with frequency as bar height would mislead. (c) Estimate the median by interpolation. (d) Describe the shape of the distribution.', scheme: 'M1 density = frequency ÷ width. A1 0.10, 0.30, 0.35, 0.10, 0.01. B1 wide classes would look too large; area must show frequency. M1 median is the 100th worker, in 400–600 with 80 below. A1 400 + (20/70)×200 ≈ 457. B1 right (positive) skew. B1 long upper tail: a few high earners. B1 most workers between 200 and 600.' },
      { id: 'q4', marks: 10, tex: 'A newspaper chart shows UK average house prices from 1970 to 2024 in pounds, rising from about £5,000 to about £285,000, under the headline “House prices up 57 times”. (a) Give two reasons this chart exaggerates the rise in housing costs. (b) Explain how a log scale and deflating by a price index would change the picture. (c) Explain why the data are observational, and why that matters if someone claims the rise was caused by low interest rates.', scheme: 'B1 nominal prices: general inflation included. B1 incomes also rose: house prices relative to earnings is the cost that matters (or quality and size changed). B1 deflate by CPI/RPI to real terms. B1 the real rise is far smaller (roughly 5–6 times). B1 log scale shows growth rates as slopes. B1 shows which periods had fast growth (e.g. late 1980s, 2000s) rather than making recent years look steepest. B1 observational: no one assigned interest rates at random. B1 other things changed at the same time (incomes, population, planning, credit supply). B1 so the link with interest rates may be partly or wholly due to other factors. B1 clear conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
