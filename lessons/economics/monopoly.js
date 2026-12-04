/* Lesson: Monopoly and monopoly power (AQA A-level Economics 7136, 3.1.5.6). Built by scripts/build-lessons.js. */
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
  var um = 3.94, ua = 5.3;
  var profitFig = fig([axes('Price / cost', 'Output'),
    { t: 'rect', x0: 1, y0: AC(um), x1: 1 + um, y1: AR(um), fill: 'greenSoft', color: 'none', w: 0 },
    { t: 'poly', pts: [[1 + um, AR(um)], [1 + ua, AR(ua)], [1 + um, MC(um)]], fill: 'redSoft', color: 'none', w: 0 },
    cu(AR, 0, 8.3, B), tx([9.3, AR(8.3)], 'AR = D', B, 's'), cu(MR, 0, 5.17, B), tx([2.4, MR(1.4)], 'MR', B, 'sw'),
    cu(MC, 0.3, 6.6, R), tx([1 + 6.6, MC(6.6)], 'MC', R, 'e'), cu(AC, 0.55, 8.4, G), tx([1 + 8.4, AC(8.4)], 'AC', G, 'e'),
    guide([1 + um, AR(um)], 'Qm', 'Pm'), tx([1, AC(um)], 'AC', K, 'w', true),
    { t: 'seg', a: [1 + ua, AR(ua)], b: [1 + ua, 1], color: M, w: 1.2, dash: true }, tx([1 + ua, 1], 'Qc', K, 's', true), { t: 'dot', at: [1 + ua, AR(ua)], color: K },
    tx([3.5, (AR(um) + AC(um)) / 2], 'profit', G, 'c', true), tx([1 + um + 0.45, MC(um) + 1.1], 'DWL', R, 'c', true)]);
  // monopoly vs perfect competition with constant MC = AC: P = 100 − 2Q, MC = 20; x = 1 + 0.17Q, y = 1 + 0.06P
  function X(q) { return 1 + 0.17 * q; } function Y(p) { return 1 + 0.06 * p; }
  var compFig = fig([axes('Price (£)', 'Quantity'),
    { t: 'poly', pts: [[X(0), Y(100)], [X(0), Y(60)], [X(20), Y(60)]], fill: 'navySoft', color: 'none', w: 0 },
    { t: 'rect', x0: X(0), y0: Y(20), x1: X(20), y1: Y(60), fill: 'greenSoft', color: 'none', w: 0 },
    { t: 'poly', pts: [[X(20), Y(60)], [X(40), Y(20)], [X(20), Y(20)]], fill: 'redSoft', color: 'none', w: 0 },
    { t: 'seg', a: [X(0), Y(100)], b: [X(50), Y(0)], color: B, w: 2.4 }, tx([X(46), Y(8)], 'D = AR', B, 'ne'),
    { t: 'seg', a: [X(0), Y(100)], b: [X(25), Y(0)], color: B, w: 2.4 }, tx([X(24), Y(4)], 'MR', B, 'w'),
    { t: 'seg', a: [X(0), Y(20)], b: [X(48), Y(20)], color: R, w: 2.4 }, tx([X(48), Y(20)], 'MC = AC', R, 'n'),
    guide([X(20), Y(60)], '20', '60'), guide([X(40), Y(20)], '40', '20'),
    tx([X(5), Y(68)], 'CS', B, 'c', true), tx([X(7), Y(40)], 'profit', G, 'c', true), tx([X(25), Y(32)], 'DWL', R, 'c', true)]);

  var LESSON = {
    id: 'monopoly',
    subject: 'economics',
    title: 'Monopoly and monopoly power',
    spec: ['3.1.5.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A downward-sloping demand curve means MR is below AR (to sell one more unit, price must fall on every unit)',
        'Profit maximised where MC = MR',
        'Allocative efficiency: P = MC; productive efficiency: output at minimum AC'] },

      { id: 'b-h', type: 'h', text: 'Pure monopoly and monopoly power' },
      { id: 'b-1', type: 'p', lines: ['<b>Pure monopoly</b>: a single firm supplies the whole market; there are no close substitutes',
        '>the firm <b>is</b> the industry, so its demand curve is the market demand curve',
        '>rare in practice: e.g. a local water company in its region',
        '<b>Legal monopoly</b> (UK competition authorities): a firm with <b>25% or more</b> of the market can be investigated',
        '<b>Monopoly power</b>: the ability of a firm to set its price above the competitive level',
        '>firms in oligopoly and monopolistic competition also have some monopoly power',
        '>it is greater when demand is <b>less price elastic</b> (few substitutes)'] },

      { id: 'c-h', type: 'h', text: 'Where monopoly power comes from' },
      { id: 'c-1', type: 'p', lines: ['<b>Barriers to entry</b>: anything that stops new firms entering and competing profit away',
        '><b>economies of scale</b>: an incumbent’s low unit costs mean a small entrant cannot compete on price',
        '>><b>natural monopoly</b>: average costs keep falling over the whole market output, so one firm can supply it more cheaply than two (water pipes, rail track, electricity grid)',
        '><b>sunk costs</b>: costs that cannot be recovered on exit (advertising, specialist equipment) make entry risky',
        '><b>legal barriers</b>: patents, licences, franchises (a patent gives up to 20 years of protection)',
        '><b>control of resources or outlets</b>: owning the key input or the distribution network',
        '><b>brand loyalty</b> built by heavy advertising',
        '><b>network effects</b>: a product is more valuable the more people use it (social media, payment systems), so users stay with the biggest',
        '><b>strategic barriers</b>: limit pricing, predatory pricing, exclusive deals with suppliers',
        'Other sources of power',
        '>the number of competitors (fewer firms: more power)',
        '>advertising and product differentiation (make demand less elastic)'] },

      { id: 'd-h', type: 'h', text: 'Profit maximisation by a monopolist' },
      { id: 'd-fig', type: 'fig', geo: profitFig, alt: 'Monopoly diagram: the monopolist produces Qm where MC equals MR and charges Pm from the demand curve. The green rectangle between Pm and average cost at Qm is supernormal profit. A red triangle between the demand curve and MC from Qm to Qc is the deadweight loss; Qc is where demand meets MC.' },
      { id: 'd-1', type: 'p', lines: ['Step 1: output where <b>MC = MR</b>: Qm',
        'Step 2: price from the <b>demand (AR) curve</b> at Qm: Pm',
        '>never read price off the MC or MR curve',
        'Step 3: profit per unit = AR − AC at Qm; total supernormal profit = (Pm − AC) × Qm: the green rectangle',
        'Barriers to entry mean this profit is <b>not</b> competed away: it can last in the long run',
        'A monopolist always produces on the <b>elastic</b> part of the demand curve',
        '>MC is positive, so MR = MC means MR > 0; MR is positive only where demand is elastic',
        'A monopolist has no supply curve: it chooses price and quantity together, using demand'] },

      { id: 'e-h', type: 'h', text: 'Why monopoly can be bad: compared with perfect competition' },
      { id: 'e-1', type: 'p', lines: ['Suppose the industry could be perfectly competitive with the same costs, and MC = AC is constant at £20',
        '>demand: P = 100 − 2Q, so MR = 100 − 4Q (MR falls twice as fast as AR for a straight-line demand curve)'] },
      { id: 'e-fig', type: 'fig', geo: compFig, alt: 'Demand P = 100 − 2Q, MR = 100 − 4Q, MC = AC = £20. A monopoly sells 20 at £60; perfect competition would sell 40 at £20. Consumer surplus under monopoly is the small triangle above £60, monopoly profit is the rectangle between £60 and £20 up to 20 units, and the deadweight loss is the triangle between 20 and 40 units.' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: the welfare cost of monopoly', lines: ['<b>Perfect competition</b>: P = MC',
        '>100 − 2Q = 20, so Q = 40, P = £20',
        '>consumer surplus = ½ × 40 × (100 − 20) = <b>£1600</b>; profit = 0 (P = AC)',
        '<b>Monopoly</b>: MR = MC',
        '>100 − 4Q = 20, so Q = 20; price from demand: P = 100 − 2(20) = £60',
        '>consumer surplus = ½ × 20 × (100 − 60) = <b>£400</b>',
        '>monopoly profit = (60 − 20) × 20 = <b>£800</b> (transferred from consumers)',
        '>deadweight loss = ½ × (40 − 20) × (60 − 20) = <b>£400</b>',
        'Check: 400 + 800 + 400 = 1600: the competitive surplus is split into what consumers keep, what the monopolist takes, and what is lost to everyone'] },
      { id: 'e-2', type: 'p', lines: ['So, compared with perfect competition, monopoly gives',
        '><b>higher price and lower output</b>',
        '><b>allocative inefficiency</b>: P > MC, so units consumers value above their cost are not made: the <b>deadweight loss</b>',
        '><b>transfer</b> of surplus from consumers to the producer',
        '>possibly <b>productive inefficiency</b> (not at minimum AC) and <b>X-inefficiency</b> (no competitive pressure to cut waste, so costs drift above the lowest possible)',
        '>less consumer choice; possible worse quality and service',
        '>more unequal distribution of income (profits go to shareholders)'] },

      { id: 'f-h', type: 'h', text: 'Why monopoly can be good' },
      { id: 'f-1', type: 'p', lines: ['<b>Economies of scale</b>: a large firm may have much lower costs than many small ones',
        '>if its MC is far enough below the competitive MC, the monopoly price can be <b>lower</b> and output <b>higher</b> than under competition',
        '>natural monopolies: one network avoids wasteful duplication of pipes or track',
        '<b>Dynamic efficiency</b>: supernormal profit, protected by barriers, funds research and development',
        '>Schumpeter: the prospect of monopoly profit drives innovation (patents in pharmaceuticals)',
        '<b>Stability</b>: large firms can plan long-term investment, survive downturns and compete internationally',
        '><b>national champions</b> may compete in global markets where foreign rivals are huge',
        'Cross-subsidisation: profits in one area can fund loss-making services (rural post, unprofitable bus routes)',
        'Price discrimination by a monopolist can raise output and allow some products to be made at all'] },
      { id: 'f-2', type: 'p', lines: ['The <b>threat of entry</b> matters: a monopoly in a contestable market may behave competitively',
        'Regulation can control prices while keeping scale economies (see the regulation lessons)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Pure monopoly</b>: a single seller of a product with no close substitutes',
        '<b>Monopoly power</b>: the ability of a firm to influence the price of its product, setting it above the competitive level',
        '<b>Barrier to entry</b>: anything that makes it difficult or impossible for new firms to enter a market',
        '<b>Natural monopoly</b>: an industry in which long-run average costs fall over the whole range of market output, so one firm supplies it at the lowest cost',
        '<b>Deadweight welfare loss</b>: the loss of consumer and producer surplus when output is below the allocatively efficient level',
        '<b>X-inefficiency</b>: producing at a higher cost than necessary, because of a lack of competitive pressure'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw MR twice as steep as AR; mark MC = MR first, then go up to AR for price',
        'Shade profit (AR − AC) × Q and the deadweight loss triangle between D and MC',
        'Evaluate with economies of scale, dynamic efficiency and contestability, not just “monopoly is bad”'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A profit-maximising monopolist faces the demand curve P = 120 − 3Q and has a constant marginal cost of £30. What price will it charge?<br>A: £30<br>B: £45<br>C: £75<br>D: £90', scheme: 'C. MR = 120 − 6Q = 30 gives Q = 15; P = 120 − 45 = £75.' },
      { id: 'q2', marks: 2, tex: 'Explain why a monopolist’s marginal revenue is less than its price.', scheme: 'B1 to sell an extra unit the monopolist must lower its price (downward-sloping demand). B1 the lower price applies to all units, including those that could have been sold at the higher price, so MR < P.' },
      { id: 'q3', marks: 2, tex: 'A monopolist sells 2000 units at £45 each. At this output its average cost is £32. Calculate its supernormal profit.', scheme: 'M1 (45 − 32) × 2000. A1 £26 000.' },
      { id: 'q4', marks: 4, tex: 'Explain two barriers to entry that allow a firm to keep monopoly power in the long run.', scheme: 'For each barrier (2 × 2): B1 identify (economies of scale, patents/legal, sunk costs, brand loyalty, control of resources, network effects, strategic pricing). B1 explain how it prevents entrants competing away supernormal profit (e.g. an entrant at small scale has higher AC so cannot match the incumbent’s price).' },
      { id: 'q5', marks: 4, tex: 'A monopolist faces demand P = 80 − Q with MC = AC = £20. Calculate the deadweight welfare loss compared with a perfectly competitive industry with the same costs.', scheme: 'M1 monopoly: MR = 80 − 2Q = 20, Q = 30, P = 50. M1 competition: P = MC: 80 − Q = 20, Q = 60. M1 DWL = ½ × (60 − 30) × (50 − 20). A1 £450.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain why a monopoly may lead to a misallocation of resources.', scheme: '9-mark levels. Indicative content: monopoly diagram: MC = MR, price from AR, P > MC; compare with competitive output where P = MC; consumers value the units between Qm and Qc above their cost but they are not produced: deadweight loss; transfer of consumer surplus to profit; productive inefficiency (not at minimum AC) and X-inefficiency; barriers keep this in the long run. Level 3: accurate diagram with deadweight loss and developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain how a monopoly could result in lower prices and higher output than a perfectly competitive industry.', scheme: '15-mark levels. Indicative content: economies of scale: monopoly’s MC and AC much lower than those of many small competitive firms; diagram with lower monopoly MC, MC = MR price below competitive P = MC; natural monopoly: duplication avoided; dynamic efficiency: R&D lowers costs and creates better products over time; national champions; counter-points: X-inefficiency may raise costs, monopoly may not pass on savings, deadweight loss remains. Level 5: developed analysis with diagram and recognition of conditions needed.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that monopolies always act against the public interest.', scheme: '25-mark levels. Analysis against the public interest: higher prices, restricted output, P > MC and deadweight loss, transfer from consumers, X-inefficiency, productive inefficiency, less choice and quality, abuse of dominance, inequality; diagram. Analysis in favour: economies of scale and natural monopoly, lower prices possible, dynamic efficiency and R&D (patents), cross-subsidy, international competitiveness, stability, contestability disciplines behaviour, price discrimination can extend output. Evaluation: depends on size of scale economies, how profits are used, degree of contestability, regulation (price caps, CMA), whether a natural monopoly; “always” too strong; examples (water, tech platforms, pharma); supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
