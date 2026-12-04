/* Lesson: The determinants of aggregate demand (AQA A-level Economics 7136, 3.2.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  // income Y (0–1000) → x = 1 + 0.0085Y; spending (0–1000) → y = 1 + 0.0065 × value
  function P(y, c) { return [1 + 0.0085 * y, 1 + 0.0065 * c]; }
  var cFig = { w: 460, h: 360, view: [0, 10, 0, 8], items: [
    { t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, tx([1, 7.8], 'Consumption (£bn)', K, 'e', true), tx([9.8, 1], 'Disposable income (£bn)', K, 'sw', true),
    { t: 'seg', a: P(0, 0), b: P(1000, 1000), color: M, w: 1.4, dash: true }, tx(P(900, 900), 'C = Y (45°)', M, 'nw', true),
    { t: 'seg', a: P(0, 100), b: P(1000, 850), color: B, w: 2.4 }, tx(P(1000, 850), 'C = 100 + 0.75Y', B, 'n', true),
    { t: 'dot', at: P(400, 400), color: K }, tx(P(400, 400), 'C = Y at 400', K, 'se', true), tx(P(0, 100), '100', K, 'w', true),
    { t: 'seg', a: P(600, 550), b: P(800, 550), color: R, w: 1.4 }, { t: 'seg', a: P(800, 550), b: P(800, 700), color: R, w: 1.4 }, tx(P(700, 550), 'ΔY = 200', R, 's', true), tx(P(800, 625), 'ΔC = 150', R, 'e', true)] };

  var LESSON = {
    id: 'aggregate-demand',
    subject: 'economics',
    title: 'The determinants of aggregate demand',
    spec: ['3.2.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['AD = C + I + G + (X − M); a change in a component shifts AD',
        'Interest rates: the price of borrowing and the reward for saving',
        'Exchange rates: the price of the pound in foreign currency'] },

      { id: 'b-h', type: 'h', text: 'The size of each component (UK, roughly)' },
      { id: 'b-1', type: 'p', lines: ['<b>Consumption</b> (C): about 60% of GDP: the largest',
        '<b>Government spending</b> on goods and services (G): about 20% (transfer payments like pensions are <b>not</b> included in G: they are not payment for output)',
        '<b>Investment</b> (I): about 17%',
        '<b>Exports</b> about 30% and <b>imports</b> about 32%: net exports are usually slightly negative'] },

      { id: 'c-h', type: 'h', text: 'Consumption' },
      { id: 'c-1', type: 'p', lines: ['Households’ spending on goods and services',
        'The main determinant is <b>disposable income</b> (income after taxes and benefits)',
        '><b>average propensity to consume (APC)</b> = C ÷ Y',
        '><b>marginal propensity to consume (MPC)</b> = ΔC ÷ ΔY: the share of an <b>extra</b> £1 of income that is spent',
        '>similarly APS and MPS for saving; MPC + MPS = 1 (for disposable income)',
        '>poorer households have a higher MPC than richer ones: they spend most of any extra income'] },
      { id: 'c-fig', type: 'fig', geo: cFig, alt: 'A Keynesian consumption function C = 100 + 0.75Y against the 45-degree line. Consumption equals income at £400bn. A £200bn rise in income raises consumption by £150bn, so the MPC is 0.75.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: APC and MPC', lines: ['Consumption function: C = 100 + 0.75Y (£bn)',
        'At Y = 600: C = 100 + 450 = 550; APC = 550 ÷ 600 = <b>0.92</b>',
        'At Y = 800: C = 100 + 600 = 700; APC = 700 ÷ 800 = <b>0.875</b>',
        'MPC = ΔC ÷ ΔY = (700 − 550) ÷ (800 − 600) = 150 ÷ 200 = <b>0.75</b>; MPS = 0.25',
        'APC falls as income rises because of the fixed £100bn spent even at zero income (from savings or borrowing)'] },
      { id: 'c-2', type: 'p', lines: ['Other influences on consumption (they shift the consumption function)',
        '><b>interest rates</b>: higher rates make borrowing dearer and saving more rewarding: C falls; also mortgage payments rise',
        '><b>wealth</b>: rising house and share prices make households feel richer (wealth effect): C rises',
        '><b>consumer confidence</b> and expectations about jobs and incomes',
        '><b>availability of credit</b>: easier loans raise C (before 2008)',
        '><b>inflation expectations</b>: buy now before prices rise',
        '><b>distribution of income</b>: shifting income to those with higher MPC raises C',
        '><b>taxes and benefits</b>: change disposable income'] },

      { id: 'd-h', type: 'h', text: 'Saving' },
      { id: 'd-1', type: 'p', lines: ['The household saving ratio: saving as a % of disposable income (UK: usually 5–10%; it jumped to about 25% in mid-2020 when lockdowns stopped spending)',
        'Saving rises with: higher interest rates, uncertainty (precautionary saving), an ageing population saving for retirement, tighter credit',
        'Saving is the mirror image of consumption: a rise in saving out of a given income is a fall in C'] },

      { id: 'e-h', type: 'h', text: 'Investment' },
      { id: 'e-1', type: 'p', lines: ['<b>Investment</b>: spending on capital goods (machinery, buildings, IT, infrastructure) that will produce goods in the future',
        '>gross investment = all spending on capital; net investment = gross − depreciation (the increase in the capital stock)',
        'Determinants',
        '><b>interest rates</b>: the cost of borrowing (and the opportunity cost of using retained profits); a project goes ahead only if its expected return exceeds the interest rate',
        '><b>expected future demand and profits</b>: business confidence (“animal spirits”, Keynes)',
        '><b>the accelerator</b>: investment depends on the <b>change</b> in output',
        '><b>technology</b>: new technology makes new investment profitable',
        '><b>corporation tax</b> and investment allowances (full expensing in the UK)',
        '><b>government policy and uncertainty</b> (e.g. Brexit uncertainty held back UK investment after 2016)',
        '><b>availability of finance</b> and current profits (retained profit)'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: the accelerator', lines: ['A firm needs £3 of capital for every £1 of annual output (capital–output ratio = 3). Machines last forever (no replacement)',
        'Year 1: output £100m, capital £300m, no change',
        'Year 2: output rises to £110m: capital needed £330m, so investment = <b>£30m</b>',
        'Year 3: output rises to £115m: capital needed £345m, investment = <b>£15m</b>',
        'Year 4: output stays at £115m: investment = <b>£0</b>',
        'So investment falls when output growth merely slows: a 10% rise in output needed £30m; a 4.5% rise needs only £15m',
        'This is why investment is the most volatile component of AD, and why it amplifies the economic cycle'] },

      { id: 'f-h', type: 'h', text: 'Government spending' },
      { id: 'f-1', type: 'p', lines: ['G: spending on public services (NHS staff, schools), defence and infrastructure',
        'Determined by government policy: political priorities, the state of the economy (more in recessions), the public finances',
        'Note: welfare benefits (transfer payments) affect AD through C, not through G'] },

      { id: 'g-h', type: 'h', text: 'Net exports' },
      { id: 'g-1', type: 'p', lines: ['Exports rise with: higher <b>incomes abroad</b> (e.g. growth in the EU and USA), a <b>weaker pound</b> (cheaper UK goods abroad), better non-price competitiveness (quality, design)',
        'Imports rise with: higher <b>UK incomes</b> (marginal propensity to import), a <b>stronger pound</b>, UK inflation above other countries',
        'Trade barriers, tariffs and trade agreements also matter'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Consumption</b>: spending by households on goods and services',
        '<b>Marginal propensity to consume</b>: the proportion of an increase in income that is spent: ΔC ÷ ΔY',
        '<b>Average propensity to consume</b>: total consumption divided by total income',
        '<b>Investment</b>: spending on capital goods',
        '<b>Accelerator</b>: the theory that the level of investment depends on the rate of change of output',
        '<b>Saving ratio</b>: household saving as a percentage of disposable income'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Identify which component changes, why, and then shift AD',
        'Use MPC/APC and accelerator calculations accurately; marginal = change ÷ change',
        'Evaluate with confidence, time lags and the size of each component'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Disposable income rises from £500bn to £540bn and consumption rises from £430bn to £460bn. What is the marginal propensity to consume?<br>A: 0.75<br>B: 0.85<br>C: 0.86<br>D: 0.92', scheme: 'A. 30 ÷ 40 = 0.75.' },
      { id: 'q2', marks: 2, tex: 'Explain why welfare benefits are not included in government spending (G) in the AD equation.', scheme: 'B1 benefits are transfer payments: no good or service is produced in return. B1 they affect AD indirectly when recipients spend them (through C).' },
      { id: 'q3', marks: 2, tex: 'Using the consumption function C = 50 + 0.8Y, calculate consumption and the average propensity to consume when Y = £500bn.', scheme: 'B1 C = 50 + 400 = £450bn. B1 APC = 450 ÷ 500 = 0.9.' },
      { id: 'q4', marks: 4, tex: 'A firm’s capital–output ratio is 4. Its output rises from £50m to £55m in one year and to £57m the next. Calculate its net investment in each year and explain what this shows.', scheme: 'A1 year 1: 4 × 5 = £20m. A1 year 2: 4 × 2 = £8m. B1 investment falls even though output is still growing. B1 investment depends on the rate of change of output: accelerator makes investment volatile.' },
      { id: 'q5', marks: 4, tex: 'Explain two factors, other than income, that could cause consumption to increase.', scheme: 'For each (2 × 2): B1 factor (lower interest rates, rising wealth/house prices, confidence, easier credit, inflation expectations, redistribution to high-MPC groups). B1 developed mechanism.' },
      { id: 'q6', marks: 9, tex: 'Explain the main determinants of investment.', scheme: '9-mark levels. Indicative content: interest rates and cost of borrowing / opportunity cost; expected return vs interest rate; business confidence and expectations; accelerator (calculation credited); technology; corporation tax and allowances; access to finance and retained profits; government policy and uncertainty. Level 3: several determinants with developed chains.' },
      { id: 'q7', marks: 15, tex: 'Explain how a rise in house prices could affect aggregate demand and the economy.', scheme: '15-mark levels. Indicative content: wealth effect raises consumption; equity withdrawal / borrowing against homes; confidence; construction investment rises; but first-time buyers save more for deposits; higher mortgage costs; distribution between owners and renters; AD shifts right, output and price level rise (diagram); possible bubble and financial instability; imports rise. Level 5: developed analysis with diagram and range of effects.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that changes in interest rates are the most important influence on aggregate demand.', scheme: '25-mark levels. Analysis for: interest rates affect C (borrowing, saving, mortgage payments), I (cost of finance, hurdle rate), asset prices and wealth, exchange rate and net exports; transmission mechanism; evidence 2022–23 tightening. Analysis against: confidence and expectations (animal spirits) can dominate (2008: near-zero rates did not revive spending), income is the main driver of C, accelerator for I, fiscal policy (G, taxes), foreign incomes for exports, credit availability; time lags; fixed-rate mortgages weaken effect; liquidity trap. Evaluation: importance varies with circumstances, size of change, household debt, global conditions; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
