/* Lesson: Contestable and non-contestable markets (AQA A-level Economics 7136, 3.1.5.8–3.1.5.9). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; curves given as y-values in view units, u = x − 1
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function cu(f, u0, u1, c) { var p = []; for (var i = 0; i <= 50; i++) { var u = u0 + (u1 - u0) * i / 50; p.push([1 + u, f(u)]); } return { t: 'poly', pts: p, open: true, color: c, w: 2.4 }; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function guide(p, lx, ly) { return [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, tx([1, p[1]], ly, K, 'w', true), tx([p[0], 1], lx, K, 's', true), { t: 'dot', at: p, color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var AR = function (u) { return 7.2 - 0.6 * u; }, MR = function (u) { return 7.2 - 1.2 * u; };
  var MC = function (u) { return 2.6 - 0.9 * u + 0.22 * u * u; }, AC = function (u) { return 2.6 - 0.45 * u + 0.0733 * u * u + 2 / u; };
  var um = 3.94, uc = 6.68;
  var contestFig = fig([axes('Price / cost', 'Output'),
    cu(AR, 0, 8.3, B), tx([9.3, AR(8.3)], 'AR', B, 'n'), cu(MR, 0, 5.17, B), tx([2.4, MR(1.4)], 'MR', B, 'sw'),
    cu(MC, 0.3, 6.6, R), tx([1 + 6.6, MC(6.6)], 'MC', R, 'e'), cu(AC, 0.55, 8.4, G), tx([1 + 8.4, AC(8.4)], 'AC', G, 'e'),
    guide([1 + um, AR(um)], 'Q1', 'P1'), guide([1 + uc, AR(uc)], 'Q2', 'P2')]);

  var LESSON = {
    id: 'contestable-markets',
    subject: 'economics',
    title: 'The dynamics of competition and contestable markets',
    spec: ['3.1.5.8', '3.1.5.9'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Barriers to entry protect supernormal profit',
        'Normal profit: AR = AC',
        'Monopoly: MC = MR, price from AR, supernormal profit if AR > AC'] },

      { id: 'b0-h', type: 'h', text: 'Competition as a process' },
      { id: 'b0-1', type: 'p', lines: ['Market structures are snapshots; real competition is a <b>dynamic process</b> that changes markets over time',
        'Firms compete by',
        '>cutting costs and prices',
        '>developing new and better products (product innovation)',
        '>finding cheaper ways of producing (process innovation)',
        '>marketing and building brands',
        'The process',
        '>a firm that gets ahead earns supernormal profit',
        '>the profit signals that resources should move into this market; rivals imitate and new firms enter',
        '>prices are driven down towards costs; inefficient firms make losses and leave',
        '>resources move from declining markets to growing ones',
        'So competition promotes <b>efficiency</b> (low costs), <b>innovation</b> and <b>consumer choice</b>',
        'But the process can also produce market power: successful firms grow, take over rivals, and build barriers',
        '>so a market can move from competitive to concentrated, and back again when new technology lowers barriers (creative destruction)'] },

      { id: 'b-h', type: 'h', text: 'Contestability: the idea' },
      { id: 'b-1', type: 'p', lines: ['Traditional theory judges competition by the <b>number of firms</b> (market structure)',
        'Contestable market theory (Baumol, Panzar and Willig, 1982) says what matters is the <b>threat of entry</b>',
        '>a market is <b>contestable</b> if new firms can enter and leave easily and cheaply',
        '>even a monopoly in a perfectly contestable market must behave competitively, because any supernormal profit would attract entry',
        '>so <b>potential</b> competition can discipline firms as well as actual competition'] },

      { id: 'c-h', type: 'h', text: 'What makes a market contestable' },
      { id: 'c-1', type: 'p', lines: ['A <b>perfectly contestable</b> market has',
        '>no barriers to entry or exit',
        '>no <b>sunk costs</b>: everything spent on entering can be recovered on leaving',
        '>>e.g. an airline can lease planes and move them to another route; a bus firm can sell its buses',
        '>access to the same technology and resources as incumbents',
        '>perfect information about prices and costs',
        'Then <b>hit-and-run</b> entry is possible',
        '>an entrant sees supernormal profit, enters, undercuts, takes the profit, and leaves before incumbents can react, at no cost',
        'Perfect contestability is a benchmark, like perfect competition; real markets are more or less contestable'] },
      { id: 'c-2', type: 'p', lines: ['<b>Sunk costs</b> are the key barrier',
        '>a sunk cost cannot be recovered on exit: advertising, research, specialist equipment with no resale value, building a rail line',
        '>the higher the sunk costs, the bigger the loss if entry fails, so the less likely entry is',
        'Other barriers that reduce contestability',
        '>economies of scale (an entrant must enter at large scale to match costs)',
        '>brand loyalty, legal barriers (licences, patents), control of outlets or airport slots',
        '>strategic behaviour by incumbents: threats of price wars, limit pricing, exclusive contracts',
        '>switching costs for customers'] },

      { id: 'd-h', type: 'h', text: 'How firms behave in a contestable market' },
      { id: 'd-fig', type: 'fig', geo: contestFig, alt: 'A firm with market power: at Q1, where MC equals MR, it could charge P1 and make supernormal profit. If the market is contestable it instead charges P2 at Q2, where AR equals AC, making only normal profit to deter entry.' },
      { id: 'd-1', type: 'p', lines: ['In a non-contestable market the firm maximises profit: MC = MR, output Q1, price P1, supernormal profit',
        'In a contestable market that profit would attract hit-and-run entrants, so the incumbent',
        '>sets price where <b>AR = AC</b> (P2, Q2): only <b>normal profit</b> in the long run',
        '>keeps costs as low as possible: no <b>X-inefficiency</b>, otherwise an entrant with lower costs could undercut',
        '>may behave as if it were a profit <b>satisficer</b> or use <b>limit pricing</b> (price set just low enough that entry is unprofitable)',
        'So contestability gives outcomes close to perfect competition, even with few firms',
        '>lower prices, higher output, efficient production',
        '>it does not guarantee P = MC or minimum AC: in the diagram AR = AC beyond the lowest point of AC; the key gain is that supernormal profit and slack are squeezed out'] },

      { id: 'e-h', type: 'h', text: 'Examples and policy' },
      { id: 'e-1', type: 'p', lines: ['More contestable',
        '>airline routes (planes can be moved between routes; but airport slots limit it)',
        '>local bus routes after deregulation (buses can be redeployed)',
        '>many online services (low set-up costs, cloud computing)',
        'Less contestable',
        '>water supply, rail track, electricity grids (huge sunk costs: natural monopolies)',
        '>pharmaceuticals (sunk R&D, patents)',
        '>search engines and social media (network effects and data)',
        'Policy implication: governments can increase competition by making markets more contestable, not only by breaking up firms',
        '>deregulation and removing legal barriers (e.g. opening postal and telecoms markets)',
        '>giving entrants access to essential networks (rail track access; broadband entrants using Openreach lines)',
        '>stopping predatory pricing and exclusive deals',
        '>making switching easier for consumers (bank account switching, number portability)'] },
      { id: 'e-2', type: 'p', lines: ['Limits of the theory',
        '>zero sunk costs are rare: almost all entry needs some unrecoverable spending',
        '>incumbents can react quickly with price cuts, so hit-and-run entry is risky',
        '>entrants may lack the reputation and information of incumbents',
        '>it may justify too little regulation if markets are wrongly assumed contestable'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Contestable market</b>: a market in which firms can enter and exit freely, so the threat of entry disciplines incumbents',
        '<b>Sunk cost</b>: a cost that cannot be recovered if a firm leaves the market',
        '<b>Hit-and-run competition</b>: entering a market to take short-run supernormal profit and leaving before incumbents respond',
        '<b>Limit pricing</b>: setting a price low enough to deter new firms from entering'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Contestability is about the threat of entry, not the number of firms: say so',
        'Link sunk costs to the risk of entering',
        'Evaluate how contestable a real market is, and how fast incumbents can respond'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A perfectly contestable market is one where<br>A: there are many firms selling identical products<br>B: there are no sunk costs of entry and exit<br>C: the largest firm has more than 25% of the market<br>D: firms collude to set prices', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Define a sunk cost and give an example.', scheme: 'B1 a cost that cannot be recovered when a firm leaves the market. B1 example: advertising, R&D, specialist equipment with no resale value, building infrastructure.' },
      { id: 'q3', marks: 2, tex: 'An incumbent firm sells 5000 units at £12. Its average cost is £9. Calculate its supernormal profit and state what a contestable market would do to it.', scheme: 'B1 (12 − 9) × 5000 = £15 000. B1 the threat of entry / hit-and-run entrants would force price down to AC (£9), leaving only normal profit.' },
      { id: 'q4', marks: 4, tex: 'Explain why sunk costs reduce the contestability of a market.', scheme: 'B1 sunk costs cannot be recovered on exit. B1 so if entry fails, the entrant loses that money: entry is riskier. B1 hit-and-run entry is no longer costless/profitable. B1 so incumbents face less threat of entry and can keep prices above AC / earn supernormal profit.' },
      { id: 'q5', marks: 4, tex: 'Explain how the threat of entry can make a monopolist charge a lower price.', scheme: 'B1 supernormal profit signals to potential entrants. B1 if barriers / sunk costs are low, firms could enter and undercut. B1 to deter this the incumbent lowers price towards AC (limit pricing / normal profit). B1 and keeps costs low (no X-inefficiency), so price is lower than the profit-maximising monopoly price.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain the price and output a firm would choose in a highly contestable market compared with a non-contestable market.', scheme: '9-mark levels. Indicative content: non-contestable: MC = MR, P1 from AR, supernormal profit; contestable: threat of hit-and-run entry, price at AR = AC, normal profit, higher output; productive efficiency/no X-inefficiency; limit pricing; diagram with both points; why low sunk costs make the threat credible. Level 3: accurate diagram, developed explanation of both cases.' },
      { id: 'q7', marks: 15, tex: 'Explain why the number of firms in a market may be a poor guide to how competitively those firms behave.', scheme: '15-mark levels. Indicative content: contestability theory: potential entry disciplines firms; a monopoly with low sunk costs may price at AC; conversely many firms may collude or have monopoly power via differentiation; concentration ratios ignore conduct; oligopolies may compete fiercely (price wars) or collude; barriers and sunk costs determine behaviour; examples (airline routes, buses, online markets vs utilities). Level 5: developed analysis with clear use of contestability and examples.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that governments should focus on making markets more contestable rather than intervening to control the behaviour of large firms.', scheme: '25-mark levels. Analysis for contestability: threat of entry forces normal profit and efficiency without regulation costs; avoids regulatory capture and information problems; keeps economies of scale (no break-up); policies: deregulation, network access, lowering switching costs, stopping predatory pricing; examples (telecoms, airlines). Analysis against: sunk costs and natural monopolies cannot be made contestable (water, rail); network effects in digital markets; incumbents respond quickly so hit-and-run unrealistic; collusion and abuse still need competition law; price caps needed where contestability impossible; externalities and equity not addressed. Evaluation: depends on industry characteristics (sunk costs, MES), effectiveness of regulators, speed of entry; best as a complement to regulation; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
