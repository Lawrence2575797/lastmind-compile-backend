/* Lesson: Labour supply and wages in competitive labour markets (AQA A-level Economics 7136, 3.1.6.2–3.1.6.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function ln(a, b, c, lab, pos) { return [{ t: 'seg', a: a, b: b, color: c, w: 2.4 }, tx(b, lab, c, pos || 'e')]; }
  function guide(p, lx, ly, ox) { ox = ox || 1; return [{ t: 'seg', a: [ox, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, tx([ox, p[1]], ly, K, 'w', true), tx([p[0], 1], lx, K, 's', true), { t: 'dot', at: p, color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  function panel(ox, title) { return [{ t: 'seg', a: [ox, 1], b: [ox, 7.6], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [ox, 1], b: [ox + 8.2, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [ox, 7.6], text: 'Wage', pos: 'e', small: true }, { t: 'text', at: [ox + 8.2, 1], text: 'Workers', pos: 'sw', small: true }, { t: 'text', at: [ox + 4.2, 8.2], text: title, pos: 'c' }]; }
  // market: D from (1.6, 6.8) to (9, 2); S from (1.6, 1.8) to (9, 6.6); meet at x = 5.3
  var marketFig = fig([axes('Wage', 'Number of workers'),
    ln([1.6, 6.8], [9, 2], B, 'D = MRP', 'e'), ln([1.6, 1.8], [9, 6.6], R, 'S', 'e'),
    guide([5.455, 4.3], 'L*', 'W*'),
    { t: 'seg', a: [1, 5.4], b: [9, 5.4], color: M, w: 1.2, dash: true }, tx([1, 5.4], 'W1', K, 'w', true),
    { t: 'seg', a: [3.75, 5.4], b: [7.15, 5.4], color: R, w: 3 }, tx([5.45, 5.4], 'surplus of labour', R, 'n', true)]);
  // economic rent: S from (1, 1.6) to (8.6, 6.6); W = 4.6 at x = 5.56
  var rentFig = fig([axes('Wage', 'Number of workers'),
    { t: 'poly', pts: [[1, 4.57], [1, 1.6], [5.51, 4.57]], fill: 'greenSoft', color: 'none', w: 0 },
    { t: 'poly', pts: [[1, 1.6], [5.51, 4.57], [5.51, 1], [1, 1]], fill: 'navySoft', color: 'none', w: 0 },
    ln([1, 1.6], [8.6, 6.6], R, 'S', 'e'), ln([1.6, 7], [9, 2.4], B, 'D', 'e'),
    guide([5.51, 4.57], 'L*', 'W*'), tx([2.4, 3.9], 'economic rent', G, 'c', true), tx([3.4, 1.9], 'transfer earnings', B, 'c', true)]);
  var twoFig = { w: 720, h: 330, view: [0, 20, 0, 8.6], items: [].concat(
    panel(1.2, 'Surgeons'), ln([3.4, 1.4], [5.4, 7.2], R, 'S', 'e'), ln([1.8, 7.2], [8.8, 3.6], B, 'D', 'e'), guide([4.86, 5.63], 'L', 'W', 1.2),
    panel(11.2, 'Care workers'), ln([11.8, 1.6], [19, 3.8], R, 'S', 'e'), ln([11.8, 4.6], [18.6, 1.4], B, 'D', 'e'), guide([15.67, 2.78], 'L', 'W', 11.2)) };

  var LESSON = {
    id: 'labour-supply-wages',
    subject: 'economics',
    title: 'Labour supply and wages in competitive labour markets',
    spec: ['3.1.6.2', '3.1.6.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The demand for labour is the MRP curve: it slopes down',
        'Market equilibrium where demand = supply; shifts vs movements',
        'Income and substitution effects of a price change'] },

      { id: 'b-h', type: 'h', text: 'The supply of labour' },
      { id: 'b-1', type: 'p', lines: ['<b>Supply of labour</b>: the number of workers (or hours) willing and able to work at each wage',
        'To one <b>occupation</b> or industry, supply slopes <b>upward</b>',
        '>a higher wage attracts workers from other jobs and from outside the labour force',
        'Supply to an occupation shifts with <b>non-wage factors</b>',
        '>wages in other occupations (the opportunity cost of this one)',
        '>working conditions, hours, holidays, safety, job security, status and satisfaction',
        '>training and qualifications required (long training reduces supply: doctors, actuaries)',
        '>size of the working population, migration, retirement age',
        '>fringe benefits: pensions, company cars, flexible working',
        'For the economy as a whole, total labour supply depends on population, participation rates, the tax and benefit system, childcare and retirement age'] },

      { id: 'c-h', type: 'h', text: 'An individual’s labour supply: income and substitution effects' },
      { id: 'c-1', type: 'p', lines: ['A wage rise has two effects on how many hours a person chooses to work',
        '><b>substitution effect</b>: leisure now has a higher opportunity cost (more pay given up per hour), so the worker swaps leisure for work: <b>hours rise</b>',
        '><b>income effect</b>: the worker is richer; if leisure is a normal good they want more of it: <b>hours fall</b>',
        'At low wages the substitution effect usually dominates: higher wage, more hours',
        'At high wages the income effect may dominate: higher wage, fewer hours',
        '>so the individual supply curve can be <b>backward-bending</b>',
        '>e.g. a consultant earning £200 an hour may cut to a four-day week after a pay rise',
        'Market supply to an occupation still usually slopes up, because a higher wage draws in new workers'] },

      { id: 'd-h', type: 'h', text: 'Elasticity of labour supply' },
      { id: 'd-1', type: 'p', lines: ['Wage elasticity of supply = % change in quantity of labour supplied ÷ % change in wage',
        'Supply is more <b>inelastic</b> when',
        '>long training or rare skills are needed (surgeons, airline pilots)',
        '>there are barriers: licensing, professional exams, union closed shops',
        '>the time period is short (training takes years)',
        '>workers are geographically or occupationally immobile',
        'Supply is more <b>elastic</b> for jobs with little training and many potential workers (shop assistants, delivery drivers)'] },

      { id: 'e-h', type: 'h', text: 'Wage determination in a competitive labour market' },
      { id: 'e-1', type: 'p', lines: ['A perfectly competitive labour market: many employers and many workers, none able to influence the wage; workers identical and mobile; perfect information',
        'The wage is set where <b>demand for labour = supply of labour</b>',
        '>each firm is a <b>wage taker</b>: it can hire as many workers as it wants at W*',
        'If the wage is above W* (W1), more people want to work than firms want to hire: a <b>surplus</b> (unemployment) pushes wages down',
        'If below W*, a shortage: firms compete for workers and bid wages up'] },
      { id: 'e-fig', type: 'fig', geo: marketFig, alt: 'Competitive labour market: demand (MRP) slopes down and supply slopes up; they meet at wage W* and employment L*. At a higher wage W1 there is a surplus of labour, shown as the gap between supply and demand.' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: equilibrium wage', lines: ['Demand for labour: L<sub>D</sub> = 1200 − 40W; supply: L<sub>S</sub> = 200 + 60W (W in £ per hour)',
        'Equilibrium: 1200 − 40W = 200 + 60W, so 1000 = 100W, <b>W = £10</b>',
        'Employment: L = 1200 − 400 = <b>800 workers</b>',
        'At W = £12: demand = 1200 − 480 = 720, supply = 200 + 720 = 920: surplus of <b>200</b> workers'] },

      { id: 'f-h', type: 'h', text: 'Why wages differ' },
      { id: 'f-1', type: 'p', lines: ['In competitive labour markets, <b>wage differentials</b> come from differences in demand and supply',
        '><b>demand side</b>: high MRP (high productivity or a valuable product) means high demand',
        '><b>supply side</b>: scarce skills, long training, unpleasant or risky work reduce supply',
        'Surgeons: high MRP and inelastic, limited supply: high wage',
        'Care workers: lower MRP (or revenue limited by public funding), and an elastic supply of workers with few barriers: low wage',
        '<b>Compensating differentials</b>: higher pay to make up for bad conditions (oil-rig workers, night shifts)',
        'Wages also differ because markets are <b>not</b> perfectly competitive: monopsony, trade unions, discrimination, minimum wages, and immobility (later lessons)'] },
      { id: 'f-fig', type: 'fig', geo: twoFig, alt: 'Two labour markets. Surgeons: steep, inelastic supply and high demand give a high wage and few workers. Care workers: flat, elastic supply and lower demand give a low wage and many workers.' },

      { id: 'g-h', type: 'h', text: 'Labour immobility' },
      { id: 'g-1', type: 'p', lines: ['<b>Occupational immobility</b>: workers cannot easily move between jobs',
        '>lack of skills or qualifications for the new job; cost and time of retraining',
        '>e.g. a former steelworker cannot become a software developer quickly',
        '<b>Geographical immobility</b>: workers cannot easily move between places',
        '>high housing costs in growing areas (London), family and social ties, information gaps, cost of moving',
        'Immobility keeps wage differences between regions and jobs, and causes <b>structural unemployment</b>',
        'Policies: training and apprenticeships, housing supply, relocation help, better job information'] },

      { id: 'h-h', type: 'h', text: 'Transfer earnings and economic rent' },
      { id: 'h-1', type: 'p', lines: ['<b>Transfer earnings</b>: the minimum payment needed to keep a worker in their current job (what they could earn in their next best job)',
        '>the area <b>under</b> the supply curve',
        '<b>Economic rent</b>: any payment above transfer earnings',
        '>the area <b>above</b> the supply curve and below the wage',
        'When supply is <b>inelastic</b>, most of the wage is economic rent',
        '>a Premier League footballer earning £100 000 a week who would otherwise earn £1000 a week receives £99 000 a week of economic rent',
        'When supply is perfectly elastic, all earnings are transfer earnings'] },
      { id: 'h-fig', type: 'fig', geo: rentFig, alt: 'At equilibrium wage W* and employment L*, the area under the supply curve is transfer earnings (blue) and the area above the supply curve up to the wage is economic rent (green).' },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Supply of labour</b>: the number of workers or hours of work offered at each wage',
        '<b>Wage differential</b>: the difference in wages between workers, occupations, industries or regions',
        '<b>Occupational immobility</b>: barriers that prevent workers moving between jobs',
        '<b>Geographical immobility</b>: barriers that prevent workers moving between areas',
        '<b>Transfer earnings</b>: the minimum payment needed to keep a factor in its current use',
        '<b>Economic rent</b>: payment to a factor above its transfer earnings'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Explain wage differences through both demand (MRP) and supply (skills, training, conditions)',
        'Use elasticity of labour supply to explain why some wages rise sharply when demand rises',
        'Evaluate by noting real markets are imperfect: monopsony, unions, discrimination, government'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'For an individual worker, a wage rise leads to fewer hours worked. This happens because<br>A: the substitution effect is greater than the income effect<br>B: the income effect is greater than the substitution effect<br>C: the demand for labour has fallen<br>D: leisure is an inferior good', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Explain the difference between occupational and geographical immobility of labour.', scheme: 'B1 occupational: difficulty moving between jobs/occupations, e.g. lack of skills. B1 geographical: difficulty moving between areas, e.g. housing costs or family ties.' },
      { id: 'q3', marks: 2, tex: 'Labour demand is L = 900 − 30W and labour supply is L = 100 + 50W. Calculate the equilibrium wage and employment.', scheme: 'M1 900 − 30W = 100 + 50W, so 80W = 800. A1 W = £10, L = 600.' },
      { id: 'q4', marks: 4, tex: 'Explain two non-wage factors that influence the supply of labour to an occupation.', scheme: 'For each (2 × 2): B1 identify (working conditions, training needed, job satisfaction/status, fringe benefits, wages elsewhere, hours/flexibility, risk). B1 explain effect on supply at each wage, e.g. long training reduces the number qualified, shifting supply left and making it inelastic.' },
      { id: 'q5', marks: 4, tex: 'A worker earns £60 000 a year as a solicitor. Their next best job would pay £35 000. Calculate their transfer earnings and economic rent, and explain what the figures show.', scheme: 'A1 transfer earnings £35 000. A1 economic rent £25 000. B1 transfer earnings are the minimum to keep them in law. B1 economic rent is a surplus above this: the solicitor would stay even if pay fell by up to £25 000; large rent reflects scarce skills / inelastic supply.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain how wages are determined in a perfectly competitive labour market.', scheme: '9-mark levels. Indicative content: assumptions (many buyers/sellers, homogeneous labour, mobility, information); demand = MRP, derived; supply upward-sloping (wages, non-wage factors); equilibrium where D = S; surplus above, shortage below, adjustment; firm as wage taker with horizontal supply at W*; shifts. Level 3: accurate diagram and developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain why doctors are generally paid more than care workers.', scheme: '15-mark levels. Indicative content: demand: high MRP (value of medical output), derived demand; supply: long training, high entry requirements, inelastic supply, limited medical school places; care work: low training barriers, elastic supply, funding constraints lower MRP (local authority budgets), monopsony employers; two-panel diagram; economic rent for doctors; other factors: unions (BMA), status, gender composition and discrimination, public sector pay setting. Level 5: developed analysis of both demand and supply with diagram.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that wage differentials are mainly the result of the forces of demand and supply.', scheme: '25-mark levels. Analysis for: MRP and productivity, scarcity of skills, training barriers, elasticity of supply, compensating differentials, regional demand differences; diagrams. Analysis against: monopsony wage-setting, trade union bargaining power, discrimination (gender pay gap), minimum and living wages, public sector pay review bodies, executive pay and boards, immobility and imperfect information, custom and status. Evaluation: many “other” factors work through demand and supply (unions restrict supply, discrimination lowers perceived MRP); relative importance varies by occupation; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
