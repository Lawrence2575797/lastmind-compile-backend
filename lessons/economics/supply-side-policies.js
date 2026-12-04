/* Lesson: Supply-side policies (AQA A-level Economics 7136, 3.2.5.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function pax(x0, y, x) { return [{ t: 'seg', a: [x0, 1], b: [x0, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [x0, 1], b: [x0 + 8.4, 1], arrow: true, color: K, w: 1.6 }, tx([x0, 7.8], y, K, 'e', true), tx([x0 + 8.4, 1], x, K, 'sw', true)]; }
  function meet(l, m) { var x1 = l[0][0], y1 = l[0][1], x2 = l[1][0], y2 = l[1][1], x3 = m[0][0], y3 = m[0][1], x4 = m[1][0], y4 = m[1][1]; var d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4); var t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d; return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]; }
  function guide(p, x0, lx, ly) { return [{ t: 'seg', a: [x0, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: [p[0], 1], b: p, color: M, w: 1.2, dash: true }, { t: 'dot', at: p, color: K }, tx([x0, p[1]], ly, K, 'w', true), tx([p[0], 1], lx, K, 's', true)]; }
  // Laffer: revenue = 4 t (1 - t) scaled; t from 0 to 1 on x = a + 7.6 t
  var a = 1.2, laf = []; for (var i = 0; i <= 40; i++) { var t = i / 40; laf.push([a + 7.6 * t, 1 + 22 * t * (1 - t)]); }
  var b = 11.2, AD = [[b + 0.8, 7.2], [b + 7.8, 1.6]], L1 = [[b + 3.8, 1], [b + 3.8, 7.4]], L2 = [[b + 5.8, 1], [b + 5.8, 7.4]];
  var e1 = meet(AD, L1), e2 = meet(AD, L2);
  var ssFig = { w: 720, h: 330, view: [0, 21, 0, 8.6], items: [].concat(
    pax(a, 'Tax revenue', 'Tax rate'), tx([a + 4.6, 8.35], 'Laffer curve', K, 'c', true),
    { t: 'poly', pts: laf, open: true, color: B, w: 2.6 },
    { t: 'seg', a: [a + 3.8, 1], b: [a + 3.8, 6.5], color: M, w: 1.1, dash: true }, tx([a + 3.8, 1], 't*', K, 's', true),
    tx([a, 1], '0%', K, 'sw', true),
    { t: 'dot', at: [a + 7.6 * 0.75, 1 + 22 * 0.75 * 0.25], color: K }, tx([a + 7.6 * 0.75, 1 + 22 * 0.75 * 0.25], 'X', K, 'ne', true),
    { t: 'dot', at: [a + 7.6 * 0.25, 1 + 22 * 0.25 * 0.75], color: K }, tx([a + 7.6 * 0.25, 1 + 22 * 0.25 * 0.75], 'Y', K, 'nw', true),
    pax(b, 'Price level', 'Real output'), tx([b + 4.6, 8.35], 'Supply-side growth', K, 'c', true),
    { t: 'seg', a: AD[0], b: AD[1], color: B, w: 2.4 }, tx(AD[1], 'AD', B, 'e', true),
    { t: 'seg', a: L1[0], b: L1[1], color: G, w: 2.4 }, tx(L1[1], 'LRAS1', G, 'n', true),
    { t: 'seg', a: L2[0], b: L2[1], color: G, w: 2.4 }, tx(L2[1], 'LRAS2', G, 'n', true),
    { t: 'seg', a: [b + 4.0, 6.6], b: [b + 5.6, 6.6], arrow: true, color: K, w: 1.6 },
    guide(e1, b, 'Y1', 'P1'), guide(e2, b, 'Y2', 'P2')) };

  var LESSON = {
    id: 'supply-side-policies',
    subject: 'economics',
    title: 'Supply-side policies',
    spec: ['3.2.5.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['LRAS depends on the quantity and quality of factors of production and technology',
        'The natural rate of unemployment: frictional + structural',
        'Productivity: output per worker or per hour'] },

      { id: 'b-h', type: 'h', text: 'What supply-side policies aim to do' },
      { id: 'b-1', type: 'p', lines: ['<b>Supply-side policies</b>: government policies that aim to raise the economy’s productive capacity by improving the quantity, quality and efficiency of factors of production and the way markets work',
        '>shift LRAS to the right; raise productivity and trend growth',
        '>lower the natural rate of unemployment',
        '>allow non-inflationary growth: output rises and inflationary pressure falls',
        '>improve international competitiveness (lower unit costs, better quality)',
        'Two approaches',
        '><b>market-based (free-market)</b>: remove barriers so markets work better; reduce the role of the state; sharpen incentives',
        '><b>interventionist</b>: the government corrects market failures by providing or funding education, training, infrastructure and research'] },
      { id: 'b-fig', type: 'fig', geo: ssFig, alt: 'Two panels. Left: Laffer curve showing tax revenue against the tax rate from 0% to 100%, rising to a maximum at t* and then falling. Point Y is at a low tax rate on the rising side; point X is at a high tax rate on the falling side, where a cut in the rate would raise revenue. Right: AD/AS diagram in which LRAS shifts right from LRAS1 to LRAS2 with AD unchanged; real output rises from Y1 to Y2 and the price level falls from P1 to P2.' },

      { id: 'c-h', type: 'h', text: 'Market-based policies' },
      { id: 'c-1', type: 'p', lines: ['<b>Labour market</b>',
        '>cut income tax rates: raise the reward for working longer, taking promotion, entering work (substitution effect)',
        '>reform welfare benefits: make work pay; stronger conditions to search for jobs; Universal Credit’s taper (55%) to reduce the poverty trap',
        '>reduce trade union power (1980s laws on ballots and strikes) to make wages more flexible',
        '>reduce employment regulation (easier hiring and firing, flexible contracts)',
        '>reduce or freeze the minimum wage in real terms (controversial)',
        '<b>Product and capital markets</b>',
        '><b>privatisation</b>: transfer state firms to the private sector to improve incentives and efficiency (BT, British Gas, rail in the 1980s–1990s)',
        '><b>deregulation</b>: remove barriers to entry and red tape (bus deregulation, ‘Big Bang’ in the City in 1986)',
        '>competition policy: stronger competition improves efficiency and innovation',
        '>cut corporation tax: more retained profit for investment; attract multinationals',
        '>encourage enterprise: tax reliefs for start-ups and investors in small firms'] },

      { id: 'd-h', type: 'h', text: 'Interventionist policies' },
      { id: 'd-1', type: 'p', lines: ['<b>Education and training</b>: raise human capital and reduce structural (occupational) unemployment',
        '>apprenticeships, technical qualifications (T-levels), adult retraining, the apprenticeship levy',
        '<b>Infrastructure</b>: transport, broadband, energy networks, housing',
        '>cuts firms’ costs, widens labour markets, helps regions; also raises AD in the short run',
        '<b>Research and development</b>: public funding of science; R&D tax credits for firms (knowledge is a positive externality)',
        '<b>Industrial policy</b>: support for strategic sectors (green energy, life sciences, semiconductors)',
        '<b>Regional policy</b>: investment zones, grants to attract firms to areas of high unemployment',
        '<b>Housing supply and planning reform</b>: helps workers move to where jobs are (geographical mobility)',
        '<b>Health</b>: a healthier workforce; the UK has seen a rise in inactivity due to long-term sickness since 2020'] },

      { id: 'e-h', type: 'h', text: 'Calculations: incentives and productivity' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: does work pay?', lines: ['An unemployed person receives £9,000 a year in benefits',
        'A job pays £16,000 gross; they pay £1,500 in income tax and NI and lose £6,000 of benefits',
        '>net gain from working = 16,000 − 1,500 − 6,000 = <b>£8,500</b>',
        '>participation tax rate = (1,500 + 6,000) ÷ 16,000 = <b>46.9%</b>: almost half of earnings are lost',
        'If the benefit taper is reduced so they keep £3,000 more benefits: gain = £11,500; participation tax rate = 4,500 ÷ 16,000 = 28.1%',
        '>stronger incentive to work: labour supply rises, unemployment and inactivity may fall',
        'Cost to the government: higher benefit spending in the short run'] },
      { id: 'e-ex2', type: 'box', kind: 'example', title: 'Worked example: the value of faster productivity growth', lines: ['Over 15 years, productivity growth of 0.5% a year: 1.005¹⁵ = 1.078: output per hour up <b>7.8%</b>',
        'At 1.5% a year: 1.015¹⁵ = 1.250: up <b>25%</b>',
        '>output per hour about 16% higher (1.250 ÷ 1.078 = 1.16) with the same hours worked',
        'UK productivity grew about 2% a year before 2008 but under 0.5% a year for much of the following decade: the ‘productivity puzzle’'] },
      { id: 'e-1', type: 'p', lines: ['The <b>Laffer curve</b> (diagram above): at a 0% tax rate revenue is zero; at 100% nobody would work in the formal economy, so revenue is again zero',
        '>revenue is maximised at some rate t*',
        '>at a high rate such as X, cutting the rate could <b>raise</b> revenue by encouraging work, enterprise and less avoidance',
        '>at a low rate such as Y, cutting the rate reduces revenue',
        '>where t* is, is disputed: evidence suggests most UK rates are below it, except possibly for very high earners'] },

      { id: 'f-h', type: 'h', text: 'Evaluating supply-side policies' },
      { id: 'f-1', type: 'p', lines: ['Strengths',
        '>raise long-run growth without inflation: the only lasting way to raise living standards',
        '>lower the natural rate of unemployment; reduce trade-offs between objectives',
        '>improve competitiveness and the current account in the long run',
        'Weaknesses',
        '><b>time lags</b>: education and infrastructure take years or decades to pay off',
        '><b>cost</b>: interventionist policies need public money (opportunity cost; borrowing)',
        '><b>uncertain effects</b>: income tax cuts have both substitution and income effects; people may work less if they can reach a target income with fewer hours',
        '><b>inequality</b>: tax cuts for high earners, weaker unions and benefit cuts may widen inequality and poverty',
        '><b>government failure</b>: picking winners in industrial policy; poorly designed training schemes',
        '>privatisation and deregulation can create private monopolies or reduce safety and quality',
        '>do little if the problem is lack of AD: extra capacity sits idle',
        'Supply-side policies also have <b>demand-side effects</b>: infrastructure spending and tax cuts raise AD in the short run'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Supply-side policies</b>: policies to increase productive capacity and the efficiency of markets (LRAS shifts right)',
        '<b>Market-based policies</b>: policies that reduce state intervention and improve incentives',
        '<b>Interventionist policies</b>: government provision or funding to correct supply-side market failures',
        '<b>Laffer curve</b>: the relationship between tax rates and tax revenue',
        '<b>Participation tax rate</b>: the share of earnings lost to taxes and withdrawn benefits when moving into work'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Name a specific policy, then a full chain to LRAS: policy → factor of production/incentive → productivity or labour supply → LRAS',
        'Distinguish market-based from interventionist policies',
        'Evaluate with time lags, cost, inequality, uncertainty of incentives and the need for enough AD'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which one of the following is an interventionist supply-side policy?<br>A: privatising a state-owned firm<br>B: cutting the top rate of income tax<br>C: government funding for apprenticeships<br>D: reducing trade union powers', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'Explain how a supply-side policy can reduce inflationary pressure.', scheme: 'B1 the policy raises productive capacity / productivity, shifting LRAS to the right. B1 so output can rise without a positive output gap / unit costs fall, reducing pressure on prices.' },
      { id: 'q3', marks: 2, tex: 'A person moving into work earning £20,000 pays £2,000 in tax and loses £8,000 of benefits. Calculate their participation tax rate.', scheme: 'B1 (2,000 + 8,000) ÷ 20,000. B1 = 50%.' },
      { id: 'q4', marks: 4, tex: 'With the help of a diagram, explain why a government might cut a tax rate and receive more tax revenue.', scheme: 'B1 Laffer curve diagram. B1 if the tax rate is above the revenue-maximising rate (t*). B1 a cut raises incentives to work, enterprise and investment, and reduces avoidance/evasion, so the tax base grows. B1 the larger base more than offsets the lower rate, so revenue rises.' },
      { id: 'q5', marks: 4, tex: 'Explain how investment in infrastructure can affect both aggregate demand and aggregate supply.', scheme: 'B1 government capital spending is an injection: AD rises in the short run (multiplier). B1 better transport, broadband or energy networks reduce firms’ costs and journey times. B1 widen labour markets and raise productivity. B1 so LRAS shifts right in the long run.' },
      { id: 'q6', marks: 9, tex: 'Explain how market-based supply-side policies can improve the performance of the labour market.', scheme: '9-mark levels. Indicative content: income tax cuts raise incentives (substitution effect); benefit reform and tapers reduce unemployment and poverty traps; reduced union power and flexible contracts increase wage flexibility and reduce real-wage unemployment; deregulation of hiring; effects on labour supply, natural rate, productivity, LRAS; diagrams of labour market or LRAS. Level 3: well-developed chains of reasoning.' },
      { id: 'q7', marks: 15, tex: 'Discuss whether cutting corporation tax is an effective way to increase investment and economic growth in the UK.', scheme: '15-mark levels. Indicative content: higher post-tax returns make more projects profitable; more retained profit; attracts FDI and multinationals; LRAS shifts right; but investment also depends on demand, confidence, interest rates, political stability, skills and infrastructure; UK cut rate from 28% to 19% in 2010s yet business investment stayed weak; lost revenue and opportunity cost; profit shifting; full expensing as an alternative. Evaluation: magnitude and targeting matter; complementary policies. Level 5: balanced analysis with a supported judgement.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that supply-side policies are the most effective way to achieve sustained economic growth.', scheme: '25-mark levels. Analysis for: long-run growth depends on LRAS (labour, capital, technology, institutions); supply-side policies raise productivity, lower natural rate, allow non-inflationary growth, improve competitiveness; examples of education, infrastructure, R&D, competition. Analysis against: long time lags, uncertain effects, cost and opportunity cost; inequality; government failure; extra capacity is unused without enough AD; demand management needed to avoid recessions and hysteresis; growth also depends on global conditions and financial stability. Evaluation: necessary for sustained growth but not sufficient; best combined with stable demand management; which supply-side policies (interventionist vs market-based) depends on the cause of weak productivity; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
