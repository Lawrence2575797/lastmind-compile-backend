/* Lesson: Competition policy (AQA A-level Economics 7136, 3.1.8.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  // demand P = 100 − Q; x = 1 + 0.1Q, y = 1 + 0.06P
  function pt(q, p) { return [1 + 0.1 * q, 1 + 0.06 * p]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var mergerFig = fig([axes('Price, cost (£)', 'Quantity'),
    { t: 'rect', x0: pt(0, 30)[0], y0: pt(0, 30)[1], x1: pt(35, 40)[0], y1: pt(35, 40)[1], fill: 'greenSoft', color: 'none', w: 0 },
    { t: 'poly', pts: [pt(35, 65), pt(60, 40), pt(35, 40)], fill: 'redSoft', color: 'none', w: 0 },
    { t: 'seg', a: pt(0, 100), b: pt(85, 15), color: B, w: 2.4 }, tx(pt(85, 15), 'D', B, 'e'),
    { t: 'seg', a: pt(0, 100), b: pt(50, 0), color: B, w: 2 }, tx(pt(47, 6), 'MR', B, 'e', true),
    { t: 'seg', a: pt(0, 40), b: pt(85, 40), color: R, w: 2.2 }, tx(pt(85, 40), 'AC1 = MC1', R, 'n', true),
    { t: 'seg', a: pt(0, 30), b: pt(85, 30), color: G, w: 2.2 }, tx(pt(85, 30), 'AC2 = MC2', G, 's', true),
    { t: 'seg', a: pt(0, 65), b: pt(35, 65), color: M, w: 1.2, dash: true }, { t: 'seg', a: pt(35, 65), b: pt(35, 0), color: M, w: 1.2, dash: true }, { t: 'dot', at: pt(35, 65), color: K },
    { t: 'seg', a: pt(60, 40), b: pt(60, 0), color: M, w: 1.2, dash: true }, { t: 'dot', at: pt(60, 40), color: K },
    tx(pt(0, 65), '65', K, 'w', true), tx(pt(0, 40), '40', K, 'w', true), tx(pt(0, 30), '30', K, 'w', true), tx(pt(35, 0), '35', K, 's', true), tx(pt(60, 0), '60', K, 's', true),
    tx(pt(17, 35), 'cost saving', G, 'c', true), tx(pt(42, 47), 'DWL', R, 'c', true)]);

  var LESSON = {
    id: 'competition-policy',
    subject: 'economics',
    title: 'Competition policy',
    spec: ['3.1.8.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Monopoly: higher price, lower output, deadweight loss; but possible scale economies and innovation',
        'Oligopoly: collusion, cartels, concentration ratios',
        'Contestable markets: the threat of entry disciplines incumbents'] },

      { id: 'b-h', type: 'h', text: 'Aims of competition policy' },
      { id: 'b-1', type: 'p', lines: ['<b>Competition policy</b>: government action to promote competition and stop firms abusing market power',
        'Aims',
        '>lower prices, more choice and better quality for consumers',
        '>efficiency: allocative (P closer to MC), productive and X-efficiency',
        '>innovation (dynamic efficiency) through competitive pressure',
        '>fair access to markets for new and small firms',
        '>international competitiveness of UK firms'] },

      { id: 'c-h', type: 'h', text: 'Who enforces it in the UK' },
      { id: 'c-1', type: 'p', lines: ['The <b>Competition and Markets Authority (CMA)</b>, since 2014',
        '>investigates mergers, cartels, abuse of dominance and whole markets',
        '>also enforces consumer protection law',
        '>sector regulators (Ofgem, Ofwat, Ofcom, FCA, ORR) share competition powers in their industries',
        'Main laws',
        '><b>Competition Act 1998</b>: Chapter I bans anti-competitive agreements (cartels, price fixing, market sharing, bid rigging); Chapter II bans abuse of a dominant position',
        '>><b>fines up to 10% of worldwide turnover</b>',
        '><b>Enterprise Act 2002</b>: merger control; criminal cartel offence (up to 5 years in prison); market investigations',
        '><b>Digital Markets, Competition and Consumers Act 2024</b>: the CMA can give the biggest tech firms <b>strategic market status</b> and set conduct rules (Google search and the Apple and Google mobile platforms were designated in 2025)'] },

      { id: 'd-h', type: 'h', text: 'The four main areas' },
      { id: 'd-1', type: 'p', lines: ['<b>1. Mergers</b>',
        '>the CMA can review a merger if the target has UK turnover over £100 million, or the merger creates or increases a share of supply of 25% or more',
        '>test: will it cause a <b>substantial lessening of competition</b>?',
        '>outcomes: clear it, clear it with conditions (sell some stores or brands), or block it',
        '>>e.g. Sainsbury’s–Asda blocked in 2019 (higher prices expected); Microsoft–Activision cleared in 2023 only after cloud gaming rights were sold to a rival',
        '<b>2. Cartels and anti-competitive agreements</b>',
        '>price fixing, bid rigging, sharing customers or regions',
        '>leniency: the first cartel member to confess can escape the fine, which makes cartels unstable',
        '<b>3. Abuse of a dominant position</b>',
        '>predatory pricing, excessive prices, refusing to supply, tying products, exclusive dealing',
        '>e.g. fines on drug companies for raising the price of an epilepsy drug by up to 2600%',
        '<b>4. Market investigations</b>',
        '>whole markets where competition is not working, even without illegal behaviour (energy, banking, audit, vets)',
        '>remedies: price caps, information requirements, easier switching'] },

      { id: 'e-h', type: 'h', text: 'Measuring concentration in a merger case (beyond the spec)' },
      { id: 'e-1', type: 'p', lines: ['Regulators use the <b>Herfindahl–Hirschman Index (HHI)</b>: the sum of the squared market shares (in %) of all firms',
        '>ranges from near 0 (many tiny firms) to 10 000 (one firm with 100%)',
        '>above about 2000 is generally treated as highly concentrated',
        '>unlike a concentration ratio, it gives more weight to large firms and uses every firm'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: HHI before and after a merger', lines: ['Four firms with shares 40%, 30%, 20%, 10%',
        '>HHI = 40² + 30² + 20² + 10² = 1600 + 900 + 400 + 100 = <b>3000</b>',
        'The 20% and 10% firms merge into one 30% firm',
        '>HHI = 40² + 30² + 30² = 1600 + 900 + 900 = <b>3400</b>',
        '>change = 2 × 20 × 10 = <b>400</b> (the merger adds 2 × product of the merging shares)',
        'The 4-firm concentration ratio was 100% both before and after: it misses the change entirely'] },

      { id: 'f-h', type: 'h', text: 'Mergers: the trade-off between scale and market power' },
      { id: 'f-1', type: 'p', lines: ['A merger can raise market power (higher prices) and also lower costs (economies of scale, rationalisation)',
        'Williamson (1968): compare the <b>cost saving</b> with the <b>deadweight loss</b>'] },
      { id: 'f-fig', type: 'fig', geo: mergerFig, alt: 'Before the merger, competition sets price at average cost of £40 and quantity 60. After the merger, the firm’s cost falls to £30, but it sets MR = MC, selling 35 at £65. The green rectangle is the cost saving on 35 units; the red triangle is the deadweight loss from lower output.' },
      { id: 'f-ex', type: 'box', kind: 'example', title: 'Worked example: does the merger raise total welfare?', lines: ['Demand: P = 100 − Q. Before: competitive, P = AC = MC = £40, so Q = 60',
        'After: merged firm has AC = MC = £30 and acts as a monopolist: MR = 100 − 2Q = 30, so Q = 35, P = 100 − 35 = £65',
        'Cost saving on the output still produced = (40 − 30) × 35 = <b>£350</b>',
        'Deadweight loss from the lost output = ½ × (60 − 35) × (65 − 40) = ½ × 25 × 25 = <b>£312.50</b>',
        'Net effect on total surplus = 350 − 312.50 = <b>+£37.50</b>',
        'But consumers are much worse off: their surplus falls from ½ × 60 × 60 = £1800 to ½ × 35 × 35 = £612.50',
        'The CMA focuses mainly on consumers, so it would probably still block or attach conditions'] },

      { id: 'g-h', type: 'h', text: 'Evaluating competition policy' },
      { id: 'g-1', type: 'p', lines: ['Strengths: deters cartels and abuse (fines, prison, leniency); stops harmful mergers; market investigations tackle hidden problems',
        'Weaknesses',
        '>information problems: hard to predict a merger’s effects or prove tacit collusion',
        '>slow and costly investigations; firms appeal',
        '>may block mergers that would have created efficient national champions or rescued failing firms',
        '>fines may be small relative to profits; global firms may restructure to avoid UK rules',
        '>regulatory capture and political pressure',
        '>digital markets move faster than investigations; network effects make dominance self-reinforcing'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Competition policy</b>: government policy to promote competition and prevent abuse of market power',
        '<b>Competition and Markets Authority</b>: the UK body responsible for competition and consumer protection',
        '<b>Abuse of a dominant position</b>: anti-competitive behaviour by a firm with significant market power, such as predatory or excessive pricing',
        '<b>Substantial lessening of competition</b>: the test the CMA applies to mergers',
        '<b>Leniency</b>: immunity or reduced fines for the first cartel member to report the cartel'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Match each tool to a problem: mergers, cartels, abuse, whole-market failures',
        'Use recent cases to illustrate',
        'Evaluate with the trade-off between scale economies and market power, and with information problems'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Four firms have market shares of 50%, 25%, 15% and 10%. What is the Herfindahl–Hirschman Index?<br>A: 100<br>B: 2500<br>C: 3450<br>D: 10 000', scheme: 'C. 2500 + 625 + 225 + 100 = 3450.' },
      { id: 'q2', marks: 2, tex: 'State two powers the Competition and Markets Authority has to promote competition.', scheme: 'B1 each, up to 2: investigate and block or impose conditions on mergers; fine cartels / firms abusing dominance (up to 10% of turnover); investigate markets and impose remedies; criminal prosecution of cartel members; designate strategic market status firms and set conduct requirements.' },
      { id: 'q3', marks: 2, tex: 'A firm with worldwide turnover of £3.2bn is found guilty of price fixing. Calculate the maximum fine and explain why fines are set as a share of turnover.', scheme: 'B1 10% × £3.2bn = £320m. B1 so the penalty is large relative to the firm’s size / the gains from collusion, acting as a deterrent.' },
      { id: 'q4', marks: 4, tex: 'Explain why the CMA might block a merger between two large supermarket chains.', scheme: 'B1 the merger would raise market share/concentration (e.g. above 25%). B1 less competition: the merged firm could raise prices or reduce quality/choice. B1 consumers lose surplus; P further above MC, deadweight loss. B1 cost savings may not be passed on; local markets may become monopolies; supplier power (monopsony) over farmers.' },
      { id: 'q5', marks: 4, tex: 'Explain how a leniency programme helps competition authorities break up cartels.', scheme: 'B1 the first member to report receives immunity or a reduced fine. B1 creates a prisoners’ dilemma: each member fears another will confess first. B1 so trust between members collapses; cartels become unstable / members race to report. B1 authorities gain evidence that is otherwise hard to obtain.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain why a merger that reduces costs might still be harmful to consumers.', scheme: '9-mark levels. Indicative content: merged firm gains market power; sets MR = MC; cost savings shift MC/AC down; price may still rise above the pre-merger competitive price; output falls; consumer surplus falls even if total surplus rises (Williamson trade-off); diagram with cost saving rectangle and DWL triangle; calculation credited. Level 3: accurate diagram with developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain the main methods used by UK competition authorities to promote competition.', scheme: '15-mark levels. Indicative content: merger control (thresholds, substantial lessening of competition, remedies, examples); cartels (Competition Act Chapter I, fines, criminal offence, leniency); abuse of dominance (Chapter II, predatory and excessive pricing, examples); market investigations and remedies; digital markets regime (strategic market status); sector regulators; how each improves efficiency and consumer outcomes. Level 5: developed analysis of a range of methods with examples.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that competition policy is the most effective way to protect consumers from the abuse of monopoly power.', scheme: '25-mark levels. Analysis for: deters and punishes cartels and abuse; blocks harmful mergers; market investigations; deterrence effect; keeps markets contestable; examples. Analysis against: information and prediction problems, slow and costly, fines may not deter, digital network effects; natural monopolies need regulation (price caps) rather than competition; public ownership alternative; contestability and deregulation may be more effective; consumer information and switching tools; risk of blocking efficient mergers (scale, dynamic efficiency); regulatory capture. Evaluation: depends on industry (natural monopoly vs oligopoly), resources and powers of the CMA; complementary policies; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
