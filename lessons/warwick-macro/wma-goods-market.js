/* Lesson: The goods market, the Keynesian cross and the multiplier (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-goods-market',
    subject: 'warwick-macro',
    title: 'The goods market, the Keynesian cross and the multiplier',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The expenditure side of GDP: $Y = C + I + G + X - M$ (GDP lesson)',
        'Straight lines: intercept and slope; a geometric series $1 + c + c^2 + \\dots = \\dfrac{1}{1 - c}$ for $0 < c < 1$'] },

      { id: 'b-h', type: 'h', text: 'Short run: output follows demand' },
      { id: 'b-1', type: 'p', lines: ['Over a few quarters, firms meet the demand they face at roughly unchanged prices: if shoppers buy more, shops reorder and factories run extra shifts',
        'So in the short run <b>output is determined by demand</b> (Keynes, 1936). This lesson builds the simplest version; later lessons add interest rates (IS–LM), prices (AD–AS) and the rest of the world',
        'Start with a closed economy: demand for goods $Z = C + I + G$'] },

      { id: 'c-h', type: 'h', text: 'The pieces of demand' },
      { id: 'c-1', type: 'p', lines: ['<b>Consumption function</b>: $C = c_0 + c_1 Y_D$, where disposable income $Y_D = Y - T$',
        '>$c_0$: autonomous consumption (spending even at zero income, financed by savings or borrowing); it moves with confidence and wealth',
        '>$c_1$: the <b>marginal propensity to consume</b> (MPC), between 0 and 1: out of an extra £1 of disposable income, households spend $c_1$ and save $1 - c_1$',
        '<b>Investment</b> $I$: taken as given for now (it depends on interest rates and expectations; investment lesson)',
        '<b>Government</b>: spending $G$ and taxes $T$ are policy choices, taken as given'] },

      { id: 'd-h', type: 'h', text: 'Equilibrium: production equals demand' },
      { id: 'd-1', type: 'p', lines: ['Equilibrium: $Y = Z = c_0 + c_1(Y - T) + I + G$',
        'Collect the $Y$ terms: $Y(1 - c_1) = c_0 - c_1 T + I + G$'] },
      { id: 'd-eq', type: 'eq', tex: 'Y = \\underbrace{\\frac{1}{1 - c_1}}_{\\text{multiplier}} \\; \\underbrace{\\left(c_0 + I + G - c_1 T\\right)}_{\\text{autonomous spending}}' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'A worked economy (£bn)', lines: ['$c_0 = 100$, $c_1 = 0.8$, $I = 200$, $G = 300$, $T = 250$',
        'Autonomous spending $= 100 + 200 + 300 - 0.8 \\times 250 = 400$; multiplier $= \\dfrac{1}{0.2} = 5$',
        '$Y = 5 \\times 400 = 2000$',
        'Check: $Y_D = 1750$, $C = 100 + 1400 = 1500$; $Z = 1500 + 200 + 300 = 2000$ ✓'] },
      { id: 'd-fig', type: 'fig', plot: { w: 440, h: 380, x: [1600, 2500], y: [1600, 2500], stepX: 100, stepY: 100, xLabel: 'Y (output)', yLabel: 'Z (demand)', polylines: [{ pts: [[1600, 1600], [2500, 2500]], color: 'muted', dash: true }, { pts: [[1600, 1680], [2500, 2400]], color: 'navy' }, { pts: [[1600, 1730], [2500, 2450]], color: 'green' }, { pts: [[2000, 1600], [2000, 2000]], color: 'muted', dash: true }, { pts: [[2250, 1600], [2250, 2250]], color: 'muted', dash: true }], lines: [{ from: [2050, 2040], to: [2050, 2090], color: 'green', arrow: true }], dots: [{ at: [2000, 2000], color: 'navy', label: 'A', pos: 'se' }, { at: [2250, 2250], color: 'green', label: 'B', pos: 'nw' }], labels: [{ at: [2390, 2480], text: '45°: Y = Z', color: 'muted', pos: 'w' }, { at: [1700, 1760], text: 'ZZ: 400 + 0.8Y', color: 'navy', pos: 'se' }, { at: [1620, 1930], text: 'ZZ′: 450 + 0.8Y', color: 'green', pos: 'e' }, { at: [2060, 2065], text: '+50', color: 'green', pos: 'e' }] }, alt: 'Keynesian cross (axes start at 1600): demand ZZ = 400 + 0.8Y crosses the 45-degree line at Y = 2000 (point A). Raising government spending by 50 shifts ZZ up to 450 + 0.8Y, and the new equilibrium is Y = 2250 (point B): output rises by five times the shift.' },
      { id: 'd-2', type: 'p', lines: ['The 45° line shows every point where output equals demand; $ZZ$ is flatter (slope $c_1 < 1$) and crosses it once',
        'Below equilibrium, demand exceeds output: inventories run down and firms raise production; above it, unsold stock builds up and firms cut back'] },

      { id: 'e-h', type: 'h', text: 'The multiplier, round by round' },
      { id: 'e-1', type: 'p', lines: ['$G$ rises by 50 (say a building programme). Why does $Y$ rise by 250, not 50?',
        '>round 1: construction output and incomes rise by 50',
        '>round 2: households spend $0.8 \\times 50 = 40$ of that income; output and incomes rise by 40',
        '>round 3: $0.8 \\times 40 = 32$; then 25.6, ...',
        '>total: $50(1 + 0.8 + 0.8^2 + \\dots) = \\dfrac{50}{1 - 0.8} = 250$',
        'A cut in autonomous consumption, a fall in investment, or a fall in exports is multiplied in exactly the same way: this is how a fall in confidence becomes a recession'] },

      { id: 'f-h', type: 'h', text: 'Taxes and the balanced budget multiplier' },
      { id: 'f-1', type: 'p', lines: ['A tax cut of 50 raises disposable income by 50, but only $c_1 \\times 50 = 40$ is spent at first: $\\Delta Y = -\\dfrac{c_1}{1 - c_1}\\Delta T = 4 \\times 50 = 200$',
        '>smaller than the spending multiplier, since part of a tax cut is saved',
        'Raise $G$ and $T$ by 50 each (budget balance unchanged): $\\Delta Y = 5 \\times 50 - 4 \\times 50 = 50$',
        '>the <b>balanced budget multiplier</b> is 1'] },

      { id: 'g-h', type: 'h', text: 'Saving equals investment, and the paradox of thrift' },
      { id: 'g-1', type: 'p', lines: ['Private saving $S = Y_D - C$; public saving $T - G$',
        'From $Y = C + I + G$: $I = S + (T - G)$: investment equals national saving',
        '>an alternative statement of the same equilibrium',
        '<b>Paradox of thrift</b>: households try to save more, so $c_0$ falls by 20',
        '>$Y$ falls by $5 \\times 20 = 100$',
        '>but saving must still equal $I + G - T = 250$: it is unchanged; incomes fell until households could no longer afford to save more',
        '>what is prudent for one family can deepen a recession when everyone does it; e.g. household saving jumped during 2020 lockdowns, part forced (shops shut), part precautionary'] },

      { id: 'h-h', type: 'h', text: 'How big are real multipliers?' },
      { id: 'h-1', type: 'p', lines: ['Real multipliers are much smaller than 5, because each round also leaks into',
        '><b>taxes</b>: with an income tax rate $t$, the multiplier becomes $\\dfrac{1}{1 - c_1(1 - t)}$',
        '><b>imports</b>: with a marginal propensity to import $m$, $\\dfrac{1}{1 - c_1(1 - t) + m}$; the UK imports around 30% of GDP',
        '>and later lessons add interest rates rising (crowding out) and prices rising',
        'Example: $c_1 = 0.8$, $t = 0.3$, $m = 0.25$: multiplier $= \\dfrac{1}{1 - 0.56 + 0.25} = \\dfrac{1}{0.69} \\approx 1.45$',
        'Estimates: the OBR assumes multipliers of around 0.6–1.0 for government spending; they are larger when interest rates are stuck at zero and the economy has spare capacity (2009, 2020)',
        'Policy: the UK cut VAT from 17.5% to 15% for 13 months in 2008–09; the furlough scheme in 2020–21 protected incomes so the multiplier did not run in reverse'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Short run: output = demand; $Z = c_0 + c_1(Y - T) + I + G$',
        '$Y = \\dfrac{1}{1 - c_1}(c_0 + I + G - c_1T)$; the Keynesian cross',
        'Spending multiplier $\\dfrac{1}{1 - c_1}$; tax multiplier $\\dfrac{-c_1}{1 - c_1}$; balanced budget multiplier 1',
        '$I = S + (T - G)$; paradox of thrift',
        'Taxes, imports, interest rates and prices make real multipliers much smaller'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Write $Z$, set $Y = Z$, solve; then find changes with the multiplier; check by recomputing $Z$',
        'Draw the cross with the 45° line, the old and new $ZZ$, and both equilibria'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'With $C = 50 + 0.75(Y - T)$, $I = 150$, $G = 200$ and $T = 200$, find equilibrium output and consumption.', scheme: 'M1 Y = 50 + 0.75(Y − 200) + 150 + 200. M1 0.25Y = 250. A1 Y = 1000. A1 C = 50 + 0.75 × 800 = 650.' },
      { id: 'q2', marks: 6, tex: 'In the economy of question 1, find the change in output if (a) $G$ rises by 40, (b) $T$ falls by 40, (c) both $G$ and $T$ rise by 40. Explain why (a) and (b) differ.', scheme: 'M1 spending multiplier 1/0.25 = 4. A1 (a) +160. M1 tax multiplier −0.75/0.25 = −3. A1 (b) +120. A1 (c) 160 − 120 = +40 (balanced budget multiplier 1). B1 a tax cut is partly saved in the first round (only 30 of 40 spent), while government spending is all demand.' },
      { id: 'q3', marks: 8, tex: 'In the economy of question 1, households become more cautious and $c_0$ falls from 50 to 30. Find the new output, private saving and public saving before and after, and use the results to explain the paradox of thrift.', scheme: 'M1 before: Y_D = 800, C = 650, S = 150, public saving T − G = 0. A1 check S + (T − G) = I = 150. M1 after: Y = 4 × 230 = 920. A1 Y_D = 720, C = 30 + 540 = 570. A1 S = 150, unchanged. B1 public saving unchanged at 0. B1 attempt to save more lowered income by 80 with no rise in total saving. B1 because saving must equal investment, which has not changed.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the use of increased government spending to end a recession in the UK.', scheme: 'Up to 10, levels. Knowledge (up to 3): multiplier mechanism; formula; leakages. Analysis (up to 4): spending raises demand directly and by multiplier rounds; size depends on MPC, tax rate, import share (UK open, so smaller); crowding out via interest rates unless at the zero lower bound or with monetary support; time lags (projects take time) vs automatic stabilisers; spare capacity matters; deficit and debt costs; confidence effects either way; evidence (OBR 0.6–1.0; larger in 2009 and 2020). Evaluation (up to 3): most effective in deep recessions with rates near zero and well-targeted, temporary measures (furlough); less useful when inflation is high or debt costs rising; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
