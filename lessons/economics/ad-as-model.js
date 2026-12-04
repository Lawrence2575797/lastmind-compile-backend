/* Lesson: Aggregate demand and aggregate supply analysis (AQA A-level Economics 7136, 3.2.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }); return o; }
  function guide(p, lx, ly) { var o = [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, { t: 'dot', at: p, color: K }]; if (ly) o.push({ t: 'text', at: [1, p[1]], text: ly, pos: 'w', small: true }); if (lx) o.push({ t: 'text', at: [p[0], 1], text: lx, pos: 's', small: true }); return o; }
  function arrow(a, b, c) { return { t: 'seg', a: a, b: b, arrow: true, color: c || K, w: 1.8 }; }
  function meet(l, m) { var a = l[0], b = l[1], c = m[0], d = m[1]; var s1 = (b[1] - a[1]) / (b[0] - a[0]), s2 = (d[1] - c[1]) / (d[0] - c[0]); var x = (c[1] - a[1] + s1 * a[0] - s2 * c[0]) / (s1 - s2); return [x, a[1] + s1 * (x - a[0])]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var AD1 = [[1.6, 6.8], [8.4, 2]], AD2 = [[2.8, 7.2], [9.4, 2.54]], SR1 = [[1.6, 1.8], [8.6, 6.8]], SR2 = [[1.6, 3.2], [7.6, 7.5]];
  var e0 = meet(AD1, SR1), eD = meet(AD2, SR1), eS = meet(AD1, SR2);
  var basicFig = fig([axes('Price level', 'Real output'), ln(AD1, B, 'AD', 'e'), ln(SR1, R, 'SRAS', 'e'), { t: 'seg', a: [e0[0], 1], b: [e0[0], 7.4], color: G, w: 2.4 }, { t: 'text', at: [e0[0], 7.4], text: 'LRAS', color: G, pos: 'n' },
    guide(e0, 'Yfe', 'P')]);
  var demandFig = fig([axes('Price level', 'Real output'), ln(AD1, B, 'AD1', 'e'), ln(AD2, B, 'AD2', 'e'), ln(SR1, R, 'SRAS', 'e'),
    guide(e0, 'Y1', 'P1'), guide(eD, 'Y2', 'P2'), arrow([4.0, 6.0], [5.1, 6.0])]);
  var supplyFig = fig([axes('Price level', 'Real output'), ln(AD1, B, 'AD', 'e'), ln(SR1, R, 'SRAS1', 'e'), ln(SR2, R, 'SRAS2', 'n'),
    guide(e0, 'Y1', 'P1'), guide(eS, 'Y2', 'P2'), arrow([6.4, 5.2], [5.6, 5.9])]);

  var LESSON = {
    id: 'ad-as-model',
    subject: 'economics',
    title: 'Aggregate demand and aggregate supply analysis',
    spec: ['3.2.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Demand and supply in a single market; equilibrium; shifts vs movements',
        'The circular flow: injections and withdrawals',
        'Real output (real GDP) and the price level (an index such as the GDP deflator or CPI)'] },

      { id: 'b-h', type: 'h', text: 'Aggregate demand' },
      { id: 'b-1', type: 'p', lines: ['<b>Aggregate demand (AD)</b>: total planned spending on a country’s goods and services at each price level'] },
      { id: 'b-eq', type: 'eq', tex: 'AD = C + I + G + (X - M)' },
      { id: 'b-2', type: 'p', lines: ['C: consumption; I: investment; G: government spending; X − M: net exports',
        'The AD curve slopes <b>downward</b>: a lower price level raises real spending. It is not like a market demand curve (no substitution between goods); there are three reasons',
        '><b>Wealth (real balance) effect</b>: a lower price level raises the real value of people’s money and savings, so they spend more',
        '><b>Interest rate effect</b>: a lower price level means people need less money for transactions, so interest rates tend to fall, encouraging borrowing for consumption and investment',
        '><b>International trade effect</b>: a lower domestic price level makes exports cheaper and imports relatively dearer, so net exports rise',
        'A change in the price level causes a <b>movement along</b> AD; a change in any component of AD at a given price level <b>shifts</b> it'] },

      { id: 'c-h', type: 'h', text: 'Aggregate supply' },
      { id: 'c-1', type: 'p', lines: ['<b>Short-run aggregate supply (SRAS)</b>: total planned output at each price level, with factor prices (especially wages) fixed',
        '>slopes upward: when the price level rises but costs are fixed, production is more profitable, so firms produce more',
        '>shifts with costs of production: wages, raw material and energy prices, taxes on firms, productivity, the exchange rate (import costs)',
        '<b>Long-run aggregate supply (LRAS)</b>: the economy’s productive capacity when all factor markets have adjusted',
        '>the classical view: <b>vertical</b> at the full-employment (potential) level of output, Yfe: in the long run output depends on the quantity and quality of resources and technology, not the price level',
        '>shifts with productive capacity: labour force, skills, capital stock, technology, institutions (see the aggregate supply lesson)',
        'The LRAS position is the same idea as the PPF frontier: its rightward shift is long-run economic growth'] },
      { id: 'c-fig', type: 'fig', geo: basicFig, alt: 'AD slopes down, SRAS slopes up, and LRAS is vertical at full-employment output Yfe. All three meet at the price level P: long-run equilibrium.' },

      { id: 'd-h', type: 'h', text: 'Macroeconomic equilibrium' },
      { id: 'd-1', type: 'p', lines: ['Short-run equilibrium: where <b>AD = SRAS</b>: determines real output and the price level',
        'Long-run equilibrium: where AD, SRAS and LRAS meet: output at its potential (full employment)',
        'Output can be below potential (a negative output gap: spare capacity, unemployment) or above it (a positive output gap: inflationary pressure) in the short run'] },

      { id: 'e-h', type: 'h', text: 'Demand-side shocks' },
      { id: 'e-fig', type: 'fig', geo: demandFig, alt: 'AD shifts right from AD1 to AD2 along an upward-sloping SRAS. Real output rises from Y1 to Y2 and the price level rises from P1 to P2.' },
      { id: 'e-1', type: 'p', lines: ['A rise in any component of AD (e.g. a cut in interest rates raising C and I, a rise in G, a fall in the pound raising X)',
        '>AD shifts right: real output <b>rises</b> (Y1 to Y2), and the price level <b>rises</b> (P1 to P2)',
        '>more jobs, but some inflation',
        '>the split between output and prices depends on the slope of SRAS (how much spare capacity there is)',
        'A fall in AD (e.g. a collapse in confidence, as in 2008) does the reverse: output and employment fall; inflation falls'] },

      { id: 'f-h', type: 'h', text: 'Supply-side shocks' },
      { id: 'f-fig', type: 'fig', geo: supplyFig, alt: 'SRAS shifts left from SRAS1 to SRAS2 after a rise in costs. Real output falls from Y1 to Y2 while the price level rises from P1 to P2.' },
      { id: 'f-1', type: 'p', lines: ['A rise in costs (e.g. oil and gas prices after Russia’s invasion of Ukraine in 2022)',
        '>SRAS shifts left: the price level <b>rises</b> and real output <b>falls</b>',
        '>this combination of inflation and falling output is <b>stagflation</b> (as in the 1970s oil shocks)',
        '>a dilemma for policy: stimulating AD would worsen inflation; tightening would deepen the fall in output',
        'A fall in costs (cheaper energy, higher productivity) shifts SRAS right: lower prices and more output'] },
      { id: 'f-ex', type: 'box', kind: 'example', title: 'Worked example: reading an AD/AS change', lines: ['Before: real GDP £2000bn, price index 120. After an AD shift: real GDP £2040bn, price index 123',
        '>real output rises by 40 ÷ 2000 × 100 = <b>2%</b>',
        '>the price level rises by 3 ÷ 120 × 100 = <b>2.5%</b>',
        '>nominal GDP rises from 2000 × 1.20 = £2400bn to 2040 × 1.23 = £2509.2bn: up <b>4.55%</b>, roughly 2 + 2.5',
        'After a supply shock instead: real GDP £1980bn, price index 126: output −1%, prices +5%: stagflation'] },

      { id: 'g-h', type: 'h', text: 'Demand-side and supply-side policies' },
      { id: 'g-1', type: 'p', lines: ['<b>Demand-side policies</b> shift AD: fiscal policy (G, taxes) and monetary policy (interest rates, QE)',
        '>effective in the short run when there is spare capacity; mainly affect prices if output is at potential',
        '<b>Supply-side policies</b> shift LRAS (and SRAS): education, training, infrastructure, tax and labour market reforms',
        '>raise productive capacity: more output with less inflation, but take time'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Aggregate demand</b>: total planned spending on an economy’s goods and services at each price level: C + I + G + (X − M)',
        '<b>Short-run aggregate supply</b>: total planned output at each price level when factor prices are fixed',
        '<b>Long-run aggregate supply</b>: the economy’s potential output when all resources are fully employed',
        '<b>Macroeconomic equilibrium</b>: where aggregate demand equals aggregate supply',
        '<b>Stagflation</b>: rising inflation together with falling or stagnant output and rising unemployment'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Label axes “price level” and “real output” (not price and quantity)',
        'Explain why AD slopes down with the three effects, not with market demand reasoning',
        'For every shock, state effects on output, the price level, unemployment and inflation'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which one of the following would shift the short-run aggregate supply curve to the left?<br>A: a fall in interest rates<br>B: a rise in world oil prices<br>C: an increase in government spending<br>D: an increase in labour productivity', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Give two reasons why the aggregate demand curve slopes downward.', scheme: 'B1 each, up to 2: wealth/real balance effect; interest rate effect; international trade (net exports) effect; each briefly explained.' },
      { id: 'q3', marks: 2, tex: 'Real GDP rises from £1900bn to £1957bn and the price index rises from 110 to 113.3. Calculate the percentage change in real output and in the price level.', scheme: 'B1 57 ÷ 1900 × 100 = 3%. B1 3.3 ÷ 110 × 100 = 3%.' },
      { id: 'q4', marks: 4, tex: 'Explain the difference between a movement along and a shift of the aggregate demand curve.', scheme: 'B1 movement: caused by a change in the price level. B1 e.g. lower price level raises real spending via wealth/interest/trade effects. B1 shift: caused by a change in a component of AD at every price level (C, I, G, X − M). B1 example: lower interest rates or higher government spending shift AD right.' },
      { id: 'q5', marks: 4, tex: 'Using an AD/AS diagram or otherwise, explain the effect of a large rise in energy prices on real output and the price level.', scheme: 'B1 energy is a cost of production for most firms. B1 SRAS shifts left. B1 price level rises (cost-push inflation). B1 real output falls, unemployment rises: stagflation; size depends on AD response.' },
      { id: 'q6', marks: 9, tex: 'Using an AD/AS diagram, explain how an increase in government spending affects real output and the price level.', scheme: '9-mark levels. Indicative content: G is a component of AD; AD shifts right; movement along SRAS; real output and price level rise; multiplier effects; size depends on spare capacity (slope of SRAS / Keynesian LRAS); employment rises; at full capacity mainly inflation; crowding out possible. Level 3: accurate diagram and developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain the difference between demand-side and supply-side shocks and why supply-side shocks create a difficult dilemma for policymakers.', scheme: '15-mark levels. Indicative content: demand shocks shift AD (output and prices move in the same direction); supply shocks shift SRAS (output and prices move in opposite directions); diagrams; examples (2008, Covid, 2022 energy shock, 1970s oil); stagflation; dilemma: expansionary policy worsens inflation, contractionary policy worsens unemployment; central bank response depends on second-round effects and expectations. Level 5: developed analysis with diagrams.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that demand-side policies are more effective than supply-side policies at improving macroeconomic performance.', scheme: '25-mark levels. Analysis for demand-side: quick effect on output and jobs in recession, closes negative output gaps, monetary policy flexible, multiplier; examples (2008, 2020). Analysis for supply-side: raise LRAS, long-run growth without inflation, improve competitiveness and current account, productivity; demand-side limited at full capacity (inflation), crowding out, debt, time lags, liquidity trap. Evaluation: depends on the state of the economy (output gap), time horizon, type of shock, policy credibility; best used together; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
