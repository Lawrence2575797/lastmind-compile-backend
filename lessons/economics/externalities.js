/* Lesson: Positive and negative externalities (AQA A-level Economics 7136, 3.1.8.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  // quantity Q (0–80) → x = 1 + 0.105Q; price P (0–110) → y = 1 + 0.06P
  function pt(q, p) { return [1 + 0.105 * q, 1 + 0.06 * p]; }
  function line(q0, p0, q1, p1, c, lab, pos) { return [{ t: 'seg', a: pt(q0, p0), b: pt(q1, p1), color: c, w: 2.4 }, tx(pt(q1, p1), lab, c, pos || 'e')]; }
  function guide(q, p, lx, ly) { return [{ t: 'seg', a: [1, pt(q, p)[1]], b: pt(q, p), color: M, w: 1.2, dash: true }, { t: 'seg', a: pt(q, p), b: [pt(q, p)[0], 1], color: M, w: 1.2, dash: true }, tx([1, pt(q, p)[1]], ly, K, 'w', true), tx([pt(q, p)[0], 1], lx, K, 's', true), { t: 'dot', at: pt(q, p), color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var negFig = fig([axes('Costs, benefits (£)', 'Output'),
    { t: 'poly', pts: [pt(30, 70), pt(40, 80), pt(40, 60)], fill: 'redSoft', color: 'none', w: 0 },
    line(0, 100, 80, 20, B, 'MPB = MSB', 'e'), line(0, 20, 72, 92, R, 'MPC = S', 'e'), line(0, 40, 64, 104, R, 'MSC', 'e'),
    guide(40, 60, 'Qm', 'Pm'), guide(30, 70, 'Q*', 'P*'), tx(pt(43, 70), 'welfare loss', R, 'e', true),
    { t: 'seg', a: pt(55, 75), b: pt(55, 95), color: K, w: 1.2, arrow: true }, tx(pt(55, 85), 'external cost', K, 'e', true)]);
  var posFig = fig([axes('Costs, benefits (£)', 'Quantity'),
    { t: 'poly', pts: [pt(30, 70), pt(30, 50), pt(40, 60)], fill: 'redSoft', color: 'none', w: 0 },
    line(0, 80, 70, 10, B, 'MPB', 'e'), line(0, 100, 80, 20, G, 'MSB', 'e'), line(0, 20, 76, 96, R, 'MPC = MSC', 'e'),
    guide(30, 50, 'Qm', 'Pm'), guide(40, 60, 'Q*', 'P*'), tx(pt(24, 62), 'welfare loss', R, 'w', true)]);

  // negative consumption: MPB = 100 − Q, MSB = 80 − Q, MPC = MSC = 20 + Q; market 40 at £60, optimum 30 at £50
  var negConsFig = fig([axes('Costs, benefits (£)', 'Quantity'),
    { t: 'poly', pts: [pt(30, 50), pt(40, 60), pt(40, 40)], fill: 'redSoft', color: 'none', w: 0 },
    line(0, 100, 80, 20, B, 'MPB', 'e'), line(0, 80, 70, 10, G, 'MSB', 'e'), line(0, 20, 76, 96, R, 'MPC = MSC', 'e'),
    guide(40, 60, 'Qm', 'Pm'), guide(30, 50, 'Q*', 'P*'), tx(pt(37, 30), 'welfare loss', R, 'c', true)]);
  // positive production: MPB = MSB = 100 − Q, MPC = 20 + Q, MSC = Q; market 40 at £60, optimum 50 at £50
  var posProdFig = fig([axes('Costs, benefits (£)', 'Output'),
    { t: 'poly', pts: [pt(40, 60), pt(40, 40), pt(50, 50)], fill: 'redSoft', color: 'none', w: 0 },
    line(0, 100, 80, 20, B, 'MPB = MSB', 'e'), line(0, 20, 76, 96, R, 'MPC = S', 'e'), line(0, 0, 80, 80, G, 'MSC', 'e'),
    guide(40, 60, 'Qm', 'Pm'), guide(50, 50, 'Q*', 'P*'), tx(pt(47, 28), 'welfare loss', R, 'c', true),
    { t: 'seg', a: pt(68, 88), b: pt(68, 68), color: K, w: 1.2, arrow: true }, tx(pt(69, 64), 'external benefit', K, 'e', true)]);

  var LESSON = {
    id: 'externalities',
    subject: 'economics',
    title: 'Positive and negative externalities',
    spec: ['3.1.8.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Supply reflects firms’ marginal costs; demand reflects consumers’ marginal benefits',
        'Consumer and producer surplus; deadweight welfare loss',
        'Allocative efficiency: produce up to where the benefit of the last unit equals its cost'] },

      { id: 'b-h', type: 'h', text: 'Private, external and social costs and benefits' },
      { id: 'b-1', type: 'p', lines: ['An <b>externality</b> is a cost or benefit to a <b>third party</b>: someone not involved in the transaction, who is not paid or charged for it',
        '>a factory’s smoke damages residents’ health: they did not choose it and are not compensated',
        '<b>Private costs</b>: costs borne by the producer or consumer making the decision',
        '<b>External costs</b>: costs imposed on third parties',
        '<b>Social cost</b> = private cost + external cost',
        '<b>Private benefits</b>: benefits to the consumer (or producer) involved',
        '<b>External benefits</b>: benefits received by third parties',
        '<b>Social benefit</b> = private benefit + external benefit',
        'At the margin: <b>MSC = MPC + MEC</b> and <b>MSB = MPB + MEB</b>',
        'Markets respond only to <b>private</b> costs and benefits, so where externalities exist, the market quantity is not the socially optimal quantity'] },

      { id: 'c-h', type: 'h', text: 'Negative production externalities' },
      { id: 'c-1', type: 'p', lines: ['Production creates costs for third parties: air and water pollution, noise, congestion, carbon emissions',
        'The firm produces where its own marginal cost (MPC) meets demand (MPB): Qm, Pm',
        'Society’s optimum is where <b>MSC = MSB</b>: Q*, P*',
        'So the market <b>over-produces</b> (Qm > Q*) and the price is <b>too low</b> (Pm < P*): the external cost is not in the price'] },
      { id: 'c-fig', type: 'fig', geo: negFig, alt: 'Negative production externality: MSC lies above MPC by the external cost. The market produces Qm at Pm where MPC meets MPB; the social optimum is Q* at P* where MSC meets MSB. The red triangle between MSC and MSB from Q* to Qm is the welfare loss.' },
      { id: 'c-2', type: 'p', lines: ['Each unit between Q* and Qm costs society (MSC) more than it is worth (MSB)',
        '>the total excess cost of those units is the <b>welfare loss</b> triangle',
        '>it points towards the market output (the triangle’s point is at Q*, its base at Qm)'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: measuring over-production', lines: ['MPB = MSB: P = 100 − Q; MPC: P = 20 + Q; each unit causes £20 of pollution damage, so MSC: P = 40 + Q',
        'Market: 100 − Q = 20 + Q, so Q = 40, P = £60',
        'Social optimum: 100 − Q = 40 + Q, so Q = 30, P = £70',
        'At Q = 40: MSC = 80, MSB = 60: the 40th unit costs society £20 more than it is worth',
        'Welfare loss = ½ × (40 − 30) × (80 − 60) = ½ × 10 × 20 = <b>£100</b>',
        'Total external cost at the market output = 20 × 40 = £800 (but only the triangle is the deadweight loss: most units are still worth producing)'] },

      { id: 'd-h', type: 'h', text: 'Negative consumption externalities' },
      { id: 'd-1', type: 'p', lines: ['Consumption harms third parties: passive smoking, noise from loud music, drink-driving, congestion from car use, antibiotic overuse (resistance)',
        'MSB lies <b>below</b> MPB by the external cost of consumption',
        'The market (MPB = MPC) consumes more than the optimum (MSB = MSC): <b>over-consumption</b>, with a welfare loss triangle between MPB and MSB'] },
      { id: 'd-fig', type: 'fig', geo: negConsFig, alt: 'Negative consumption externality: MSB lies below MPB by the external cost of consumption. The market consumes Qm where MPB meets MPC; the optimum is Q* where MSB meets MSC, at a lower quantity. The red triangle between MSC and MSB from Q* to Qm is the welfare loss from over-consumption.' },
      { id: 'd-2', type: 'p', lines: ['Calculation from the diagram: MPB: P = 100 − Q, MSB: P = 80 − Q, MPC = MSC: P = 20 + Q',
        '>market: 100 − Q = 20 + Q, Q = 40; optimum: 80 − Q = 20 + Q, Q = 30',
        '>welfare loss = ½ × (40 − 30) × (MSC − MSB at 40) = ½ × 10 × (60 − 40) = <b>£100</b>'] },

      { id: 'e-h', type: 'h', text: 'Positive consumption externalities' },
      { id: 'e-1', type: 'p', lines: ['Consumption benefits third parties',
        '>vaccination: protects others by stopping spread (herd immunity)',
        '>education: a better-informed, more productive workforce, lower crime, higher tax revenue',
        '>well-maintained gardens; using public transport (less congestion)',
        'MSB lies <b>above</b> MPB by the external benefit',
        'Consumers base decisions on their private benefit only: <b>under-consumption</b> (Qm < Q*)'] },
      { id: 'e-fig', type: 'fig', geo: posFig, alt: 'Positive consumption externality: MSB lies above MPB. The market consumes Qm where MPB meets MPC; the optimum is Q* where MSB meets MSC. The red triangle between MSB and MSC from Qm to Q* is the welfare loss from under-consumption.' },
      { id: 'e-2', type: 'p', lines: ['Units between Qm and Q* are worth more to society (MSB) than they cost (MSC), but are not consumed: the welfare loss',
        'Calculation from the diagram: MPB: P = 80 − Q, MSB: P = 100 − Q, MPC = MSC: P = 20 + Q',
        '>market: 80 − Q = 20 + Q, Q = 30; optimum: 100 − Q = 20 + Q, Q = 40',
        '>welfare loss = ½ × (40 − 30) × (MSB − MSC at 30) = ½ × 10 × (70 − 50) = <b>£100</b>'] },

      { id: 'f-h', type: 'h', text: 'Positive production externalities' },
      { id: 'f-1', type: 'p', lines: ['Production benefits third parties',
        '>a firm trains workers who later move to other firms',
        '>research and development whose ideas spread to other firms',
        '>bee-keepers pollinating nearby orchards',
        'MSC lies <b>below</b> MPC (external benefit reduces the true cost to society): <b>under-production</b>'] },
      { id: 'f-fig', type: 'fig', geo: posProdFig, alt: 'Positive production externality: MSC lies below MPC by the external benefit. The market produces Qm where MPC meets demand (MPB = MSB); the optimum is Q* where MSC meets MSB, at a higher output. The red triangle between MSB and MSC from Qm to Q* is the welfare loss from under-production.' },
      { id: 'f-2', type: 'p', lines: ['Units between Qm and Q* would cost society (MSC) less than they are worth (MSB), but the firm only counts its own cost (MPC)',
        'Calculation: MPB = MSB: P = 100 − Q, MPC: P = 20 + Q, MSC: P = Q',
        '>market: 100 − Q = 20 + Q, Q = 40; optimum: 100 − Q = Q, Q = 50',
        '>welfare loss = ½ × (50 − 40) × (MSB − MSC at 40) = ½ × 10 × (60 − 40) = <b>£100</b>',
        'Policy: a <b>subsidy</b> per unit equal to the external benefit shifts MPC down onto MSC'] },

      { id: 'g-h', type: 'h', text: 'Why externalities arise and what can be done' },
      { id: 'g-1', type: 'p', lines: ['Root cause: <b>missing or unclear property rights</b>',
        '>nobody owns the air or the river, so nobody can charge for polluting it',
        '>Coase (1960): if property rights were clear and bargaining cheap, the parties could negotiate to the efficient outcome; with many third parties, bargaining costs are too high',
        'Solutions (see the government intervention lesson)',
        '><b>Pigouvian tax</b> equal to the marginal external cost: “internalises” the externality, shifting MPC up to MSC',
        '><b>subsidy</b> equal to the marginal external benefit for positive externalities',
        '><b>regulation</b> (emission limits, bans), <b>tradable permits</b>, <b>extension of property rights</b>, <b>information</b> campaigns, <b>state provision</b>',
        'Difficulty: external costs and benefits are hard to <b>measure</b> in money (what is the value of a life-year, or of a quiet street?)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Externality</b>: a cost or benefit affecting a third party not involved in the transaction',
        '<b>Social cost</b>: private cost plus external cost',
        '<b>Social benefit</b>: private benefit plus external benefit',
        '<b>Marginal social cost</b>: the cost to society of producing one more unit (MPC + MEC)',
        '<b>Social optimum</b>: the output where MSC = MSB',
        '<b>Internalising an externality</b>: making the producer or consumer bear the external cost (or receive the external benefit)'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Label every curve (MPC, MSC, MPB, MSB), both quantities and both prices',
        'Shade the welfare loss triangle correctly: it lies between MSC and MSB, from Q* to the market output',
        'Name the third party and explain why the decision-maker ignores the cost or benefit'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A negative production externality exists when<br>A: marginal private cost is greater than marginal social cost<br>B: marginal social cost is greater than marginal private cost<br>C: marginal social benefit is greater than marginal private benefit<br>D: the market price is above the socially optimal price', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Explain what is meant by an external benefit, using an example.', scheme: 'B1 a benefit received by a third party not involved in the transaction / not paid for. B1 example: vaccination protecting others, education raising productivity, R&D spillovers.' },
      { id: 'q3', marks: 2, tex: 'A firm’s marginal private cost of producing the 50th unit is £35. Its pollution imposes an external cost of £12 per unit. Calculate the marginal social cost of the 50th unit.', scheme: 'M1 MSC = MPC + MEC = 35 + 12. A1 £47.' },
      { id: 'q4', marks: 4, tex: 'MPB = MSB is P = 120 − 2Q. MPC is P = 30 + Q. The external cost is £15 per unit. Calculate the market output, the socially optimal output and the welfare loss.', scheme: 'M1 market: 120 − 2Q = 30 + Q, Q = 30. M1 MSC: P = 45 + Q; optimum: 120 − 2Q = 45 + Q, Q = 25. M1 at Q = 30, MSC = 75, MSB = 60, gap 15. A1 welfare loss = ½ × 5 × 15 = £37.50.' },
      { id: 'q5', marks: 4, tex: 'Explain why a free market will under-consume vaccinations.', scheme: 'B1 vaccination gives private benefit (protection) and external benefit (reduces spread to others / herd immunity). B1 consumers consider only private benefit when deciding. B1 so MPB < MSB, and consumption where MPB = MPC is below where MSB = MSC. B1 under-consumption / welfare loss; may be worsened by information failure.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain why negative production externalities lead to a misallocation of resources.', scheme: '9-mark levels. Indicative content: definition and example; MPC vs MSC (MSC above by MEC); market equilibrium MPC = MPB at Qm; social optimum MSC = MSB at Q*; over-production, price too low; welfare loss triangle; third party not compensated; missing property rights. Level 3: accurate, labelled diagram with welfare loss and developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain the difficulties governments face in correcting externalities.', scheme: '15-mark levels. Indicative content: measuring external costs/benefits in money (valuation of health, environment); setting a Pigouvian tax at MEC; MEC may vary with location and time; information on curves; enforcement and monitoring costs; international externalities (carbon) and free riding between countries; impact on competitiveness and relocation; equity (regressive taxes); political pressure and lobbying; unintended consequences; diagrams of tax too high/low. Level 5: developed analysis of several difficulties.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that taxation is the best way to correct negative externalities.', scheme: '25-mark levels. Analysis for: Pigouvian tax internalises MEC, moves output to Q*, polluter pays, keeps market incentives (firms find cheapest abatement), raises revenue for compensation or other taxes, dynamic incentive to cut pollution; diagram. Analysis against: hard to measure MEC; inelastic demand means little change in quantity; regressive; competitiveness and carbon leakage; avoidance; alternatives: regulation for dangerous pollutants (certainty), tradable permits (fixed quantity, market price), property rights, information/nudges. Evaluation: depends on the externality (local vs global, measurability, elasticity), administrative costs, combination of policies; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
