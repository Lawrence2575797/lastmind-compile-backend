/* Lesson: The circular flow of income (AQA A-level Economics 7136, 3.2.2.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'c', small: !!small }; }
  function box(x0, y0, x1, y1, lab, fill) { return [{ t: 'rect', x0: x0, y0: y0, x1: x1, y1: y1, fill: fill || 'mutedSoft', color: K, w: 1.4 }, tx([(x0 + x1) / 2, (y0 + y1) / 2], lab, K, 'c')]; }
  function path(pts, c) { return [{ t: 'poly', pts: pts.slice(0, -1), open: true, color: c, w: 2.2 }, { t: 'seg', a: pts[pts.length - 2], b: pts[pts.length - 1], color: c, w: 2.2, arrow: true }]; }
  var flowFig = { w: 520, h: 400, view: [0, 10, 0, 8], items: [].concat(
    box(0.4, 3.6, 2.8, 4.8, 'Households', 'navySoft'), box(7.2, 3.6, 9.6, 4.8, 'Firms', 'greenSoft'),
    path([[8.4, 4.8], [8.4, 6.2], [1.6, 6.2], [1.6, 4.8]], B), tx([5, 6.2], 'factor incomes: wages, rent, interest, profit', B, 'n', true),
    path([[1.0, 4.8], [1.0, 7.4], [9.0, 7.4], [9.0, 4.8]], M), tx([5, 7.4], 'factor services (land, labour, capital, enterprise)', M, 'n', true),
    path([[1.6, 3.6], [1.6, 2.6], [8.4, 2.6], [8.4, 3.6]], G), tx([5, 2.6], 'consumer spending (C)', G, 'n', true),
    box(0.6, 0.4, 4.2, 1.5, 'Withdrawals: S + T + M', 'redSoft'), box(5.8, 0.4, 9.4, 1.5, 'Injections: I + G + X', 'greenSoft'),
    path([[3, 2.6], [3, 1.5]], R), path([[7, 1.5], [7, 2.6]], G),
    path([[4.2, 0.95], [5.8, 0.95]], M), tx([5, 1.05], 'banks, government, rest of world', M, 's', true)) };

  var LESSON = {
    id: 'circular-flow',
    subject: 'economics',
    title: 'The circular flow of income',
    spec: ['3.2.2.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Factors of production (land, labour, capital, enterprise) earn rent, wages, interest and profit',
        'GDP: the value of output produced in a year',
        'Flows (per period) vs stocks (at a point in time)'] },

      { id: 'b-h', type: 'h', text: 'The basic model' },
      { id: 'b-1', type: 'p', lines: ['Start with two sectors: households and firms, with no saving, government or trade',
        '>households own the factors of production and sell their services to firms',
        '>firms pay <b>factor incomes</b> (wages, rent, interest, profit) to households',
        '>households spend all their income on firms’ goods and services',
        '>firms use that revenue to pay factor incomes again: the flow goes round and round',
        'So three measures of the flow are equal'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{national output} = \\text{national income} = \\text{national expenditure}' },
      { id: 'b-2', type: 'p', lines: ['This is why the ONS can measure GDP by output, income or expenditure and (apart from statistical errors) get the same answer'] },

      { id: 'c-h', type: 'h', text: 'Withdrawals and injections' },
      { id: 'c-fig', type: 'fig', geo: flowFig, alt: 'Circular flow: firms pay factor incomes to households, which supply factor services; households spend on firms’ output. Withdrawals (saving, taxes, imports) leave the flow from household income; injections (investment, government spending, exports) enter it as spending on firms. Banks, government and the rest of the world link withdrawals and injections.' },
      { id: 'c-1', type: 'p', lines: ['In a real economy, not all income is spent on domestic output',
        '<b>Withdrawals (leakages)</b>: income <b>not</b> passed on in the flow',
        '><b>saving (S)</b>: income not spent',
        '><b>taxation (T)</b>: income taken by the government',
        '><b>imports (M)</b>: spending that goes to foreign firms',
        '<b>Injections</b>: spending that enters the flow from outside households’ consumption',
        '><b>investment (I)</b>: firms buying capital goods',
        '><b>government spending (G)</b>',
        '><b>exports (X)</b>: foreign spending on domestic output',
        'The three pairs are linked by the financial sector (S and I), the government (T and G) and the rest of the world (M and X), but each pair is decided by different people for different reasons, so they need not be equal'] },

      { id: 'd-h', type: 'h', text: 'Equilibrium national income' },
      { id: 'd-1', type: 'p', lines: ['National income is in equilibrium when <b>injections = withdrawals</b>'] },
      { id: 'd-eq', type: 'eq', tex: 'I + G + X = S + T + M' },
      { id: 'd-2', type: 'p', lines: ['If <b>injections > withdrawals</b>: more is entering the flow than leaving it, so spending, output and income <b>rise</b>',
        '>as income rises, people save more, pay more tax and buy more imports, so withdrawals rise until they equal injections again',
        'If <b>injections < withdrawals</b>: income <b>falls</b> until withdrawals fall to match injections',
        'Note: individual pairs need not balance: the UK can have a trade deficit (M > X) offset by, e.g., a government deficit (G > T)'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example: which way will income move?', lines: ['I = £300bn, G = £900bn, X = £800bn: injections = <b>£2000bn</b>',
        'S = £250bn, T = £850bn, M = £850bn: withdrawals = <b>£1950bn</b>',
        'Injections exceed withdrawals by £50bn: national income will <b>rise</b>',
        'Also: the government runs a deficit of G − T = £50bn; trade balance X − M = −£50bn; private sector I − S = +£50bn',
        '>sector balances: (I − S) + (G − T) + (X − M) = 50 + 50 − 50 = 50, the same gap'] },

      { id: 'e-h', type: 'h', text: 'Using the model' },
      { id: 'e-1', type: 'p', lines: ['A fall in an injection (e.g. investment collapses in a recession) reduces income by more than the initial fall: the <b>multiplier</b> (later lesson)',
        'A rise in a withdrawal (e.g. households save more because they feel insecure) also reduces income',
        '>the <b>paradox of thrift</b>: if everyone tries to save more, income falls, so total saving may not rise',
        'Real vs nominal: a rise in the money value of the flow may be inflation rather than more real output',
        'Limitations: a simplified model; it does not show the price level, capacity, or the time taken for changes'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Circular flow of income</b>: a model showing the flow of income and spending between households, firms, government and the rest of the world',
        '<b>Withdrawal (leakage)</b>: income that is not passed on in the circular flow: saving, taxation, imports',
        '<b>Injection</b>: spending entering the circular flow that does not come from household consumption: investment, government spending, exports',
        '<b>Equilibrium national income</b>: when injections equal withdrawals, so there is no tendency for income to change'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Name all three withdrawals and all three injections, and which sector links each pair',
        'Explain the adjustment: a gap between J and W changes income until they are equal',
        'Use it to set up the multiplier and AD analysis'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which one of the following is an injection into the circular flow of income?<br>A: saving<br>B: imports<br>C: exports<br>D: income tax', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'Explain why national output, national income and national expenditure are equal in the circular flow.', scheme: 'B1 the value of output produced is paid out as factor incomes (wages, rent, interest, profit). B1 that income is spent (directly or via injections) on output, so all three measure the same flow.' },
      { id: 'q3', marks: 2, tex: 'In an economy, I = £120bn, G = £400bn, X = £300bn, S = £150bn, T = £380bn and M = £330bn. State whether national income will rise or fall and explain why.', scheme: 'B1 injections £820bn < withdrawals £860bn. B1 so national income falls (until withdrawals fall to equal injections).' },
      { id: 'q4', marks: 4, tex: 'Explain how an increase in saving by households could affect national income.', scheme: 'B1 saving is a withdrawal from the circular flow. B1 less consumer spending, so firms’ revenue and output fall. B1 lower output means lower factor incomes; further falls in spending (multiplier). B1 income falls until withdrawals equal injections again; paradox of thrift; unless saving is channelled into investment.' },
      { id: 'q5', marks: 4, tex: 'Explain why injections and withdrawals need not be equal in each pair (for example, saving and investment).', scheme: 'B1 saving is decided by households (income, interest rates, confidence). B1 investment is decided by firms (expected profits, interest rates, accelerator). B1 similarly taxes vs government spending (fiscal policy) and imports vs exports (domestic vs foreign incomes, exchange rates). B1 so only the totals must balance in equilibrium; e.g. trade deficit offset by budget deficit.' },
      { id: 'q6', marks: 9, tex: 'Using the circular flow of income, explain what determines the equilibrium level of national income.', scheme: '9-mark levels. Indicative content: households and firms; factor incomes and spending; withdrawals (S, T, M) and injections (I, G, X); equilibrium where J = W; adjustment when J > W (income rises, withdrawals rise) or J < W; withdrawals depend on income; links via financial sector, government, rest of world; diagram credited. Level 3: developed explanation with adjustment mechanism.' },
      { id: 'q7', marks: 15, tex: 'Explain how a fall in exports and a rise in government spending would affect the circular flow of income and national income.', scheme: '15-mark levels. Indicative content: exports are an injection; fall reduces income of export firms, workers, further spending; government spending injection offsets; net effect depends on sizes; multiplier effects; withdrawals adjust (tax, saving, imports); effect on government budget (deficit) and trade balance; time lags; real vs nominal and capacity constraints (inflation). Level 5: developed analysis of both changes and the overall outcome.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the usefulness of the circular flow of income model for understanding how the economy works.', scheme: '25-mark levels. Analysis of usefulness: shows interdependence of sectors, equality of output, income and expenditure (basis of national accounts), effects of changes in injections and withdrawals, foundation for multiplier and AD; sector balances. Limitations: simplified; ignores price level and capacity (cannot distinguish real growth from inflation), supply side, time lags, money and credit creation, expectations; withdrawals and injections interlinked (saving financing investment). Evaluation: useful starting point and for demand-side analysis, but needs AD/AS and financial sector models; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
