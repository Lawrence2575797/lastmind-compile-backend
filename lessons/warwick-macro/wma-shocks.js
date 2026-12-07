/* Lesson: Demand shocks, supply shocks and stagflation (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-shocks',
    subject: 'warwick-macro',
    title: 'Demand shocks, supply shocks and stagflation',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['AD–AS and the return to natural output (AD–AS lesson)',
        'The expectations-augmented Phillips curve (Phillips curve lesson)',
        'How the central bank sets rates and the Taylor rule (interest rates lesson)'] },

      { id: 'b-h', type: 'h', text: 'Two kinds of shock' },
      { id: 'b-1', type: 'p', lines: ['<b>Demand shocks</b> shift AD (IS): confidence, credit, fiscal policy, exports',
        '>output and inflation move in the <b>same</b> direction: a fall in demand lowers both',
        '>no dilemma for the central bank: cutting rates raises output and brings inflation back up',
        '<b>Supply shocks</b> shift AS: energy and food prices, productivity, pandemics, wars',
        '>an adverse one raises prices and lowers output: <b>stagflation</b>',
        '>a dilemma: stabilising inflation means a deeper fall in output, stabilising output means more inflation',
        'Examples: 2008 (mostly demand: credit and confidence collapsed); 1973–74 and 2022 (mostly supply: energy); 2020 (both: lockdowns cut supply and spending at once)'] },

      { id: 'c-h', type: 'h', text: 'A model with a central bank' },
      { id: 'c-1', type: 'p', lines: ['A simple three-equation model (Carlin and Soskice), with output gap $x = Y - Y_n$ in % of $Y_n$',
        '><b>Phillips curve</b>: $\\pi_t = \\pi_{t-1} + \\alpha x_t + s_t$, where $s_t$ is a supply shock',
        '><b>IS</b>: demand depends on the real interest rate, so the central bank can choose $x_t$ by setting rates',
        '><b>Monetary rule</b>: the central bank dislikes both inflation above target and output gaps; its best choice is $x_t = -\\alpha\\beta(\\pi_t - \\pi^T)$, where $\\beta$ measures how much it cares about inflation relative to output',
        'With $\\alpha = 1$, $\\beta = 1$, $\\pi^T = 2\\%$: $x_t = -(\\pi_t - 2)$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'A one-off inflation shock', lines: ['Start at target: $\\pi = 2\\%$, $x = 0$. An energy shock raises inflation to 6%',
        'From then on combine: $\\pi_t = \\pi_{t-1} + x_t$ and $x_t = -(\\pi_t - 2)$',
        '>$\\pi_t = \\pi_{t-1} - \\pi_t + 2$, so $\\pi_t = \\dfrac{\\pi_{t-1} + 2}{2}$',
        'Path: inflation 6 → 4 → 3 → 2.5 → 2.25 → ...; output gap −2 → −1 → −0.5 → −0.25',
        'The central bank raises real rates to open a negative output gap, then eases as inflation falls: it gets halfway back each period',
        'A more inflation-averse bank (larger $\\beta$) causes a deeper, shorter recession; a more output-averse one lets inflation linger'] },
      { id: 'c-fig', type: 'fig', plot: { w: 460, h: 320, x: [0, 6], y: [-3, 7], stepX: 1, stepY: 1, xLabel: 'period', yLabel: '%', polylines: [{ pts: [[0, 2], [1, 6], [2, 4], [3, 3], [4, 2.5], [5, 2.25], [6, 2.125]], color: 'red', dots: true }, { pts: [[0, 0], [1, 0], [2, -2], [3, -1], [4, -0.5], [5, -0.25], [6, -0.125]], color: 'navy', dots: true }, { pts: [[0, 2], [6, 2]], color: 'muted', dash: true }], labels: [{ at: [1.1, 6], text: 'inflation', color: 'red', pos: 'e' }, { at: [2.1, -2], text: 'output gap', color: 'navy', pos: 'e' }, { at: [5.9, 2], text: 'target 2%', color: 'muted', pos: 'n', dx: -20 }] }, alt: 'After a shock raises inflation to 6% in period 1, the central bank opens a negative output gap of −2 in period 2, and inflation falls to 4, then 3, 2.5, 2.25 while the gap shrinks to −1, −0.5, −0.25.' },

      { id: 'd-h', type: 'h', text: 'Supply shocks: accommodate or not?' },
      { id: 'd-1', type: 'p', lines: ['<b>Accommodate</b>: keep output at $Y_n$; inflation stays higher and, if expectations follow, keeps rising',
        '>1970s UK: governments tried to protect jobs after the oil shocks; inflation reached about 25% in 1975 and expectations became entrenched; eventually far bigger recessions were needed (1980–81)',
        '<b>Fight</b>: tighten at once; deeper recession, but expectations stay anchored',
        '<b>Look through</b> a one-off shock: if energy prices jump once and then stop, measured inflation falls back on its own after a year as the jump drops out of the 12-month comparison; only second-round effects (wages, expectations) need a response',
        '2021–23: central banks first treated rising inflation as "transitory", then raised rates sharply (Bank Rate 0.1% → 5.25%) when wage growth and expectations rose; UK inflation fell back to about 2% by mid-2024 without a deep recession'] },

      { id: 'e-h', type: 'h', text: 'Permanent supply shocks' },
      { id: 'e-1', type: 'p', lines: ['A permanent fall in productivity or permanently dearer energy lowers $Y_n$ itself',
        '>trying to hold output at the old $Y_n$ means permanently rising inflation; policy must accept the lower level',
        '>hard to tell in real time whether a shock is temporary or permanent',
        'UK example: productivity growth slowed from about 2% a year before 2008 to under 0.5% since; estimates of potential output have been revised down repeatedly',
        'Brexit raised trade costs with the EU: the OBR assumes a long-run productivity level about 4% lower than otherwise, a permanent negative supply shock'] },

      { id: 'f-h', type: 'h', text: 'Fiscal policy against shocks' },
      { id: 'f-1', type: 'p', lines: ['Targeted support can soften supply shocks without adding much to demand: the 2022 Energy Price Guarantee capped household energy bills, which also lowered measured CPI by several points',
        'Against demand shocks, automatic stabilisers and, at the zero lower bound, discretionary stimulus',
        'In 2020 furlough paid up to 80% of wages for furloughed staff, keeping workers attached to firms so supply could restart quickly'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Demand shocks move output and inflation together; no dilemma',
        'Supply shocks move them apart: stagflation and a policy dilemma',
        'Three-equation model: $\\pi_t = \\pi_{t-1} + \\alpha x_t + s_t$; rule $x_t = -\\alpha\\beta(\\pi_t - \\pi^T)$; gradual return to target',
        'Look through one-off shocks; respond to second-round effects; permanent shocks lower $Y_n$'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Identify the type of shock first; then trace output, inflation and the policy rate period by period',
        'Explain how the central bank’s preferences ($\\beta$) change the path'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Using AD–AS, compare the short-run effects of a fall in consumer confidence and a rise in oil prices on output and the price level.', scheme: 'B1 confidence: AD shifts left. B1 output and prices both fall. B1 oil: AS shifts up/left. B1 output falls, prices rise (stagflation).' },
      { id: 'q2', marks: 6, tex: 'In the model $\\pi_t = \\pi_{t-1} + x_t$ with the rule $x_t = -(\\pi_t - 2)$, inflation jumps to 8% in period 1. Find inflation and the output gap for periods 2 to 4.', scheme: 'M1 π_t = (π_{t−1} + 2)/2. A1 π₂ = 5, x₂ = −3. A1 π₃ = 3.5, x₃ = −1.5. A1 π₄ = 2.75, x₄ = −0.75. B1 halving of the deviation each period. B1 recession needed to bring inflation down.' },
      { id: 'q3', marks: 8, tex: 'Repeat question 2 with a more inflation-averse central bank whose rule is $x_t = -2(\\pi_t - 2)$. Find inflation and the output gap for periods 2 and 3, compare the total output loss over periods 2–4 with question 2, and explain the trade-off.', scheme: 'M1 π_t = π_{t−1} − 2(π_t − 2), so 3π_t = π_{t−1} + 4. A1 π₂ = 4, x₂ = −4. A1 π₃ = 8/3 ≈ 2.67, x₃ ≈ −1.33. A1 π₄ ≈ 2.22, x₄ ≈ −0.44. M1 sum of gaps: −5.78 vs −5.25 in Q2. B1 faster disinflation, deeper initial recession. B1 total loss similar here: the trade-off is mainly about timing; credibility may lower future costs. B1 choice reflects preferences (β).' },
      { id: 'q4', marks: 10, tex: 'Evaluate the Bank of England’s response to the rise in inflation in 2021–23.', scheme: 'Up to 10, levels. Knowledge (up to 3): inflation peak 11.1% Oct 2022; Bank Rate from 0.1% (Dec 2021 first rise) to 5.25% (Aug 2023); supply shocks (energy, supply chains) plus demand (reopening, fiscal support). Analysis (up to 4): initial "transitory" view reasonable for one-off energy shock (look-through), but tight labour market and rising wage growth signalled second-round effects; Taylor rule suggested much higher rates earlier; delay risked de-anchoring; once tightening came, inflation fell to ~2% by mid-2024 without deep recession; mortgage repricing lags; energy price guarantee helped. Evaluation (up to 3): too slow at start, but avoided overkill; difficulty of real-time judgement; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
