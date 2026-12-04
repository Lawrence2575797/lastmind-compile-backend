/* Lesson: Government failure (AQA A-level Economics 7136, 3.1.8.10). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  // Q (0–80) → x = 1 + 0.105Q; P (0–110) → y = 1 + 0.06P
  function pt(q, p) { return [1 + 0.105 * q, 1 + 0.06 * p]; }
  function line(q0, p0, q1, p1, c, lab, pos, dash) { return [{ t: 'seg', a: pt(q0, p0), b: pt(q1, p1), color: c, w: 2.4, dash: !!dash }, tx(pt(q1, p1), lab, c, pos || 'e')]; }
  function vt(q, p, lab) { return [{ t: 'seg', a: pt(q, p), b: pt(q, 0), color: M, w: 1.2, dash: true }, tx(pt(q, 0), lab, K, 's', true), { t: 'dot', at: pt(q, p), color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var overFig = fig([axes('Costs, benefits (£)', 'Output'),
    { t: 'poly', pts: [pt(15, 85), pt(15, 55), pt(30, 70)], fill: 'redSoft', color: 'none', w: 0 },
    line(0, 100, 80, 20, B, 'MPB = MSB', 'e'), line(0, 20, 72, 92, R, 'MPC', 'e'), line(0, 40, 64, 104, R, 'MSC', 'e'), line(0, 70, 34, 104, R, 'MPC + tax', 'w', true),
    vt(15, 85, 'Qt'), vt(30, 70, 'Q*'), vt(40, 60, 'Qm'), tx(pt(1, 66), 'new welfare loss', R, 'e', true)]);

  var LESSON = {
    id: 'government-failure',
    subject: 'economics',
    title: 'Government failure',
    spec: ['3.1.8.10'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Market failure gives a case for intervention: taxes, subsidies, price controls, regulation, permits, state provision',
        'Welfare loss triangles from too much or too little output',
        'Information problems: asymmetric and imperfect information'] },

      { id: 'b-h', type: 'h', text: 'What government failure is' },
      { id: 'b-1', type: 'p', lines: ['<b>Government failure</b>: when government intervention leads to a <b>misallocation of resources</b> and a net welfare loss',
        '>either it makes an existing market failure worse, or it creates a new distortion',
        '>so a market failure does not automatically justify intervention: the question is whether intervention does better than the market',
        'Public choice theory (Buchanan and Tullock): politicians, officials and voters act in their own interests too, so government decisions are not automatically in the public interest'] },

      { id: 'c-h', type: 'h', text: 'Causes of government failure' },
      { id: 'c-1', type: 'p', lines: ['<b>1. Inadequate information</b>',
        '>governments cannot measure external costs and benefits accurately, so taxes and subsidies are set at the wrong level',
        '>they cannot know consumers’ preferences for public goods',
        '<b>2. Conflicting objectives</b>',
        '>a fuel tax reduces pollution but raises costs for businesses and hits rural households; a tax on sugary drinks raises revenue but is regressive',
        '<b>3. Administrative costs</b>',
        '>monitoring, collecting taxes, enforcing regulations can cost more than the benefit',
        '<b>4. Distortion of price signals</b>',
        '>price controls and subsidies stop prices from signalling scarcity, causing shortages, surpluses and misallocation',
        '<b>5. Unintended consequences</b>',
        '>people respond in ways the government did not expect: smuggling after big tax rises, landlords leaving the market after rent controls, a “cobra effect” where a reward creates the problem it targets',
        '<b>6. Regulatory capture</b>',
        '>regulators come to serve the industries they regulate',
        '<b>7. Political self-interest and short-termism</b>',
        '>policies timed for elections; popular but inefficient subsidies; lobbying by pressure groups',
        '<b>8. Lack of market discipline</b>: state bodies cannot go bankrupt, so X-inefficiency may persist'] },

      { id: 'd-h', type: 'h', text: 'Government failure on a diagram: a tax set too high' },
      { id: 'd-fig', type: 'fig', geo: overFig, alt: 'Negative externality market with MSC above MPC. A tax larger than the external cost shifts MPC up to MPC + tax, cutting output to Qt, below the social optimum Q*. The red triangle between MSB and MSC from Qt to Q* is a new welfare loss from too little output.' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example: when correction makes things worse', lines: ['MPB = MSB: P = 100 − Q; MPC: P = 20 + Q; true external cost £20, so MSC: P = 40 + Q',
        'No intervention: Q = 40; optimum Q* = 30; welfare loss = ½ × 10 × 20 = <b>£100</b>',
        'The government overestimates the damage and sets a tax of <b>£35</b>',
        '>100 − Q = 55 + Q, so Q = 22.5; at that output MSB = 77.5 and MSC = 62.5',
        '>new welfare loss (too little output) = ½ × (30 − 22.5) × (77.5 − 62.5) = ½ × 7.5 × 15 = <b>£56.25</b>: better than £100, but not perfect',
        'Now a tax of <b>£50</b> (shown in the diagram)',
        '>100 − Q = 70 + Q, so Q = 15; MSB = 85, MSC = 55',
        '>welfare loss = ½ × (30 − 15) × (85 − 55) = ½ × 15 × 30 = <b>£225</b>: <b>worse than doing nothing</b>',
        'Lesson: intervention needs accurate information; a badly set policy can be worse than the market failure it targets'] },

      { id: 'e-h', type: 'h', text: 'Examples' },
      { id: 'e-1', type: 'p', lines: ['<b>EU Common Agricultural Policy</b> (1970s–80s): minimum prices above equilibrium led to huge surpluses (butter mountains, wine lakes), storage and dumping costs, and higher food prices',
        '<b>EU Emissions Trading Scheme</b>, phase 1: too many permits issued, so the carbon price fell to almost zero and gave little incentive to cut emissions',
        '<b>Rent controls</b>: shortages, poorer quality, fewer rental homes',
        '<b>Large infrastructure projects</b>: HS2 cost estimates rose from about £33bn (2010, full network) to well over £60bn for a shortened route, and the northern leg was cancelled',
        '<b>Tax rises on tobacco</b>: a sizeable illicit market, especially in hand-rolling tobacco, which loses revenue and keeps cheap tobacco available',
        '<b>Biofuel subsidies</b>: diverted land from food crops, raising food prices'] },

      { id: 'f-h', type: 'h', text: 'Limiting government failure' },
      { id: 'f-1', type: 'p', lines: ['Better information: cost–benefit analysis, pilots, trials and evaluation before wide roll-out',
        'Independent bodies to reduce political interference (Bank of England, Office for Budget Responsibility, regulators)',
        'Market-based tools (permits, taxes) that let firms find the cheapest solutions',
        'Sunset clauses: policies end unless renewed',
        'Transparency and scrutiny (National Audit Office)',
        'Accept that some market failure may be better left alone if intervention costs exceed benefits'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Government failure</b>: when government intervention causes a misallocation of resources and a net welfare loss',
        '<b>Unintended consequences</b>: outcomes of a policy that were not expected or planned',
        '<b>Regulatory capture</b>: when regulators act in the interests of the firms they regulate',
        '<b>Public choice theory</b>: the study of how self-interest affects the decisions of voters, politicians and officials'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Name the cause of failure (information, conflict, cost, distortion, unintended consequence, capture, politics) and apply it',
        'Show over- or under-correction on an externality diagram',
        'Evaluate: is the government failure bigger than the market failure it set out to fix?'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which of the following is an example of government failure?<br>A: a firm polluting a river<br>B: a public good not provided by the market<br>C: a minimum price creating large unsold surpluses bought with public money<br>D: a monopolist charging a price above marginal cost', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'Explain what is meant by government failure.', scheme: 'B1 when government intervention leads to a misallocation of resources / net welfare loss. B1 either worsening the original market failure or creating a new one; example credited.' },
      { id: 'q3', marks: 2, tex: 'A government buys a surplus of 2 million tonnes of grain at a minimum price of £180 a tonne and stores it at £15 a tonne per year. Calculate the cost in the first year.', scheme: 'M1 2m × (180 + 15). A1 £390m.' },
      { id: 'q4', marks: 4, tex: 'MPB = MSB is P = 100 − Q, MPC is P = 20 + Q and the marginal external cost is £20. Calculate the welfare loss if the government imposes a tax of £40.', scheme: 'M1 MPC + tax: P = 60 + Q; 100 − Q = 60 + Q, Q = 20. M1 optimum where 100 − Q = 40 + Q, Q = 30. M1 at Q = 20, MSB = 80, MSC = 60, gap 20. A1 welfare loss = ½ × 10 × 20 = £100.' },
      { id: 'q5', marks: 4, tex: 'Explain how a large increase in tobacco duty might lead to government failure.', scheme: 'B1 tobacco demand is price inelastic (addiction), so consumption falls little. B1 higher price creates incentive for smuggling / illicit market. B1 unintended consequences: lost tax revenue, unregulated products, crime. B1 regressive effect on poorer smokers: conflicting objectives (equity vs health).' },
      { id: 'q6', marks: 9, tex: 'Explain three causes of government failure, using examples.', scheme: '9-mark levels. Indicative content: inadequate information (setting tax at MEC), conflicting objectives, administrative costs, distortion of price signals, unintended consequences, regulatory capture, political short-termism; each with a developed chain and example (CAP, ETS, rent control, HS2, tobacco). Level 3: three causes developed with relevant examples.' },
      { id: 'q7', marks: 15, tex: 'Using a diagram, explain how a government attempting to correct a negative externality could make the allocation of resources worse.', scheme: '15-mark levels. Indicative content: externality diagram; Pigouvian tax at MEC as ideal; information problems lead to tax too high (output below Q*) or too low; new welfare loss triangle; possibility it exceeds the original; calculation credited; other causes: regulatory capture, unintended consequences (relocation, black markets), administrative costs; examples. Level 5: accurate diagram and developed analysis.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that the risk of government failure means governments should rarely intervene in markets.', scheme: '25-mark levels. Analysis for: information problems, public choice self-interest, unintended consequences, administrative costs, examples of failure (CAP, ETS phase 1, rent controls, HS2); markets self-correct some failures (reputation, Coasean bargaining). Analysis against: serious market failures (public goods, climate change, healthcare information) would be worse without intervention; many interventions succeed (smoking bans, clean air acts, vaccination, minimum wage evidence); government failure can be reduced (CBA, independent bodies, market-based tools, pilots). Evaluation: compare size of market failure with likely government failure case by case; type of intervention matters; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
