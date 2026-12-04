/* Lesson: Government intervention: taxes, subsidies, price controls and permits (AQA A-level Economics 7136, 3.1.8.9). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  // one panel: origin (ox, 1); quantity Q (0–80) → x = ox + 0.1Q; price P (0–105) → y = 1 + 0.075P
  function mk(ox) {
    function pt(q, p) { return [ox + 0.1 * q, 1 + 0.075 * p]; }
    return {
      pt: pt,
      axes: function (title) { return [{ t: 'seg', a: [ox, 1], b: [ox, 8.9], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [ox, 1], b: [ox + 8.6, 1], arrow: true, color: K, w: 1.6 }, tx([ox, 8.9], 'Price (£)', K, 'e', true), tx([ox + 8.6, 1], 'Quantity', K, 'sw', true)].concat(title ? [tx([ox + 4.3, 9.4], title, K, 'c')] : []); },
      line: function (q0, p0, q1, p1, c, lab, pos, dash) { return [{ t: 'seg', a: pt(q0, p0), b: pt(q1, p1), color: c, w: 2.4, dash: !!dash }, tx(pt(q1, p1), lab, c, pos || 'e')]; },
      hz: function (q, p, lab) { return [{ t: 'seg', a: pt(0, p), b: pt(q, p), color: M, w: 1.2, dash: true }, tx(pt(0, p), lab, K, 'w', true)]; },
      vt: function (q, p, lab) { return [{ t: 'seg', a: pt(q, p), b: pt(q, 0), color: M, w: 1.2, dash: true }, tx(pt(q, 0), lab, K, 's', true), { t: 'dot', at: pt(q, p), color: K }]; }
    };
  }
  function fig(items, w, h) { return { w: w || 460, h: h || 400, view: [0, 10, 0, 9.4], items: [].concat.apply([], items) }; }
  var a = mk(1);
  var taxFig = fig([a.axes(),
    { t: 'rect', x0: a.pt(0, 60)[0], y0: a.pt(0, 60)[1], x1: a.pt(35, 65)[0], y1: a.pt(35, 65)[1], fill: 'navySoft', color: 'none', w: 0 },
    { t: 'rect', x0: a.pt(0, 55)[0], y0: a.pt(0, 55)[1], x1: a.pt(35, 60)[0], y1: a.pt(35, 60)[1], fill: 'greenSoft', color: 'none', w: 0 },
    { t: 'poly', pts: [a.pt(35, 65), a.pt(40, 60), a.pt(35, 55)], fill: 'redSoft', color: 'none', w: 0 },
    a.line(0, 100, 80, 20, B, 'D', 'e'), a.line(0, 20, 76, 96, R, 'S', 'e'), a.line(0, 30, 70, 100, R, 'S + tax', 'e'),
    a.hz(35, 65, '65'), a.hz(40, 60, '60'), a.hz(35, 55, '55'), a.vt(35, 65, '35'), a.vt(40, 60, '40'), { t: 'dot', at: a.pt(35, 55), color: K }]);
  var subFig = fig([a.axes(),
    { t: 'rect', x0: a.pt(0, 55)[0], y0: a.pt(0, 55)[1], x1: a.pt(45, 65)[0], y1: a.pt(45, 65)[1], fill: 'greenSoft', color: 'none', w: 0 },
    a.line(0, 100, 80, 20, B, 'D', 'e'), a.line(0, 20, 76, 96, R, 'S', 'e'), a.line(0, 10, 80, 90, G, 'S − subsidy', 'e'),
    a.hz(40, 60, '60'), a.hz(45, 65, '65'), a.hz(45, 55, '55'), a.vt(40, 60, '40'), a.vt(45, 65, '45'), { t: 'dot', at: a.pt(45, 55), color: K }]);
  var l = mk(1.2), r = mk(11.2);
  var priceFig = { w: 720, h: 360, view: [0, 21, 0, 9.8], items: [].concat(
    l.axes('Maximum price'), l.line(0, 100, 80, 20, B, 'D', 'e'), l.line(0, 20, 76, 96, R, 'S', 'e'),
    [{ t: 'seg', a: l.pt(0, 50), b: l.pt(82, 50), color: G, w: 2.4 }, tx(l.pt(82, 50), 'Pmax', G, 'n', true), { t: 'seg', a: l.pt(30, 50), b: l.pt(50, 50), color: R, w: 4 }, tx(l.pt(40, 50), 'shortage', R, 's', true)],
    l.vt(30, 50, '30'), l.vt(50, 50, '50'), l.hz(40, 60, 'Pe'),
    r.axes('Minimum price'), r.line(0, 100, 80, 20, B, 'D', 'e'), r.line(0, 20, 76, 96, R, 'S', 'e'),
    [{ t: 'seg', a: r.pt(0, 70), b: r.pt(82, 70), color: G, w: 2.4 }, tx(r.pt(82, 70), 'Pmin', G, 's', true), { t: 'seg', a: r.pt(30, 70), b: r.pt(50, 70), color: R, w: 4 }, tx(r.pt(40, 70), 'surplus', R, 'n', true)],
    r.vt(30, 70, '30'), r.vt(50, 70, '50'), r.hz(40, 60, 'Pe')) };

  // permits: fixed supply (cap) at 50, cut to 35; demand P = 90 − 1.2Q: price £30 → £48
  var permitFig = fig([{ t: 'seg', a: [1, 1], b: [1, 8.9], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.6, 1], arrow: true, color: K, w: 1.6 },
    tx([1, 8.9], 'Price of a permit (£)', K, 'e', true), tx([9.6, 1], 'Permits (tonnes)', K, 'sw', true),
    a.line(0, 90, 70, 6, B, 'D for permits', 'e'),
    { t: 'seg', a: a.pt(50, 0), b: a.pt(50, 95), color: R, w: 2.4 }, tx(a.pt(50, 95), 'S1 (cap)', R, 'n', true),
    { t: 'seg', a: a.pt(35, 0), b: a.pt(35, 95), color: R, w: 2.4, dash: true }, tx(a.pt(35, 95), 'S2', R, 'n', true),
    { t: 'seg', a: a.pt(47, 85), b: a.pt(38, 85), color: K, w: 1.2, arrow: true },
    a.hz(50, 30, '30'), a.hz(35, 48, '48'), { t: 'dot', at: a.pt(50, 30), color: K }, { t: 'dot', at: a.pt(35, 48), color: K },
    tx(a.pt(50, 0), '50', K, 's', true), tx(a.pt(35, 0), '35', K, 's', true)]);

  var LESSON = {
    id: 'government-intervention',
    subject: 'economics',
    title: 'Government intervention: taxes, subsidies, price controls and permits',
    spec: ['3.1.8.9'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Externalities, merit and demerit goods, public goods: why markets fail',
        'Price elasticity of demand and supply',
        'Consumer surplus, producer surplus and deadweight loss'] },

      { id: 'b-h', type: 'h', text: 'Indirect taxes' },
      { id: 'b-1', type: 'p', lines: ['An <b>indirect tax</b> is a tax on spending, paid to the government by the seller',
        '><b>specific (unit) tax</b>: a fixed amount per unit (fuel duty is a set number of pence per litre; tobacco duty): supply shifts up <b>parallel</b> by the tax',
        '><b>ad valorem tax</b>: a percentage of price (VAT 20%): supply pivots, the gap growing with price',
        'Purpose: raise revenue, and <b>internalise negative externalities</b> (Pigouvian tax set equal to marginal external cost) or reduce consumption of demerit goods',
        '>e.g. landfill tax, the Soft Drinks Industry Levy, the carbon price support'] },
      { id: 'b-fig', type: 'fig', geo: taxFig, alt: 'A £10 specific tax shifts supply up from S to S + tax. Quantity falls from 40 to 35. Consumers pay £65 instead of £60; producers receive £55. The blue rectangle is the tax paid by consumers, the green rectangle the tax paid by producers, and the red triangle the deadweight loss.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: tax incidence', lines: ['Demand: P = 100 − Q; supply: P = 20 + Q; equilibrium Q = 40, P = £60',
        'A specific tax of £10 per unit: new supply P = 30 + Q',
        '>100 − Q = 30 + Q, so Q = <b>35</b>; consumers pay P = 100 − 35 = <b>£65</b>',
        '>producers receive 65 − 10 = <b>£55</b>',
        'Incidence: consumers pay £5 of each £10 (65 − 60); producers pay £5 (60 − 55)',
        'Tax revenue = 10 × 35 = <b>£350</b> (£175 from each side)',
        'Deadweight loss = ½ × (40 − 35) × 10 = <b>£25</b>',
        'The incidence falls more on whichever side is <b>less elastic</b>: with inelastic demand (cigarettes, fuel), consumers pay most of the tax'] },
      { id: 'b-2', type: 'p', lines: ['Evaluation of taxes',
        '>+ uses the price mechanism: firms and consumers decide how to cut back; polluter pays; raises revenue',
        '>− hard to measure the external cost, so the right tax is unclear',
        '>− if demand is inelastic, quantity falls little',
        '>− regressive: a larger share of poorer households’ income',
        '>− smuggling, avoidance; firms may relocate abroad (carbon leakage)'] },

      { id: 'c-h', type: 'h', text: 'Subsidies' },
      { id: 'c-1', type: 'p', lines: ['A <b>subsidy</b> is a payment from the government to producers (or consumers) that lowers costs',
        '>supply shifts <b>down/right</b> by the subsidy per unit',
        'Purpose: increase consumption of goods with positive externalities or merit goods (public transport, renewable energy, apprenticeships), keep essential prices down, protect jobs'] },
      { id: 'c-fig', type: 'fig', geo: subFig, alt: 'A £10 per unit subsidy shifts supply down. Quantity rises from 40 to 45; consumers pay £55 instead of £60, and producers receive £65 including the subsidy. The green rectangle is the total cost of the subsidy.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: the cost of a subsidy', lines: ['Same market; a £10 per unit subsidy: new supply P = 10 + Q',
        '>100 − Q = 10 + Q, so Q = <b>45</b>; consumers pay <b>£55</b>; producers receive 55 + 10 = <b>£65</b>',
        'Cost to government = 10 × 45 = <b>£450</b>',
        'Consumers gain £5 per unit, producers £5 per unit',
        'If the good has an external benefit of £10 per unit, the subsidy moves output to the social optimum'] },
      { id: 'c-2', type: 'p', lines: ['Evaluation: opportunity cost of the money; hard to value external benefits; firms may become inefficient and dependent; hard to remove once given; may benefit producers more than consumers if supply is inelastic'] },

      { id: 'd-h', type: 'h', text: 'Price controls' },
      { id: 'd-fig', type: 'fig', geo: priceFig, alt: 'Left: a maximum price of £50 below the equilibrium £60: quantity demanded is 50 and quantity supplied 30, a shortage of 20. Right: a minimum price of £70 above equilibrium: quantity demanded is 30 and quantity supplied 50, a surplus of 20.' },
      { id: 'd-1', type: 'p', lines: ['<b>Maximum price</b> (price ceiling): set <b>below</b> equilibrium to make a good affordable',
        '>rent controls, energy price caps, food prices in a crisis',
        '>at £50: demand 50, supply 30: <b>shortage of 20</b>',
        '>problems: queues and waiting lists, black markets, rationing by other means, lower quality and less investment (landlords leave the market)',
        '<b>Minimum price</b> (price floor): set <b>above</b> equilibrium',
        '>to raise producers’ incomes (EU agricultural support), reduce consumption of demerit goods (minimum unit pricing of alcohol), or as a minimum wage',
        '>at £70: demand 30, supply 50: <b>surplus of 20</b>',
        '>if the government buys the surplus: cost = 70 × 20 = <b>£1400</b>, plus storage; e.g. EU “butter mountains” and “wine lakes” in the 1980s',
        '><b>Buffer stocks</b>: buy when prices are low, sell when high, to stabilise prices (needs accurate forecasts and money)'] },

      { id: 'e-h', type: 'h', text: 'Regulation, information and state provision' },
      { id: 'e-1', type: 'p', lines: ['<b>Regulation</b>: laws and rules',
        '>bans and limits (emission standards, age limits on alcohol, ban on new petrol and diesel cars from 2030)',
        '>certain and easy to understand; good for very harmful activities',
        '>but no incentive to do better than the limit; monitoring and enforcement costs; one rule for all ignores different costs',
        '<b>Provision of information</b>: food labels, health warnings, energy ratings',
        '>tackles the root of information failure; cheap',
        '>but people may ignore it or be overloaded; effects slow',
        '<b>State provision</b>: public goods and merit goods (defence, schools, NHS)',
        '>ensures supply and equity; but X-inefficiency, no price signal (excess demand), tax-funded'] },

      { id: 'f-h', type: 'h', text: 'Tradable pollution permits' },
      { id: 'f-1', type: 'p', lines: ['The government sets a <b>cap</b> on total pollution and issues permits for that amount; firms can <b>trade</b> them',
        '>UK Emissions Trading Scheme (from 2021, replacing the EU ETS for UK firms)',
        'Firms that can cut pollution cheaply do so and sell spare permits; firms where cutting is expensive buy permits',
        '>so the cap is met at the <b>lowest total cost</b>',
        'The cap is cut each year, so permits become scarcer and dearer: a rising incentive to invest in clean technology'] },
      { id: 'f-fig', type: 'fig', geo: permitFig, alt: 'Market for pollution permits. Supply is vertical at the cap of 50 tonnes (S1), because the government fixes the number of permits. Demand for permits slopes down. The permit price is £30. When the cap is cut to 35 tonnes (S2), the permit price rises to £48.' },
      { id: 'f-fig-1', type: 'p', lines: ['Reading the permit diagram',
        '>supply of permits is <b>vertical</b>: the government fixes the quantity (the cap), whatever the price',
        '>the price is set by firms’ demand for permits',
        '>cutting the cap (S1 → S2) raises the permit price: polluting becomes dearer, so more firms find it cheaper to cut emissions',
        '>if demand for permits rises (e.g. the economy grows), the price rises, but total pollution stays at the cap'] },
      { id: 'f-ex', type: 'box', kind: 'example', title: 'Worked example: why trading cuts the cost', lines: ['Firms A and B each emit 100 tonnes; the cap requires a total cut of 40 tonnes. Each has 80 permits',
        'Cost of cutting one tonne: A £20, B £60. Permit price settles at £40',
        '<b>Without trading</b> each cuts 20 tonnes: cost = 20 × 20 + 20 × 60 = 400 + 1200 = <b>£1600</b>',
        '<b>With trading</b> A cuts 40 tonnes (cost £800) and sells 20 permits to B for £800; B cuts nothing',
        '>A: cost 800 − revenue 800 = £0 net; B: pays £800 instead of £1200',
        '>total resource cost = <b>£800</b>, half the cost, same 40-tonne cut'] },
      { id: 'f-2', type: 'p', lines: ['Problems: setting the right cap; too many permits issued (EU ETS price collapsed after 2008); monitoring emissions; firms relocate abroad (carbon leakage); price volatility'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Indirect tax</b>: a tax on expenditure, collected from sellers',
        '<b>Tax incidence</b>: how the burden of a tax is shared between consumers and producers',
        '<b>Subsidy</b>: a payment by the government to producers or consumers to lower costs or prices',
        '<b>Maximum price</b>: a legal limit on price set below equilibrium',
        '<b>Minimum price</b>: a legal floor on price set above equilibrium',
        '<b>Tradable pollution permits</b>: permits to emit a set amount of pollution that firms can buy and sell under an overall cap'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['On tax diagrams show the new price to consumers, the price received by producers, revenue and deadweight loss',
        'Use elasticity to explain incidence and effectiveness',
        'Evaluate every policy: information needed, side effects, cost, equity, government failure'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A specific tax of £4 per unit is imposed. The market price rises from £20 to £23. What share of the tax is paid by producers?<br>A: 25%<br>B: 75%<br>C: £3 per unit<br>D: £4 per unit', scheme: 'A. Producers receive 23 − 4 = £19, £1 less than before: £1 of £4 = 25%.' },
      { id: 'q2', marks: 2, tex: 'Explain why a maximum price set below the equilibrium price leads to a shortage.', scheme: 'B1 at the lower price quantity demanded rises (extension). B1 quantity supplied falls (contraction), so demand exceeds supply.' },
      { id: 'q3', marks: 2, tex: 'Demand is P = 90 − Q and supply is P = 10 + Q. A minimum price of £60 is set. Calculate the surplus.', scheme: 'M1 at £60: Qd = 30, Qs = 50. A1 surplus = 20.' },
      { id: 'q4', marks: 4, tex: 'Demand is P = 120 − 2Q and supply is P = 30 + Q. A specific tax of £15 is imposed. Calculate the new quantity, the price paid by consumers, the price received by producers and the tax revenue.', scheme: 'M1 new supply P = 45 + Q: 120 − 2Q = 45 + Q, Q = 25. A1 consumers pay 120 − 50 = £70. A1 producers receive £55. A1 revenue = 15 × 25 = £375.' },
      { id: 'q5', marks: 4, tex: 'Explain why tradable pollution permits can reduce pollution at a lower cost than regulation that requires every firm to cut emissions by the same amount.', scheme: 'B1 firms have different costs of reducing pollution. B1 with trading, low-cost firms cut more and sell spare permits; high-cost firms buy permits. B1 so the total cut is made by the firms that can do it most cheaply. B1 same total pollution (cap) at lower total cost; uniform regulation forces high-cost firms to make expensive cuts.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain how an indirect tax can be used to correct a negative externality.', scheme: '9-mark levels. Indicative content: negative externality diagram, MSC above MPC; Pigouvian tax equal to MEC shifts MPC up to MSC; output falls to Q*, price rises; welfare loss removed; externality internalised; revenue; polluter pays; incidence depends on elasticities. Level 3: accurate diagram and developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain the possible effects of introducing rent controls (a maximum rent) in a city.', scheme: '15-mark levels. Indicative content: maximum price below equilibrium; diagram; shortage; existing tenants gain; landlords exit or convert properties, supply falls more in long run (PES rises); lower quality and maintenance; black markets, key money, discrimination among tenants; reduced mobility; less new building; possible benefits under monopsony-like landlord power or short-run inelastic supply; examples (Berlin, San Francisco, Scotland 2022). Level 5: developed analysis with diagram and short/long run.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that regulation is a better way to deal with pollution than taxation.', scheme: '25-mark levels. Analysis for regulation: certainty about the quantity of pollution, suitable for dangerous pollutants, simple to understand, no need to value external cost in money, works with inelastic demand. Analysis for taxation: market-based, cheapest abatement chosen, incentive to keep improving, revenue (double dividend), polluter pays; tradable permits combine certainty and efficiency; diagrams. Evaluation: problems of both (information on MEC vs setting limits, monitoring, regulatory capture, regressive taxes, competitiveness); depends on pollutant (local and toxic vs diffuse carbon), elasticity, enforcement; combination often best; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
