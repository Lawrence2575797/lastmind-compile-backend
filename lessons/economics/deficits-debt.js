/* Lesson: Budget deficits and the national debt (AQA A-level Economics 7136, 3.2.5.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // debt ratio d(t+1) = d(t)(1 + r)/(1 + g) + primary deficit; x = 1 + 0.4 * year; y = 1 + 0.07 * (d - 60)
  function path(r, g, pd) { var d = 100, o = [[1, 1 + 0.07 * 40]]; for (var t = 1; t <= 20; t++) { d = d * (1 + r) / (1 + g) + pd; o.push([1 + 0.4 * t, 1 + 0.07 * (d - 60)]); } return o; }
  var pA = path(0.04, 0.03, 1), pB = path(0.03, 0.04, 1), pC = path(0.03, 0.04, 0);
  function tick(d) { var y = 1 + 0.07 * (d - 60); return [{ t: 'seg', a: [0.9, y], b: [1, y], color: K, w: 1 }, tx([0.9, y], String(d), K, 'w', true)]; }
  var debtFig = fig([axes('Debt (% of GDP)', 'Years 0 to 20'),
    tick(80), tick(100), tick(120), tick(140),
    
    { t: 'poly', pts: pA, open: true, color: R, w: 2.4 }, tx(pA[20], 'r > g, primary deficit 1%', R, 'nw', true),
    { t: 'poly', pts: pB, open: true, color: B, w: 2.4 }, tx(pB[20], 'r < g, primary deficit 1%', B, 'nw', true),
    { t: 'poly', pts: pC, open: true, color: G, w: 2.4 }, tx(pC[20], 'r < g, primary balance', G, 'sw', true)]);

  var LESSON = {
    id: 'deficits-debt',
    subject: 'economics',
    title: 'Budget deficits and the national debt',
    spec: ['3.2.5.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Fiscal policy: spending, taxation and automatic stabilisers',
        'Output gaps: actual minus potential output',
        'Bond prices and yields; flows vs stocks'] },

      { id: 'b-h', type: 'h', text: 'Deficits, surpluses and debt' },
      { id: 'b-1', type: 'p', lines: ['<b>Budget deficit</b>: in a year, government spending (including transfers and debt interest) exceeds tax and other receipts',
        '>the UK measure is <b>public sector net borrowing (PSNB)</b>',
        '<b>Budget surplus</b>: receipts exceed spending (the UK last ran one in 2000–2001)',
        '<b>Balanced budget</b>: receipts equal spending',
        '<b>National debt</b>: the total stock of outstanding government borrowing, built up from all past deficits minus surpluses',
        '>the deficit is a <b>flow</b>; the debt is a <b>stock</b>: a deficit adds to the debt',
        '>a falling deficit still means rising debt, as long as there is a deficit',
        'Both are usually given as a <b>percentage of GDP</b>, because the ability to pay depends on the size of the economy',
        '>UK debt was around 35–40% of GDP before 2008, rose after the financial crisis and again with Covid, and has been close to 100% of GDP in the mid-2020s',
        'The government borrows mainly by selling <b>gilts</b> (bonds) and Treasury bills'] },

      { id: 'c-h', type: 'h', text: 'Cyclical and structural deficits' },
      { id: 'c-1', type: 'p', lines: ['<b>Cyclical deficit</b>: the part caused by the economic cycle',
        '>in a downturn, tax receipts fall and benefit spending rises (automatic stabilisers)',
        '>it disappears as the economy recovers',
        '<b>Structural deficit</b>: the part that remains even when output is at potential (no output gap)',
        '>caused by spending persistently above tax revenue: it does <b>not</b> go away with growth',
        '>it needs a deliberate policy change (spending cuts or tax rises) to remove'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: splitting the deficit', lines: ['Actual deficit: 5% of GDP; output gap: −4% of GDP',
        'Estimate: each 1% of negative output gap raises the deficit by about 0.5% of GDP',
        '>cyclical deficit = 0.5 × 4 = <b>2% of GDP</b>',
        '>structural deficit = 5 − 2 = <b>3% of GDP</b>',
        'Policy message: even when the economy returns to potential, borrowing would still be 3% of GDP; growth alone will not close it',
        'Caution: the split depends on the estimated output gap, which is uncertain and often revised'] },

      { id: 'd-h', type: 'h', text: 'What happens to the debt ratio' },
      { id: 'd-1', type: 'p', lines: ['The <b>primary deficit</b>: the deficit excluding debt interest payments',
        'The debt-to-GDP ratio rises if the government runs a primary deficit, or if the interest rate on debt (r) exceeds the growth rate of nominal GDP (g)',
        '>when r > g, interest makes the debt grow faster than the economy',
        '>when r < g, the economy ‘grows out of’ part of its debt'] },
      { id: 'd-eq', type: 'eq', tex: 'd_{t+1} = d_{t} \\times \\dfrac{1 + r}{1 + g} + \\text{primary deficit}_{t+1} \\qquad (\\text{all as \\% of GDP})' },
      { id: 'd-fig', type: 'fig', geo: debtFig, alt: 'Three paths for the debt-to-GDP ratio over 20 years, starting at 100%. With interest rate above growth and a 1% primary deficit, debt rises to about 143%. With interest rate below growth and a 1% primary deficit, debt stays about 100%. With interest rate below growth and a primary balance, debt falls to about 82%.' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example: debt dynamics', lines: ['Debt = 100% of GDP; nominal interest on debt r = 4%; nominal GDP growth g = 3%; primary deficit = 1% of GDP',
        '>next year: 100 × 1.04 ÷ 1.03 + 1 = 100.97 + 1 = <b>101.97%</b>',
        '>after 20 years at these rates: about <b>143%</b>',
        'Same primary deficit but r = 3% and g = 4%',
        '>next year: 100 × 1.03 ÷ 1.04 + 1 = 99.04 + 1 = <b>100.04%</b>: roughly stable',
        'Primary balance (zero primary deficit) with r = 3%, g = 4%',
        '>after 20 years: 100 × (1.03 ÷ 1.04)²⁰ = <b>82%</b>: falling without any surplus',
        'Lesson: interest rates, growth and inflation matter as much as the deficit; higher inflation raises nominal g and erodes the debt ratio (unless interest rates rise too)'] },

      { id: 'e-h', type: 'h', text: 'Does a large deficit or debt matter?' },
      { id: 'e-1', type: 'p', lines: ['Arguments that it matters',
        '><b>debt interest</b>: money spent on interest cannot be spent on public services; UK debt interest has been around £100bn a year in the mid-2020s, partly because a quarter of gilts are index-linked to RPI',
        '><b>crowding out</b>: government borrowing competes for savings, raising interest rates and reducing private investment',
        '><b>confidence and bond markets</b>: if investors doubt that debt is sustainable, they demand higher yields; borrowing costs rise (UK gilt yields jumped after the September 2022 mini-budget)',
        '><b>credit rating</b> downgrades raise borrowing costs',
        '><b>intergenerational equity</b>: future taxpayers pay for today’s spending',
        '><b>less fiscal space</b>: less room to respond to the next crisis',
        '><b>inflation risk</b> if a central bank is pressured to finance the deficit by creating money',
        'Arguments that it may not matter (or may be good)',
        '>borrowing in a recession supports AD and prevents hysteresis; cutting too fast (austerity) can shrink GDP and raise the debt ratio',
        '>borrowing to <b>invest</b> (infrastructure, education) can raise future growth and tax revenue',
        '>the UK borrows in its own currency, has a long average maturity of debt (about 14 years), and has never defaulted',
        '>debt held by domestic savers is owed largely to ourselves',
        '>when r < g, a moderate primary deficit is sustainable',
        'Japan has had debt over 200% of GDP for years without a crisis; Greece (in the euro, so it could not print its own currency) had a debt crisis from 2010'] },
      { id: 'e-2', type: 'p', lines: ['<b>Fiscal rules</b>: UK governments set rules (e.g. balance the current budget over a forecast horizon; debt falling as a share of GDP in a target year), checked by the OBR',
        '>aim: credibility and discipline',
        '>criticisms: rules are changed often; they may squeeze capital spending, which is easiest to cut'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Budget deficit</b>: government spending exceeds receipts in a year (PSNB)',
        '<b>National debt</b>: the accumulated stock of government borrowing',
        '<b>Cyclical deficit</b>: the part of the deficit caused by the economic cycle',
        '<b>Structural deficit</b>: the deficit that would remain at potential output',
        '<b>Primary deficit</b>: the deficit excluding debt interest',
        '<b>Fiscal rules</b>: self-imposed targets for borrowing and debt'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Never confuse the deficit (flow) with the debt (stock)',
        'Use percentages of GDP; explain how growth and interest rates affect the ratio',
        'Evaluate: cause of deficit (cyclical or structural), use of borrowing (investment or current), who holds the debt, interest rates vs growth, state of the economy'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'If a government’s budget deficit falls from 5% to 3% of GDP, the national debt:<br>A: must fall<br>B: continues to rise in money terms<br>C: is unchanged<br>D: becomes a surplus', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Distinguish between a cyclical deficit and a structural deficit.', scheme: 'B1 cyclical deficit: caused by the economic cycle (lower tax receipts and higher benefits in a downturn) and disappears in recovery. B1 structural deficit: remains even when the economy is at potential output / no output gap; needs policy change to remove.' },
      { id: 'q3', marks: 2, tex: 'A government’s deficit is 6% of GDP and the output gap is −3%. The deficit rises by 0.6% of GDP for each 1% of negative output gap. Calculate the structural deficit.', scheme: 'B1 cyclical = 0.6 × 3 = 1.8% of GDP. B1 structural = 6 − 1.8 = 4.2% of GDP.' },
      { id: 'q4', marks: 4, tex: 'Debt is 90% of GDP, the interest rate on debt is 5% and nominal GDP growth is 3%. The government runs a primary surplus of 1% of GDP. Calculate the debt ratio next year and explain what it shows.', scheme: 'B1 90 × 1.05 ÷ 1.03 = 91.75. B1 minus primary surplus 1 = 90.75% (accept 90.7–90.8). B1 the debt ratio still rises despite a primary surplus. B1 because the interest rate exceeds the growth rate (r > g), so interest adds more than the surplus repays.' },
      { id: 'q5', marks: 4, tex: 'Explain how government borrowing could lead to crowding out of private investment.', scheme: 'B1 the government sells more bonds to finance the deficit. B1 increased demand for loanable funds / bond supply lowers bond prices, raising yields and interest rates. B1 higher interest rates raise the cost of borrowing for firms. B1 fewer investment projects are profitable, so private investment falls, offsetting the rise in AD; more likely near full capacity.' },
      { id: 'q6', marks: 9, tex: 'Explain why a large national debt may cause problems for an economy.', scheme: '9-mark levels. Indicative content: debt interest payments and opportunity cost; rising bond yields if confidence falls; crowding out; credit rating downgrades; reduced fiscal space for future shocks; intergenerational burden; risk of inflation if monetised; higher future taxes harming incentives; r > g dynamics. Level 3: well-developed chains of reasoning.' },
      { id: 'q7', marks: 15, tex: 'Discuss whether a government should aim to balance its budget every year.', scheme: '15-mark levels. Indicative content: for: avoids debt build-up, lower interest payments, confidence, discipline, avoids crowding out, intergenerational fairness; against: balancing every year is pro-cyclical (cutting spending in recessions deepens them), prevents automatic stabilisers working, limits public investment, may be unnecessary when r < g; alternative: balance over the cycle, golden rule (borrow only to invest), structural balance. Evaluation: depends on the cycle, debt level, interest rates, investment needs. Level 5: balanced analysis with a supported judgement.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that reducing the national debt should be the government’s main fiscal priority.', scheme: '25-mark levels. For: debt interest burden, crowding out, market confidence and borrowing costs, fiscal space for shocks, credit rating, intergenerational equity, risk of debt spiral when r > g. Against: austerity reduces AD and growth (multiplier), can raise debt ratio by shrinking GDP, hysteresis; public investment raises future growth; debt sustainable when r < g, long maturity, own currency; other priorities (growth, unemployment, public services, net zero); debt ratio can fall through growth and inflation. Evaluation: depends on the level and trend of debt, interest rates versus growth, state of the cycle, composition of spending; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
