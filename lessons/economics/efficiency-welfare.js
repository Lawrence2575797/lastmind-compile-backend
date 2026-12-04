/* Lesson: Static and dynamic efficiency, consumer and producer surplus (AQA A-level Economics 7136, 3.1.5.10–3.1.5.11). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; quantities and prices scaled by X and Y
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // demand P = 100 − Q, supply P = 20 + Q; x = 1 + 0.105Q, y = 1 + 0.062P
  function X(q) { return 1 + 0.105 * q; } function Y(p) { return 1 + 0.062 * p; } function pt(q, p) { return [X(q), Y(p)]; }
  function guide(q, p, lx, ly) { return [{ t: 'seg', a: [1, Y(p)], b: pt(q, p), color: M, w: 1.2, dash: true }, { t: 'seg', a: pt(q, p), b: [X(q), 1], color: M, w: 1.2, dash: true }, tx([1, Y(p)], ly, K, 'w', true), tx([X(q), 1], lx, K, 's', true), { t: 'dot', at: pt(q, p), color: K }]; }
  var curves = [{ t: 'seg', a: pt(0, 100), b: pt(80, 20), color: B, w: 2.4 }, tx(pt(80, 20), 'D', B, 'e'),
    { t: 'seg', a: pt(0, 20), b: pt(75, 95), color: R, w: 2.4 }, tx(pt(75, 95), 'S', R, 'e')];
  var surplusFig = fig([axes('Price (£)', 'Quantity'),
    { t: 'poly', pts: [pt(0, 100), pt(0, 60), pt(40, 60)], fill: 'navySoft', color: 'none', w: 0 },
    { t: 'poly', pts: [pt(0, 60), pt(0, 20), pt(40, 60)], fill: 'greenSoft', color: 'none', w: 0 },
    curves, guide(40, 60, '40', '60'), tx([1, Y(100)], '100', K, 'w', true), tx([1, Y(20)], '20', K, 'w', true),
    tx(pt(11, 72), 'CS', B, 'c'), tx(pt(11, 48), 'PS', G, 'c')]);
  var dwlFig = fig([axes('Price (£)', 'Quantity'),
    { t: 'poly', pts: [pt(30, 70), pt(30, 50), pt(40, 60)], fill: 'redSoft', color: 'none', w: 0 },
    curves, guide(30, 70, '30', '70'), guide(40, 60, '40', '60'), { t: 'seg', a: [1, Y(50)], b: pt(30, 50), color: M, w: 1.2, dash: true }, tx([1, Y(50)], '50', K, 'w', true), { t: 'dot', at: pt(30, 50), color: K },
    tx(pt(47, 63), 'DWL', R, 'e', true)]);
  // firm cost curves for static efficiency: avc-style AC with MC through its minimum
  var AC = function (u) { return 2.6 - 0.45 * u + 0.0733 * u * u + 2 / u; }, MC = function (u) { return 2.6 - 0.9 * u + 0.22 * u * u; };
  function cu(f, u0, u1, c) { var p = []; for (var i = 0; i <= 50; i++) { var u = u0 + (u1 - u0) * i / 50; p.push([1 + u, f(u)]); } return { t: 'poly', pts: p, open: true, color: c, w: 2.4 }; }
  var xFig = fig([axes('Cost per unit', 'Output'),
    cu(AC, 0.55, 8.2, G), tx([1 + 8.2, AC(8.2)], 'lowest possible AC', G, 'n', true),
    cu(function (u) { return AC(u) + 1.3; }, 0.75, 8.2, R), tx([1 + 8.2, AC(8.2) + 1.3], 'actual AC', R, 'n', true),
    { t: 'seg', a: [1 + 3.9, AC(3.9)], b: [1 + 3.9, AC(3.9) + 1.3], color: K, w: 1.4, arrow: true }, tx([1 + 3.9, AC(3.9) + 0.65], 'X-inefficiency', K, 'e', true),
    { t: 'dot', at: [1 + 3.9, AC(3.9)], color: G }, { t: 'dot', at: [1 + 3.9, AC(3.9) + 1.3], color: R }]);

  var LESSON = {
    id: 'efficiency-welfare',
    subject: 'economics',
    title: 'Static and dynamic efficiency, consumer and producer surplus',
    spec: ['3.1.5.10', '3.1.5.11'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Demand shows what consumers are willing to pay; supply shows the minimum price producers will accept (their marginal cost)',
        'Market structures: perfect competition, monopolistic competition, oligopoly, monopoly',
        'Marginal cost (MC) is the cost of one more unit; average cost (AC) is cost per unit'] },

      { id: 'b-h', type: 'h', text: 'Consumer and producer surplus' },
      { id: 'b-1', type: 'p', lines: ['<b>Consumer surplus</b>: the difference between what consumers are <b>willing</b> to pay and what they <b>actually</b> pay',
        '>if you would pay £10 for a ticket and it costs £6, your consumer surplus is £4',
        '>shown by the area <b>below the demand curve and above the price</b>',
        '<b>Producer surplus</b>: the difference between the price producers receive and the <b>minimum</b> they would accept (their marginal cost)',
        '>shown by the area <b>above the supply curve and below the price</b>',
        '<b>Total (economic) welfare</b> = consumer surplus + producer surplus',
        '>it is maximised at the competitive equilibrium, where demand = supply (marginal benefit = marginal cost)'] },
      { id: 'b-fig', type: 'fig', geo: surplusFig, alt: 'Demand P = 100 − Q and supply P = 20 + Q meet at quantity 40 and price £60. Consumer surplus is the triangle between the demand curve and £60; producer surplus is the triangle between £60 and the supply curve.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: surplus at equilibrium', lines: ['Demand: P = 100 − Q; supply: P = 20 + Q',
        'Equilibrium: 100 − Q = 20 + Q, so 2Q = 80, Q = 40, P = 100 − 40 = £60',
        'Consumer surplus = ½ × base × height = ½ × 40 × (100 − 60) = <b>£800</b>',
        'Producer surplus = ½ × 40 × (60 − 20) = <b>£800</b>',
        'Total welfare = <b>£1600</b>'] },

      { id: 'c-h', type: 'h', text: 'Using surplus to measure losses' },
      { id: 'c-1', type: 'p', lines: ['When output is pushed away from the equilibrium, part of total surplus disappears: a <b>deadweight welfare loss</b>',
        '>e.g. a monopoly, cartel, quota, tax or price control restricts output to 30 units'] },
      { id: 'c-fig', type: 'fig', geo: dwlFig, alt: 'Output restricted to 30 units: consumers are willing to pay £70 for the 30th unit while it costs only £50 to make. The red triangle between 30 and 40 units, between demand and supply, is the deadweight loss.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: deadweight loss', lines: ['At Q = 30: consumers would pay P = 100 − 30 = £70; marginal cost is 20 + 30 = £50',
        'Each unit between 30 and 40 is worth more to consumers than it costs to make, but is not produced',
        'Deadweight loss = ½ × (40 − 30) × (70 − 50) = ½ × 10 × 20 = <b>£100</b>',
        'How the rest is split depends on the price charged: if a cartel charges £70, CS = ½ × 30 × 30 = £450 and PS = (70 − 20) × 30 − ½ × 30 × 30 = 1500 − 450 = £1050',
        '>check: 450 + 1050 + 100 = 1600'] },
      { id: 'c-2', type: 'p', lines: ['Changes in surplus show <b>who gains and who loses</b>',
        '>a price rise transfers surplus from consumers to producers',
        '>a fall in output destroys surplus (deadweight loss)',
        'Limits: surplus is measured in money, so it ignores who receives it (£1 to a rich person counts the same as £1 to a poor one)'] },

      { id: 'd-h', type: 'h', text: 'Static efficiency' },
      { id: 'd-1', type: 'p', lines: ['<b>Static efficiency</b>: efficiency at a point in time, with given technology',
        '<b>Allocative efficiency</b>: resources produce the goods consumers value most',
        '>condition: <b>P = MC</b> (price reflects the value of the last unit to consumers; MC is the cost of the resources used)',
        '>if P > MC, too little is produced; if P < MC, too much',
        '>equivalent to total surplus being maximised',
        '<b>Productive efficiency</b>: producing at the lowest possible cost per unit',
        '>for a firm: output at the <b>minimum point of AC</b> (where MC = AC)',
        '>for an economy: being on the PPF (cannot make more of one good without less of another)',
        '<b>X-efficiency</b>: no wasted inputs: the firm is on its lowest possible cost curve',
        '><b>X-inefficiency</b>: costs are higher than necessary at every output (overstaffing, poor management, slack), usually because competition is weak (Leibenstein)',
        '<b>Pareto efficiency</b>: no one can be made better off without making someone else worse off',
        '>it needs both allocative and productive efficiency across the economy'] },
      { id: 'd-fig', type: 'fig', geo: xFig, alt: 'Two average cost curves: the lower green curve is the lowest possible average cost; the higher red curve is the firm’s actual average cost. The vertical gap between them at any output is X-inefficiency.' },

      { id: 'e-h', type: 'h', text: 'Dynamic efficiency' },
      { id: 'e-1', type: 'p', lines: ['<b>Dynamic efficiency</b>: efficiency <b>over time</b>, from improving products and production methods',
        '>investment in research and development, new technology, training',
        '>shifts cost curves down and creates new products consumers value',
        'Needs <b>funds</b> (supernormal profit or access to finance) and an <b>incentive</b> (being able to keep the reward, e.g. patents)',
        'There can be a <b>trade-off</b> between static and dynamic efficiency',
        '>perfect competition: statically efficient in the long run, but only normal profit, so little money for R&D, and perfect information means any innovation is copied at once',
        '>monopoly: statically inefficient (P > MC, deadweight loss), but supernormal profit and barriers can fund and reward innovation (Schumpeter)',
        '>but a protected monopoly may also become complacent (X-inefficient) and innovate less'] },

      { id: 'f-h', type: 'h', text: 'Comparing market structures' },
      { id: 'f-1', type: 'p', lines: ['<b>Perfect competition</b> (long run)',
        '>allocatively efficient (P = MC), productively efficient (minimum AC), X-efficient (survival needs lowest cost)',
        '>dynamically weak',
        '<b>Monopolistic competition</b> (long run)',
        '>not allocatively efficient (P > MC), not productively efficient (excess capacity)',
        '>normal profit; variety; some innovation in products and service',
        '<b>Oligopoly</b>',
        '>usually P > MC; may gain economies of scale; supernormal profit can fund R&D (dynamic efficiency)',
        '>outcome depends on whether firms compete or collude',
        '<b>Monopoly</b>',
        '>P > MC and deadweight loss; possibly X-inefficient',
        '>but large economies of scale and funds for innovation; natural monopolies avoid duplication',
        'Overall: competition tends to deliver <b>static</b> efficiency; some market power may help <b>dynamic</b> efficiency; contestability can give the benefits of both'] },
      { id: 'f-2', type: 'p', lines: ['How resources are allocated',
        '>in competitive markets, prices and profits signal where resources should go: resources flow to where consumers value them most',
        '>market power distorts the signals: output is restricted and resources are pushed into other, less valued uses'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Consumer surplus</b>: the difference between the price consumers are willing to pay and the price they actually pay',
        '<b>Producer surplus</b>: the difference between the price producers receive and the minimum price they would accept',
        '<b>Allocative efficiency</b>: resources are allocated to produce the combination of goods most valued by consumers; P = MC',
        '<b>Productive efficiency</b>: output is produced at the lowest possible average cost',
        '<b>X-inefficiency</b>: producing at a higher cost than the lowest possible, through organisational slack',
        '<b>Dynamic efficiency</b>: improvements in efficiency over time from innovation and investment',
        '<b>Pareto optimality</b>: an allocation in which no one can be made better off without someone being made worse off'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Shade surplus areas precisely: CS under demand above price; PS above supply below price; DWL between the curves',
        'Calculate triangles as ½ × base × height, with quantities on the base and price differences as the height',
        'Evaluate market structures with the static vs dynamic trade-off'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A firm is allocatively efficient when it produces where<br>A: marginal cost equals marginal revenue<br>B: average cost is at its minimum<br>C: price equals marginal cost<br>D: price equals average cost', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'Distinguish between static efficiency and dynamic efficiency.', scheme: 'B1 static: efficiency at a point in time with given technology (allocative, productive). B1 dynamic: improvements over time through innovation/investment that lower costs or improve products.' },
      { id: 'q3', marks: 2, tex: 'Demand is P = 90 − 2Q and the market price is £50. Calculate consumer surplus.', scheme: 'M1 at P = 50, Q = (90 − 50) ÷ 2 = 20. A1 CS = ½ × 20 × (90 − 50) = £400.' },
      { id: 'q4', marks: 4, tex: 'Demand is P = 120 − Q and supply is P = 30 + 2Q. Calculate consumer surplus and producer surplus at equilibrium.', scheme: 'M1 120 − Q = 30 + 2Q, so Q = 30, P = £90. A1 CS = ½ × 30 × (120 − 90) = £450. M1 PS = ½ × 30 × (90 − 30). A1 £900.' },
      { id: 'q5', marks: 4, tex: 'Explain what is meant by X-inefficiency and why it is more likely in a monopoly.', scheme: 'B1 producing at a cost above the lowest possible / wasted resources / organisational slack. B1 the firm is above its lowest attainable AC curve. B1 a monopoly faces no competitive pressure, protected by barriers. B1 so managers can be complacent, overstaff, and still make profit; in competition such firms would make losses and exit.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain how a reduction in output below the competitive equilibrium causes a deadweight welfare loss.', scheme: '9-mark levels. Indicative content: consumer and producer surplus at competitive equilibrium (diagram); total welfare maximised where D = S (MB = MC); at lower output, units where willingness to pay exceeds MC are not produced; lost CS and PS = deadweight loss triangle; causes (monopoly, cartel, quota, tax); transfers distinguished from losses; numerical illustration credited. Level 3: accurate diagram and developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain why there may be a trade-off between static and dynamic efficiency.', scheme: '15-mark levels. Indicative content: definitions; perfect competition: allocative and productive efficiency but normal profit leaves no funds for R&D and innovations copied immediately (perfect information); monopoly: P > MC, deadweight loss, possibly X-inefficient, but supernormal profit and barriers fund and protect innovation (Schumpeter, patents); patents trade static loss for dynamic gain; examples (pharmaceuticals, tech); counter: monopoly may be complacent; competition can drive innovation too. Level 5: developed analysis of both sides of the trade-off.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that perfectly competitive markets achieve a better allocation of resources than any other market structure.', scheme: '25-mark levels. Analysis for: long-run P = MC (allocative), minimum AC (productive), X-efficiency, total surplus maximised, normal profit, consumer sovereignty; diagrams. Analysis against: perfect competition is unrealistic; no economies of scale (costs may be higher than a large firm’s); dynamic inefficiency (no funds or incentive for R&D); no variety (homogeneous products); market failures still occur (externalities, public goods, information); other structures may deliver lower prices or innovation; contestable markets can achieve similar outcomes; equity ignored. Evaluation: depends on static vs dynamic priority, scale economies in the industry, presence of externalities, time horizon; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
