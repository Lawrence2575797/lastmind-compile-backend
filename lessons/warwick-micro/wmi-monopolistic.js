/* Lesson: Monopolistic competition and product differentiation (Warwick EC109 Microeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var ac = function (q) { return q < 2.3 ? NaN : 100 / q + 10; };
  var LESSON = {
    id: 'wmi-monopolistic',
    subject: 'warwick-micro',
    title: 'Monopolistic competition and product differentiation',
    spec: ['EC109'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Monopoly pricing: $MR = MC$, price from demand (monopoly lesson)',
        'Entry and exit drive economic profit to zero (industry lesson)',
        'Average cost with a fixed cost: $AC = FC/Q + c$ falls as $Q$ rises'] },

      { id: 'b-h', type: 'h', text: 'Between competition and monopoly' },
      { id: 'b-1', type: 'p', lines: ['Most markets are neither: think of restaurants on a high street, hairdressers, clothing brands, coffee shops',
        'Chamberlin (1933) and Robinson (1933): <b>monopolistic competition</b>',
        '>many firms, each selling a <b>differentiated</b> product (a slightly different good, location or brand)',
        '>so each faces a downward-sloping demand curve: some market power',
        '>free entry and exit, as in perfect competition',
        'Differentiation can be',
        '>horizontal: different tastes (Italian vs Thai; a café close to home vs one near work)',
        '>vertical: quality that everyone ranks the same way (a better camera)'] },

      { id: 'c-h', type: 'h', text: 'Short run: a small monopoly' },
      { id: 'c-1', type: 'p', lines: ['Each firm sets $MR = MC$ on its own demand curve, and may make profits',
        'Example: a café with demand $P = 40 - Q$, fixed cost 100, marginal cost 10 (customers per hour)',
        '>$MR = 40 - 2Q = 10$, $Q = 15$, $P = 25$',
        '>$AC = 100/15 + 10 \\approx 16.67$; profit $\\approx (25 - 16.67) \\times 15 = 125$'] },

      { id: 'd-h', type: 'h', text: 'Long run: entry until profits vanish' },
      { id: 'd-1', type: 'p', lines: ['Profits attract new cafés; each new rival takes some customers, so every firm’s demand curve shifts <b>left</b> (and often becomes more elastic)',
        'Entry stops when each firm just breaks even: its demand curve is <b>tangent</b> to its AC curve',
        '>two conditions: $MR = MC$ (still profit-maximising) and $P = AC$ (zero profit)',
        'In the example, let demand be $P = A - Q$ with $A$ falling as firms enter',
        '>$MR = MC$: $A - 2Q = 10$, so $A = 10 + 2Q$',
        '>$P = AC$: $A - Q = 100/Q + 10$, so $10 + Q = 100/Q + 10$, $Q^2 = 100$',
        '>$Q = 10$, $A = 30$, $P = 20 = AC$'] },
      { id: 'd-fig', type: 'fig', plot: { w: 460, h: 320, x: [0, 32], y: [0, 45], stepX: 5, stepY: 5, xLabel: 'Q (one firm)', yLabel: '£', curves: [{ fn: ac, color: 'navy' }], polylines: [{ pts: [[0, 40], [32, 8]], color: 'muted', dash: true }, { pts: [[0, 30], [30, 0]], color: 'green' }, { pts: [[0, 30], [15, 0]], color: 'green', dash: true }, { pts: [[0, 10], [32, 10]], color: 'red' }, { pts: [[10, 0], [10, 20]], color: 'muted', dash: true }], dots: [{ at: [10, 20], color: 'green', label: 'tangency (10, £20)', pos: 'ne' }, { at: [20, 10], color: 'red', label: 'P = MC output', pos: 'sw' }], labels: [{ at: [28, 13.6], text: 'AC', color: 'navy', pos: 'n' }, { at: [30, 10], text: 'MC', color: 'red', pos: 'n', dy: -6 }, { at: [6, 37], text: 'short-run demand', color: 'muted', pos: 'e' }, { at: [27, 3], text: 'long-run demand', color: 'green', pos: 'n' }, { at: [13, 3], text: 'MR', color: 'green', pos: 'e' }] }, alt: 'Average cost 100/Q + 10 falls throughout. Entry shifts the firm’s demand from 40 − Q to 30 − Q, which just touches AC at Q = 10, P = 20, where MR = MC = 10. At P = MC on that demand the firm would serve 20 customers.' },

      { id: 'e-h', type: 'h', text: 'Excess capacity and the variety trade-off' },
      { id: 'e-1', type: 'p', lines: ['In long-run equilibrium',
        '>$P > MC$: some customers who value a coffee above its cost are not served: a deadweight loss per firm',
        '>firms produce on the <b>falling</b> part of AC, not at minimum AC: <b>excess capacity</b>; fewer, bigger cafés could serve the same customers more cheaply',
        'But each extra café adds <b>variety</b> and convenience, which consumers value',
        '>the market balances these imperfectly: entrants ignore that they take business from rivals (business-stealing, too many firms) and that they add value for consumers they do not capture (too few)',
        '>which effect wins depends on the case; Mankiw and Whinston (1986) showed either is possible',
        'Real pattern: many high streets have several near-identical coffee shops each half-empty at most hours, while customers enjoy short walks and choice'] },

      { id: 'f-h', type: 'h', text: 'Advertising and brands' },
      { id: 'f-1', type: 'p', lines: ['Firms in these markets spend heavily to shift their own demand right and make it less elastic',
        '><b>informative</b> advertising: prices, opening times, new products; it helps competition',
        '>persuasive advertising: builds brand loyalty, raising mark-ups',
        'Advertising as a <b>signal</b>: only a firm confident of repeat buyers can afford a big campaign, so spending itself says "this product is good"',
        'Evidence: branded painkillers sell at several times the price of chemically identical own-label ones; pharmacists, who know they are the same, buy own-label far more often (Bronnenberg and coauthors, 2015)',
        'UK restrictions: the ban on TV adverts for less healthy food before 9pm (legally in force from January 2026) assumes advertising changes what people buy, not only which brand'] },

      { id: 'g-h', type: 'h', text: 'Where firms locate: the Hotelling model' },
      { id: 'g-1', type: 'p', lines: ['Product differentiation can be modelled as distance: customers spread along a line (a beach, a high street, a spectrum of tastes) and buy from the nearest seller',
        'Two ice-cream sellers on a 1 km beach with fixed and equal prices',
        '>wherever one stands, the other gains by moving right next to it on the longer side',
        '>equilibrium: both in the <b>middle</b>, "minimum differentiation"',
        '>socially best: at the quarter points, halving average walking distance (from 0.25 km to 0.125 km)',
        'Applications: clusters of competing shops; the median voter theorem in politics, where parties converge on the centre',
        'When firms also compete on <b>price</b>, sitting together triggers a price war, so they move apart to soften competition: differentiation is a strategy'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Many firms, differentiated products, free entry; each has a downward-sloping demand',
        'SR: $MR = MC$, profits possible; LR: entry until demand is tangent to AC ($P = AC$, $MR = MC$)',
        'LR outcome: $P > MC$ and excess capacity, traded off against variety',
        'Advertising: informative, persuasive, or a quality signal',
        'Hotelling: with fixed prices, firms bunch; with price competition, they differentiate'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Draw the long-run diagram with demand tangent to AC directly above where MR = MC; show the gap between this output and minimum AC',
        'Contrast with perfect competition (P = MC = min AC) and with monopoly (profit persists)'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A café faces demand $P = 40 - Q$, has fixed cost 100 and marginal cost 10. Find its short-run output, price and profit.', scheme: 'M1 MR = 40 − 2Q = 10. A1 Q = 15, P = 25. M1 TC = 100 + 150 = 250. A1 profit = 375 − 250 = 125.' },
      { id: 'q2', marks: 6, tex: 'Entry shifts each café’s demand to $P = A - Q$ while costs stay $TC = 100 + 10Q$. Find the long-run values of $A$, $Q$ and $P$. Compare output with the output at which $P = MC$ on the same demand curve, and explain the term "excess capacity".', scheme: 'M1 MR = MC: A − 2Q = 10. M1 P = AC: A − Q = 100/Q + 10. A1 Q = 10, A = 30, P = 20. B1 P = MC on 30 − Q gives Q = 20. B1 the firm produces half the efficient output. B1 excess capacity: AC is still falling at Q = 10, so the same customers could be served more cheaply by fewer firms producing more each.' },
      { id: 'q3', marks: 8, tex: 'Two ice-cream sellers choose positions on a beach of length 1 km with customers spread evenly, each buying from the nearer seller at the same fixed price. (a) Show why both locating at 0.5 is an equilibrium and why locating at 0.25 and 0.75 is not. (b) Compare the average walking distance in the two cases. (c) Explain how the answer changes if the sellers also choose prices.', scheme: 'M1 (a) at (0.25, 0.75) each has half; if one moves towards the other it gains customers between the old and new halfway points. A1 so (0.25, 0.75) is not stable. M1 at (0.5, 0.5) any move away loses customers. A1 equilibrium. M1 (b) both at 0.5: average distance 0.25 km. A1 quarter points: 0.125 km. B1 (c) with price competition, being close leads to undercutting (Bertrand logic), so sellers move apart to soften price competition. B1 equilibrium involves differentiation; real examples (shops, parties).' },
      { id: 'q4', marks: 10, tex: 'Evaluate whether monopolistically competitive markets are inefficient.', scheme: 'Up to 10, levels. Knowledge (up to 3): long-run tangency; P > MC; excess capacity; comparison with perfect competition. Analysis (up to 4): allocative inefficiency (DWL per firm) and productive inefficiency (not at min AC); but product variety and convenience have value that the perfect-competition benchmark ignores; entry can be excessive (business stealing) or insufficient (unappropriated consumer surplus); advertising may be wasteful or informative; real examples (coffee shops, restaurants). Evaluation (up to 3): "inefficiency" partly reflects the cost of variety consumers want; little scope for policy to improve outcomes in most such markets; concern rises with persuasive advertising and switching costs; a supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
