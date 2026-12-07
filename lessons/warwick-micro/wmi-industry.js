/* Lesson: Industry equilibrium, entry and exit (Warwick EC109 Microeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var mc = function (q) { return q < 4 ? NaN : 60 - 24 * q + 3 * q * q; };
  var atc = function (q) { return q < 2.3 ? NaN : 60 - 12 * q + q * q + 256 / q; };
  var LESSON = {
    id: 'wmi-industry',
    subject: 'warwick-micro',
    title: 'Competitive industries: short-run and long-run equilibrium',
    spec: ['EC109'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The competitive firm’s supply curve, shut-down and break-even prices (last lesson)',
        'Market supply and demand; adding curves horizontally (demand-derivation lesson)'] },

      { id: 'b-h', type: 'h', text: 'Short run: a fixed number of firms' },
      { id: 'b-1', type: 'p', lines: ['In the short run the number of firms $N$ is fixed',
        'Market supply = sum of the firms’ supply curves (horizontal sum)',
        '>with $N$ identical firms each supplying $q(P)$: $Q^s(P) = N\\,q(P)$',
        'The market price clears supply and demand; each firm then sets $P = MC$',
        'Firms can make profits or losses in the short run'] },

      { id: 'c-h', type: 'h', text: 'Long run: entry and exit' },
      { id: 'c-1', type: 'p', lines: ['If firms make economic profit, new firms enter: market supply shifts right, price falls',
        'If they make losses, some exit: supply shifts left, price rises',
        'This stops only when profit is zero: $P = \\min LRAC$',
        '>each firm produces at the bottom of its long-run average cost curve',
        'Zero <b>economic</b> profit is not zero accounting profit: owners still earn the normal return on their money and time',
        'Real cases',
        '>UK coffee shops roughly doubled in number in the decade to 2019 as the market grew; margins then fell back towards normal',
        '>after Uber entered London in 2012, the number of licensed private-hire drivers rose from about 60,000 to over 100,000 within a few years, while earnings per hour fell'] },

      { id: 'd-h', type: 'h', text: 'A worked example: a demand boom' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Bakeries in a town', lines: ['Each bakery: $TC = 256 + 60q - 12q^2 + q^3$; min ATC = 60 at $q = 8$; supply $q = 4 + \\sqrt{(P - 12)/3}$ for $P \\ge 24$',
        'Market demand $Q = 1400 - 10P$',
        '>long run: $P = 60$, $Q = 800$, so $N = 800/8 = 100$ bakeries',
        'A new housing estate raises demand to $Q = 2200 - 10P$',
        '>short run, 100 firms: try $P = 120$: each supplies $4 + \\sqrt{36} = 10$, total 1000; demand $2200 - 1200 = 1000$ ✓',
        '>each makes profit 544',
        '>long run: entry until $P = 60$ again: $Q = 1600$, $N = 200$',
        'So output doubles in the long run with no rise in price: the long-run supply curve is <b>flat</b> at 60'] },
      { id: 'd-fig', type: 'fig', plots: [
        { w: 300, h: 280, x: [0, 12], y: [0, 140], stepX: 2, stepY: 20, xLabel: 'q (one firm)', yLabel: '£', curves: [{ fn: mc, color: 'red' }, { fn: atc, color: 'navy' }], polylines: [{ pts: [[0, 60], [12, 60]], color: 'muted', dash: true }, { pts: [[0, 120], [12, 120]], color: 'muted', dash: true }], dots: [{ at: [8, 60], color: 'navy' }, { at: [10, 120], color: 'red' }], labels: [{ at: [0.3, 60], text: 'long run 60', pos: 'ne' }, { at: [0.3, 120], text: 'short run 120', pos: 'ne' }, { at: [11, 132], text: 'MC', color: 'red', pos: 'w' }, { at: [11.8, 96], text: 'ATC', color: 'navy', pos: 'w' }] },
        { w: 300, h: 280, x: [0, 2400], y: [0, 160], stepX: 500, stepY: 20, xLabel: 'Q (market)', yLabel: '£', polylines: [{ pts: [[0, 140], [1400, 0]], color: 'navy' }, { pts: [[600, 160], [2200, 0]], color: 'navy', dash: true }, { pts: [[0, 60], [2400, 60]], color: 'green' }], curves: [{ fn: function (Q) { var q = Q / 100; return q < 6 ? NaN : 3 * (q - 4) * (q - 4) + 12; }, color: 'red' }], dots: [{ at: [800, 60], color: 'navy' }, { at: [1000, 120], color: 'red' }, { at: [1600, 60], color: 'navy' }], labels: [{ at: [2350, 60], text: 'LR supply', color: 'green', pos: 'n', dx: -20 }, { at: [1120, 140], text: 'SR supply (100 firms)', color: 'red', pos: 'e' }] }
      ], alt: 'Left: one bakery, producing 8 at the long-run price 60 (minimum ATC) and 10 at the short-run price 120. Right: the market. Demand shifts out; with 100 firms price jumps to 120 and quantity to 1000; entry then brings the price back to 60 at quantity 1600 along a flat long-run supply curve.' },

      { id: 'e-h', type: 'h', text: 'The shape of long-run industry supply' },
      { id: 'e-1', type: 'p', lines: ['<b>Constant-cost industry</b>: entry does not change input prices, so LR supply is horizontal at min LRAC',
        '>small industries buying inputs in big markets: cafés, hairdressers',
        '<b>Increasing-cost industry</b>: expansion bids up some input (skilled labour, land, a mineral)',
        '>each firm’s cost curves shift up as the industry grows: LR supply slopes <b>up</b>',
        '>North Sea oil in the 2000s: rigs and engineers became scarce and expensive as the whole industry expanded',
        '<b>Decreasing-cost industry</b>: expansion lowers input costs (a specialised supplier network, shared training): LR supply slopes <b>down</b>',
        '>Silicon Valley, or the cluster of Formula 1 engineering firms around Silverstone ("Motorsport Valley")'] },

      { id: 'f-h', type: 'h', text: 'Economic rent: who keeps the profit when firms differ?' },
      { id: 'f-1', type: 'p', lines: ['If some firms have a scarce advantage (a better location, a star chef, a patent), they can earn more than others even in the long run',
        '>the price is set by the <b>marginal</b> (highest-cost) firm that still finds it worth staying',
        '>low-cost firms earn <b>economic rent</b>: a return on the scarce factor above what is needed to keep it in use',
        'In the long run the rent goes to the <b>owner of the scarce factor</b>: the landlord raises the rent on the good location; the star chef asks for higher pay',
        'Example: New York taxi medallions (the licence to run a yellow cab) sold for over 1 million dollars in 2013, capitalising future rents; when Uber entered, their value fell by around 80%'] },

      { id: 'g-h', type: 'h', text: 'Why economists like this equilibrium' },
      { id: 'g-1', type: 'p', lines: ['<b>Allocative efficiency</b>: $P = MC$; the last unit is worth to buyers exactly what it costs; total surplus is maximised (surplus lesson)',
        '<b>Productive efficiency</b>: in the long run each firm produces at minimum average cost',
        'Neither is guaranteed with market power, externalities or missing information, which later lessons and modules cover'] },

      { id: 'h-h', type: 'h', text: 'Taxes in the long run' },
      { id: 'h-1', type: 'p', lines: ['In a constant-cost industry, LR supply is perfectly elastic: a per-unit tax raises the long-run price by the <b>full</b> tax',
        '>consumers bear it all; output falls through <b>exit</b> of firms, not lower profits per firm',
        'In the short run (upward-sloping supply), firms bear some of it',
        '>so the incidence of a tax depends on the time horizon: tax incidence is not a fixed number'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['SR: $N$ fixed, market supply $= N q(P)$; profits or losses possible',
        'LR: entry and exit until $P = \\min LRAC$; zero economic profit',
        'LR supply: flat (constant cost), rising (increasing cost), falling (decreasing cost)',
        'Rents to scarce factors persist and are captured by their owners',
        'Competitive LR equilibrium: allocative and productive efficiency'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Draw the firm and the market side by side with the same price axis',
        'Trace a shock in three stages: initial LR equilibrium, SR response, new LR equilibrium'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'In a competitive constant-cost industry, every firm has minimum LRAC of £20 at an output of 50 units. Market demand is $Q = 10{,}000 - 100P$. Find the long-run price, quantity and number of firms.', scheme: 'B1 P = 20. B1 Q = 10,000 − 2,000 = 8,000. M1 N = 8,000/50. A1 N = 160.' },
      { id: 'q2', marks: 6, tex: 'Using the bakery example ($q = 4 + \\sqrt{(P - 12)/3}$ for $P \\ge 24$, min ATC 60 at $q = 8$, $TC = 256 + 60q - 12q^2 + q^3$), demand falls from $Q = 1400 - 10P$ to $Q = 1090 - 10P$. With 100 firms, show that the short-run price is £39 and find each firm’s profit. Then find the long-run equilibrium.', scheme: 'M1 at P = 39 each firm supplies 4 + √9 = 7, total 700. A1 demand 1090 − 390 = 700: market clears at £39. M1 TC(7) = 431, revenue 273. A1 each firm loses £158, but stays open since P > min AVC = 24. B1 LR: exit until P = 60, Q = 1090 − 600 = 490. A1 N = 490/8 ≈ 61 firms (output per firm 8).' },
      { id: 'q3', marks: 8, tex: 'In the industry of question 1 the government imposes a tax of £2 per unit. (a) Find the long-run price, quantity and number of firms. (b) Who bears the tax in the long run, and why? (c) Explain why the short-run incidence is different.', scheme: 'M1 (a) LR price = min LRAC + tax = 22. A1 Q = 10,000 − 2,200 = 7,800. A1 N = 7,800/50 = 156. B1 (b) consumers bear the full £2. B1 LR supply perfectly elastic at the firms’ minimum cost plus tax; firms cannot be made to accept less than normal profit, so they exit until price covers cost plus tax. M1 (c) in the SR, N is fixed and supply slopes up. B1 price rises by less than £2; firms bear part as lower profits. B1 incidence follows relative elasticities, which change with time horizon.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the claim that competition drives economic profits to zero.', scheme: 'Up to 10, levels. Knowledge (up to 3): entry and exit mechanism; LR equilibrium at min LRAC; zero economic vs positive accounting profit. Analysis (up to 4): requires free entry and exit, identical costs and information; barriers to entry (sunk costs, regulation, licences, network effects) allow persistent profits; differences in efficiency produce rents for low-cost firms that persist but accrue to scarce factors; entry takes time so profits persist during adjustment; evidence: UK coffee shops, private-hire after Uber, persistent high returns in some platform businesses; increasing-cost industries see rents to scarce inputs. Evaluation (up to 3): true as a tendency for marginal firms in contestable markets; average profits can stay positive due to rents and barriers; the claim helps competition policy focus on barriers; a supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
