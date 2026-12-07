/* Lesson: Price indices and inflation (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-prices',
    subject: 'warwick-macro',
    title: 'Price indices and inflation',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Nominal vs real GDP and the GDP deflator (GDP lesson)',
        'An <b>index number</b>: a value divided by its value in a base period, times 100; 113.6 means 13.6% above the base',
        'Substitution when relative prices change (Slutsky lesson in micro)'] },

      { id: 'b-h', type: 'h', text: 'What inflation is' },
      { id: 'b-1', type: 'p', lines: ['<b>Inflation</b>: a sustained rise in the general price level; the inflation rate is the percentage change in a price index, usually over 12 months',
        '>$\\pi_t = \\dfrac{P_t - P_{t-1}}{P_{t-1}}$',
        '>deflation: a falling price level; disinflation: inflation falling but still positive',
        'UK CPI inflation peaked at 11.1% in October 2022 (a 41-year high), driven by gas and electricity prices after Russia’s invasion of Ukraine, then fell back towards the 2% target by 2024'] },

      { id: 'c-h', type: 'h', text: 'Building a consumer price index' },
      { id: 'c-1', type: 'p', lines: ['The ONS fixes a <b>basket</b> of about 700 goods and services, weighted by how much households spend on each',
        '>prices are collected each month: around 180,000 quotes, increasingly from scanner and web data',
        '>the basket is updated every year: in 2025 items such as virtual-reality headsets were added; items fall out as spending moves away from them',
        'Cost of the base-period basket at today’s prices, relative to its cost in the base period: a <b>Laspeyres</b> index',
        '>$P_L = \\dfrac{\\sum p_t\\, q_0}{\\sum p_0\\, q_0} \\times 100$',
        'Using today’s quantities instead gives a <b>Paasche</b> index: $P_P = \\dfrac{\\sum p_t\\, q_t}{\\sum p_0\\, q_t} \\times 100$ (the GDP deflator works this way)'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Bread and bus fares', lines: ['Base year: 100 loaves at £1.20 and 50 bus fares at £2.00: cost $120 + 100 = 220$',
        'This year bread is £1.50 and fares are still £2.00 (England capped single bus fares at £2 from 2023 to 2024)',
        'Laspeyres: base basket now costs $150 + 100 = 250$: index $\\dfrac{250}{220} \\times 100 = 113.6$; inflation 13.6%',
        'Households respond by buying 80 loaves and taking 60 bus trips',
        'Paasche: this year’s basket costs $80 \\times 1.50 + 60 \\times 2 = 240$ now and $80 \\times 1.20 + 60 \\times 2 = 216$ at base prices: index $111.1$',
        'Laspeyres is higher: it assumes people keep buying as much of what became dear'] },

      { id: 'd-h', type: 'h', text: 'Why a CPI overstates the cost of living' },
      { id: 'd-1', type: 'p', lines: ['A true cost-of-living index asks: how much more money do you need to reach the same utility? (compensating variation, welfare lesson in micro)',
        '<b>Substitution bias</b>: a fixed basket ignores switching to relatively cheaper goods, so it overstates the rise',
        '<b>Quality change</b>: a £1,000 laptop today is far better than one ten years ago; part of a price rise may be a better product',
        '>the ONS uses <b>hedonic</b> adjustment for some goods: estimating the value of each feature (memory, screen size) from prices across models',
        '<b>New goods</b>: streaming services or smartphones enter the basket only after their prices have already fallen sharply',
        '<b>Outlet substitution</b>: shopping at Aldi or Lidl instead of pricier stores is partly missed',
        'The US Boskin Commission (1996) estimated the US CPI overstated inflation by about 1.1 points a year; methods have improved since'] },

      { id: 'e-h', type: 'h', text: 'The UK’s price indices' },
      { id: 'e-1', type: 'p', lines: ['<b>CPI</b>: the Bank of England’s target measure (2% since 2003); international definition; excludes owner-occupiers’ housing costs',
        '<b>CPIH</b>: CPI plus owner-occupiers’ housing costs, measured as the rent they would pay; the ONS’s lead measure',
        '<b>RPI</b>: the older index; includes mortgage interest; uses an averaging formula (Carli) that pushes it up by around 0.7–1 point a year more than CPI',
        '>no longer a national statistic since 2013, but still used for student-loan interest, many rail fares and index-linked gilts; to be brought in line with CPIH from 2030',
        '<b>Core inflation</b>: CPI excluding energy, food, alcohol and tobacco, which are volatile; a guide to underlying pressure',
        '<b>GDP deflator</b> vs CPI: the deflator covers all domestic output (including investment goods and exports) and excludes imports',
        '>in 2022 imported gas pushed up CPI far more than the deflator; for an energy importer the shock showed up as higher consumer prices, not higher domestic output prices'] },

      { id: 'f-h', type: 'h', text: 'Real values' },
      { id: 'f-1', type: 'p', lines: ['A <b>real</b> value strips out price changes: real wage $= \\dfrac{W}{P}$',
        '>real wage growth $\\approx$ nominal wage growth − inflation',
        '>2022: UK regular pay grew about 6% while CPI inflation reached 11%: real pay fell about 4%, one of the sharpest falls on record',
        'The <b>Fisher equation</b>: real interest rate $r \\approx i - \\pi^e$, nominal rate minus expected inflation',
        '>exactly: $1 + r = \\dfrac{1 + i}{1 + \\pi^e}$',
        '>Bank Rate was 5.25% from August 2023 to August 2024; with inflation expected around 3%, the real rate was roughly 2%, the tightest in over a decade',
        'Index-linking: the state pension rises each April by the highest of earnings growth, CPI inflation, or 2.5% (the "triple lock")',
        '<b>Fiscal drag</b>: income tax thresholds frozen in cash terms from 2021 while wages rose with inflation, pulling millions more people into higher tax bands without any rate change'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Inflation: % change in a price index; CPI built from a weighted basket',
        'Laspeyres (base weights) vs Paasche (current weights); Laspeyres ≥ Paasche under substitution',
        'Biases: substitution, quality, new goods, outlet',
        'CPI (target), CPIH (with housing), RPI (legacy, higher); deflator excludes imports',
        'Real = nominal deflated by prices; $r \\approx i - \\pi^e$'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Show both baskets’ costs and the index formula; state which quantities you used',
        'For real growth, use $(1 + g)/(1 + \\pi) - 1$ when rates are large, not just subtraction'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A basket contains 20 cinema tickets and 10 haircuts. In the base year tickets cost £8 and haircuts £15; this year they cost £10 and £18. Calculate the Laspeyres price index and the inflation rate.', scheme: 'M1 base cost 160 + 150 = 310. M1 current cost of base basket 200 + 180 = 380. A1 index 380/310 × 100 ≈ 122.6. A1 inflation ≈ 22.6%.' },
      { id: 'q2', marks: 6, tex: 'Average weekly pay rose from £600 to £636 over a year in which CPI rose from 120 to 130.8. (a) Find nominal and real pay growth, exactly and using the approximation. (b) Explain why the approximation is less accurate here than in normal years.', scheme: 'A1 nominal growth 6%. A1 inflation 9%. M1 real growth = 1.06/1.09 − 1. A1 ≈ −2.75%. B1 approximation 6 − 9 = −3%. B1 the error term (g × π) grows with the size of the rates; at 2% inflation the difference is negligible.' },
      { id: 'q3', marks: 8, tex: 'In the bread and bus example, base-year quantities are 100 loaves and 50 fares at £1.20 and £2.00; this year prices are £1.50 and £2.00 and quantities are 80 loaves and 60 fares. Compute the Laspeyres and Paasche indices, explain the difference, and say which, if either, measures the true change in the cost of living.', scheme: 'M1 Laspeyres 250/220. A1 113.6. M1 Paasche 240/216. A1 111.1. B1 households substituted towards bus fares, whose relative price fell. B1 Laspeyres fixes the old basket so overstates; Paasche uses the new basket so understates the base-year household’s loss. B1 the true cost-of-living index (compensation needed for base utility) lies between them. B1 a Fisher index (geometric mean ≈ 112.4) approximates it.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the CPI as a measure of the cost of living for UK households.', scheme: 'Up to 10, levels. Knowledge (up to 3): basket, weights, Laspeyres-type; CPI vs CPIH vs RPI. Analysis (up to 4): biases (substitution, quality, new goods, outlet) overstate inflation; but excludes owner-occupier housing costs and mortgage interest, which matter to many households; average basket differs from individuals’ (poorer households spend more on food and energy, so faced higher inflation in 2022; ONS household cost indices now published); renters vs owners; quality adjustment is subjective. Evaluation (up to 3): good for a monetary target because it is timely, not revised and internationally comparable; weaker as a measure for any particular household; use alongside CPIH and household cost indices; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
