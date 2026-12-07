/* Lesson: The open economy IS-LM (Mundell-Fleming) (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-mundell-fleming',
    subject: 'warwick-macro',
    title: 'The open economy IS–LM (Mundell–Fleming)',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['IS–LM with the central bank setting $i$ (IS–LM lesson)',
        'Net exports depend on income and the real exchange rate (open economy lesson)',
        'Uncovered interest parity $E = E^e\\dfrac{1 + i}{1 + i^*}$ (exchange rates lesson)'] },

      { id: 'b-h', type: 'h', text: 'Adding the exchange rate to IS–LM' },
      { id: 'b-1', type: 'p', lines: ['Mundell (1963) and Fleming (1962): short run, prices fixed, so the real exchange rate moves with $E$',
        '<b>Goods market</b>: $Y = C(Y - T) + I(Y, i) + G + NX(Y, Y^*, E)$',
        '<b>Financial markets</b>: the central bank sets $i$; UIP links $i$ to $E$',
        'Now a higher interest rate lowers demand <b>twice</b>',
        '>investment falls (as before)',
        '>the currency appreciates, so net exports fall'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'A worked open economy', lines: ['Take the IS–LM economy ($c_1 = 0.6$, $b_1 = 0.1$, $b_2 = 1500$) and add $NX = 100 - 0.1Y - 800(E - 1.25)$',
        'Goods market: $0.4Y = 490 - 1500i - 800(E - 1.25)$, so $Y = 1225 - 3750i - 2000(E - 1.25)$',
        'UIP with $i^* = 2\\%$ and $E^e = 1.25$ (approximately): $E - 1.25 = 1.25(i - 0.02)$',
        'Substitute: $Y = 1225 - 3750i - 2500(i - 0.02) = 1275 - 6250i$: the open-economy IS is flatter than $-3750$ alone',
        'At $i = 2\\%$: $Y = 1150$, $E = 1.25$'] },

      { id: 'c-h', type: 'h', text: 'Monetary policy under floating rates' },
      { id: 'c-1', type: 'p', lines: ['Cut $i$ from 2% to 1%',
        '>$E$ falls to $1.25 \\times (1 - 0.01) = 1.2375$: a 1% depreciation',
        '>$Y = 1275 - 62.5 = 1212.5$: up 62.5',
        '>of which 37.5 through investment ($3750 \\times 0.01$) and 25 through the exchange rate',
        'Monetary policy is <b>more</b> powerful in an open economy with a floating rate: the exchange-rate channel adds to the interest-rate channel',
        '>the Bank of England’s estimates give the exchange rate a significant share of the transmission of rate changes to UK inflation, through import prices'] },

      { id: 'd-h', type: 'h', text: 'Fiscal policy under floating rates' },
      { id: 'd-1', type: 'p', lines: ['$G$ rises by 20; open multiplier $\\dfrac{1}{0.4} = 2.5$',
        '>if the central bank holds $i$: $E$ unchanged, $Y$ up 50; part of the extra demand leaks into imports',
        '>if the central bank raises $i$ to keep $Y$ unchanged: $\\Delta i = \\dfrac{50}{6250} = 0.8$ points; the pound appreciates by 0.8% (to 1.26); investment and net exports are both crowded out',
        'With an independent central bank targeting inflation, fiscal expansion at full employment tends to strengthen the currency and widen the trade deficit',
        '>US early 1980s: tax cuts and defence spending with tight Federal Reserve policy: high rates, a dollar up over 50%, and a record trade deficit ("twin deficits")'] },

      { id: 'e-h', type: 'h', text: 'Fixed exchange rates' },
      { id: 'e-1', type: 'p', lines: ['If the central bank promises to hold $E = \\bar E$ and markets believe it, $E^e = \\bar E$, so UIP forces $i = i^*$',
        '>the central bank <b>cannot</b> set its own interest rate: if it tried to cut, capital would flow out and the peg would come under attack',
        '>monetary policy is given up to the anchor country',
        'Fiscal policy becomes <b>powerful</b>: the interest rate cannot rise, so no crowding out through $i$ or $E$; $Y$ rises by the full open multiplier',
        'Denmark has pegged to the euro since 1999 (and the Deutsche Mark before); Danmarks Nationalbank moves its rates with the ECB’s',
        'Hong Kong: a currency board at about 7.8 HK dollars per US dollar since 1983; its interest rates follow the Federal Reserve’s'] },

      { id: 'f-h', type: 'h', text: 'The impossible trinity' },
      { id: 'f-1', type: 'p', lines: ['A country cannot have all three',
        '>a fixed exchange rate',
        '>free movement of capital',
        '>an independent monetary policy',
        'It must give up one',
        '>UK, US, euro area as a whole: float, keep capital free and set their own rates',
        '>Denmark, Hong Kong, euro members individually: fix, keep capital free, give up monetary policy',
        '>China for many years: managed exchange rate and own rates, with capital controls'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Open IS: a higher $i$ lowers investment and appreciates the currency, lowering net exports',
        'Floating: monetary policy strengthened by the exchange-rate channel; fiscal expansion leaks into imports and, if rates rise, appreciation',
        'Fixed: $i = i^*$; monetary policy lost; fiscal policy strong',
        'Impossible trinity: fixed rate, free capital, independent policy: pick two'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['State the regime first; then trace $i$, $E$, $NX$, $I$ and $Y$',
        'Under a peg, explain why the central bank must match foreign rates (UIP with $E^e = \\bar E$)'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Explain why a rise in the UK interest rate reduces output by more in an open economy with a floating exchange rate than in a closed economy.', scheme: 'B1 investment falls (closed channel). B1 by UIP the pound appreciates. B1 exports dearer, imports cheaper: net exports fall. B1 two channels reduce demand, multiplied.' },
      { id: 'q2', marks: 6, tex: 'Using the worked economy, $Y = 1275 - 6250i$ with $E = 1.25 + 1.25(i - 0.02)$, find output and the exchange rate when $i = 3\\%$. Split the fall in output from the $i = 2\\%$ position into the investment channel and the exchange-rate channel.', scheme: 'A1 Y = 1275 − 187.5 = 1087.5. A1 E = 1.25 × 1.01 = 1.2625. A1 fall of 62.5 from 1150. M1 investment channel 3750 × 0.01. A1 37.5. A1 exchange-rate channel 2000 × 0.0125 = 25.' },
      { id: 'q3', marks: 8, tex: 'In the worked economy, the government raises $G$ by 40. Find the change in output (a) under a floating rate with the central bank holding $i$, (b) under a floating rate with the central bank keeping output unchanged, giving the new $i$ and $E$, and (c) under a credible fixed exchange rate. Comment.', scheme: 'M1 open multiplier 2.5. A1 (a) ΔY = 100; E unchanged. M1 (b) shift in IS of 100 offset: 6250Δi = 100. A1 Δi = 1.6 points, i = 3.6%. A1 E = 1.25 × 1.016 = 1.27: 1.6% appreciation; I and NX crowded out. A1 (c) i fixed at i*, E fixed: ΔY = 100. B1 fiscal policy most powerful under a peg or when the central bank accommodates; offset by an inflation-targeting bank at full employment.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the costs and benefits for a small open economy of giving up independent monetary policy to peg its currency to a larger neighbour.', scheme: 'Up to 10, levels. Knowledge (up to 3): impossible trinity; UIP forces i = i*. Analysis (up to 4): benefits: lower exchange-rate uncertainty for trade and investment, imported credibility (low inflation of anchor), lower transaction costs; costs: cannot respond to asymmetric shocks with rates or exchange rate; adjustment must come through wages and prices (internal devaluation) or fiscal policy; risk of speculative attack if peg not credible; examples: Denmark (success, similar cycle to euro area), Hong Kong, Latvia’s painful internal devaluation 2009, UK in ERM 1992. Evaluation (up to 3): depends on how synchronised shocks are, labour mobility, fiscal space and credibility; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
