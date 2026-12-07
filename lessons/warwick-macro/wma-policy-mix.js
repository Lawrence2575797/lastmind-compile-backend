/* Lesson: Fiscal and monetary policy in IS-LM (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-policy-mix',
    subject: 'warwick-macro',
    title: 'Fiscal and monetary policy in IS–LM',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['IS: $Y = 1300 - 5000i$ (from $c_1 = 0.6$, $b_1 = 0.1$, $b_2 = 1500$; multiplier $\\dfrac{1}{0.3}$); LM set by the central bank at $i$ (IS–LM lesson)',
        'Crowding out with a fixed money stock'] },

      { id: 'b-h', type: 'h', text: 'Two levers, one economy' },
      { id: 'b-1', type: 'p', lines: ['<b>Fiscal policy</b>: government spending and taxes, decided by the Treasury and Parliament (Budgets, spending reviews)',
        '<b>Monetary policy</b>: the interest rate (and the Bank’s balance sheet), decided by the independent Bank of England',
        'They act on output through different channels and change its <b>composition</b> differently',
        'The <b>policy mix</b>: the combination chosen; often the two authorities react to each other'] },

      { id: 'c-h', type: 'h', text: 'Effects of each policy' },
      { id: 'c-1', type: 'p', lines: ['Direction of change in each variable (traditional LM, fixed money stock)'] },
      { id: 'c-eq', type: 'eq', tex: '\\begin{array}{l|cccc} & Y & i & C & I \\\\ \\hline G\\uparrow \\text{ or } T\\downarrow & + & + & + & ? \\\\ M\\uparrow \\ (\\text{or } i\\downarrow) & + & - & + & + \\end{array}' },
      { id: 'c-2', type: 'p', lines: ['Fiscal expansion: $I = b_0 + b_1 Y - b_2 i$ rises with $Y$ but falls with $i$; the net effect is ambiguous',
        'Monetary expansion: both terms raise investment',
        'So a government wanting to raise investment and long-run growth prefers expansion led by monetary policy (low rates), combined with tighter fiscal policy if it wants to cut the deficit'] },

      { id: 'd-h', type: 'h', text: 'Accommodation: monetary policy that holds rates' },
      { id: 'd-1', type: 'p', lines: ['$G$ rises by 45. If the Bank holds $i$ at 2%, it must supply more money as income rises: output rises by the full $\\dfrac{45}{0.3} = 150$ to 1350',
        'If instead the Bank thinks output was already at capacity, it raises rates to <b>offset</b> the stimulus',
        '>to keep $Y$ at 1200 with the new IS $Y = 1450 - 5000i$: $i = 5\\%$',
        '>then investment falls by $1500 \\times 0.03 = 45$: public spending replaces private investment one for one',
        'So the fiscal multiplier is not a fixed number: it depends on the central bank’s reaction. Since 1997 the Bank of England has reacted to any fiscal stimulus that threatens its inflation target'] },

      { id: 'e-h', type: 'h', text: 'Fiscal consolidation with monetary support' },
      { id: 'e-1', type: 'p', lines: ['To cut a deficit without a recession, combine a fiscal tightening with a rate cut',
        'Cut $G$ by 15: IS becomes $Y = 1250 - 5000i$; to keep $Y = 1200$, the Bank cuts $i$ to 1%',
        '>investment rises by 15: the deficit falls and the economy rebalances towards investment',
        'Cut $G$ by 45: IS becomes $Y = 1150 - 5000i$; keeping $Y = 1200$ needs $i = -1\\%$',
        '>impossible if rates cannot go much below zero: the <b>zero lower bound</b>',
        '>the consolidation then lowers output'] },
      { id: 'e-fig', type: 'fig', plot: { w: 460, h: 330, x: [1000, 1400], y: [-2, 4], stepX: 100, stepY: 1, xLabel: 'Y', yLabel: 'i (%)', polylines: [{ pts: [[1100, 4], [1400, -2]], color: 'navy' }, { pts: [[1050, 4], [1350, -2]], color: 'green', dash: true }, { pts: [[1000, 3], [1250, -2]], color: 'red', dash: true }, { pts: [[1000, 0], [1400, 0]], color: 'muted' }, { pts: [[1200, -2], [1200, 4]], color: 'muted', dash: true }], dots: [{ at: [1200, 2], color: 'navy', label: 'A', pos: 'ne' }, { at: [1200, 1], color: 'green', label: 'B', pos: 'ne' }, { at: [1200, -1], color: 'red', label: 'C', pos: 'ne' }, { at: [1150, 0], color: 'red', label: 'D', pos: 'sw' }], labels: [{ at: [1390, 0], text: 'zero lower bound', color: 'muted', pos: 'n', dx: -30 }, { at: [1120, 3.6], text: 'IS', color: 'navy', pos: 'e' }, { at: [1070, 3.6], text: 'G − 15', color: 'green', pos: 'w' }, { at: [1010, 2.8], text: 'G − 45', color: 'red', pos: 'e' }] }, alt: 'Three IS curves: original Y = 1300 − 5000i through (1200, 2%); after cutting G by 15, Y = 1250 − 5000i needs i = 1% to keep Y at 1200; after cutting G by 45, Y = 1150 − 5000i needs i = −1%, below the zero lower bound, so with i at 0 output falls to 1150.' },
      { id: 'e-2', type: 'p', lines: ['A: start, $i = 2\\%$',
        'B: after cutting $G$ by 15, $i = 1\\%$ keeps $Y = 1200$',
        'C: after cutting $G$ by 45, $i = -1\\%$ would be needed',
        'D: with $i$ stuck at 0, output falls to 1150'] },

      { id: 'f-h', type: 'h', text: 'The policy mix in UK history' },
      { id: 'f-1', type: 'p', lines: ['<b>2008–09</b>: both expansionary: Bank Rate cut to 0.5%, quantitative easing from March 2009; VAT cut and a rising deficit',
        '<b>2010–2015</b>: fiscal consolidation (austerity) with very loose monetary policy: Bank Rate held at 0.5%, QE rising to £375bn by 2012',
        '>the debate: with rates at the floor, could monetary policy offset the fiscal tightening? Critics argued not, and that austerity slowed the recovery; the OBR estimated it reduced growth by over 1 percentage point in total in 2010–12',
        '<b>2020–21</b>: both maximally expansionary: Bank Rate 0.1%, QE to £895bn; furlough and business support; the deficit reached about 15% of GDP',
        '<b>2022–23</b>: tension: the Bank raised rates rapidly to fight inflation while the government subsidised energy bills (Energy Price Guarantee); the September 2022 mini-budget’s unfunded tax cuts clashed with tightening monetary policy and markets pushed gilt yields up (bonds lesson)',
        '<b>Germany 1990</b>: reunification spending (fiscal expansion) met by high Bundesbank rates (monetary contraction): high interest rates spread through Europe’s fixed exchange rates and contributed to the UK leaving the ERM in 1992 (regimes lesson)'] },

      { id: 'g-h', type: 'h', text: 'Practical limits' },
      { id: 'g-1', type: 'p', lines: ['<b>Lags</b>: fiscal measures take time to legislate and implement; monetary policy acts with 18–24 month lags',
        '<b>Automatic stabilisers</b>: tax revenue falls and benefit spending rises in a downturn without any decision, cushioning demand',
        '<b>Uncertainty</b> about multipliers and about how far output is below capacity',
        '<b>Debt</b>: fiscal expansion raises debt; whether that matters depends on interest rates vs growth (fiscal lesson)',
        '<b>Coordination</b>: independent central banks were created partly so politicians could not use monetary policy for short-term gain; this makes deliberate coordination rarer, except in crises'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Fiscal expansion raises $Y$ and $i$; investment may fall (crowding out)',
        'Monetary expansion lowers $i$ and raises $Y$ and investment',
        'Multiplier depends on the central bank’s response: accommodate (full effect) or offset (none)',
        'Consolidation + monetary easing can keep output stable, unless rates hit the zero lower bound',
        'UK mixes: 2008–09 both loose; 2010–15 tight fiscal, loose money; 2020 both loose; 2022 tension'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Shift IS for fiscal, LM for monetary; state what happens to $Y$, $i$, $C$ and $I$',
        'For a mix, find the interest rate needed to hold $Y$ constant'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Using IS–LM, explain the effects of a tax cut on output, the interest rate, consumption and investment when the money stock is fixed.', scheme: 'B1 IS shifts right (higher disposable income raises C). B1 Y rises; money demand rises so i rises. B1 C rises (higher disposable income and Y). B1 investment ambiguous: up via Y, down via i; crowding out.' },
      { id: 'q2', marks: 6, tex: 'The IS curve is $Y = 1300 - 5000i$ (multiplier $\\tfrac{1}{0.3}$) and the central bank sets $i = 2\\%$. The government raises $G$ by 30. Find the new output if (a) the central bank keeps $i$ at 2%, (b) it adjusts $i$ to keep output unchanged. In (b) find the change in investment, using $b_2 = 1500$.', scheme: 'M1 IS shifts right by 30/0.3 = 100: Y = 1400 − 5000i. A1 (a) Y = 1300. M1 (b) 1200 = 1400 − 5000i. A1 i = 4%. M1 investment change −1500 × 0.02. A1 −30: exactly offsets the rise in G.' },
      { id: 'q3', marks: 8, tex: 'With the IS curve in question 2 and $i = 2\\%$, the government wants to cut $G$ by 60 while keeping output at 1200. (a) Find the interest rate required. (b) If the lowest feasible rate is 0%, find the resulting output. (c) Calculate the size of cut that monetary policy can fully offset. (d) Explain the implications for fiscal policy at the zero lower bound.', scheme: 'M1 IS shifts left by 60/0.3 = 200: Y = 1100 − 5000i. A1 (a) 1200 = 1100 − 5000i, i = −2%. A1 (b) at i = 0: Y = 1100. M1 (c) need IS shift ≤ 100 (rate can fall 2 points: 5000 × 0.02 = 100). A1 cut of 30. B1 (d) beyond that, consolidation lowers output one for one with its multiplier. B1 at the ZLB fiscal multipliers are large, so austerity is costly and stimulus powerful; consider timing consolidation for when rates can be cut.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the UK’s policy mix of fiscal consolidation and loose monetary policy in 2010–2015.', scheme: 'Up to 10, levels. Knowledge (up to 3): deficit around 10% of GDP in 2009–10; spending cuts and VAT rise to 20%; Bank Rate 0.5%; QE to £375bn. Analysis (up to 4): consolidation shifted IS left; monetary policy at the ZLB could not fully offset; QE and the Funding for Lending scheme partly did; recovery was slow (2010–12 stagnation), OBR estimated growth reduced by over 1 point; but argued that credibility kept gilt yields low and avoided a debt crisis (contrast eurozone periphery); later growth picked up from 2013; composition: public investment cuts may have hurt long-run growth. Evaluation (up to 3): timing (consolidating at the ZLB) was costly; credibility benefits uncertain since the UK borrows in its own currency; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
