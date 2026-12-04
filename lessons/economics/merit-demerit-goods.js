/* Lesson: Merit and demerit goods (AQA A-level Economics 7136, 3.1.8.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(l, c, lab, pos) { return [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4 }, { t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }]; }
  function guide(p, lx, ly) { return [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, { t: 'dot', at: p, color: K }, { t: 'text', at: [1, p[1]], text: ly, pos: 'w', small: true }, { t: 'text', at: [p[0], 1], text: lx, pos: 's', small: true }]; }
  function meet(l, m) { var a = l[0], b = l[1], c = m[0], d = m[1]; var s1 = (b[1] - a[1]) / (b[0] - a[0]), s2 = (d[1] - c[1]) / (d[0] - c[0]); var x = (c[1] - a[1] + s1 * a[0] - s2 * c[0]) / (s1 - s2); return [x, a[1] + s1 * (x - a[0])]; }
  function at(l, x) { var a = l[0], b = l[1]; return [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var S = [[1.6, 1.8], [8.8, 6.6]];
  var Dp = [[1.4, 5.6], [7.8, 1.4]], Dt = [[1.4, 7.2], [9.2, 2.1]];
  var m1 = meet(Dp, S), m2 = meet(Dt, S);
  var meritFig = fig([axes('Price, benefit', 'Quantity'),
    { t: 'poly', pts: [at(Dt, m1[0]), m1, m2], fill: 'redSoft', color: 'none', w: 0 },
    ln(S, R, 'S = MC', 'e'), ln(Dp, B, 'perceived MPB', 'e'), ln(Dt, G, 'MSB', 'e'),
    guide(m1, 'Qm', 'Pm'), guide(m2, 'Q*', '')]);
  var Dh = [[1.4, 7.2], [9.2, 2.1]], Dl = [[1.4, 5.4], [7.6, 1.4]];
  var d1 = meet(Dh, S), d2 = meet(Dl, S);
  var demeritFig = fig([axes('Price, benefit', 'Quantity'),
    { t: 'poly', pts: [d2, d1, at(Dl, d1[0])], fill: 'redSoft', color: 'none', w: 0 },
    ln(S, R, 'S = MC', 'e'), ln(Dh, B, 'perceived MPB', 'n'), ln(Dl, G, 'MSB', 'e'),
    guide(d1, 'Qm', 'Pm'), guide(d2, 'Q*', '')]);

  var LESSON = {
    id: 'merit-demerit-goods',
    subject: 'economics',
    title: 'Merit and demerit goods',
    spec: ['3.1.8.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Externalities: MSB = MPB + MEB; MSC = MPC + MEC',
        'Rational choice assumes consumers know the costs and benefits of their choices',
        'Behavioural economics: bounded rationality, present bias, habits'] },

      { id: 'b-h', type: 'h', text: 'Merit goods' },
      { id: 'b-1', type: 'p', lines: ['A <b>merit good</b> is one that is <b>more beneficial</b> to consumers than they realise, so it is <b>under-consumed</b> in a free market',
        '>examples: education, healthcare, vaccinations, pensions, exercise, museums',
        'Two reasons it is under-consumed',
        '><b>Information failure</b>: consumers underestimate the long-term private benefit',
        '>>a teenager underestimates how much a qualification will raise lifetime earnings',
        '>>people underestimate the risk of illness when deciding on a health check',
        '>>present bias: benefits come in the future, costs now',
        '><b>Positive externalities</b>: consumption also benefits others (a healthier, better-educated society)',
        'Calling a good a merit good involves a <b>value judgement</b>: the government (or society) judges people should have more of it than they would choose'] },
      { id: 'b-fig', type: 'fig', geo: meritFig, alt: 'Merit good: consumers’ perceived marginal private benefit is below the true marginal social benefit. The market consumes Qm where perceived MPB meets supply; the optimum is Q* where MSB meets supply, a larger quantity.' },
      { id: 'b-2', type: 'p', lines: ['The market consumes Qm (where perceived benefit = cost), less than the optimum Q*',
        '>units between Qm and Q* are worth more than they cost but are not consumed: a welfare loss'] },

      { id: 'c-h', type: 'h', text: 'Demerit goods' },
      { id: 'c-1', type: 'p', lines: ['A <b>demerit good</b> is one that is <b>more harmful</b> to consumers than they realise, so it is <b>over-consumed</b> in a free market',
        '>examples: cigarettes, alcohol, gambling, sugary drinks, recreational drugs, junk food',
        'Reasons',
        '><b>information failure</b>: consumers underestimate the long-term harm (cancer, addiction, obesity)',
        '><b>addiction and habit</b>: past consumption makes demand inelastic and self-control hard',
        '><b>negative externalities</b>: passive smoking, drink-driving, NHS costs, crime',
        'Again a <b>value judgement</b>: society judges people consume too much'] },
      { id: 'c-fig', type: 'fig', geo: demeritFig, alt: 'Demerit good: consumers’ perceived benefit is above the true marginal social benefit, so the market consumes Qm, more than the optimum Q*.' },

      { id: 'd-h', type: 'h', text: 'Merit goods vs public goods vs externalities' },
      { id: 'd-1', type: 'p', lines: ['A merit good is <b>rival and excludable</b>: the market does supply it, just not enough (partial market failure)',
        '>education can be sold by private schools; healthcare by private hospitals',
        'A public good is not supplied at all (complete market failure)',
        'Merit and demerit goods often have externalities, but the key extra feature is that the consumer misjudges <b>their own</b> benefit or harm'] },

      { id: 'e-h', type: 'h', text: 'Policies' },
      { id: 'e-1', type: 'p', lines: ['<b>Merit goods</b>',
        '>state provision free at the point of use (NHS, state schools), funded by taxation',
        '>subsidies (e.g. free childcare hours, apprenticeship funding)',
        '>regulation: compulsory education to 18 in England (in education or training); auto-enrolment into workplace pensions (a nudge: default opt-in)',
        '>information campaigns (health screening)',
        '<b>Demerit goods</b>',
        '>indirect taxes: tobacco duty (about £5 or more on a pack of 20), alcohol duty, Soft Drinks Industry Levy',
        '>minimum unit pricing for alcohol (Scotland, 2018: 50p per unit, raised to 65p in 2024)',
        '>regulation and bans: age limits, advertising bans, plain packaging, smoking bans in public places; the generational smoking ban',
        '>information: health warnings, campaigns'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: minimum unit pricing', lines: ['A 70 cl bottle of 40% spirit contains 0.7 × 40 = <b>28 units</b> of alcohol (units = litres × ABV%)',
        'Minimum price at 65p per unit = 28 × 0.65 = <b>£18.20</b>',
        'If it sold for £14 before, the price rises by 4.20 ÷ 14 × 100 = <b>30%</b>',
        'With PED of −0.4, consumption of that product falls by about 0.4 × 30 = <b>12%</b>',
        'Note: it targets cheap, strong drinks most used by heavy drinkers; premium drinks priced above the minimum are unaffected'] },

      { id: 'f-h', type: 'h', text: 'Arguments about intervention' },
      { id: 'f-1', type: 'p', lines: ['For: corrects information failure and externalities; protects people from their own biases; equity (merit goods available regardless of income)',
        'Against',
        '><b>paternalism</b>: the state overriding individual choice; who decides what is “good”?',
        '>regressive effects: taxes on tobacco and alcohol take a larger share of poorer people’s income',
        '>inelastic demand: taxes may raise revenue more than they cut consumption',
        '>black markets and smuggling (illicit tobacco)',
        '>information campaigns may be ignored'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Merit good</b>: a good that is under-consumed in a free market because consumers underestimate its benefits (and it may have positive externalities)',
        '<b>Demerit good</b>: a good that is over-consumed in a free market because consumers underestimate its harm (and it may have negative externalities)',
        '<b>Information failure</b>: when people lack the information, or the ability to use it, to make choices in their own interest',
        '<b>Value judgement</b>: an opinion about what ought to be, which cannot be tested by evidence alone'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Lead with information failure, then add externalities if relevant',
        'Point out the value judgement in labelling a good',
        'Evaluate policies with elasticity, equity (regressive), paternalism and black markets'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A good that is under-consumed because consumers underestimate its benefits is a<br>A: public good<br>B: demerit good<br>C: merit good<br>D: inferior good', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'Explain why classifying a good as a demerit good involves a value judgement.', scheme: 'B1 it relies on an opinion that people consume too much / that the good is harmful to them. B1 this cannot be proved by evidence alone; consumers may value it differently (paternalism).' },
      { id: 'q3', marks: 2, tex: 'A 500 ml can of 5% lager contains 2.5 units. Calculate the minimum price of a pack of 4 cans under a 65p minimum unit price.', scheme: 'M1 4 × 2.5 = 10 units. A1 10 × £0.65 = £6.50.' },
      { id: 'q4', marks: 4, tex: 'Explain why information failure leads to the under-consumption of education.', scheme: 'B1 students (or parents) underestimate future private benefits (earnings, job prospects). B1 benefits are long-term and uncertain; costs are immediate (present bias). B1 so perceived MPB is below true MPB/MSB. B1 so consumption is below the optimum: welfare loss; positive externalities add to it.' },
      { id: 'q5', marks: 4, tex: 'A tax raises the price of cigarettes by 15%. Price elasticity of demand is −0.3. Calculate the change in quantity demanded and explain one limitation of using tax to reduce smoking.', scheme: 'M1 −0.3 × 15. A1 a fall of 4.5%. B1 limitation: demand is inelastic (addiction), so consumption falls little. B1 developed: tax is regressive / encourages smuggling and black markets / revenue rises rather than smoking falling.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain why demerit goods are over-consumed in a free market.', scheme: '9-mark levels. Indicative content: definition; information failure: consumers underestimate harm, perceived MPB above true benefit; addiction; negative externalities; market quantity where perceived benefit = MC exceeds optimum; welfare loss; diagram; examples. Level 3: accurate diagram and developed explanation linking information failure to over-consumption.' },
      { id: 'q7', marks: 15, tex: 'Explain why the government provides healthcare free at the point of use in the UK.', scheme: '15-mark levels. Indicative content: healthcare as a merit good: information failure (underestimating risk, not knowing what treatment is needed), positive externalities (contagious disease, productive workforce), asymmetric information between patients and doctors; equity (access regardless of income); insurance market problems (adverse selection, moral hazard); diagram of under-consumption; effects of zero price: excess demand, waiting lists as rationing; funding by taxation. Level 5: developed analysis with diagram and range of reasons.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the effectiveness of policies to reduce the consumption of demerit goods such as alcohol and sugary drinks.', scheme: '25-mark levels. Analysis of policies: indirect taxes (shift supply, raise price; effect depends on PED, revenue), Soft Drinks Industry Levy (reformulation by firms: sugar content fell), minimum unit pricing (targets cheap strong alcohol; Scottish evidence of reduced deaths), regulation (age limits, ad bans), information and nudges; diagrams. Evaluation: inelastic demand and addiction limit effect; regressive; black markets and cross-border shopping; substitution to other harmful goods; government failure (measurement, lobbying); policies more effective in combination; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
