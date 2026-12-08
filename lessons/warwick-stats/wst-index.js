/* Lesson: Index numbers (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-index',
    subject: 'warwick-stats',
    title: 'Index numbers',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Weighted means (averages lesson)',
        'Percentage change: $\\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$'] },

      { id: 'b-h', type: 'h', text: 'The problem an index solves' },
      { id: 'b-1', type: 'p', lines: ['“Prices rose” is about thousands of goods moving by different amounts; one number has to summarise them',
        'An <b>index</b> expresses a value relative to a <b>base period</b>, set to 100',
        '<b>Simple index</b> for one series: $I_t = \\dfrac{x_t}{x_0} \\times 100$',
        '>petrol 130p a litre in the base year, 156p now: index 120, a 20% rise',
        'Index levels only mean something relative to each other: 120 vs 100 is +20%; 132 vs 120 is +10%, not “12 points”'] },

      { id: 'c-h', type: 'h', text: 'Price indices for a basket' },
      { id: 'c-1', type: 'p', lines: ['Unweighted averages of price changes treat salt like rent; weight each good by how much is spent on it',
        'Two natural baskets to price: the base-period quantities $q_0$ or the current ones $q_t$'] },
      { id: 'c-eq', type: 'eq', tex: 'P^{L} = \\dfrac{\\sum p_t q_0}{\\sum p_0 q_0} \\times 100 \\qquad P^{P} = \\dfrac{\\sum p_t q_t}{\\sum p_0 q_t} \\times 100' },
      { id: 'c-2', type: 'p', lines: ['<b>Laspeyres</b>: what the old basket costs now relative to then; needs quantities only from the base year, so cheap to produce every month',
        '<b>Paasche</b>: what the current basket costs now relative to what it would have cost then; needs new quantities every period',
        'Laspeyres is also a weighted mean of price relatives $p_t/p_0$, weighted by base-period spending shares $w_i = p_0q_0/\\sum p_0q_0$'] },
      { id: 'c-box', type: 'box', kind: 'example', title: 'Worked example', lines: ['Bread: £1.00 and 100 loaves in year 0; £1.20 and 90 loaves in year 1',
        'Petrol: £1.50 and 40 litres in year 0; £2.40 and 30 litres in year 1',
        'Laspeyres: $\\dfrac{1.2(100) + 2.4(40)}{1(100) + 1.5(40)} = \\dfrac{216}{160} = 1.35$: index 135',
        'Paasche: $\\dfrac{1.2(90) + 2.4(30)}{1(90) + 1.5(30)} = \\dfrac{180}{135} = 1.333$: index 133.3',
        '<b>Fisher</b> index, the geometric mean: $\\sqrt{135 \\times 133.3} \\approx 134.2$'] },

      { id: 'd-h', type: 'h', text: 'Why Laspeyres overstates the cost of living' },
      { id: 'd-1', type: 'p', lines: ['Petrol rose 60%, bread 20%; people bought less petrol, switching towards what became relatively cheaper',
        'Laspeyres keeps the old basket, so it gives too much weight to goods whose prices rose most: <b>substitution bias</b> upwards',
        'Paasche uses the new basket, already shifted away from expensive goods: it tends to understate',
        'The true cost-of-living change (the spending needed to keep the same utility) lies between them; this is the Slutsky compensation idea from micro',
        'Other upward biases: new goods (smartphones enter late), quality change (a £1,000 laptop now does far more), outlet substitution (discount shops)',
        '>the US Boskin Commission (1996) estimated CPI overstated inflation by about 1.1 percentage points a year'] },

      { id: 'e-h', type: 'h', text: 'Quantity and value indices' },
      { id: 'e-1', type: 'p', lines: ['Swap the roles of $p$ and $q$: Laspeyres quantity index $Q^L = \\dfrac{\\sum p_0 q_t}{\\sum p_0 q_0}$',
        '>example: $\\dfrac{1(90) + 1.5(30)}{160} = \\dfrac{135}{160} = 84.4$: volume fell about 16%',
        'Value index $V = \\dfrac{\\sum p_t q_t}{\\sum p_0 q_0} = \\dfrac{180}{160} = 112.5$',
        'Value = price × quantity: $V = P^P \\times Q^L$ ($1.333 \\times 0.844 = 1.125$)',
        'This is how real GDP is built: nominal GDP divided by a price index (the GDP deflator) gives a volume measure'] },

      { id: 'f-h', type: 'h', text: 'Deflating: nominal to real' },
      { id: 'f-1', type: 'p', lines: ['Real value in base-year prices $= \\dfrac{\\text{nominal}}{\\text{price index}} \\times 100$',
        'Example (illustrative figures): pay £25,000 in 2010 and £36,000 in 2024; CPI 90 in 2010 and 133 in 2024',
        '>2024 pay in 2010 pounds: $36000 \\times 90/133 \\approx$ £24,361',
        '>a nominal rise of 44% is a real fall of about 2.6%',
        'Real growth ≈ nominal growth − inflation for small rates; exactly $\\dfrac{1 + g_n}{1 + \\pi} - 1$',
        'UK real average weekly earnings were still close to their 2008 level in the early 2020s: the longest pay squeeze for 200 years'] },

      { id: 'g-h', type: 'h', text: 'Rebasing, splicing and chain-linking' },
      { id: 'g-1', type: 'p', lines: ['<b>Rebasing</b>: divide every value by the new base year’s value and multiply by 100; growth rates do not change',
        '<b>Splicing</b>: an old series ends in 2015 (index 140) and a new one starts at 100 in 2015; multiply the new series by 1.4 to continue the old one',
        '<b>Chain-linking</b>: update the weights every year and multiply the year-on-year changes',
        '>$I_t = I_{t-1} \\times \\dfrac{\\sum p_t q_{t-1}}{\\sum p_{t-1} q_{t-1}}$',
        '>keeps the basket current, so it cuts substitution bias; the UK CPI and real GDP are chain-linked annually'] },

      { id: 'h-h', type: 'h', text: 'UK price indices' },
      { id: 'h-1', type: 'p', lines: ['<b>CPI</b>: the inflation-target measure (2% target for the Bank of England); about 700 representative items, weights from household spending',
        '<b>CPIH</b>: CPI plus owner-occupiers’ housing costs (rental equivalence); the ONS headline measure',
        '<b>RPI</b>: older; uses an arithmetic mean of price relatives (the Carli formula) for some items, which is biased upwards, so it runs about 1 point higher; no longer a National Statistic but still used for some bonds and student loan interest',
        'CPI uses a geometric mean (Jevons) within elementary aggregates, which allows for some substitution between similar items'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Laspeyres: base quantities; Paasche: current quantities; Fisher: geometric mean',
        'Laspeyres overstates cost-of-living increases (substitution bias); Paasche understates',
        'Value index = Paasche price × Laspeyres quantity',
        'Real = nominal ÷ price index × 100; chain-linking updates weights'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Lay out $\\sum p q$ products in a small table before dividing',
        'Explain bias in terms of substitution towards relatively cheaper goods'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A price index is 120 in 2022 and 132 in 2023. (a) Find the inflation rate. (b) Rebase the series so that 2023 = 100 and find the 2022 value.', scheme: 'M1 (132 − 120)/120. A1 10%. M1 120/132 × 100. A1 90.9.' },
      { id: 'q2', marks: 6, tex: 'In year 0 bread costs £1.00 (100 loaves bought) and petrol £1.50 (40 litres). In year 1 bread costs £1.20 (90 loaves) and petrol £2.40 (30 litres). Find the Laspeyres and Paasche price indices for year 1, and the Fisher index.', scheme: 'M1 Σp1q0 = 216, Σp0q0 = 160. A1 Laspeyres 135. M1 Σp1q1 = 180, Σp0q1 = 135. A1 Paasche 133.3. M1 geometric mean. A1 Fisher ≈ 134.2.' },
      { id: 'q3', marks: 8, tex: 'Using the data of Q2: (a) explain why the Laspeyres index exceeds the Paasche index; (b) find the Laspeyres quantity index and the value index, and show they are consistent with the Paasche price index; (c) explain why a cost-of-living index based on Laspeyres might over-compensate pensioners whose pensions are linked to it.', scheme: 'B1 petrol price rose most; consumers substituted towards bread. B1 Laspeyres uses old basket with more petrol: more weight on the fastest-rising price. M1 Q^L = 135/160. A1 84.4. A1 V = 180/160 = 112.5. B1 1.333 × 0.844 = 1.125. B1 pensioners could buy a basket they like as much for less than the indexed rise. B1 by substituting: the index overstates the cost of keeping the same utility.' },
      { id: 'q4', marks: 10, tex: 'A worker’s nominal pay rose from £25,000 in 2010 to £36,000 in 2024, while the CPI rose from 90 to 133. (a) Find real pay in 2024 at 2010 prices and the percentage change in real pay. (b) Show that approximating real growth by nominal growth minus inflation is poor here, and explain why. (c) The RPI rose from 90 to 145 over the same period. Explain why the two indices differ and which is the better measure of the worker’s cost of living. (d) Give two reasons why even the CPI may overstate the rise in the cost of living.', scheme: 'M1 36000 × 90/133. A1 £24,361. A1 real fall ≈ 2.6%. M1 nominal +44%, inflation +47.8%: approximation −3.8%. B1 approximation only good for small rates (cross term large over 14 years). B1 RPI uses arithmetic (Carli) averaging of price relatives, biased upwards (or different coverage, e.g. mortgage interest). B1 CPI better (or CPIH if housing costs matter), with reason. B1 substitution bias / fixed basket within a year. B1 quality change or new goods. B1 outlet substitution or other valid reason.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
