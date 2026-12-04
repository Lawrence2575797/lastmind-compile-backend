/* Lesson: The economic cycle and output gaps (AQA A-level Economics 7136, 3.2.3.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  function trend(x) { return 2.2 + 0.5 * (x - 1); }
  function actual(x) { return trend(x) + 0.9 * Math.sin(2 * Math.PI * (x - 1.6) / 4.4); }
  var act = []; for (var i = 0; i <= 82; i++) { var x = 1.2 + i * 0.1; act.push([x, actual(x)]); }
  var cycleFig = fig([axes('Real GDP', 'Time'),
    { t: 'seg', a: [1.2, trend(1.2)], b: [9.4, trend(9.4)], color: G, w: 2.2, dash: true }, tx([9.4, trend(9.4)], 'trend (potential)', G, 'nw', true),
    { t: 'poly', pts: act, open: true, color: B, w: 2.6 }, tx([9.4, actual(9.4)], 'actual', B, 'e', true),
    { t: 'seg', a: [7.1, trend(7.1)], b: [7.1, actual(7.1)], color: R, w: 1.6 }, tx([7.05, 5.45], '+gap', R, 'w', true),
    { t: 'seg', a: [4.9, trend(4.9)], b: [4.9, actual(4.9)], color: R, w: 1.6 }, tx([4.9, actual(4.9)], '−gap', R, 's', true),
    tx([2.7, actual(2.7)], 'boom', K, 'n', true), tx([3.4, actual(3.4)], 'downturn', K, 'ne', true),
    tx([9.3, actual(9.3)], 'recession', K, 's', true), tx([6.0, actual(6.0)], 'recovery', K, 'nw', true)]);

  var LESSON = {
    id: 'economic-cycle',
    subject: 'economics',
    title: 'The economic cycle and output gaps',
    spec: ['3.2.3.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Short-run growth (using spare capacity) vs long-run growth (more capacity)',
        'Trend growth: the long-run average growth rate of potential output',
        'The multiplier and the accelerator'] },

      { id: 'b-h', type: 'h', text: 'The economic (business) cycle' },
      { id: 'b-1', type: 'p', lines: ['<b>The economic cycle</b>: the fluctuations of actual real GDP around its long-run trend',
        'Real GDP rarely grows smoothly: it speeds up, slows down and sometimes falls',
        'Four phases',
        '><b>boom</b>: fast growth, output above trend, falling unemployment, rising inflation, rising imports',
        '><b>downturn (slowdown)</b>: growth slows; still positive at first',
        '><b>recession</b>: real GDP falls (in the UK, two consecutive quarters of negative growth); unemployment rises, inflation eases',
        '><b>recovery</b>: growth resumes; spare capacity is gradually used up',
        'Cycles are irregular: they differ in length and depth, and are hard to predict'] },
      { id: 'b-fig', type: 'fig', geo: cycleFig, alt: 'Economic cycle diagram: a straight dashed trend line for potential output rising over time, with actual real GDP as a wave around it. Where actual output is above trend there is a positive output gap; at a trough (recession) actual output is below trend: a negative output gap. Downturn and recovery lie between.' },

      { id: 'c-h', type: 'h', text: 'Output gaps' },
      { id: 'c-1', type: 'p', lines: ['<b>Output gap</b>: the difference between actual real GDP and potential (trend) real GDP',
        '><b>negative output gap</b>: actual < potential: spare capacity, cyclical unemployment, downward pressure on inflation',
        '><b>positive output gap</b>: actual > potential: the economy is working beyond its sustainable capacity (overtime, shortages), so upward pressure on wages and prices',
        'An economy can produce above potential for a while, but not for ever: potential is the level that is sustainable without accelerating inflation'] },
      { id: 'c-eq', type: 'eq', tex: '\\text{output gap (\\% of potential)} = \\dfrac{\\text{actual GDP} - \\text{potential GDP}}{\\text{potential GDP}} \\times 100' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: estimating an output gap', lines: ['Potential output last year: £2,200bn; trend growth 1.5%',
        '>potential this year = 2,200 × 1.015 = <b>£2,233bn</b>',
        'Actual output this year: £2,210bn',
        '>gap = (2,210 − 2,233) ÷ 2,233 × 100 = −23 ÷ 2,233 × 100 = <b>−1.03%</b>: a negative output gap',
        'Next year actual output grows 2.5% and potential 1.5%',
        '>actual = 2,210 × 1.025 = 2,265.25; potential = 2,233 × 1.015 = 2,266.50',
        '>gap = −1.25 ÷ 2,266.5 × 100 = <b>−0.05%</b>: growing faster than trend closes the gap',
        'Lesson: an economy can grow and still have a negative output gap; the gap closes only if growth exceeds trend'] },
      { id: 'c-2', type: 'p', lines: ['Output gaps cannot be observed directly: potential output must be <b>estimated</b>',
        '>methods: smoothing past GDP (statistical filters), surveys of capacity use and recruitment difficulty, production-function estimates',
        '>estimates are often revised heavily after the event, so policy based on them can be mistaken',
        '>for example, before 2008 many estimates suggested the UK was close to potential; later estimates suggested a larger positive gap, inflated by a credit boom'] },

      { id: 'd-h', type: 'h', text: 'Why cycles happen' },
      { id: 'd-1', type: 'p', lines: ['<b>Demand-side shocks</b>: sudden changes in AD',
        '>a collapse in confidence, a financial crisis, a fall in house prices (negative wealth effect), a fall in export demand, tighter fiscal or monetary policy',
        '<b>Supply-side shocks</b>: sudden changes in costs or capacity',
        '>an oil or gas price surge (1973, 1979, 2022), a pandemic, a natural disaster, a war disrupting supply chains',
        '<b>The multiplier–accelerator interaction</b>',
        '>a rise in income raises investment via the accelerator; the extra investment raises income further via the multiplier',
        '>when income growth slows, investment falls in absolute terms (accelerator), which reduces income: the process works in reverse',
        '<b>Inventory (stock) cycles</b>: firms build up stocks in booms and run them down in downturns, amplifying swings in output',
        '<b>Credit and asset-price cycles</b>: in booms, lending and asset prices rise and feed on each other; when they burst, households and banks cut back sharply (2007–2009)',
        '<b>Psychological factors</b>: Keynes’s ‘animal spirits’: waves of optimism and pessimism',
        '<b>Policy</b>: badly timed fiscal or monetary changes can make cycles worse'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'UK examples', lines: ['2008–2009: the financial crisis; real GDP fell by about 6% from peak to trough',
        '2020: Covid-19; the government ordered parts of the economy to close; real GDP fell by about 10% in the year, the largest annual fall in about 300 years, then rebounded in 2021',
        '2022–2023: the energy price shock pushed CPI inflation above 11% while growth was close to zero'] },

      { id: 'e-h', type: 'h', text: 'Effects of the cycle' },
      { id: 'e-1', type: 'p', lines: ['On <b>unemployment</b>: rises in recessions (cyclical unemployment); falls in booms',
        '>Okun’s law (a rule of thumb): each 1% of GDP below potential is associated with unemployment roughly 0.5 percentage points higher',
        'On <b>inflation</b>: tends to rise when the output gap is positive and to fall when it is negative',
        'On <b>government finances</b>: in recessions tax revenue falls and benefit spending rises, so borrowing rises (the cyclical deficit)',
        '>these <b>automatic stabilisers</b> cushion the fall in AD',
        'On <b>the current account</b>: deficits tend to widen in booms (imports rise with income) and narrow in recessions',
        'On <b>investment and long-run growth</b>: deep recessions can cause hysteresis: permanent losses of capacity'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Economic cycle</b>: fluctuations of actual real GDP around its long-run trend',
        '<b>Recession</b>: a fall in real GDP for two consecutive quarters',
        '<b>Output gap</b>: the difference between actual and potential real GDP',
        '<b>Negative output gap</b>: actual output below potential (spare capacity)',
        '<b>Positive output gap</b>: actual output above potential (overheating)',
        '<b>Demand shock / supply shock</b>: an unexpected event that suddenly changes AD / AS'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw the cycle with the trend line and label both kinds of output gap',
        'Do not confuse ‘slower growth’ with ‘falling output’: a downturn can still have positive growth',
        'On an AD/AS diagram, a negative output gap is equilibrium to the left of LRAS; a positive gap is to the right',
        'Evaluation: output gaps are estimates; the cause of the shock (demand or supply) determines the right policy'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'An economy has a negative output gap. Which one of the following is most likely?<br>A: accelerating inflation<br>B: labour shortages<br>C: cyclical unemployment<br>D: firms operating above full capacity', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'Potential output is £1,500bn and actual output is £1,530bn. Calculate the output gap as a percentage of potential output and state whether it is positive or negative.', scheme: 'B1 (1,530 − 1,500) ÷ 1,500 × 100 = 2%. B1 positive output gap.' },
      { id: 'q3', marks: 2, tex: 'Quarterly real GDP growth figures are: Q1 0.3%, Q2 −0.1%, Q3 0.2%, Q4 −0.2%. Explain whether the economy has been in recession.', scheme: 'B1 a recession is (usually) two consecutive quarters of negative growth. B1 the negative quarters (Q2 and Q4) are not consecutive, so not a recession by this definition (though growth is weak).' },
      { id: 'q4', marks: 4, tex: 'Explain how the interaction of the multiplier and the accelerator can cause fluctuations in real GDP.', scheme: 'B1 the accelerator: investment depends on the rate of change of output/income. B1 rising income raises investment, which via the multiplier raises income by more. B1 when income growth slows, investment falls even if income still rises. B1 the fall in investment reduces income via the multiplier, causing a downturn; the cycle repeats.' },
      { id: 'q5', marks: 4, tex: 'Using an AD/AS diagram, explain what is meant by a positive output gap and its likely effect on the price level.', scheme: 'B1 diagram with LRAS and AD/SRAS equilibrium to the right of LRAS. B1 actual real output exceeds potential/sustainable output. B1 firms use overtime and capacity beyond normal levels; shortages of labour and materials. B1 costs and prices rise (demand-pull, and SRAS shifts left as wages rise), so the price level rises.' },
      { id: 'q6', marks: 9, tex: 'Explain why economic growth fluctuates over time.', scheme: '9-mark levels. Indicative content: demand shocks (confidence, credit, wealth effects, exports, policy); supply shocks (energy prices, pandemic); multiplier and accelerator interaction; inventory cycle; credit and asset-price cycles; animal spirits; examples (2008, 2020, 2022); diagram of cycle or AD/AS shifts. Level 3: well-developed chains of reasoning for several causes.' },
      { id: 'q7', marks: 15, tex: 'Discuss the economic consequences of a deep recession for an economy such as the UK.', scheme: '15-mark levels. Indicative content: rise in cyclical unemployment and its costs; falling incomes and living standards; lower inflation or deflation risk; government borrowing rises (automatic stabilisers, cyclical deficit); current account improves as imports fall; business failures, lower investment; hysteresis and lower potential output; regional and distributional effects; possible benefits (inefficient firms leave, lower inflation, less environmental damage). Evaluation: depth and length, speed of policy response, whether hysteresis occurs, initial state of public finances. Level 5: balanced, well-developed analysis with a supported judgement.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the usefulness of the output gap as a guide for macroeconomic policy.', scheme: '25-mark levels. Analysis: output gap indicates spare capacity; negative gap suggests expansionary policy without inflation risk; positive gap suggests tightening; links to Phillips curve and inflation forecasting; helps separate cyclical from structural budget deficits; AD/AS and cycle diagrams. Limitations: potential output unobservable, estimated by filters and surveys; large revisions (pre-2008 example); supply shocks shift potential; hysteresis means potential depends on demand; relationship with inflation unstable (flat Phillips curve, global factors, expectations); time lags in data and policy. Evaluation: useful framework but must be combined with other indicators (wages, surveys, inflation expectations); policymakers use ranges and judgement; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
