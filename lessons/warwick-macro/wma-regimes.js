/* Lesson: Fixed and floating exchange rates, and currency crises (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-regimes',
    subject: 'warwick-macro',
    title: 'Fixed and floating exchange rates, and currency crises',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Uncovered interest parity and expectations (exchange rates lesson)',
        'Mundell–Fleming and the impossible trinity (previous lesson)',
        'Real exchange rate $\\varepsilon = EP/P^*$ (open economy lesson)'] },

      { id: 'b-h', type: 'h', text: 'A short history of regimes' },
      { id: 'b-1', type: 'p', lines: ['<b>Gold standard</b> (about 1870–1914): currencies convertible into gold at fixed prices, so exchange rates were fixed; £1 = 4.86 dollars',
        '>adjustment through gold flows and falling prices in deficit countries; the UK’s return at the pre-war parity in 1925 overvalued sterling and deepened the slump; it left in 1931, and countries that left gold earlier recovered sooner from the Depression (Eichengreen and Sachs, 1985)',
        '<b>Bretton Woods</b> (1944–1971): currencies pegged to the dollar, the dollar to gold at 35 dollars an ounce; capital controls widespread; occasional devaluations (UK 1949 and 1967)',
        '>ended when the US suspended gold convertibility in August 1971',
        '<b>Since 1973</b>: major currencies float; many smaller economies peg; Europe moved through the Exchange Rate Mechanism (1979) to the euro (1999)'] },

      { id: 'c-h', type: 'h', text: 'Adjusting with a fixed rate' },
      { id: 'c-1', type: 'p', lines: ['With $E$ fixed, the real exchange rate can change only through prices: $\\varepsilon = \\bar E P / P^*$',
        'A country that has become uncompetitive must lower $P$ relative to $P^*$: an <b>internal devaluation</b>, normally via high unemployment holding down wages',
        '>Latvia 2009–10: kept its euro peg, cut public sector wages by about 25%; GDP fell about 20% before recovering',
        '>Greece 2010–15 inside the euro: prolonged depression, unemployment above 25%',
        'Under floating, a nominal depreciation does the same job overnight: why many economists see floating as a shock absorber'] },

      { id: 'd-h', type: 'h', text: 'Defending a peg: Black Wednesday' },
      { id: 'd-1', type: 'p', lines: ['By UIP, if markets expect a devaluation, $i = i^* + \\text{expected depreciation}$',
        '>expected 10% devaluation within a month: the monthly return on pounds must be 10% higher, about 120% a year, to stop investors selling',
        'The UK joined the ERM in October 1990 at 2.95 Deutsche Marks per pound',
        '>German interest rates were high after reunification (policy-mix lesson), forcing high UK rates during a UK recession',
        '>markets doubted the government would keep rates high with unemployment near 10%',
        '16 September 1992: heavy selling of sterling; the Bank spent billions of reserves and announced rises from 10% to 12%, then 15%; by evening the UK left the ERM and the pound fell about 15% against the mark',
        '>George Soros’s fund reportedly made about a billion dollars betting against sterling',
        'Sweden the same week raised its overnight rate to 500% to defend the krona; it gave up two months later',
        'Aftermath: interest rates fell, the economy recovered, and in 1992 the UK adopted inflation targeting'] },

      { id: 'e-h', type: 'h', text: 'Why crises happen' },
      { id: 'e-1', type: 'p', lines: ['<b>First generation</b> (Krugman, 1979): a government running deficits financed by money creation cannot keep a peg; reserves run down and speculators attack before they run out; Latin America in the 1970s–80s',
        '<b>Second generation</b> (Obstfeld, 1994): the peg is sustainable only while defending it is worth the cost; if markets expect devaluation, high rates make defence costly, so the government gives up: <b>self-fulfilling</b>; the 1992 ERM crisis',
        '<b>Third generation</b>: banks and firms borrowed in dollars; a devaluation multiplies their debts in local currency, causing bankruptcies and banking crises; Asia 1997–98 (Thailand, Indonesia, South Korea)'] },

      { id: 'f-h', type: 'h', text: 'Common currencies' },
      { id: 'f-1', type: 'p', lines: ['A currency union is the most extreme peg: no exchange rate to abandon',
        '<b>Optimal currency area</b> criteria (Mundell, 1961)',
        '>shocks that hit members alike (so one interest rate suits all)',
        '>labour mobility between regions',
        '>fiscal transfers that move money to regions in trouble (as the US federal budget does)',
        'The euro area meets these less well than the US: Spain and Ireland needed high rates in the 2000s booms and low rates later; Greece needed a devaluation it could not have',
        'Benefits: no exchange costs, price transparency, more trade, a large single market; the euro area has 20 members as of 2025'] },

      { id: 'g-h', type: 'h', text: 'Choosing a regime' },
      { id: 'g-1', type: 'p', lines: ['Float: independent policy, exchange rate absorbs shocks; but volatility and possible overshooting',
        'Fix: credibility (import a low-inflation central bank), stable trade prices; but no own monetary policy and risk of crises',
        'Many countries choose in between: managed floats, crawling pegs, bands',
        'Switzerland capped the franc at 1.20 per euro in 2011 to stop deflationary appreciation; when it abandoned the cap without warning in January 2015, the franc rose by about 20% within minutes'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Gold standard, Bretton Woods, floating since 1973',
        'Fixed rates: adjustment via prices (internal devaluation); floating via $E$',
        'Defending a peg needs $i = i^* +$ expected depreciation; Black Wednesday 1992',
        'Crisis models: fiscal, self-fulfilling, balance-sheet',
        'Optimal currency areas: symmetric shocks, labour mobility, fiscal transfers'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Use UIP to show the interest rate needed to defend a peg under an expected devaluation',
        'Link each crisis type to a real episode'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'The foreign interest rate is 4% a year. Markets expect a 5% devaluation of the home currency within three months. Using UIP, find the annual home interest rate needed to defend the peg (use simple, not compound, annualising).', scheme: 'M1 over three months, required return = foreign return + 5%. M1 foreign quarterly return 1%. A1 home quarterly ≈ 6%. A1 annualised ≈ 24%.' },
      { id: 'q2', marks: 6, tex: 'A country with a fixed exchange rate has a real exchange rate 20% too high to balance its trade. Its inflation is 0% and its partners’ inflation is 2% a year. How long would adjustment through prices take? Compare with the effect of a 20% devaluation, assuming prices adjust slowly.', scheme: 'M1 ε falls by roughly the inflation gap each year. A1 2% a year. A1 about 10–11 years (ln 0.8 / ln(1/1.02) ≈ 11.3). B1 or faster only with falling domestic prices/wages (deflation), which needs unemployment. B1 devaluation reduces ε by 20% at once. B1 provided domestic prices do not rise to offset it; much quicker but may raise inflation and debts in foreign currency.' },
      { id: 'q3', marks: 8, tex: 'Using second-generation crisis models, explain how the UK could be forced out of the ERM in 1992 even though its reserves were not exhausted.', scheme: 'B1 government weighs cost of defending (high rates, unemployment) against cost of leaving (credibility). B1 if markets expect devaluation, UIP requires higher rates. B1 higher rates in a recession raise the cost of defence. B1 at some point the government prefers to leave. B1 so expectations of devaluation can be self-fulfilling: multiple equilibria. B1 1992: German rates high after reunification; UK recession and unemployment near 10%. B1 rate rises to 12% and 15% not credible. B1 UK left within a day; pound fell ≈ 15%.' },
      { id: 'q4', marks: 10, tex: 'Evaluate whether the UK would benefit from joining the euro.', scheme: 'Up to 10, levels. Knowledge (up to 3): OCA criteria; impossible trinity; Mundell–Fleming under fixed rates. Analysis (up to 4): benefits: no exchange costs and risk, more trade with the EU, price transparency, lower borrowing costs perhaps; costs: lose Bank of England rate setting and exchange-rate flexibility; UK cycle and housing market sensitive to rates (variable-rate mortgages); asymmetric shocks (finance, energy); weak euro-area fiscal transfers and limited labour mobility; experiences of Spain, Ireland, Greece; 1992 ERM exit and subsequent recovery; UK no longer in the EU, making it moot in practice. Evaluation (up to 3): costs likely outweigh benefits given divergent cycles and lack of fiscal union; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
