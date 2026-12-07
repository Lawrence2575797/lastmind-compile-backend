/* Lesson: Exchange rates and interest parity (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-exchange-rates',
    subject: 'warwick-macro',
    title: 'Exchange rates and interest parity',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Nominal and real exchange rates, $\\varepsilon = EP/P^*$, with $E$ in dollars per pound (open economy lesson)',
        'Bond returns and yields (bonds lesson); inflation rates (prices lesson)'] },

      { id: 'b-h', type: 'h', text: 'What sets an exchange rate?' },
      { id: 'b-1', type: 'p', lines: ['Under a floating regime, $E$ is set every second by trading: about 7.5 trillion dollars of currency changes hands each day worldwide, mostly for buying and selling <b>assets</b>, not goods',
        'So two kinds of theory',
        '>goods prices: <b>purchasing power parity</b>, a long-run anchor',
        '>asset returns: <b>interest parity</b>, driving short-run moves'] },

      { id: 'c-h', type: 'h', text: 'Purchasing power parity' },
      { id: 'c-1', type: 'p', lines: ['<b>Law of one price</b>: if a good can be traded freely, it should cost the same everywhere when converted at the exchange rate',
        '<b>Absolute PPP</b>: the same for whole baskets: $E = \\dfrac{P^*}{P}$, so the real exchange rate $\\varepsilon = 1$',
        '>The Economist’s <b>Big Mac index</b>: if a Big Mac costs £4.50 in London and 5.70 dollars in New York, the PPP rate is $5.70 / 4.50 \\approx 1.27$ dollars per pound; if the market rate is 1.25, the pound looks about 1.5% undervalued',
        '<b>Relative PPP</b>: exchange rates move to offset inflation differences: $\\dfrac{\\Delta E}{E} \\approx \\pi^* - \\pi$',
        '>high-inflation countries see steady depreciation: Turkey’s inflation above 50% in 2022–24 came with the lira losing over half its value against the dollar',
        'Why PPP fails in the short run',
        '>many goods and most services are not traded (haircuts, rent)',
        '>transport costs, tariffs, local taxes',
        '>prices are sticky while exchange rates move daily',
        'Deviations from PPP decay slowly: half-lives of 3–5 years in many studies (Rogoff, 1996)'] },

      { id: 'd-h', type: 'h', text: 'Uncovered interest parity' },
      { id: 'd-1', type: 'p', lines: ['An investor with £1 can',
        '>buy a UK one-year bond: get $1 + i$ pounds next year',
        '>or convert to dollars at $E$, buy a US bond paying $i^*$, convert back at next year’s rate $E^e_{t+1}$: get $\\dfrac{E(1 + i^*)}{E^e_{t+1}}$ pounds',
        'If investors care only about expected return, both must be equal: <b>uncovered interest parity</b> (UIP)'] },
      { id: 'd-eq', type: 'eq', tex: '1 + i = (1 + i^*)\\,\\frac{E_t}{E^e_{t+1}} \\quad\\Longrightarrow\\quad i \\approx i^* - \\frac{E^e_{t+1} - E_t}{E_t}' },
      { id: 'd-2', type: 'p', lines: ['A higher UK interest rate must be matched by an expected <b>depreciation</b> of the pound, so that the overall return is the same',
        'Rearranged: $E_t = E^e_{t+1}\\,\\dfrac{1 + i}{1 + i^*}$: today’s rate depends on the interest differential and on what people expect the rate to be'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'A rate rise strengthens the pound', lines: ['$i^* = 3\\%$, investors expect $E^e = 1.25$ next year',
        'If $i = 3\\%$: $E = 1.25$',
        'If the Bank raises $i$ to 5%: $E = 1.25 \\times \\dfrac{1.05}{1.03} \\approx 1.274$: the pound jumps about 2% today',
        '>it is now expected to fall back by about 2% over the year, which exactly offsets the extra interest',
        'And if markets come to expect a weaker pound in future ($E^e$ falls), the pound falls today, with no change in interest rates: expectations drive exchange rates'] },
      { id: 'd-fig', type: 'fig', plot: { w: 420, h: 300, x: [0, 0.08], y: [1.18, 1.32], stepX: 0.01, stepY: 0.02, xLabel: 'UK interest rate i', yLabel: 'E (dollars per £)', curves: [{ fn: function (i) { return 1.25 * (1 + i) / 1.03; }, color: 'navy' }, { fn: function (i) { return 1.22 * (1 + i) / 1.03; }, color: 'red', dash: true }], dots: [{ at: [0.03, 1.25], color: 'navy', label: '3%: 1.25', pos: 'nw' }, { at: [0.05, 1.2743], color: 'navy', label: '5%: 1.274', pos: 'nw' }], labels: [{ at: [0.075, 1.295], text: 'Eᵉ = 1.25', color: 'navy', pos: 'w' }, { at: [0.075, 1.24], text: 'Eᵉ = 1.22', color: 'red', pos: 's' }] }, alt: 'Interest parity: with the foreign rate at 3% and the expected future rate at 1.25 dollars per pound, today’s exchange rate rises with the UK interest rate, from 1.25 at 3% to about 1.274 at 5%. A fall in the expected future rate to 1.22 shifts the whole line down.' },

      { id: 'e-h', type: 'h', text: 'Does UIP hold?' },
      { id: 'e-1', type: 'p', lines: ['<b>Covered</b> interest parity (using forward contracts that lock in the future rate) holds very closely: it is an arbitrage',
        '<b>Uncovered</b> parity often fails in the short run: high-interest currencies tend to <b>appreciate</b> on average, not depreciate as UIP predicts (the "forward premium puzzle")',
        '>which makes the <b>carry trade</b> profitable on average: borrow in a low-rate currency (yen, Swiss franc), invest in a high-rate one',
        '>but it carries crash risk: in 2008 and August 2024, carry positions unwound and the yen jumped sharply',
        'Risk premiums matter: investors demand extra return for holding a currency they see as risky'] },

      { id: 'f-h', type: 'h', text: 'Sterling in practice' },
      { id: 'f-1', type: 'p', lines: ['June 2016: after the referendum result the pound fell about 8% against the dollar in a day, and about 15% over the following months: markets lowered their expected future value of UK assets and growth',
        'September 2022: after the mini-budget the pound hit a record low of about 1.03 dollars, even though markets expected sharp rate rises: a fall in confidence (risk premium) outweighed the interest differential',
        'Long-run: sterling was about 4.86 dollars under the gold standard, 2.80 after the 1949 devaluation, 2.40 after 1967, and has floated since 1972, mostly between 1.20 and 2.00 in recent decades'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['PPP: law of one price for baskets; relative PPP: depreciation ≈ inflation differential; a slow long-run anchor',
        'UIP: $1 + i = (1 + i^*)E_t/E^e_{t+1}$; higher $i$ → appreciation now, expected depreciation after',
        'Expectations of the future exchange rate move today’s rate',
        'Covered parity holds; uncovered fails in the short run (carry trade, risk premiums)'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Always state the convention for $E$; derive UIP from equal returns',
        'Use UIP to explain immediate exchange-rate jumps after rate surprises or news'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A basket costs £400 in the UK and 520 dollars in the US. Find the PPP exchange rate. If UK inflation is 6% and US inflation 2% over the next year, what does relative PPP predict for the exchange rate?', scheme: 'M1 PPP E = 520/400. A1 1.30 dollars per pound. M1 depreciation ≈ 6% − 2% = 4%. A1 E ≈ 1.30 × 0.96 ≈ 1.248 (exact 1.30 × 1.02/1.06 ≈ 1.251).' },
      { id: 'q2', marks: 6, tex: 'The UK one-year rate is 4%, the US rate 5%, and the pound is expected to be worth 1.26 dollars next year. Using UIP, find today’s exchange rate. Then find it if the Bank of England unexpectedly raises its rate to 5%.', scheme: 'M1 E = Eᵉ(1 + i)/(1 + i*). A1 1.26 × 1.04/1.05 ≈ 1.248. B1 pound expected to appreciate ≈ 1% to offset lower UK rate. M1 with i = 5%: E = 1.26 × 1.05/1.05. A1 1.26. B1 pound jumps ≈ 1% immediately on the surprise.' },
      { id: 'q3', marks: 8, tex: 'Explain, using UIP, why the pound might fall sharply on news that lowers expected future growth, even with no change in interest rates. Apply this to June 2016 and contrast with September 2022, when rates were expected to rise but the pound still fell.', scheme: 'B1 E_t = Eᵉ(1 + i)/(1 + i*): today’s rate proportional to expected future rate. B1 news lowering expected future value (weaker growth, lower future rates) lowers Eᵉ, so E falls today. B1 2016: referendum result lowered expected growth/investment and future rates; pound fell ≈ 8% in a day. B1 expectations of looser policy (BoE cut in August 2016) added to it. B1 2022: higher expected UK rates should raise E. B1 but a rise in perceived risk adds a premium to required return on sterling assets. B1 modified UIP with risk premium: 1 + i = (1 + i* + x)E/Eᵉ; higher x lowers E. B1 confidence outweighed the interest differential.' },
      { id: 'q4', marks: 10, tex: 'Evaluate purchasing power parity as an explanation of exchange rate movements.', scheme: 'Up to 10, levels. Knowledge (up to 3): law of one price; absolute and relative PPP; Big Mac index. Analysis (up to 4): strong for high-inflation countries and long horizons (Turkey, Argentina); fails in the short run because of non-traded goods, transport costs, sticky prices; daily FX turnover dominated by asset flows; large persistent deviations (half-lives 3–5 years); Balassa–Samuelson: richer countries have higher non-traded prices, so systematic deviations. Evaluation (up to 3): a long-run anchor, weak short-run predictor; asset-market theories (UIP, risk premiums, expectations) needed alongside; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
