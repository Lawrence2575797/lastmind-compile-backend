/* Lesson: Deficits, debt and fiscal sustainability (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-fiscal',
    subject: 'warwick-macro',
    title: 'Deficits, debt and fiscal sustainability',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Stocks and flows (GDP lesson): debt is a stock, the deficit a flow',
        'Real vs nominal interest rates (prices lesson); bond yields (bonds lesson)',
        'Multipliers and the policy mix (goods market and policy-mix lessons)'] },

      { id: 'b-h', type: 'h', text: 'Deficit and debt' },
      { id: 'b-1', type: 'p', lines: ['<b>Primary deficit</b>: spending (excluding interest) minus taxes: $G - T$',
        '<b>Total deficit</b> (public sector net borrowing): $G - T + iB$, adding interest on the debt $B$',
        '<b>Debt</b> accumulates deficits: $B_t = B_{t-1} + (G_t - T_t) + i B_{t-1}$',
        'UK numbers: public sector net debt about 95% of GDP (2025); borrowing about 5% of GDP; debt interest over £100bn a year, more than the schools budget',
        '>about a quarter of UK gilts are <b>index-linked</b> to RPI, so the 2022 inflation spike raised interest costs immediately'] },

      { id: 'c-h', type: 'h', text: 'Debt dynamics' },
      { id: 'c-1', type: 'p', lines: ['What matters is debt relative to the economy’s size: $b = B / Y$',
        'Divide the accumulation equation by GDP and use real terms: with real interest rate $r$ and real growth $g$'] },
      { id: 'c-eq', type: 'eq', tex: 'b_t - b_{t-1} \\approx (r - g)\\, b_{t-1} + d_t' },
      { id: 'c-2', type: 'p', lines: ['$d_t$: the primary deficit as a share of GDP',
        'Two forces',
        '>interest makes the debt grow at rate $r$; growth makes GDP grow at rate $g$; if $r > g$, the ratio rises on its own',
        '>primary deficits add to it',
        'The debt ratio is stable when $d = -(r - g)\\,b$: the <b>debt-stabilising primary balance</b>',
        '>$b = 100\\%$, $r - g = 1\\%$: need a primary <b>surplus</b> of 1% of GDP',
        '>$b = 100\\%$, $r - g = -1\\%$: can run a primary deficit of 1% of GDP forever with a stable ratio'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Snowball effect', lines: ['Debt 100% of GDP, $r - g = 2\\%$, primary balance zero',
        'Each year $b_t = 1.02\\,b_{t-1}$: after 10 years $\\approx 122\\%$; after 20 years $\\approx 149\\%$',
        'With $r - g = -2\\%$ instead: after 20 years $\\approx 67\\%$ with no surplus at all',
        'The sign of $r - g$ changes everything: from the 1990s to 2021, UK and US real rates were mostly below growth, which is why high debt seemed affordable; since 2022, higher rates have narrowed or reversed the gap'] },
      { id: 'c-fig', type: 'fig', plot: { w: 440, h: 300, x: [0, 20], y: [40, 160], stepX: 5, stepY: 20, xLabel: 'years', yLabel: 'debt, % of GDP', curves: [{ fn: function (t) { return 100 * Math.pow(1.02, t); }, color: 'red' }, { fn: function (t) { return 100 * Math.pow(0.98, t); }, color: 'green' }, { fn: function () { return 100; }, color: 'muted', dash: true }], labels: [{ at: [19, 146], text: 'r − g = +2%', color: 'red', pos: 'w' }, { at: [19, 58], text: 'r − g = −2%', color: 'green', pos: 'w' }] }, alt: 'With a zero primary balance, debt starting at 100% of GDP rises to about 149% after 20 years if r − g = 2%, and falls to about 67% if r − g = −2%.' },

      { id: 'd-h', type: 'h', text: 'History: how the UK reduced its war debts' },
      { id: 'd-1', type: 'p', lines: ['UK debt reached about 250% of GDP after the Second World War, and fell to around 50% by the mid-1970s',
        '>mostly not by surpluses: steady growth, inflation (raising nominal GDP), and <b>financial repression</b> (rules that kept interest rates below inflation, so $r - g$ was strongly negative)',
        'After the Napoleonic wars debt was about 200% of GDP and took nearly a century to fall, through steady primary surpluses during the gold standard'] },

      { id: 'e-h', type: 'h', text: 'Cycles and structure' },
      { id: 'e-1', type: 'p', lines: ['Deficits rise in recessions automatically: tax revenue falls and benefit spending rises (<b>automatic stabilisers</b>)',
        'The <b>cyclically adjusted</b> (structural) deficit: what the deficit would be with output at potential',
        '>a deficit that persists at full employment is the one that needs fixing',
        'UK borrowing peaked at about 10% of GDP in 2009–10 and about 15% in 2020–21: both largely cyclical and emergency spending'] },

      { id: 'f-h', type: 'h', text: 'Fiscal rules and the OBR' },
      { id: 'f-1', type: 'p', lines: ['Governments are tempted to run deficits (spending now, taxes later): <b>deficit bias</b>',
        'The UK’s Office for Budget Responsibility (created 2010) produces independent forecasts and judges whether the government meets its own rules',
        'Recent rules: the current budget (excluding investment) in balance by the end of the forecast; a debt measure falling as a share of GDP',
        '>rules with five-year horizons can be met on paper by pencilling in future cuts; and they constrain public investment, which may pay for itself',
        'Elsewhere: the euro area’s Stability and Growth Pact (3% deficit, 60% debt limits); Germany’s constitutional "debt brake" (loosened for defence and infrastructure in 2025)'] },

      { id: 'g-h', type: 'h', text: 'When debt becomes dangerous' },
      { id: 'g-1', type: 'p', lines: ['<b>Self-fulfilling crises</b>: if investors fear default, they demand higher yields; higher $r$ worsens $r - g$; debt becomes harder to stabilise; the fear justifies itself',
        '>Greece 2010–12: yields above 30%, debt restructured in 2012 with large losses for private bondholders',
        '>Italy and Spain 2011–12: yields above 6–7% until the ECB’s president Mario Draghi promised to do "whatever it takes" (July 2012), after which yields fell sharply without any purchases at first',
        'Countries borrowing in their own currency with their own central bank (UK, US, Japan) cannot be forced to default, but may face inflation or a currency collapse instead; Japan’s debt is about 240% of GDP with low yields, largely held at home',
        '<b>Ricardian equivalence</b>: if households fully anticipate future taxes, debt-financed tax cuts have no effect on demand (consumption lesson); in practice only partly true'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Total deficit = primary deficit + interest; debt accumulates deficits',
        '$\\Delta b \\approx (r - g)b + d$; stabilising primary balance $-(r - g)b$',
        '$r < g$ makes debt easier to carry; $r > g$ creates a snowball',
        'Cyclically adjusted deficit, automatic stabilisers, fiscal rules and the OBR',
        'Self-fulfilling crises; own-currency borrowers face inflation risk rather than forced default'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Write the debt-dynamics equation and compute the stabilising primary balance',
        'Separate the cyclical from the structural deficit when evaluating fiscal stance'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A government has debt of £2,000bn, spends £1,100bn excluding interest, collects £1,050bn in taxes, and pays 4% interest on its debt. Find the primary deficit, interest payments, the total deficit and next year’s debt.', scheme: 'A1 primary deficit 50. A1 interest 80. A1 total deficit 130. A1 debt 2,130.' },
      { id: 'q2', marks: 6, tex: 'Debt is 90% of GDP. Find the primary balance (% of GDP) that keeps the debt ratio stable when (a) $r = 3\\%$, $g = 1.5\\%$; (b) $r = 1\\%$, $g = 2\\%$. Explain the difference.', scheme: 'M1 d = −(r − g)b. A1 (a) −(0.015)(0.9) = −1.35%: a primary surplus of 1.35% of GDP. A1 (b) +0.9%: can run a primary deficit of 0.9%. B1 when r > g interest grows debt faster than GDP, so surpluses are needed. B1 when r < g growth erodes the ratio. B1 so sustainability depends on interest rates and growth, not only on the level of debt.' },
      { id: 'q3', marks: 8, tex: 'Debt is 100% of GDP, the primary balance is zero, and $r - g = 2\\%$. (a) Find the debt ratio after 5 and 10 years. (b) The government wants to stabilise the ratio immediately: what primary balance is needed? (c) Explain how a fall in market confidence could make the problem self-fulfilling, and one way a central bank can break the cycle.', scheme: 'M1 b_t = 1.02 b_{t−1}. A1 5 years ≈ 110.4%. A1 10 years ≈ 121.9%. A1 (b) primary surplus of 2% of GDP. B1 (c) fear of default raises yields. B1 higher r widens r − g, raising required surplus; austerity may lower g; default becomes more likely. B1 multiple equilibria (good and bad). B1 central bank backstop: Draghi 2012 OMT; or purchases, though risk to independence/inflation.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the case for UK fiscal rules that require debt to fall as a share of GDP.', scheme: 'Up to 10, levels. Knowledge (up to 3): debt dynamics; current UK rules; OBR. Analysis (up to 4): rules counter deficit bias and support credibility (lower risk premiums; 2022 gilt crisis shows markets punish unfunded plans); but r − g matters more than the level; fixed rules can force procyclical tightening in downturns; five-year rolling targets invite gaming (pencilled-in cuts); treating investment like current spending discourages productive public investment; alternatives: golden rule for current budget, debt-interest targets, escape clauses. Evaluation (up to 3): rules useful as commitment devices if well designed (cyclical adjustment, investment protected, independent scrutiny); supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
