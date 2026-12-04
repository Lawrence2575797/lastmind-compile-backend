/* Lesson: The National Minimum Wage (AQA A-level Economics 7136, 3.1.6.6). Built by scripts/build-lessons.js. */
(function (root) {
  // two-panel diagram helpers: 20 × 8.6 view, panel origins at x = 1.2 and 11.2
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function panel(ox, title) { return [{ t: 'seg', a: [ox, 1], b: [ox, 7.6], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [ox, 1], b: [ox + 8.2, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [ox, 7.6], text: 'Wage', pos: 'e', small: true }, { t: 'text', at: [ox + 8.2, 1], text: 'Workers', pos: 'sw', small: true }, { t: 'text', at: [ox + 4.2, 8.2], text: title, pos: 'c' }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function sg(a, b, c, lab, pos, w) { return [{ t: 'seg', a: a, b: b, color: c, w: w || 2.4 }, tx(b, lab, c, pos || 'e')]; }
  function dv(x, y, lab) { return [{ t: 'seg', a: [x, y], b: [x, 1], color: M, w: 1.2, dash: true }, tx([x, 1], lab, K, 's', true), { t: 'dot', at: [x, y], color: K }]; }
  function hz(ox, x, y, lab) { return [{ t: 'seg', a: [ox, y], b: [x, y], color: M, w: 1.2, dash: true }, tx([ox, y], lab, K, 'w', true)]; }
  var o2 = 11.2;
  function S2(u) { return 1.5 + 0.5 * u; } function MCL(u) { return 1.5 + u; } function MRP(u) { return 7.2 - 0.6 * u; }
  var nmwFig = { w: 720, h: 330, view: [0, 20, 0, 8.6], items: [].concat(
    panel(1.2, 'Competitive labour market'),
    sg([1.8, 7.2], [8.8, 2], B, 'D', 'e'), sg([1.8, 1.8], [8.8, 6.6], R, 'S', 'e'),
    sg([1.2, 5.4], [9.2, 5.4], G, 'NMW', 'n', 2), hz(1.2, 5.58, 4.39, 'We'), dv(5.58, 4.39, 'Le'), dv(4.22, 5.4, 'L1'), dv(7.05, 5.4, 'L2'),
    tx([5.63, 5.4], 'unemployment', R, 'n', true),
    panel(o2, 'Monopsony'),
    sg([o2 + 0.3, MRP(0.3)], [o2 + 8, MRP(8)], B, 'MRP', 'e'), sg([o2, S2(0)], [o2 + 8, S2(8)], R, 'S', 'e'), sg([o2, MCL(0)], [o2 + 5.5, MCL(5.5)], R, 'MCL', 'n'),
    sg([o2, 3.8], [o2 + 4.6, 3.8], G, '', 'n', 3), tx([o2 + 0.2, 3.8], 'NMW', G, 'n', true),
    hz(o2, o2 + 3.5625, S2(3.5625), 'Wm'), dv(o2 + 3.5625, S2(3.5625), 'Lm'), dv(o2 + 4.6, 3.8, 'L1')) };

  var LESSON = {
    id: 'minimum-wage',
    subject: 'economics',
    title: 'The National Minimum Wage',
    spec: ['3.1.6.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A price floor set above equilibrium creates a surplus',
        'Competitive labour market: wage where D (MRP) = S',
        'Monopsony: employment where MCL = MRP, wage read from the supply curve, below the competitive level'] },

      { id: 'b-h', type: 'h', text: 'The UK minimum wage' },
      { id: 'b-1', type: 'p', lines: ['A legal minimum hourly wage, introduced in the UK in April 1999 at £3.60',
        '>the rate for workers aged 21 and over is called the <b>National Living Wage (NLW)</b>',
        '>£12.21 an hour from April 2025; £12.71 from April 2026',
        '>lower rates for 18–20 year olds, 16–17 year olds and apprentices',
        'Rates are recommended by the <b>Low Pay Commission</b> and set by the government',
        '>target: the NLW at <b>two-thirds of median hourly earnings</b> (reached in 2024)',
        'It is a <b>price floor</b> in the labour market: it only has an effect if it is above the wage the market would set',
        'It is different from the voluntary <b>Real Living Wage</b>, calculated from living costs and paid by accredited employers'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: what a rise is worth', lines: ['NLW rises from £12.21 to £12.71',
        '>percentage rise = (12.71 − 12.21) ÷ 12.21 × 100 = 0.50 ÷ 12.21 × 100 = <b>4.1%</b>',
        '>a full-time worker on 37.5 hours a week for 52 weeks gains 0.50 × 37.5 × 52 = <b>£975 a year</b> before tax',
        'Real terms: if inflation is 3%, the real rise is roughly 4.1 − 3 = <b>1.1%</b>'] },

      { id: 'c-h', type: 'h', text: 'Effects in a competitive labour market' },
      { id: 'c-fig', type: 'fig', geo: nmwFig, alt: 'Left: in a competitive labour market a minimum wage above We cuts the number employed from Le to L1 and raises labour supplied to L2, giving unemployment L2 − L1. Right: under monopsony, a minimum wage above Wm makes the marginal cost of labour flat at the minimum wage, so employment rises from Lm to L1.' },
      { id: 'c-1', type: 'p', lines: ['Left diagram: the minimum wage is set above the equilibrium wage We',
        '>employers move up the demand (MRP) curve: employment <b>falls</b> from Le to L1',
        '>more people want to work at the higher wage: supply rises to L2',
        '>the gap L2 − L1 is <b>unemployment</b> (a surplus of labour)',
        'Size of the job loss depends on',
        '>how far above equilibrium the minimum wage is set',
        '>the <b>elasticity of demand for labour</b>: larger where labour is a big share of costs and easily replaced (hospitality, retail, care)',
        'Those who keep jobs earn more; those who lose them or cannot find work lose'] },

      { id: 'd-h', type: 'h', text: 'Effects under monopsony' },
      { id: 'd-1', type: 'p', lines: ['Right diagram: a monopsony employer pays Wm and hires Lm',
        'With a minimum wage above Wm, the employer can hire any worker up to the supply curve at the minimum wage',
        '>its MCL becomes <b>horizontal</b> at the minimum wage (it no longer has to raise everyone’s pay to hire one more)',
        '>it hires where the new MCL meets MRP, or where the minimum wage meets supply, whichever is smaller',
        '>so <b>both wages and employment rise</b> (Lm to L1)',
        'This is the same logic as a union facing a monopsonist',
        'Evidence: since 1999 UK studies (Low Pay Commission, academic research) found little or no overall job loss, consistent with employer wage-setting power in low-pay sectors'] },

      { id: 'e-h', type: 'h', text: 'Wider costs and benefits' },
      { id: 'e-1', type: 'p', lines: ['Benefits',
        '>raises incomes of the lowest paid; reduces in-work poverty and inequality',
        '>raises incentives to work (bigger gap between work and benefits) and so may raise participation',
        '>may raise productivity: firms invest in training and capital; workers are more motivated (efficiency wage effect); lower staff turnover',
        '>reduces exploitation by monopsony employers',
        '>higher spending by low-paid households raises aggregate demand',
        '>can reduce spending on in-work benefits (Universal Credit)',
        'Costs',
        '>unemployment where labour markets are competitive and demand for labour is elastic, especially for young and low-skilled workers',
        '>higher costs passed on as higher prices (cost-push inflation), or lower profits and less investment',
        '>fewer hours, fewer perks, more automation, more informal working',
        '>a single national rate ignores regional differences: a bigger effect where wages are low (e.g. parts of Wales and the North East) than in London',
        '>poorly targeted at poverty: many minimum-wage earners are second earners in non-poor households, while many poor households have no one in work'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>National Minimum Wage</b>: the legal minimum hourly wage employers must pay',
        '<b>National Living Wage</b>: the UK minimum wage rate for workers aged 21 and over',
        '<b>Price floor</b>: a legal minimum price set above the equilibrium price',
        '<b>Efficiency wage</b>: a wage above the market rate paid to raise motivation and productivity and reduce turnover'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw both cases: competitive (unemployment) and monopsony (employment can rise)',
        'Effects depend on the level set relative to the market wage, and on the elasticity of demand for labour',
        'Use UK evidence and distinguish groups: young workers, regions, sectors'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'In a perfectly competitive labour market, a minimum wage set above the equilibrium wage will<br>A: increase employment<br>B: have no effect on employment<br>C: reduce employment and create a surplus of labour<br>D: reduce the supply of labour', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'Explain why a minimum wage set below the market wage has no effect.', scheme: 'B1 a price floor below equilibrium does not bind / employers already pay more. B1 so the wage stays at the equilibrium and employment is unchanged.' },
      { id: 'q3', marks: 2, tex: 'The minimum wage rises from £11.44 to £12.21. Calculate the percentage increase to one decimal place.', scheme: 'M1 (12.21 − 11.44) ÷ 11.44 × 100 = 0.77 ÷ 11.44 × 100. A1 6.7%.' },
      { id: 'q4', marks: 4, tex: 'In a competitive labour market, demand is L = 1000 − 50W and supply is L = 100 + 40W. A minimum wage of £12 is introduced. Calculate the equilibrium wage and the unemployment created.', scheme: 'M1 1000 − 50W = 100 + 40W, W = £10. M1 at £12: demand = 1000 − 600 = 400. M1 supply = 100 + 480 = 580. A1 unemployment = 180 (employment falls from 500 to 400).' },
      { id: 'q5', marks: 4, tex: 'Explain how a minimum wage might increase labour productivity.', scheme: 'B1 higher pay raises motivation/effort (efficiency wage). B1 lower staff turnover reduces hiring and training costs, keeps experienced workers. B1 higher labour costs encourage firms to invest in training and capital. B1 so output per worker rises; may offset higher wage costs.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain how a minimum wage could increase both wages and employment in a monopsony labour market.', scheme: '9-mark levels. Indicative content: monopsony outcome (MCL = MRP, wage from supply curve, Wm, Lm); minimum wage above Wm makes MCL horizontal up to the supply curve; employer hires more because extra workers no longer raise the wage bill of existing workers; employment rises to where minimum wage meets supply (if below MRP); diagram; limit: set too high, employment falls. Level 3: accurate diagram with new MCL and developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain the possible effects of a large increase in the National Living Wage on firms and workers.', scheme: '15-mark levels. Indicative content: workers: higher pay, less in-work poverty, incentives to work; possible job losses, fewer hours, reduced perks, harder for young/low-skilled to get jobs (competitive diagram); monopsony: employment may rise (diagram); firms: higher costs, lower profits, higher prices, automation, investment in training, productivity gains, lower turnover; differences by sector (hospitality, care) and region; elasticity of labour demand. Level 5: developed analysis of both groups with diagrams.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that raising the National Living Wage is the best way to reduce poverty in the UK.', scheme: '25-mark levels. Analysis for: raises incomes of the low paid, reduces in-work poverty, low cost to government, can raise employment under monopsony, productivity effects, demand effects, UK evidence of little job loss. Analysis against: unemployment risk where markets are competitive, especially young/low-skilled and low-wage regions; poorly targeted (many poor households have no earner; many low-paid are not in poor households); price rises hit poor consumers; alternatives: Universal Credit and benefits, tax credits/income tax thresholds, childcare, housing supply, education and training, regional policy. Evaluation: depends on level relative to median wage, labour market structure, causes of poverty (worklessness vs low pay), complementarity with other policies; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
