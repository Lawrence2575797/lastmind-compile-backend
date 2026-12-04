/* Lesson: Short-run and long-run aggregate supply (AQA A-level Economics 7136, 3.2.2.5–3.2.2.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push(tx(l[1], lab, c, pos || 'e')); return o; }
  function arrow(a, b, c) { return { t: 'seg', a: a, b: b, arrow: true, color: c || K, w: 1.8 }; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // Keynesian AS: flat at y = 2.2 to x = 4, curving to vertical at x = 7.6
  var kPts = [[1, 2.2], [4, 2.2], [5, 2.4], [5.9, 2.85], [6.6, 3.5], [7.1, 4.4], [7.45, 5.5], [7.6, 7.2]];
  var keynesFig = fig([axes('Price level', 'Real output'),
    { t: 'poly', pts: kPts, open: true, color: R, w: 2.6 }, tx([7.6, 7.2], 'LRAS (Keynesian)', R, 'n', true),
    ln([[1.4, 4.4], [4.6, 1.2]], B, 'AD1', 'e'), ln([[3.0, 5.6], [7.0, 1.6]], B, 'AD2', 'e'), ln([[5.4, 7.4], [9.0, 3.8]], B, 'AD3', 'e'),
    tx([2.4, 2.2], 'spare capacity', M, 's', true), tx([7.7, 6.2], 'full capacity: Yfe', M, 'e', true),
    { t: 'seg', a: [7.6, 1], b: [7.6, 7.2], color: M, w: 1, dash: true }, tx([7.6, 1], 'Yfe', K, 's', true)]);
  var shiftFig = fig([axes('Price level', 'Real output'),
    ln([[1.6, 6.8], [8.8, 1.8]], B, 'AD', 'e'),
    { t: 'seg', a: [4.6, 1], b: [4.6, 7.4], color: G, w: 2.4 }, tx([4.6, 7.4], 'LRAS1', G, 'n'),
    { t: 'seg', a: [6.6, 1], b: [6.6, 7.4], color: G, w: 2.4 }, tx([6.6, 7.4], 'LRAS2', G, 'n'),
    arrow([4.8, 6.6], [6.4, 6.6], K),
    { t: 'seg', a: [1, 4.717], b: [4.6, 4.717], color: M, w: 1.2, dash: true }, tx([1, 4.717], 'P1', K, 'w', true), { t: 'dot', at: [4.6, 4.717], color: K }, tx([4.6, 1], 'Y1', K, 's', true),
    { t: 'seg', a: [1, 3.328], b: [6.6, 3.328], color: M, w: 1.2, dash: true }, tx([1, 3.328], 'P2', K, 'w', true), { t: 'dot', at: [6.6, 3.328], color: K }, tx([6.6, 1], 'Y2', K, 's', true)]);

  var LESSON = {
    id: 'aggregate-supply',
    subject: 'economics',
    title: 'Short-run and long-run aggregate supply',
    spec: ['3.2.2.5', '3.2.2.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['AD/AS diagram: price level against real output',
        'Productivity: output per worker or per hour',
        'The PPF shows the maximum output with given resources and technology'] },

      { id: 'b-h', type: 'h', text: 'Short-run aggregate supply' },
      { id: 'b-1', type: 'p', lines: ['SRAS slopes upward: with factor prices (especially money wages) fixed in the short run, a higher price level raises profit margins, so firms produce more',
        '>also, as output rises towards capacity, firms use overtime and less efficient machines, so costs per unit rise',
        'SRAS <b>shifts</b> when the costs of production change at every level of output',
        '><b>money wages</b>: a rise in wages not matched by productivity shifts SRAS left',
        '><b>raw material and energy prices</b> (oil, gas, food commodities)',
        '><b>the exchange rate</b>: a weaker pound raises the cost of imported inputs',
        '><b>indirect taxes and business taxes</b> (VAT, employer National Insurance)',
        '><b>productivity</b>: higher output per worker lowers unit costs: SRAS shifts right',
        '><b>regulation</b> and compliance costs'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: unit labour costs', lines: ['Unit labour cost = wage cost per worker ÷ output per worker',
        'Wages rise 5% while productivity rises 2%',
        '>new unit labour cost = 1.05 ÷ 1.02 = 1.029: up about <b>2.9%</b> (approximately 5 − 2 = 3%)',
        '>SRAS shifts left (costs per unit up)',
        'If productivity had also risen 5%, unit labour costs would be unchanged: wage growth matched by productivity is not inflationary'] },

      { id: 'c-h', type: 'h', text: 'Long-run aggregate supply' },
      { id: 'c-1', type: 'p', lines: ['LRAS shows the economy’s <b>productive potential</b>: the output it can produce when all resources are fully employed',
        'It depends on the <b>quantity and quality of the factors of production</b> and how efficiently they are combined',
        '><b>labour</b>: size of the workforce (population, migration, participation, retirement age) and its skills (education, training)',
        '><b>capital</b>: the stock of machinery, buildings, infrastructure (built by investment)',
        '><b>technology and innovation</b>: more output from the same inputs',
        '><b>enterprise</b> and management quality',
        '><b>institutions</b>: property rights, the rule of law, competition, the tax and benefit system, labour market flexibility',
        '><b>land and natural resources</b> (discoveries such as North Sea oil in the 1970s)',
        'A rightward shift of LRAS is long-run economic growth (outward shift of the PPF)'] },
      { id: 'c-fig', type: 'fig', geo: shiftFig, alt: 'Classical LRAS is vertical. An increase in productive capacity shifts it right from LRAS1 to LRAS2. With unchanged AD, real output rises from Y1 to Y2 and the price level falls from P1 to P2.' },
      { id: 'c-2', type: 'p', lines: ['With AD unchanged, an increase in LRAS raises real output and <b>reduces</b> the price level',
        '>in practice AD also grows, so supply-side growth means output rises with little inflation'] },

      { id: 'd-h', type: 'h', text: 'Two views of long-run aggregate supply' },
      { id: 'd-1', type: 'p', lines: ['<b>Classical (free-market) view</b>: LRAS is <b>vertical</b> at full-employment output',
        '>markets clear: if there is unemployment, wages fall until all who want work are hired',
        '>so in the long run the economy returns to full employment by itself',
        '>raising AD in the long run only raises the price level; only supply-side policies raise output',
        '<b>Keynesian view</b>: the AS curve has three sections'] },
      { id: 'd-fig', type: 'fig', geo: keynesFig, alt: 'Keynesian AS: horizontal at low output where there is lots of spare capacity, then curving upward, then vertical at full-capacity output Yfe. AD1 crosses in the flat section, AD2 in the curved section, AD3 in the vertical section.' },
      { id: 'd-2', type: 'p', lines: ['<b>Horizontal</b> section (AD1): mass unemployment and spare capacity; firms can raise output without raising prices',
        '>a rise in AD raises output only; no inflation',
        '<b>Upward-sloping</b> section (AD2): bottlenecks appear in some industries and skills; costs start to rise',
        '>a rise in AD raises both output and prices',
        '<b>Vertical</b> section (AD3): full capacity; a rise in AD only raises prices',
        'Keynes argued that wages are “sticky” downwards, so an economy could stay in a deep recession for years (the 1930s): the government should raise AD',
        'Today most economists accept that the long run may be a long time away, and that demand matters in the short and medium run, while supply determines long-run growth'] },

      { id: 'e-h', type: 'h', text: 'Hysteresis' },
      { id: 'e-1', type: 'p', lines: ['A long recession can <b>reduce</b> LRAS itself',
        '>workers unemployed for a long time lose skills and contacts, and may leave the labour force',
        '>firms cancel investment, so the capital stock shrinks',
        'So a demand shock can have lasting supply-side effects: a reason for preventing deep recessions'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Short-run aggregate supply</b>: total output firms plan to supply at each price level, with factor prices fixed',
        '<b>Long-run aggregate supply</b>: the productive potential of the economy when all factors are fully employed',
        '<b>Unit labour cost</b>: the labour cost of producing one unit of output: wages divided by productivity',
        '<b>Hysteresis</b>: when a temporary fall in demand causes a lasting fall in productive capacity'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['SRAS shifts with costs; LRAS shifts with the quantity and quality of resources',
        'Choose the classical or Keynesian LRAS and say why; show where AD meets it',
        'Evaluate demand-side policy using the amount of spare capacity'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which one of the following is most likely to shift the long-run aggregate supply curve to the right?<br>A: a fall in interest rates<br>B: an increase in the price level<br>C: an increase in the skills of the workforce<br>D: a rise in consumer confidence', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'Distinguish between a shift in short-run aggregate supply and a shift in long-run aggregate supply.', scheme: 'B1 SRAS shifts with changes in costs of production (wages, raw materials, taxes) at given capacity. B1 LRAS shifts with changes in productive capacity (quantity/quality of factors, technology).' },
      { id: 'q3', marks: 2, tex: 'Average wages rise by 6% and output per worker rises by 1.5%. Calculate the approximate percentage change in unit labour costs.', scheme: 'M1 1.06 ÷ 1.015 = 1.044. A1 about 4.4% (approximately 6 − 1.5 = 4.5% accepted).' },
      { id: 'q4', marks: 4, tex: 'Explain two factors that could cause short-run aggregate supply to shift to the left.', scheme: 'For each (2 × 2): B1 factor (higher wages, higher energy/raw material prices, weaker exchange rate raising import costs, higher indirect/business taxes, falling productivity, regulation). B1 mechanism: higher cost per unit at every output level, so less supplied at each price level.' },
      { id: 'q5', marks: 4, tex: 'Explain why, according to the Keynesian view, an increase in aggregate demand may raise real output without causing inflation.', scheme: 'B1 Keynesian AS is horizontal when there is large spare capacity. B1 unemployed workers and idle capital can be used without bidding up costs. B1 so firms increase output at the same price level. B1 as the economy approaches full capacity bottlenecks raise prices; diagram may be credited.' },
      { id: 'q6', marks: 9, tex: 'Explain the main factors that determine the position of the long-run aggregate supply curve.', scheme: '9-mark levels. Indicative content: quantity of labour (population, migration, participation), quality (education, skills, health), capital stock and investment, technology and innovation, enterprise, institutions and incentives (tax, regulation, property rights), natural resources; how each changes productive capacity; LRAS shift and PPF. Level 3: several factors with developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Using diagrams, compare the classical and Keynesian views of long-run aggregate supply.', scheme: '15-mark levels. Indicative content: classical vertical LRAS at full employment; flexible wages and prices; self-correction; AD affects only prices in long run; Keynesian AS with horizontal, rising and vertical sections; sticky wages; spare capacity; demand management effective in recession; diagrams for both; policy implications; hysteresis. Level 5: accurate diagrams and developed comparison.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that the UK’s weak productivity growth since 2008 shows that supply-side factors, not demand, are the main constraint on economic growth.', scheme: '25-mark levels. Analysis for: productivity puzzle (output per hour growing much slower than pre-2008); low business investment, skills gaps, weak infrastructure, planning constraints, regional disparities; LRAS barely shifting; inflation in 2022 when demand recovered suggests capacity limits; labour shortages and inactivity. Analysis against: weak demand after 2008 and austerity may have reduced investment and caused hysteresis; uncertainty (Brexit) depressed investment; demand and supply interact (accelerator); low interest rates kept unproductive firms alive; measurement issues. Evaluation: both matter; demand weakness may have damaged supply; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
