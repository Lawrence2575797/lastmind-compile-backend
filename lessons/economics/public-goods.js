/* Lesson: Public, private and quasi-public goods (AQA A-level Economics 7136, 3.1.8.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function P(u, p) { return [1 + u, 1 + p]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // MB_A = 3 − 0.4u, MB_B = 2 − 0.3u, MSB = MB_A + MB_B = 5 − 0.7u (until MB_B reaches 0 at u = 6.67); MC = 2.2
  var sumFig = fig([axes('£ per unit', 'Quantity of street lights'),
    { t: 'seg', a: P(0, 3), b: P(7.5, 0), color: B, w: 2 }, tx(P(7.5, 0), 'MB A', B, 'ne', true),
    { t: 'seg', a: P(0, 2), b: P(6.67, 0), color: M, w: 2 }, tx(P(3.2, 2 - 0.96), 'MB B', M, 'sw', true),
    { t: 'seg', a: P(0, 5), b: P(6.67, 0.33), color: G, w: 2.6 }, { t: 'seg', a: P(6.67, 0.33), b: P(7.5, 0), color: G, w: 2.6 }, tx(P(1.2, 4.16), 'MSB = MB A + MB B', G, 'ne', true),
    { t: 'seg', a: P(0, 2.2), b: P(8.6, 2.2), color: R, w: 2.2 }, tx(P(8.6, 2.2), 'MC', R, 'n'),
    { t: 'seg', a: P(4, 2.2), b: P(4, 0), color: M, w: 1.2, dash: true }, tx(P(4, 0), 'Q*', K, 's', true), { t: 'dot', at: P(4, 2.2), color: K },
    { t: 'seg', a: P(2, 2.2), b: P(2, 0), color: M, w: 1.2, dash: true }, tx(P(2, 0), 'QA', K, 's', true), { t: 'dot', at: P(2, 2.2), color: B }]);

  var LESSON = {
    id: 'public-goods',
    subject: 'economics',
    title: 'Public, private and quasi-public goods',
    spec: ['3.1.8.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Market failure: complete (market missing) or partial (wrong quantity)',
        'Firms supply only if they can charge for what they sell',
        'Allocative efficiency: produce up to where marginal social benefit = marginal cost'] },

      { id: 'b-h', type: 'h', text: 'Private goods' },
      { id: 'b-1', type: 'p', lines: ['Most goods are <b>private goods</b>, with two features',
        '><b>Rival</b> (rivalry in consumption): one person’s consumption reduces the amount left for others',
        '>>if I eat a sandwich, you cannot eat it',
        '><b>Excludable</b>: people who do not pay can be stopped from consuming',
        '>>the shop does not hand over the sandwich until you pay',
        'Because suppliers can charge, markets supply private goods'] },

      { id: 'c-h', type: 'h', text: 'Public goods' },
      { id: 'c-1', type: 'p', lines: ['A <b>pure public good</b> is',
        '><b>non-rival</b>: one more person using it does not reduce the amount available to others; the marginal cost of an extra user is zero',
        '>>a lighthouse’s beam guides every ship in range',
        '><b>non-excludable</b>: once provided, it is impossible (or too costly) to stop non-payers from benefiting',
        '>>a flood defence protects every house behind it, paid or not',
        'Examples: national defence, street lighting, flood defences, lighthouses, public fireworks displays, clean air'] },

      { id: 'd-h', type: 'h', text: 'The free-rider problem' },
      { id: 'd-1', type: 'p', lines: ['Because a public good is non-excludable, people can enjoy it without paying: they <b>free ride</b>',
        '>each person reasons: “if it is provided, I benefit whether I pay or not; if I alone pay, it makes little difference”',
        '>so people hide their true preferences and do not pay',
        '>firms cannot earn revenue, so they do not supply it',
        'Result: <b>complete market failure</b> (a missing market), even though the good is worth more to society than it costs',
        'So public goods are usually <b>provided by the state</b>, funded by taxation (compulsory payment removes free-riding)',
        '>the state may pay private firms to produce them (e.g. contractors building flood defences)',
        'Non-rivalry adds an efficiency point: since the marginal cost of an extra user is zero, charging users would exclude people for no saving: the efficient price is zero'] },

      { id: 'e-h', type: 'h', text: 'How much of a public good? (beyond the spec)' },
      { id: 'e-1', type: 'p', lines: ['Everyone consumes the <b>same</b> quantity of a public good, so society’s marginal benefit is the <b>sum</b> of every person’s marginal benefit at that quantity',
        '>add the individual MB curves <b>vertically</b> (for private goods we add demand curves horizontally)',
        'The efficient quantity is where this marginal social benefit equals marginal cost (Samuelson, 1954)'] },
      { id: 'e-fig', type: 'fig', geo: sumFig, alt: 'Two residents’ marginal benefit curves for street lights, MB A and MB B, are added vertically to give marginal social benefit. With a constant marginal cost, the efficient quantity Q* is where MSB meets MC. Resident A alone would buy only QA, and resident B alone none.' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: adding marginal benefits', lines: ['Resident A’s MB = 3 − 0.4Q; resident B’s MB = 2 − 0.3Q (£ thousand per light); MC = £2.2 thousand',
        'MSB = (3 − 0.4Q) + (2 − 0.3Q) = 5 − 0.7Q',
        'Efficient quantity: 5 − 0.7Q = 2.2, so 0.7Q = 2.8, <b>Q* = 4</b> lights',
        'If A had to pay alone: 3 − 0.4Q = 2.2, so A would buy only 2',
        'B alone would buy none (B’s MB never reaches £2.2 thousand)',
        'With free-riding, each hopes the other pays, and the market may supply nothing'] },

      { id: 'f-h', type: 'h', text: 'Quasi-public goods' },
      { id: 'f-1', type: 'p', lines: ['Many goods are partly public: <b>quasi-public</b> (or non-pure public) goods',
        '>roads: non-rival when empty, but rival when congested; excludable with tolls',
        '>public parks and beaches: non-excludable in practice, but rival when crowded',
        '>TV broadcasts: non-rival; made excludable with encryption and subscriptions',
        'The classification can change with <b>technology</b>',
        '>road pricing with number-plate recognition makes roads excludable (London congestion charge)',
        '>digital rights management and paywalls make online content excludable',
        'Goods that are non-rival but excludable are sometimes called <b>club goods</b> (gyms, streaming services); goods that are rival but non-excludable are <b>common resources</b> (fish stocks: overused, the tragedy of the commons)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Public good</b>: a good that is non-rival and non-excludable',
        '<b>Non-rival</b>: consumption by one person does not reduce the amount available to others',
        '<b>Non-excludable</b>: it is not possible to stop people who have not paid from consuming the good',
        '<b>Free-rider problem</b>: people benefit from a good without paying, so it is under-provided or not provided by the market',
        '<b>Quasi-public good</b>: a good with some, but not all, of the characteristics of a public good'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Define both characteristics precisely and apply each to the example in the question',
        'Link non-excludability → free-riding → no revenue → missing market',
        'Evaluate: is the good really non-excludable? Technology and tolls can change it'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which one of the following is closest to a pure public good?<br>A: a motorway at rush hour<br>B: a national defence system<br>C: a subscription streaming service<br>D: a school meal', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Explain what is meant by a non-rival good.', scheme: 'B1 consumption by one person does not reduce the amount available to others. B1 so the marginal cost of an extra consumer is zero; example (street light, defence).' },
      { id: 'q3', marks: 2, tex: 'Three households value an extra street light at £30, £45 and £20. It costs £80 to provide. Calculate the marginal social benefit and state whether it should be provided.', scheme: 'B1 MSB = 30 + 45 + 20 = £95. B1 yes, because MSB (£95) > MC (£80); but no single household would pay £80 alone.' },
      { id: 'q4', marks: 4, tex: 'Explain why the free-rider problem means that public goods would not be provided by a free market.', scheme: 'B1 non-excludable: those who do not pay cannot be stopped from benefiting. B1 so consumers have an incentive to free ride / not reveal preferences. B1 firms cannot collect enough revenue to cover costs / make a profit. B1 so the good is not supplied: complete market failure / missing market.' },
      { id: 'q5', marks: 4, tex: 'Explain how technological change can turn a public good into a quasi-public or private good, using an example.', scheme: 'B1 technology makes exclusion possible / cheaper. B1 example: road pricing with cameras, encrypted broadcasting, paywalls. B1 non-payers can now be charged or excluded, so firms can earn revenue. B1 so the market can supply it, though if non-rival, exclusion may still be inefficient (zero MC).' },
      { id: 'q6', marks: 9, tex: 'Explain the characteristics of public goods and why they lead to market failure.', scheme: '9-mark levels. Indicative content: non-rival (zero marginal cost of extra consumer); non-excludable; free-rider problem; preferences hidden; no revenue, no profit, missing market; complete market failure; efficient price zero due to non-rivalry; examples; contrast with private goods. Level 3: developed explanation of both characteristics and the chain to market failure.' },
      { id: 'q7', marks: 15, tex: 'Explain why roads are often described as quasi-public goods and discuss the implications for how they should be paid for.', scheme: '15-mark levels. Indicative content: non-rival when uncongested, rival when congested; excludable through tolls/road pricing at a cost; implications: general taxation for uncongested roads (efficient price zero), congestion charging where rival (charge reflects marginal external cost of congestion), tolls on motorways, fuel duty and VED as indirect charges; equity effects; technology enabling road pricing. Level 5: developed analysis of characteristics and funding.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that public goods should always be provided by the government.', scheme: '25-mark levels. Analysis for: free-riding makes market provision impossible or too low; compulsory taxation solves it; efficient price zero for non-rival goods; equity; examples (defence, flood defences, street lighting). Analysis against: government failure (information on preferences, cost, inefficiency, political priorities); private provision possible via exclusion technology (tolls, encryption), sponsorship, voluntary/club provision, community schemes (crowdfunding); government can fund but private firms produce (contracting); many goods are quasi-public. Evaluation: distinguish funding from production; depends on degree of non-excludability and non-rivalry, technology, efficiency of government; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
