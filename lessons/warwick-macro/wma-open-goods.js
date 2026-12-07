/* Lesson: Openness, trade and the balance of payments (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-open-goods',
    subject: 'warwick-macro',
    title: 'Openness, trade and the balance of payments',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['$Y = C + I + G + X - M$ and the goods-market multiplier (GDP and goods market lessons)',
        'Saving equals investment in a closed economy (goods market lesson)',
        'Price indices (prices lesson)'] },

      { id: 'b-h', type: 'h', text: 'How open is the UK?' },
      { id: 'b-1', type: 'p', lines: ['Openness works through three markets',
        '><b>goods</b>: UK exports and imports are each about 30–35% of GDP; the EU is the largest partner, then the US',
        '><b>financial assets</b>: UK residents own trillions of pounds of foreign assets and foreigners own similar amounts of UK assets; London is the world’s largest foreign-exchange market',
        '><b>factors</b>: migration of workers, multinational firms moving production',
        'The UK is a big <b>services</b> exporter (finance, law, education, consulting): services are now around half of UK exports, while the UK runs a large deficit in goods'] },

      { id: 'c-h', type: 'h', text: 'The real exchange rate' },
      { id: 'c-1', type: 'p', lines: ['Nominal exchange rate $E$: here, the number of US dollars one pound buys (e.g. $E = 1.25$)',
        '>a rise in $E$ is an <b>appreciation</b> of the pound; a fall a <b>depreciation</b>',
        'What matters for trade is the <b>real exchange rate</b>: the price of UK goods in terms of foreign goods',
        '>$\\varepsilon = \\dfrac{E P}{P^*}$, where $P$ is the UK price level and $P^*$ the US one',
        'Example: a UK-made car costs £30,000; at $E = 1.25$ it costs 37,500 dollars in the US; a similar US car costs 35,000 dollars: $\\varepsilon = \\dfrac{37{,}500}{35{,}000} \\approx 1.07$, so UK cars are 7% dearer',
        'A <b>real</b> appreciation (rise in $\\varepsilon$) makes UK goods less competitive; it can come from a nominal appreciation or from UK prices rising faster than foreign prices'] },

      { id: 'd-h', type: 'h', text: 'The balance of payments' },
      { id: 'd-1', type: 'p', lines: ['<b>Current account</b> = trade balance (goods and services) + primary income (investment income, wages from abroad) + secondary income (transfers, aid)',
        '<b>Financial account</b>: net purchases of foreign assets by residents minus purchases of domestic assets by foreigners',
        'They mirror each other: a current account deficit is financed by net borrowing from, or asset sales to, the rest of the world',
        'UK: a current account deficit in almost every year since 1984, typically 2–5% of GDP, financed by foreign investment into UK assets (property, companies, gilts)'] },
      { id: 'd-2', type: 'p', lines: ['From $Y = C + I + G + NX$ and private saving $S = Y - T - C$:',
        '>$NX = S + (T - G) - I$: net exports equal national saving minus investment',
        '>a country that saves less than it invests must borrow from abroad and run a current account deficit',
        '>Germany saves much more than it invests: surpluses of 6–8% of GDP in the late 2010s; the UK the opposite'] },

      { id: 'e-h', type: 'h', text: 'The goods market in an open economy' },
      { id: 'e-1', type: 'p', lines: ['Demand for UK goods $Z = C + I + G - \\dfrac{IM}{\\varepsilon} + X$',
        '>imports $IM$ rise with UK income ($Y$) and with $\\varepsilon$ (foreign goods cheaper)',
        '>exports $X$ rise with foreign income ($Y^*$) and fall with $\\varepsilon$',
        'With a marginal propensity to import $m$: multiplier $= \\dfrac{1}{1 - c_1 + m}$',
        '>$c_1 = 0.6$, $m = 0.2$: $\\dfrac{1}{0.6} \\approx 1.67$, against $\\dfrac{1}{0.4} = 2.5$ closed: part of every round of spending leaks abroad',
        'A fiscal expansion raises output and <b>worsens</b> the trade balance (more imports); a rise in foreign income raises UK output and <b>improves</b> it',
        '>so countries benefit from each other’s stimulus: a reason for coordinated expansion, as the G20 agreed in April 2009'] },
      { id: 'e-fig', type: 'fig', plot: { w: 440, h: 300, x: [0, 2000], y: [-150, 350], stepX: 500, stepY: 100, xLabel: 'Y', yLabel: 'NX', polylines: [{ pts: [[0, 300], [2000, -100]], color: 'navy' }, { pts: [[0, 0], [2000, 0]], color: 'muted' }], dots: [{ at: [1500, 0], color: 'ink', label: 'trade balance', pos: 'ne' }, { at: [1300, 40], color: 'green', label: 'Y = 1300: surplus 40', pos: 'ne' }, { at: [1800, -60], color: 'red', label: 'Y = 1800: deficit 60', pos: 'sw' }], labels: [{ at: [300, 240], text: 'NX = 300 − 0.2Y', color: 'navy', pos: 'ne' }] }, alt: 'Net exports NX = 300 − 0.2Y fall as domestic income rises because imports rise. Trade is balanced at Y = 1500; at Y = 1300 there is a surplus of 40, at Y = 1800 a deficit of 60.' },

      { id: 'f-h', type: 'h', text: 'Depreciation, Marshall–Lerner and the J-curve' },
      { id: 'f-1', type: 'p', lines: ['A real depreciation makes exports cheaper abroad and imports dearer at home',
        '>quantities: exports rise, imports fall',
        '>but each unit of imports now costs more in pounds',
        'Net exports improve only if quantities respond enough: the <b>Marshall–Lerner condition</b>: the price elasticities of export and import demand (in absolute value) must sum to more than 1',
        'In the short run quantities respond slowly (contracts, habits), so the trade balance first worsens, then improves: the <b>J-curve</b>',
        'UK evidence: sterling fell about 25% in 2007–09 and about 15% after the 2016 referendum, but net exports improved much less than expected; many UK exporters raised prices in sterling instead of cutting foreign prices, and imported inputs got dearer'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Openness in goods, assets and factors',
        'Real exchange rate $\\varepsilon = EP/P^*$; a rise is a real appreciation',
        'Current account + financial account = 0; $NX = S + (T - G) - I$',
        'Open-economy multiplier $1/(1 - c_1 + m)$; expansion worsens the trade balance; spillovers make coordination valuable',
        'Depreciation helps if Marshall–Lerner holds; J-curve'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Define your exchange rate convention clearly (pounds per dollar or dollars per pound)',
        'For multipliers, include the import leakage'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A UK laptop costs £800 and a comparable US laptop 1,100 dollars. If $E = 1.30$ dollars per pound, find the real exchange rate for laptops and say which is cheaper. What value of $E$ would make them equally priced?', scheme: 'M1 UK laptop in dollars = 800 × 1.30 = 1,040. A1 ε = 1,040/1,100 ≈ 0.945. A1 UK laptop about 5.5% cheaper. A1 E = 1,100/800 = 1.375.' },
      { id: 'q2', marks: 6, tex: 'In an open economy, $C = 100 + 0.8Y$ (no taxes), $I = 200$, $G = 300$, $X = 400$, $IM = 0.3Y$ (with $\\varepsilon = 1$). Find equilibrium output, net exports, and the multiplier. Compare the multiplier with a closed economy.', scheme: 'M1 Y = 100 + 0.8Y + 200 + 300 + 400 − 0.3Y. M1 0.5Y = 1000. A1 Y = 2000. A1 NX = 400 − 600 = −200. A1 multiplier 1/0.5 = 2. A1 closed multiplier 1/0.2 = 5: import leakage.' },
      { id: 'q3', marks: 8, tex: 'In question 2, (a) $G$ rises by 50: find the change in output and net exports. (b) Instead foreign income rises and exports increase by 50: find the change in output and net exports. (c) Use your results to explain why countries may wait for others to expand during a global recession.', scheme: 'A1 (a) ΔY = 2 × 50 = 100. A1 ΔNX = −0.3 × 100 = −30. A1 (b) ΔY = 100. M1 ΔNX = 50 − 30. A1 +20. B1 (c) domestic stimulus raises others’ exports and worsens own trade balance and debt. B1 each prefers others to stimulate: free-rider problem (prisoners’ dilemma). B1 coordinated expansion (G20 2009) avoids this.' },
      { id: 'q4', marks: 10, tex: 'Evaluate whether a depreciation of sterling improves the UK trade balance.', scheme: 'Up to 10, levels. Knowledge (up to 3): real exchange rate; Marshall–Lerner; J-curve. Analysis (up to 4): cheaper exports and dearer imports; quantities slow to adjust; UK exporters priced to market (sterling price rises rather than foreign price cuts); imported inputs raise costs; services exports less price-sensitive; global value chains; inflation erodes real depreciation; 2007–09 and 2016 experience modest improvements; capacity constraints. Evaluation (up to 3): improvement likely small and slow; depends on elasticities, pricing behaviour and whether domestic inflation offsets; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
