/* Lesson: Public ownership, privatisation, regulation and deregulation (AQA A-level Economics 7136, 3.1.8.8). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function cu(f, u0, u1, c) { var p = []; for (var i = 0; i <= 50; i++) { var u = u0 + (u1 - u0) * i / 50; p.push([1 + u, 1 + f(u)]); } return { t: 'poly', pts: p, open: true, color: c, w: 2.4 }; }
  function mk(u, p, lx, ly) { return [{ t: 'seg', a: [1, 1 + p], b: [1 + u, 1 + p], color: M, w: 1.2, dash: true }, { t: 'seg', a: [1 + u, 1 + p], b: [1 + u, 1], color: M, w: 1.2, dash: true }, tx([1, 1 + p], ly, K, 'w', true), tx([1 + u, 1], lx, K, 's', true), { t: 'dot', at: [1 + u, 1 + p], color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // natural monopoly: AR = 6.2 − 0.75u, MR = 6.2 − 1.5u, MC = 1, AC = 1 + 4/u
  // Qm = 3.47 (MR = MC), Qa = 6.05 (AR = AC, normal profit), Qc = 6.93 (AR = MC, loss)
  var AR = function (u) { return 6.2 - 0.75 * u; }, MR = function (u) { return 6.2 - 1.5 * u; }, AC = function (u) { return 1 + 4 / u; };
  var qa = (5.2 + Math.sqrt(27.04 - 12)) / 1.5, qc = 5.2 / 0.75;
  var natFig = fig([axes('Price, cost', 'Output'),
    cu(AR, 0, 7.8, B), tx([1 + 7.8, 1 + AR(7.8)], 'AR', B, 'e'), cu(MR, 0, 4.13, B), tx([1 + 1.6, 1 + MR(1.6)], 'MR', B, 'sw'),
    cu(AC, 0.75, 8.4, G), tx([1 + 8.4, 1 + AC(8.4)], 'AC', G, 'ne'), { t: 'seg', a: [1, 2], b: [9.4, 2], color: R, w: 2.4 }, tx([9.4, 2], 'MC', R, 'e'),
    mk(3.47, AR(3.47), 'Qm', 'Pm'), mk(qa, AR(qa), 'Qa', 'Pa'), mk(qc, 1, '', ''), tx([1 + qc, 1], 'Qc', K, 's', true),
    { t: 'seg', a: [1 + qc, 2], b: [1 + qc, 1 + AC(qc)], color: R, w: 1.4 }]);

  var LESSON = {
    id: 'ownership-regulation',
    subject: 'economics',
    title: 'Public ownership, privatisation, regulation and deregulation',
    spec: ['3.1.8.8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Natural monopoly: average costs fall over the whole market output, so one firm is cheapest',
        'Allocative efficiency: P = MC; normal profit: P = AC',
        'Government failure: intervention can make things worse'] },

      { id: 'b-h', type: 'h', text: 'Public ownership' },
      { id: 'b-1', type: 'p', lines: ['<b>Public ownership</b> (nationalisation): the state owns and runs an industry, usually through a public corporation',
        '>UK after 1945: coal, rail, steel, electricity, gas, telephones',
        '>now: the NHS, BBC, Network Rail, Scottish Water; rail passenger services returning to public ownership as contracts end (Great British Railways)',
        '>temporary rescues: Northern Rock and RBS in 2008',
        'Arguments for',
        '>natural monopolies: avoids a private firm exploiting monopoly power',
        '>can set price to meet social goals (P = MC, or cross-subsidise rural services)',
        '>takes account of externalities and long-term strategic needs (energy security)',
        '>profits go to the public, not shareholders',
        'Arguments against',
        '>no profit motive or threat of bankruptcy: X-inefficiency, overstaffing',
        '>political interference: prices kept low before elections, investment cut when public finances are tight',
        '>competes with schools and hospitals for public funds',
        '>soft budget constraint: losses covered by taxpayers'] },

      { id: 'c-h', type: 'h', text: 'The natural monopoly pricing problem' },
      { id: 'c-fig', type: 'fig', geo: natFig, alt: 'Natural monopoly with falling average cost and constant marginal cost below it. Left alone the firm produces Qm at the high price Pm. Pricing at marginal cost gives output Qc, but there price is below average cost so the firm makes a loss. Average cost pricing gives Qa, where demand meets AC: normal profit.' },
      { id: 'c-1', type: 'p', lines: ['Unregulated: MR = MC gives <b>Qm</b> at a high price <b>Pm</b>: supernormal profit, allocative inefficiency',
        '<b>Marginal cost pricing</b> (P = MC): output <b>Qc</b>, allocatively efficient',
        '>but AC is still falling, so MC < AC and P < AC: a <b>loss</b> on every unit',
        '>needs a subsidy (or public ownership) to survive',
        '<b>Average cost pricing</b> (P = AC): output <b>Qa</b>, normal profit, no subsidy needed',
        '>a compromise: output close to Qc, price close to MC'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: pricing a natural monopoly', lines: ['Demand: P = 62 − 6Q; MC = £12 (constant); fixed cost £30 thousand (Q in thousands, P in £, so AC = 12 + 30/Q)',
        '<b>Profit-maximising</b>: MR = 62 − 12Q = 12, so Q = 4.17; P = 62 − 25 = <b>£37</b>',
        '<b>MC pricing</b>: 62 − 6Q = 12, so Q = 8.33, P = <b>£12</b>; AC = 12 + 30 ÷ 8.33 = £15.60, loss = (15.60 − 12) × 8.33 ≈ <b>£30 thousand</b> (= the fixed cost)',
        '<b>AC pricing</b>: 62 − 6Q = 12 + 30/Q, so 6Q² − 50Q + 30 = 0, Q ≈ 7.68, P ≈ <b>£15.90</b>: normal profit'] },

      { id: 'd-h', type: 'h', text: 'Privatisation' },
      { id: 'd-1', type: 'p', lines: ['<b>Privatisation</b>: transferring ownership of assets from the public to the private sector',
        '>UK 1980s–90s: BT (1984), British Gas (1986), water (1989), electricity (1990), rail (1994–97); Royal Mail (2013)',
        'Also includes <b>contracting out</b> (private firms deliver public services) and <b>franchising</b>',
        'Arguments for',
        '>profit motive and shareholder pressure raise efficiency, cut X-inefficiency',
        '>access to private capital markets for investment',
        '>competition (where possible) lowers prices and drives innovation',
        '>raises revenue for the government (one-off), removes loss-making firms from public accounts',
        '>wider share ownership',
        'Arguments against',
        '>a public monopoly may become a private monopoly that exploits consumers',
        '>short-termism: underinvestment to pay dividends (criticism of water companies: sewage spills, high debt, Thames Water’s debt crisis)',
        '>assets sold too cheaply (Royal Mail shares rose 38% on the first day)',
        '>loss of social objectives (unprofitable services cut)',
        '>needs regulation, with its own costs'] },

      { id: 'e-h', type: 'h', text: 'Regulation of privatised monopolies' },
      { id: 'e-1', type: 'p', lines: ['Sector regulators: <b>Ofgem</b> (energy), <b>Ofwat</b> (water; to be replaced by a single new regulator), <b>Ofcom</b> (telecoms and media), <b>ORR</b> (rail), <b>CAA</b> (airports)',
        '<b>Price-cap regulation: RPI − X</b>',
        '>prices can rise each year by inflation (RPI or CPI) minus X%, where X is the efficiency gain the regulator expects',
        '>if the firm beats X, it keeps the extra profit: an incentive to cut costs',
        '<b>RPI − X + K</b> (water): K allows extra price rises to fund investment (e.g. sewage and pipe upgrades)',
        '<b>Rate-of-return regulation</b> (used in the USA): caps profit as a % of capital; weak incentive to cut costs, may encourage over-investment',
        'Other tools: quality and performance targets, fines, universal service obligations, opening networks to competitors (access pricing)'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: RPI − X', lines: ['RPI inflation = 5%, X = 2%: the regulated price can rise by 5 − 2 = <b>3%</b>',
        '>a £400 bill can rise to 400 × 1.03 = <b>£412</b>',
        '>in real terms the price falls by about 2%',
        'With a K factor of 1.5: allowed rise = 5 − 2 + 1.5 = 4.5%, so £418',
        'If the firm cuts its costs by 4% while prices are capped at +3%, its profit margin rises: it keeps the reward'] },
      { id: 'e-2', type: 'p', lines: ['Problems with regulation',
        '><b>information asymmetry</b>: the firm knows its costs better than the regulator, so X may be set too low',
        '><b>regulatory capture</b>: the regulator comes to serve the industry’s interests',
        '>X set too high may stop investment; too low allows excess profit',
        '>quality may fall as firms cut costs to beat the cap',
        '>compliance costs and red tape'] },

      { id: 'f-h', type: 'h', text: 'Deregulation' },
      { id: 'f-1', type: 'p', lines: ['<b>Deregulation</b>: removing rules that restrict competition or entry',
        '>buses outside London (1986), EU airline liberalisation (1990s: Ryanair, easyJet), energy and telecoms supply',
        'Aim: make markets more <b>contestable</b>, so entry drives down prices and raises efficiency',
        'Benefits: lower fares and prices, more choice, innovation',
        'Risks: “cream skimming” (entrants serve profitable routes only), loss of services, lower safety or quality standards, new firms collapsing (many small energy suppliers failed in 2021–22)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Public ownership</b>: when the state owns and controls a firm or industry',
        '<b>Privatisation</b>: the transfer of assets from the public sector to the private sector',
        '<b>Regulation</b>: rules set by government or regulators to control firms’ behaviour',
        '<b>RPI − X</b>: a price cap allowing prices to rise by inflation minus an efficiency factor',
        '<b>Regulatory capture</b>: when a regulator acts in the interests of the firms it regulates rather than consumers',
        '<b>Deregulation</b>: removing regulations to increase competition'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Natural monopoly diagram: MC below falling AC; compare MR = MC, P = MC and P = AC',
        'Price-cap calculations: inflation − X (+ K)',
        'Evaluate with information asymmetry, regulatory capture and the record of specific industries'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Under RPI − X regulation, if RPI inflation is 4% and X is 1.5%, the maximum price increase is<br>A: 1.5%<br>B: 2.5%<br>C: 4%<br>D: 5.5%', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Explain what is meant by regulatory capture.', scheme: 'B1 when a regulator comes to act in the interests of the industry it regulates. B1 rather than consumers/public, e.g. lenient price caps or weak enforcement due to close links, information dependence or staff moving between them.' },
      { id: 'q3', marks: 2, tex: 'A water bill of £480 is regulated with RPI − X + K. RPI is 3.5%, X is 2% and K is 1%. Calculate the maximum new bill.', scheme: 'M1 3.5 − 2 + 1 = 2.5%. A1 480 × 1.025 = £492.' },
      { id: 'q4', marks: 4, tex: 'Explain why setting price equal to marginal cost would cause a natural monopoly to make a loss.', scheme: 'B1 natural monopoly has falling AC over the whole range of output (large fixed costs). B1 when AC is falling, MC is below AC. B1 so at P = MC, price is below AC. B1 loss per unit = AC − MC on every unit / total loss equals fixed costs; would need subsidy.' },
      { id: 'q5', marks: 4, tex: 'Explain two arguments for privatising a state-owned industry.', scheme: 'For each (2 × 2): B1 argument (profit motive/efficiency, access to private capital, competition, revenue for government, reduced political interference). B1 developed: e.g. shareholders demand profit, so managers cut X-inefficiency and costs fall.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain the pricing options available to a regulator of a natural monopoly.', scheme: '9-mark levels. Indicative content: natural monopoly: falling AC, MC below AC; unregulated MR = MC, high price and supernormal profit; MC pricing: allocative efficiency but loss, needs subsidy; AC pricing: normal profit, near-efficient output; price caps (RPI − X) as practical method; diagram. Level 3: accurate diagram and developed comparison of options.' },
      { id: 'q7', marks: 15, tex: 'Explain the advantages and disadvantages of RPI − X price-cap regulation.', scheme: '15-mark levels. Indicative content: how it works and calculation; advantages: incentive to cut costs (firm keeps gains), protects consumers from monopoly prices, simple, transparent, real price falls; disadvantages: information asymmetry when setting X, regulatory capture, quality cuts, underinvestment if X too high, excess profit if too low, periodic reviews create uncertainty, K factor needed for investment; examples (water, energy). Level 5: developed analysis of both sides.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that water should be returned to public ownership in England.', scheme: '25-mark levels. Analysis for: natural monopoly; private firms paid high dividends and took on debt while investment and environmental performance were poor (sewage spills); regulation (Ofwat) seen as weak / captured; public ownership could pursue social and environmental goals, lower cost of capital, long-term investment. Analysis against: cost of buying out shareholders and debt; burden on public finances; political interference and underinvestment history before 1989; X-inefficiency; better regulation as alternative (stronger regulator, dividend controls, special administration, mutual or not-for-profit models like Welsh Water); privatisation brought investment and quality improvements in the 1990s. Evaluation: depends on regulatory reform, costs, government borrowing, evidence from Scotland and Wales; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
