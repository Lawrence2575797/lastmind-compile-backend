/* Lesson: Price discrimination (AQA A-level Economics 7136, 3.1.5.7). Built by scripts/build-lessons.js. */
(function (root) {
  // two-panel diagram helpers: 20 × 8.6 view, panel origins at x = 1.2 and 11.2, y = 1 + p
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function panel(ox, title) { return [{ t: 'seg', a: [ox, 1], b: [ox, 7.6], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [ox, 1], b: [ox + 8.2, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [ox, 7.6], text: 'Price / cost', pos: 'e', small: true }, { t: 'text', at: [ox + 8.2, 1], text: 'Quantity', pos: 'sw', small: true }, { t: 'text', at: [ox + 4.2, 8.2], text: title, pos: 'c' }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function market(ox, a, b, mc, uEnd, name) {
    var q = (a - mc) / (2 * b), p = a - b * q, uMR = (a - 0.05) / (2 * b);
    return [].concat(panel(ox, name), [
      { t: 'rect', x0: ox, y0: 1 + mc, x1: ox + q, y1: 1 + p, fill: 'greenSoft', color: 'none', w: 0 },
      { t: 'seg', a: [ox, 1 + a], b: [ox + uEnd, 1 + a - b * uEnd], color: B, w: 2.4 }, tx([ox + uEnd, 1 + a - b * uEnd], 'AR', B, 'n'),
      { t: 'seg', a: [ox, 1 + a], b: [ox + uMR, 1.05], color: B, w: 2.4 }, tx([ox + uMR, 1.05], 'MR', B, 'ne'),
      { t: 'seg', a: [ox, 1 + mc], b: [ox + 7.8, 1 + mc], color: R, w: 2.4 }, tx([ox + 7.8, 1 + mc], 'MC = AC', R, 'n', true),
      { t: 'seg', a: [ox, 1 + p], b: [ox + q, 1 + p], color: M, w: 1.2, dash: true }, { t: 'seg', a: [ox + q, 1 + p], b: [ox + q, 1], color: M, w: 1.2, dash: true },
      tx([ox, 1 + p], 'P', K, 'w', true), tx([ox + q, 1], 'Q', K, 's', true), { t: 'dot', at: [ox + q, 1 + p], color: K }]);
  }
  var twoMarkets = { w: 720, h: 330, view: [0, 20, 0, 8.6], items: [].concat(market(1.2, 6.5, 0.9, 1.5, 6.2, 'Market A: inelastic'), market(11.2, 4, 0.35, 1.5, 6.5, 'Market B: elastic')) };

  var LESSON = {
    id: 'price-discrimination',
    subject: 'economics',
    title: 'Price discrimination',
    spec: ['3.1.5.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Profit maximised where MC = MR',
        'Price elasticity of demand: inelastic demand means a price rise loses few sales',
        'Consumer surplus: the difference between what consumers are willing to pay and what they pay'] },

      { id: 'b-h', type: 'h', text: 'What price discrimination is' },
      { id: 'b-1', type: 'p', lines: ['<b>Price discrimination</b>: charging different prices to different customers for the <b>same</b> product, for reasons <b>not</b> related to differences in cost',
        '>peak and off-peak rail fares (same seat, same journey)',
        '>student and pensioner discounts for cinemas and travel',
        '>airline seats priced differently depending on when you book',
        '>the same drug sold at different prices in different countries',
        'Not price discrimination: different prices that reflect different costs',
        '>first-class seats (more space, so higher cost per passenger); delivery charges to remote areas'] },

      { id: 'c-h', type: 'h', text: 'The conditions needed' },
      { id: 'c-1', type: 'p', lines: ['<b>1. Price-making power</b>: the firm must face a downward-sloping demand curve (some monopoly power)',
        '>a price taker cannot charge anyone more than the market price',
        '<b>2. Separate markets</b>: the firm must be able to identify and separate groups of customers',
        '>by time (peak/off-peak), age (student, pensioner), place (country), or how much they buy',
        '<b>3. Different price elasticities</b> of demand in each market',
        '>otherwise the profit-maximising price would be the same in each',
        '<b>4. No resale</b> (no <b>market seepage</b>): customers who buy cheaply must not be able to sell to those charged more',
        '>easy for services consumed on the spot (haircuts, train journeys with named tickets); hard for goods that can be shipped'] },

      { id: 'd-h', type: 'h', text: 'Three types' },
      { id: 'd-1', type: 'p', lines: ['<b>First degree (perfect)</b>: each customer pays the most they are willing to pay',
        '>the firm takes <b>all</b> consumer surplus',
        '>it keeps selling until price = MC, so output is the allocatively efficient level, but all the surplus goes to the producer',
        '>approached by haggling, auctions, and personalised online pricing using data',
        '<b>Second degree</b>: prices depend on how much is bought',
        '>bulk discounts, “buy one get one half price”, lower unit prices for larger electricity use',
        '<b>Third degree</b>: different prices for different identifiable groups',
        '>the most common, and the one examined with diagrams'] },

      { id: 'e-h', type: 'h', text: 'Third-degree price discrimination: the diagram' },
      { id: 'e-fig', type: 'fig', geo: twoMarkets, alt: 'Two panels with the same constant marginal cost. Market A has steep, inelastic demand: MR equals MC at a small output and a high price. Market B has flat, elastic demand: MR equals MC at a larger output and a lower price. The green rectangles show profit in each market.' },
      { id: 'e-1', type: 'p', lines: ['The firm sets output in <b>each</b> market where <b>MR = MC</b>',
        '>if MR were higher in market A than in B, moving a unit from B to A would add revenue: so profit is highest when MR is equal in both markets, and equal to MC',
        'Price in each market comes from that market’s demand curve',
        '><b>higher price where demand is less elastic</b> (market A: commuters at peak time, business travellers)',
        '><b>lower price where demand is more elastic</b> (market B: students, leisure travellers)',
        'Total profit is higher than with a single price: the firm turns some consumer surplus into revenue'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: profit with and without discrimination', lines: ['Market A: P = 50 − Q<sub>A</sub>; market B: P = 30 − Q<sub>B</sub>; MC = AC = £10 (no fixed costs)',
        '<b>Discriminating</b>',
        '>market A: MR = 50 − 2Q<sub>A</sub> = 10, so Q<sub>A</sub> = 20, P<sub>A</sub> = £30',
        '>market B: MR = 30 − 2Q<sub>B</sub> = 10, so Q<sub>B</sub> = 10, P<sub>B</sub> = £20',
        '>profit = (30 − 10) × 20 + (20 − 10) × 10 = 400 + 100 = <b>£500</b>',
        '>check elasticities at those points: A: PED = −1 × (30 ÷ 20) = −1.5; B: −1 × (20 ÷ 10) = −2: the higher price is in the less elastic market',
        '<b>Single price</b> (both markets buy when P < 30)',
        '>total quantity: Q = (50 − P) + (30 − P) = 80 − 2P, so P = 40 − ½Q and MR = 40 − Q',
        '>MR = MC: 40 − Q = 10, so Q = 30 and P = 40 − 15 = £25 (A buys 25, B buys 5)',
        '>profit = (25 − 10) × 30 = <b>£450</b>',
        'Discrimination raises profit by £50; consumers in A pay more (£30 vs £25), consumers in B pay less (£20 vs £25)'] },

      { id: 'f-h', type: 'h', text: 'Costs and benefits' },
      { id: 'f-1', type: 'p', lines: ['<b>Producers</b>',
        '>higher profit (consumer surplus converted to producer surplus)',
        '>can fill spare capacity (off-peak trains, empty hotel rooms)',
        '>profit can fund investment and R&D (dynamic efficiency)',
        '<b>Consumers</b>',
        '>those with inelastic demand pay more and lose consumer surplus',
        '>those with elastic demand may pay less, and some are served who would be priced out by a single price (students, pensioners, poorer countries’ access to medicines)',
        '>total output may rise: a product may only be viable at all if the firm can charge different prices (e.g. rural rail services)',
        '<b>Efficiency and equity</b>',
        '>first degree: output reaches P = MC, so no deadweight loss, but consumers lose all surplus',
        '>third degree: output can be higher or lower than under a single price; the welfare effect is ambiguous',
        '>it can be seen as unfair, especially if the high-price group is poorer or has no choice',
        '>online personalised pricing raises concerns about exploiting data'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Price discrimination</b>: charging different prices to different consumers for the same good or service, for reasons other than differences in cost',
        '<b>Market seepage</b>: when goods bought in a low-price market are resold in a high-price market',
        '<b>First-degree price discrimination</b>: charging each consumer the maximum they are willing to pay',
        '<b>Third-degree price discrimination</b>: charging different prices to different groups of consumers'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Diagram: two (or three) panels with the same MC, MR = MC in each, higher price where demand is steeper',
        'State all the conditions, including different PED and prevention of resale',
        'Evaluate who gains and loses, and whether output rises'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which one of the following is the best example of price discrimination?<br>A: a train company charging more for first-class seats<br>B: a cinema charging students less than other adults for the same film<br>C: a shop charging more for organic vegetables than for ordinary vegetables<br>D: a delivery firm charging more to deliver to remote islands', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'State two conditions necessary for a firm to practise price discrimination.', scheme: 'B1 each, up to 2: price-making / monopoly power; able to separate markets / identify groups; different PED in each market; no resale between markets (prevent seepage).' },
      { id: 'q3', marks: 2, tex: 'An airline sells 100 seats at £80. It then charges 40 business travellers £150 and 60 leisure travellers £60. Calculate the change in total revenue.', scheme: 'M1 single price: 100 × 80 = £8000; discriminating: 40 × 150 + 60 × 60 = 6000 + 3600 = £9600. A1 rise of £1600.' },
      { id: 'q4', marks: 4, tex: 'Explain why a price-discriminating firm charges a higher price in the market where demand is more price inelastic.', scheme: 'B1 the firm maximises profit where MR = MC in each market. B1 with inelastic demand, a higher price causes a proportionately smaller fall in quantity. B1 so MR = MC occurs at a price well above MC / a large mark-up. B1 consumers have few substitutes, so the firm can extract more consumer surplus (may refer to diagram or MR = P(1 − 1/|PED|)).' },
      { id: 'q5', marks: 4, tex: 'A firm sells in two markets. Market X: P = 60 − 2Q; market Y: P = 40 − Q. Marginal cost is constant at £20. Calculate the profit-maximising price in each market.', scheme: 'M1 market X: MR = 60 − 4Q = 20, Q = 10. A1 P = 60 − 20 = £40. M1 market Y: MR = 40 − 2Q = 20, Q = 10. A1 P = 40 − 10 = £30.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain how a firm can increase its profits by practising third-degree price discrimination.', scheme: '9-mark levels. Indicative content: conditions (market power, separable markets, different PED, no resale); two-market diagram with common MC; MR = MC in each market; higher price in inelastic market, lower in elastic; profit rectangles; compared with a single price, consumer surplus transferred to producer; extra revenue from filling capacity. Level 3: accurate diagram, conditions and developed explanation of why profit rises.' },
      { id: 'q7', marks: 15, tex: 'Explain the effects of price discrimination on consumers and on economic efficiency.', scheme: '15-mark levels. Indicative content: consumers in inelastic market pay more and lose surplus; consumers in elastic market may pay less and some gain access; first-degree removes all consumer surplus but output reaches P = MC (no deadweight loss); third-degree output effect ambiguous; spare capacity filled improves use of resources; profit funds R&D (dynamic efficiency); cross-subsidy of services; equity concerns; personalised pricing with data. Level 5: developed analysis of both consumers and efficiency, with diagram.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that price discrimination is always against the interests of consumers.', scheme: '25-mark levels. Analysis against consumers: transfer of consumer surplus to producers, higher prices for inelastic groups (commuters, patients), first-degree removes all surplus, perceived unfairness, data exploitation, monopoly power reinforced. Analysis for consumers: lower prices for elastic groups (students, pensioners, poorer countries’ medicines), more output and access, products viable only with discrimination, off-peak capacity used, profits fund R&D and better services, cross-subsidy (rural services). Evaluation: depends on which consumers, type of discrimination, whether output rises, how profits are used, the market (medicines vs rail), regulation; “always” too strong; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
