/* Lesson: How markets allocate resources, and what market failure is (AQA A-level Economics 7136, 3.1.8.1–3.1.8.2). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }); return o; }
  function guide(p, lx, ly) { var o = [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, { t: 'dot', at: p, color: K }]; if (ly) o.push({ t: 'text', at: [1, p[1]], text: ly, pos: 'w', small: true }); if (lx) o.push({ t: 'text', at: [p[0], 1], text: lx, pos: 's', small: true }); return o; }
  function arrow(a, b, c) { return { t: 'seg', a: a, b: b, arrow: true, color: c || K, w: 1.8 }; }
  function meet(l, m) { var a = l[0], b = l[1], c = m[0], d = m[1]; var s1 = (b[1] - a[1]) / (b[0] - a[0]), s2 = (d[1] - c[1]) / (d[0] - c[0]); var x = (c[1] - a[1] + s1 * a[0] - s2 * c[0]) / (s1 - s2); return [x, a[1] + s1 * (x - a[0])]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var D1 = [[1.6, 6.6], [8.2, 1.8]], D2 = [[2.8, 7.2], [9.4, 2.4]], S = [[1.6, 1.8], [8.8, 6.8]];
  var e1 = meet(D1, S), e2 = meet(D2, S);
  var signalFig = fig([axes('Price', 'Quantity'), ln(S, R, 'S', 'e'), ln(D1, B, 'D1', 'e'), ln(D2, B, 'D2', 'e'),
    guide(e1, 'Q1', 'P1'), guide(e2, 'Q2', 'P2'), arrow([5.2, 5.6], [6.3, 5.6]), { t: 'text', at: [7.3, 3.6], text: 'shortage at P1', color: M, pos: 'e', small: true }]);

  var LESSON = {
    id: 'price-mechanism',
    subject: 'economics',
    title: 'How markets allocate resources, and what market failure is',
    spec: ['3.1.8.1', '3.1.8.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The economic problem: unlimited wants, scarce resources, so choices must be made: what, how and for whom to produce',
        'Demand, supply and equilibrium; shifts and movements',
        'Consumer and producer surplus; allocative efficiency where P = MC'] },

      { id: 'b-h', type: 'h', text: 'The three functions of prices' },
      { id: 'b-1', type: 'p', lines: ['In a market economy, millions of separate decisions are coordinated by prices, without anyone in charge',
        '>Adam Smith (1776): the <b>invisible hand</b>: self-interested buyers and sellers are led to serve others',
        '>Hayek (1945): prices carry <b>information</b> that no planner could collect',
        '<b>1. Signalling</b>: a price change tells buyers and sellers that conditions have changed',
        '>a rising price signals that a good has become scarcer or more wanted',
        '<b>2. Incentive</b>: a higher price makes it more profitable to produce, so firms supply more and new firms enter; a lower price encourages consumers to buy more',
        '>resources (labour, capital) move towards goods whose prices and profits are rising',
        '<b>3. Rationing</b>: when a good is scarce, a higher price reduces quantity demanded so the limited supply goes to those most willing and able to pay',
        'Together these answer the three questions: <b>what</b> to produce (what consumers pay for), <b>how</b> (the cheapest method, to maximise profit), <b>for whom</b> (those with income to spend)'] },

      { id: 'c-h', type: 'h', text: 'An example: the market responds to a rise in demand' },
      { id: 'c-fig', type: 'fig', geo: signalFig, alt: 'Demand shifts right from D1 to D2. At the old price P1 there is a shortage; the price rises to P2 and quantity rises from Q1 to Q2 along the supply curve.' },
      { id: 'c-1', type: 'p', lines: ['Demand for electric bikes rises (D1 to D2)',
        '>at P1 there is a <b>shortage</b>: waiting lists form',
        '><b>rationing</b>: the price rises, so some buyers drop out (movement along D2)',
        '><b>signalling and incentive</b>: higher prices and profits make existing firms expand output and attract new firms (movement along S)',
        '>new equilibrium P2, Q2: more resources are now used to make e-bikes',
        'In the long run, entry and new capacity shift supply right, bringing price back down'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: how far supply responds', lines: ['The price of a good rises by 20% after demand increases. Price elasticity of supply is 1.5',
        '>% change in quantity supplied = PES × % change in price = 1.5 × 20 = <b>30%</b>',
        'If PES were 0.2 (e.g. a crop already planted): only 0.2 × 20 = 4%, so the price must rise much further to ration the good'] },

      { id: 'd-h', type: 'h', text: 'Market failure' },
      { id: 'd-1', type: 'p', lines: ['<b>Market failure</b>: when the price mechanism fails to allocate resources efficiently, or allocates them inequitably',
        '>resources are misallocated: too much or too little of some goods is produced, so welfare is not maximised (P ≠ MSC)',
        '<b>Complete (missing) market failure</b>: the market does not supply the good at all',
        '>e.g. public goods such as street lighting or national defence',
        '<b>Partial market failure</b>: the market supplies the good, but in the wrong quantity or at the wrong price',
        '>e.g. too much pollution, too little vaccination',
        'Sources of market failure (each has its own lesson)',
        '>public goods',
        '>positive and negative externalities',
        '>merit and demerit goods (often linked to imperfect information)',
        '>monopoly and other market power',
        '>immobility of factors of production',
        '>imperfect and asymmetric information',
        '>inequality in the distribution of income and wealth (an <b>equity</b> failure: markets serve those with money to spend)'] },
      { id: 'd-2', type: 'p', lines: ['Market failure gives a case for <b>government intervention</b>',
        '>but intervention can also go wrong: <b>government failure</b>',
        '>so the question is always whether intervention improves on the market outcome'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Price mechanism</b>: the way changes in prices allocate resources through their signalling, incentive and rationing functions',
        '<b>Signalling function</b>: prices give information to buyers and sellers about changes in market conditions',
        '<b>Incentive function</b>: price changes give producers and consumers a reason to change their behaviour',
        '<b>Rationing function</b>: prices allocate scarce goods to those most willing and able to pay',
        '<b>Market failure</b>: when the price mechanism leads to a misallocation of resources or an inequitable outcome',
        '<b>Complete market failure</b>: no market exists for a good; <b>partial market failure</b>: the market exists but produces the wrong quantity'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Name all three functions and show each in a chain: price change → signal → incentive → reallocation',
        'Classify a market failure as complete or partial, and as efficiency or equity',
        'Evaluate: markets work well for most goods; failure is a reason to consider, not automatically to undertake, intervention'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which of the following best describes the rationing function of price?<br>A: higher prices encourage firms to produce more<br>B: higher prices reduce quantity demanded so that scarce goods go to those willing to pay the most<br>C: prices give information to firms about consumer preferences<br>D: governments set maximum prices for essential goods', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Distinguish between complete and partial market failure.', scheme: 'B1 complete: the market does not exist / good not supplied at all (public goods). B1 partial: the market exists but produces the wrong quantity or price (externalities, merit/demerit goods).' },
      { id: 'q3', marks: 2, tex: 'After a rise in demand, the price of a good rises by 12%. Price elasticity of supply is 0.75. Calculate the percentage change in quantity supplied.', scheme: 'M1 0.75 × 12. A1 9% increase.' },
      { id: 'q4', marks: 4, tex: 'Explain how the price mechanism would respond to a fall in the demand for petrol cars.', scheme: 'B1 demand shifts left: surplus at old price, price falls (signal). B1 lower price/profit reduces incentive to produce: supply contracts, firms switch production / exit. B1 resources (labour, capital) move to more profitable uses (electric cars). B1 new equilibrium with lower price and quantity; diagram may be credited.' },
      { id: 'q5', marks: 4, tex: 'Explain two reasons why a free market may fail to allocate resources efficiently.', scheme: 'For each (2 × 2): B1 identify (externalities, public goods, merit/demerit goods, information failure, monopoly power, factor immobility). B1 explain the misallocation, e.g. external costs ignored so output above the social optimum.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain the signalling, incentive and rationing functions of the price mechanism.', scheme: '9-mark levels. Indicative content: shift in demand (or supply); shortage at old price; rationing: price rises, quantity demanded falls; signalling: price conveys information about scarcity; incentive: profit attracts production and resources; new equilibrium; reallocation of resources; example. Level 3: accurate diagram and all three functions clearly explained.' },
      { id: 'q7', marks: 15, tex: 'Explain why the price mechanism may lead to an inequitable distribution of goods and services.', scheme: '15-mark levels. Indicative content: rationing by willingness and ability to pay; effective demand depends on income; unequal incomes mean goods go to the rich (luxury vs necessities); essentials (housing, healthcare) priced beyond poorer households; rising prices in shortages hit the poor most; markets ignore need; inequality as market failure; examples (rents, energy). Level 5: developed analysis with clear link between price rationing and income distribution.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that the price mechanism is the best way to allocate scarce resources.', scheme: '25-mark levels. Analysis for: signalling, incentive and rationing functions; decentralised information (Hayek); consumer sovereignty; efficiency (allocative where P = MC in competitive markets); innovation and dynamic efficiency; failure of planned economies. Analysis against: market failures: public goods, externalities, merit/demerit goods, information gaps, monopoly, immobility; inequity; instability; short-termism. Evaluation: markets work best for most private goods; intervention justified where failure is significant but government failure must be considered; mixed economy; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
