/* Lesson: Monopsony and trade unions (AQA A-level Economics 7136, 3.1.6.4–3.1.6.5). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; u = x − 1, curves given as y-values
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function guide(p, lx, ly) { return [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, tx([1, p[1]], ly, K, 'w', true), tx([p[0], 1], lx, K, 's', true), { t: 'dot', at: p, color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var S = function (u) { return 1.5 + 0.5 * u; }, MCL = function (u) { return 1.5 + u; }, MRP = function (u) { return 7.2 - 0.6 * u; };
  function seg(f, u0, u1, c, lab, pos) { return [{ t: 'seg', a: [1 + u0, f(u0)], b: [1 + u1, f(u1)], color: c, w: 2.4 }, tx([1 + u1, f(u1)], lab, c, pos || 'e')]; }
  var um = 3.5625, uc = 5.18;
  var base = [].concat(axes('Wage', 'Number of workers'), seg(MRP, 0.3, 8.4, B, 'MRP = D', 'e'), seg(S, 0, 8.4, R, 'S = ACL', 'e'));
  var monoFig = fig([base, seg(MCL, 0, 5.6, R, 'MCL', 'n'),
    { t: 'seg', a: [1 + um, MCL(um)], b: [1 + um, S(um)], color: M, w: 1.2, dash: true }, { t: 'dot', at: [1 + um, MCL(um)], color: K },
    guide([1 + um, S(um)], 'Lm', 'Wm'), guide([1 + uc, S(uc)], 'Lc', 'Wc')]);
  var uu = 4.6, wu = S(4.6);
  var unionFig = fig([base, { t: 'seg', a: [1, wu], b: [1 + uu, wu], color: G, w: 3 }, tx([1.4, wu], 'MCL with union wage', G, 'n', true),
    { t: 'seg', a: [1 + uu, MCL(uu)], b: [1 + 5.6, MCL(5.6)], color: R, w: 2.4 }, { t: 'seg', a: [1 + uu, wu], b: [1 + uu, MCL(uu)], color: R, w: 1.4, dash: true }, tx([1 + 5.6, MCL(5.6)], 'MCL', R, 'n'),
    guide([1 + um, S(um)], 'Lm', 'Wm'), guide([1 + uu, wu], 'Lu', 'Wu')]);

  var LESSON = {
    id: 'monopsony-unions',
    subject: 'economics',
    title: 'Monopsony and trade unions',
    spec: ['3.1.6.4', '3.1.6.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Demand for labour = MRP; supply of labour slopes upward',
        'In a competitive labour market the firm is a wage taker: the cost of one more worker is the wage',
        'Marginal vs average: if the average is rising, the marginal is above it'] },

      { id: 'b-h', type: 'h', text: 'Monopsony' },
      { id: 'b-1', type: 'p', lines: ['A <b>monopsony</b> is a market with a <b>single buyer</b>; in the labour market, a single (or dominant) employer',
        '>e.g. the NHS for many nurses; a large factory in a small town; supermarkets buying from farmers (monopsony in a product market)',
        'The monopsonist faces the <b>whole upward-sloping supply curve</b> of labour',
        '>to hire one more worker it must raise the wage',
        '>and it must pay that higher wage to <b>all</b> its existing workers (no wage discrimination)',
        'So the <b>marginal cost of labour (MCL)</b> is above the wage (the average cost of labour, ACL)'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: marginal cost of labour', lines: ['To hire 10 workers the firm must pay £100 a day each; to hire 11 it must pay £105 each',
        '>total wage bill: 10 × 100 = £1000; 11 × 105 = £1155',
        '>MCL of the 11th worker = 1155 − 1000 = <b>£155</b>, far above the £105 wage',
        '>the extra £50 is the £5 rise paid to the 10 existing workers'] },

      { id: 'c-h', type: 'h', text: 'Wage and employment under monopsony' },
      { id: 'c-fig', type: 'fig', geo: monoFig, alt: 'Monopsony labour market: the MCL curve lies above the supply (ACL) curve. The monopsonist hires Lm workers where MCL equals MRP, and pays the wage Wm read from the supply curve. A competitive market would employ Lc at the higher wage Wc.' },
      { id: 'c-1', type: 'p', lines: ['Step 1: hire up to where <b>MCL = MRP</b>: Lm',
        'Step 2: pay the lowest wage that attracts Lm workers, read from the <b>supply curve</b>: Wm',
        'Compared with a competitive labour market (Lc, Wc, where S = MRP)',
        '>employment is <b>lower</b> (Lm < Lc)',
        '>the wage is <b>lower</b> (Wm < Wc)',
        '>workers are paid <b>less than their MRP</b>: the gap is sometimes called <b>monopsonistic exploitation</b>',
        '>there is a <b>deadweight loss</b>: workers between Lm and Lc would produce more than their supply price, but are not hired'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: monopsony vs competition', lines: ['Supply (ACL): W = 100 + 10L, so total labour cost = 100L + 10L² and MCL = 100 + 20L',
        'MRP = 400 − 10L',
        '<b>Monopsony</b>: MCL = MRP: 100 + 20L = 400 − 10L, so 30L = 300, L = 10; wage from supply: W = 100 + 100 = <b>£200</b>',
        '>MRP of the 10th worker = 400 − 100 = £300, so each worker is paid £100 below MRP',
        '<b>Competitive</b>: S = MRP: 100 + 10L = 400 − 10L, so L = 15, W = <b>£250</b>',
        'Monopsony cuts employment by 5 and the wage by £50'] },

      { id: 'd-h', type: 'h', text: 'Trade unions' },
      { id: 'd-1', type: 'p', lines: ['A <b>trade union</b> is an organisation of workers that bargains collectively with employers over pay and conditions',
        '>about 22% of UK employees are union members (around half in the public sector, about 1 in 8 in the private sector)',
        'Aims: higher pay, better conditions, job security, protection from unfair dismissal, health and safety',
        'Methods: collective bargaining, and the threat of industrial action (strikes, overtime bans, work to rule)',
        'Union power is greater when',
        '>membership is high and workers are hard to replace',
        '>demand for labour is inelastic (labour is a small share of costs; few substitutes)',
        '>the employer is profitable and demand for its product is strong',
        '>the law makes strikes easier (UK law requires ballots and notice)'] },

      { id: 'e-h', type: 'h', text: 'Unions in a competitive labour market' },
      { id: 'e-1', type: 'p', lines: ['If a union pushes the wage above the competitive equilibrium',
        '>firms move up their MRP curve: <b>employment falls</b>',
        '>more people want to work at the higher wage: a surplus of labour (unemployment)',
        '>members who keep their jobs gain; those who lose them, or cannot get in, lose',
        'The more <b>elastic</b> the demand for labour, the more jobs are lost',
        'Unions can avoid this trade-off by raising <b>productivity</b> (agreeing to training or new methods), which shifts MRP right'] },

      { id: 'f-h', type: 'h', text: 'Unions facing a monopsony' },
      { id: 'f-fig', type: 'fig', geo: unionFig, alt: 'A union sets the wage Wu, above the monopsony wage. The employer’s MCL becomes horizontal at Wu up to the supply curve, so it hires Lu, where MRP is above Wu. Both the wage and employment are higher than the monopsony outcome Wm and Lm.' },
      { id: 'f-1', type: 'p', lines: ['A union can set a wage floor Wu above the monopsony wage',
        '>up to the supply curve, the employer can hire any number of workers at Wu without raising anyone’s pay',
        '>so its MCL is <b>horizontal</b> at Wu, until it reaches the supply curve (then jumps up to the old MCL)',
        'The firm hires where the new MCL meets MRP: in the diagram, at Lu where Wu meets the supply curve',
        '><b>both wages and employment rise</b> (Wu > Wm, Lu > Lm)',
        'The best a union can do for employment is to set the wage at Wc, the competitive level: employment reaches Lc',
        '>above Wc, employment starts to fall again',
        'This is called <b>bilateral monopoly</b>: a single buyer facing a single seller of labour; the outcome depends on bargaining power'] },

      { id: 'g-h', type: 'h', text: 'Wider effects of unions' },
      { id: 'g-1', type: 'p', lines: ['Possible benefits',
        '>counteract monopsony power; reduce inequality and in-work poverty',
        '>a “voice” for workers: problems raised and solved instead of workers quitting, lowering staff turnover and training costs',
        '>health and safety improvements; training agreements',
        'Possible costs',
        '>higher costs can raise prices, reduce competitiveness and cause unemployment',
        '>strikes lose output (and in public services, harm users)',
        '>resistance to new technology or flexible working',
        '>insiders gain at the expense of outsiders (the unemployed, non-members)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Monopsony</b>: a market with a single buyer; in the labour market, a single employer',
        '<b>Marginal cost of labour</b>: the change in total labour cost from employing one more worker',
        '<b>Average cost of labour</b>: total labour cost divided by the number of workers: the wage',
        '<b>Trade union</b>: an organisation of workers that bargains collectively with employers',
        '<b>Collective bargaining</b>: negotiation between a union and employers over pay and conditions for a group of workers',
        '<b>Bilateral monopoly</b>: a market with a single buyer and a single seller'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Monopsony diagram: MCL above S; employment where MCL = MRP; wage read down to the supply curve',
        'Union in a competitive market: wage up, jobs down; union against a monopsonist: wage and jobs can both rise',
        'Evaluate with elasticity of labour demand, productivity deals, and which outcome the union chooses'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A monopsonist employer maximises profit by employing workers up to the point where<br>A: the wage equals the marginal revenue product<br>B: the marginal cost of labour equals the marginal revenue product<br>C: the average cost of labour equals the marginal cost of labour<br>D: the wage equals the marginal cost of labour', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Explain why the marginal cost of labour is above the wage for a monopsony employer.', scheme: 'B1 to attract an extra worker the monopsonist must raise the wage (upward-sloping supply). B1 it must pay the higher wage to all existing workers too, so the addition to total cost exceeds the new wage.' },
      { id: 'q3', marks: 2, tex: 'An employer pays 20 workers £90 a day. To hire a 21st worker it must raise the wage for all workers to £92. Calculate the marginal cost of the 21st worker.', scheme: 'M1 21 × 92 = £1932; 20 × 90 = £1800. A1 MCL = £132.' },
      { id: 'q4', marks: 4, tex: 'A monopsonist faces labour supply W = 50 + 5L, so MCL = 50 + 10L. The MRP of labour is 200 − 5L. Calculate the wage and employment under monopsony and under competition.', scheme: 'M1 monopsony: 50 + 10L = 200 − 5L, L = 10. A1 W = 50 + 50 = £100. M1 competition: 50 + 5L = 200 − 5L, L = 15. A1 W = 50 + 75 = £125.' },
      { id: 'q5', marks: 4, tex: 'Explain why a trade union that raises wages in a competitive labour market may reduce employment.', scheme: 'B1 the union sets a wage above the equilibrium. B1 firms hire where MRP = wage, so they move up the MRP / demand curve and employ fewer workers. B1 more workers want jobs at the higher wage, so a surplus / unemployment. B1 extent depends on elasticity of demand for labour (diagram may be credited).' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain how a monopsony employer determines the wage and level of employment.', scheme: '9-mark levels. Indicative content: single buyer faces upward-sloping supply (ACL); MCL above ACL because higher wage paid to all; profit maximised where MCL = MRP; wage from supply curve; compared with competition: lower wage, lower employment, wage below MRP, deadweight loss; examples (NHS, single large employer). Level 3: accurate diagram and developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain how a trade union can increase both wages and employment when bargaining with a monopsony employer.', scheme: '15-mark levels. Indicative content: monopsony outcome (MCL = MRP, Wm, Lm); union wage floor makes MCL horizontal up to the supply curve; employer hires more at the higher wage; diagram; maximum employment at competitive wage; above that employment falls; bilateral monopoly and bargaining power; conditions: union strength, elasticity of demand, employer profitability; contrast with competitive market. Level 5: accurate diagram with developed analysis of the new MCL.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that trade unions do more harm than good to the economy.', scheme: '25-mark levels. Analysis of harm: higher wages above equilibrium cause unemployment (diagram), insider–outsider effects, cost-push inflation, lost output from strikes, reduced competitiveness and investment, resistance to change. Analysis of good: counter monopsony (diagram: wages and employment up), reduce inequality, voice effect lowers turnover and raises productivity, training and safety, demand effect of higher wages, fairer distribution. Evaluation: depends on labour market structure (competitive vs monopsony), elasticity of labour demand, union behaviour (productivity deals), legal framework, sector (public vs private), evidence from UK decline in membership alongside rising inequality; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
