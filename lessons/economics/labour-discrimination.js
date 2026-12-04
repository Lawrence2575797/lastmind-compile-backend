/* Lesson: Discrimination in the labour market (AQA A-level Economics 7136, 3.1.6.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function ln(a, b, c, lab, pos) { return [{ t: 'seg', a: a, b: b, color: c, w: 2.4 }, tx(b, lab, c, pos || 'e')]; }
  function guide(p, lx, ly, ox) { ox = ox || 1; return [{ t: 'seg', a: [ox, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, tx([ox, p[1]], ly, K, 'w', true), tx([p[0], 1], lx, K, 's', true), { t: 'dot', at: p, color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  function panel(ox, title) { return [{ t: 'seg', a: [ox, 1], b: [ox, 7.6], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [ox, 1], b: [ox + 8.2, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [ox, 7.6], text: 'Wage', pos: 'e', small: true }, { t: 'text', at: [ox + 8.2, 1], text: 'Workers', pos: 'sw', small: true }, { t: 'text', at: [ox + 4.2, 8.2], text: title, pos: 'c' }]; }
  // S: y = 1.6 + 0.6(x − 1); D1: y = 7.4 − 0.65(x − 1.4); D2 = D1 shifted down by 1.4
  function S(x) { return 1.6 + 0.6 * (x - 1); } function D(x, sh) { return 7.4 - 0.65 * (x - 1.4) - (sh || 0); }
  function meet(sh) { var x = (7.4 + 0.91 - (sh || 0) - 1.6 + 0.6) / 1.25; return [x, S(x)]; }
  var e1 = meet(0), e2 = meet(1.4);
  var discFig = fig([axes('Wage', 'Workers from the group'),
    ln([1.4, D(1.4)], [9.2, D(9.2)], B, 'D1 = MRP', 'e'), ln([1.4, D(1.4, 1.4)], [8.6, D(8.6, 1.4)], R, 'D2', 'e'), ln([1, S(1)], [9.2, S(9.2)], K, 'S', 'e'),
    guide(e1, 'L1', 'W1'), guide(e2, 'L2', 'W2'), { t: 'seg', a: [7.2, D(7.2) - 0.1], b: [7.2, D(7.2, 1.4) + 0.1], color: K, w: 1.4, arrow: true }]);
  // crowding: occupation A loses group workers (S shifts left), B gains them (S shifts right)
  var crowdFig = { w: 720, h: 330, view: [0, 20, 0, 8.6], items: [].concat(
    panel(1.2, 'Occupation A (group excluded)'), ln([1.8, 7], [8.8, 2.2], B, 'D', 'e'), ln([2.2, 1.6], [7.6, 6.8], K, 'S1', 'e'), ln([1.4, 2.8], [5.8, 7], R, 'S2', 'e'),
    panel(11.2, 'Occupation B (group crowded in)'), ln([11.8, 7], [18.8, 2.2], B, 'D', 'e'), ln([11.4, 2.8], [16.8, 7], K, 'S1', 'e'), ln([13.0, 1.6], [19, 5.4], R, 'S2', 'e'),
    tx([5.2, 6.2], 'wage ↑', R, 'w', true), tx([17.6, 3.0], 'wage ↓', R, 'n', true)) };

  var LESSON = {
    id: 'labour-discrimination',
    subject: 'economics',
    title: 'Discrimination in the labour market',
    spec: ['3.1.6.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Labour demand = MRP; firms hire where MRP = wage',
        'Wage differentials in competitive markets come from differences in demand and supply',
        'Imperfect information: decisions made without full knowledge'] },

      { id: 'b-h', type: 'h', text: 'What labour market discrimination is' },
      { id: 'b-1', type: 'p', lines: ['<b>Discrimination</b>: treating workers differently because of characteristics unrelated to their productivity',
        '>e.g. sex, ethnicity, age, disability, religion, sexual orientation',
        'It can affect',
        '><b>hiring</b>: who gets a job',
        '><b>pay</b>: lower wages for the same work',
        '><b>promotion</b>: the “glass ceiling”',
        '><b>training and occupations</b>: access to education and jobs',
        'Not all pay gaps are discrimination: differences in hours, experience, occupation and qualifications explain part of them, though these may themselves reflect earlier discrimination'] },

      { id: 'c-h', type: 'h', text: 'Why employers discriminate' },
      { id: 'c-1', type: 'p', lines: ['<b>Taste-based discrimination</b> (Gary Becker, 1957)',
        '>an employer (or co-workers or customers) dislikes employing a group, and acts as if their wage were higher than it is',
        '>the employer behaves as though the group’s MRP is lower than it really is',
        '<b>Statistical discrimination</b>',
        '>with <b>imperfect information</b> about each applicant, employers judge individuals by the average characteristics they believe their group has',
        '>e.g. assuming a young woman is likely to take maternity leave, so is a riskier hire',
        '>it can be “rational” for the employer but is unfair to individuals who differ from the average, and the beliefs may be wrong',
        '<b>Monopsony power</b>: an employer with wage-setting power can pay less to a group whose supply is less elastic (e.g. fewer alternative jobs nearby, caring responsibilities limit commuting)'] },

      { id: 'd-h', type: 'h', text: 'Effect on wages and employment' },
      { id: 'd-fig', type: 'fig', geo: discFig, alt: 'Discrimination lowers employers’ demand for workers from a group from D1 (their true MRP) to D2. With the same supply curve, the wage falls from W1 to W2 and employment falls from L1 to L2.' },
      { id: 'd-1', type: 'p', lines: ['Discriminating employers value the group’s work below its true MRP: demand shifts <b>left</b> from D1 to D2',
        '>the group’s <b>wage falls</b> (W1 to W2)',
        '>its <b>employment falls</b> (L1 to L2)',
        'In a competitive market, Becker argued, discrimination is costly to the discriminator',
        '>non-discriminating firms can hire the undervalued workers cheaply, have lower costs and undercut discriminators',
        '>so competition should erode discrimination over time',
        '>but it persists where firms have market power, where customers or co-workers discriminate, or where information is poor'] },

      { id: 'e-h', type: 'h', text: 'Occupational crowding' },
      { id: 'e-fig', type: 'fig', geo: crowdFig, alt: 'Two occupations. In occupation A, excluding a group shifts supply left from S1 to S2, raising wages for those who remain. In occupation B, the excluded workers crowd in, shifting supply right from S1 to S2 and lowering wages.' },
      { id: 'e-1', type: 'p', lines: ['If a group is kept out of some occupations (A), they crowd into others (B)',
        '>supply to A falls: wages for the favoured group in A rise',
        '>supply to B rises: wages in B fall',
        'This helps explain why occupations dominated by women (care, cleaning, admin) tend to be lower paid'] },

      { id: 'f-h', type: 'h', text: 'Consequences' },
      { id: 'f-1', type: 'p', lines: ['<b>For the workers discriminated against</b>',
        '>lower pay, fewer jobs and promotions; less incentive to invest in education and training',
        '>higher poverty and inequality',
        '<b>For employers</b>',
        '>smaller pool of talent; higher costs; possible legal penalties and reputational damage',
        '>a discriminating monopsonist may gain from lower wages',
        '<b>For the economy</b>',
        '>labour misallocated: workers not in jobs that match their productivity, so output is below the PPF (productive and allocative inefficiency)',
        '>lower participation and output; higher welfare spending; lower tax revenue',
        '<b>For consumers</b>: higher prices if costs are higher; less choice'] },
      { id: 'f-ex', type: 'box', kind: 'example', title: 'Worked example: the gender pay gap', lines: ['The ONS measures the gap as the difference between men’s and women’s median hourly pay, as a % of men’s',
        'If men’s median pay is £19.00 and women’s is £17.67',
        '>gap = (19.00 − 17.67) ÷ 19.00 × 100 = 1.33 ÷ 19.00 × 100 = <b>7.0%</b>',
        'UK: about 7% for full-time employees in 2024, and about 13% for all employees (more women work part-time, where hourly pay is lower)',
        'The gap is near zero for workers under 40 and widens after, linked to childcare and the “motherhood penalty”'] },

      { id: 'g-h', type: 'h', text: 'Policy' },
      { id: 'g-1', type: 'p', lines: ['<b>Legislation</b>: the Equality Act 2010 bans discrimination by protected characteristics; equal pay for work of equal value',
        '<b>Gender pay gap reporting</b>: employers with 250+ staff must publish their gap (since 2017)',
        '<b>Better information</b>: name-blind recruitment, structured interviews reduce statistical discrimination',
        '<b>Childcare and parental leave</b>: funded childcare hours, shared parental leave reduce the motherhood penalty',
        '<b>Education and training</b>: encourage under-represented groups into high-paid subjects and occupations',
        'Limits: hard to prove; enforcement costs; some laws may make employers more wary of hiring; deep social attitudes change slowly'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Labour market discrimination</b>: treating workers with the same productivity differently because of characteristics such as sex or ethnicity',
        '<b>Taste-based discrimination</b>: discrimination arising from prejudice of employers, workers or customers',
        '<b>Statistical discrimination</b>: judging individuals by the perceived average characteristics of their group, because of imperfect information',
        '<b>Occupational crowding</b>: a group excluded from some occupations is concentrated in others, lowering wages there'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Diagram: discrimination shifts demand for the group’s labour left (perceived MRP below true MRP)',
        'Separate discrimination from other causes of pay gaps',
        'Evaluate: does competition remove discrimination? Which policy tackles which cause?'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'An employer uses the average characteristics of a group to judge individual job applicants because it lacks information about each one. This is<br>A: taste-based discrimination<br>B: statistical discrimination<br>C: occupational immobility<br>D: monopsony', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Using a diagram or otherwise, state two effects of employer discrimination against a group of workers.', scheme: 'B1 each, up to 2: lower wages for the group; lower employment; fewer promotions; crowding into lower-paid jobs; reduced incentive to train.' },
      { id: 'q3', marks: 2, tex: 'Men’s median hourly pay is £20.50 and women’s is £18.45. Calculate the gender pay gap as a percentage of men’s pay.', scheme: 'M1 (20.50 − 18.45) ÷ 20.50 × 100 = 2.05 ÷ 20.50 × 100. A1 10%.' },
      { id: 'q4', marks: 4, tex: 'Explain how discrimination can lead to a misallocation of resources in the labour market.', scheme: 'B1 workers are hired/paid on characteristics unrelated to productivity. B1 so able workers are not employed where their MRP is highest / are crowded into low-productivity jobs. B1 output is lower than it could be: inside the PPF / productive inefficiency. B1 lower incentive to invest in human capital reduces future productivity.' },
      { id: 'q5', marks: 4, tex: 'Explain why Becker argued that competition between firms should reduce discrimination over time.', scheme: 'B1 a discriminating employer refuses or underpays productive workers, raising its costs / reducing its talent pool. B1 non-discriminating firms can hire those workers at lower wages relative to MRP. B1 so they have lower costs and can undercut discriminators. B1 in competitive markets, discriminators lose market share/make losses and exit.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain how discrimination by employers can affect the wages and employment of a group of workers.', scheme: '9-mark levels. Indicative content: discrimination makes employers treat the group’s MRP as lower; demand shifts left; wage and employment fall (diagram); statistical and taste-based causes; occupational crowding (two-panel) lowers wages in crowded jobs and raises them elsewhere; monopsony and less elastic supply. Level 3: accurate diagram and developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain the possible causes of the gender pay gap and why not all of the gap is due to discrimination.', scheme: '15-mark levels. Indicative content: taste-based and statistical discrimination; occupational crowding; monopsony and less elastic supply (caring responsibilities); motherhood penalty; part-time work at lower hourly pay; differences in experience, hours, subject and occupational choice; but those differences may reflect earlier discrimination or social norms; measurement: median, full-time vs all; data. Level 5: developed analysis distinguishing explained and unexplained parts.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the effectiveness of government policies to reduce discrimination in the labour market.', scheme: '25-mark levels. Analysis of policies: Equality Act and equal pay law, pay gap reporting, name-blind recruitment, childcare and shared parental leave, education and training, minimum wage (helps low-paid groups); how each tackles a cause (taste, statistical, crowding, monopsony). Effectiveness: pay gap has narrowed, especially for younger workers; limits: enforcement costs, hard to prove, reporting not action, statistical discrimination may shift to subtler forms, laws may deter hiring, social norms slow to change, market forces (Becker) may be more powerful in competitive sectors. Evaluation: combination needed; effectiveness depends on cause; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
