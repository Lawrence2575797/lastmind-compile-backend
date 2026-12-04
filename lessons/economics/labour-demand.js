/* Lesson: The demand for labour: marginal productivity theory (AQA A-level Economics 7136, 3.1.6.1). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function guide(p, lx, ly) { return [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, tx([1, p[1]], ly, K, 'w', true), tx([p[0], 1], lx, K, 's', true), { t: 'dot', at: p, color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // MRP: y = 7.2 − 0.7(x − 1)
  function mrp(x, sh) { return 7.2 - 0.7 * (x - 1 - (sh || 0)); }
  var hireFig = fig([axes('Wage', 'Number of workers'),
    { t: 'seg', a: [1.6, mrp(1.6)], b: [9.2, mrp(9.2)], color: B, w: 2.4 }, tx([9.2, mrp(9.2)], 'MRP = D', B, 'n'),
    { t: 'seg', a: [1, 4.4], b: [9.4, 4.4], color: R, w: 2 }, tx([9.4, 4.4], 'W1', R, 'n', true),
    { t: 'seg', a: [1, 2.6], b: [9.4, 2.6], color: R, w: 2 }, tx([9.4, 2.6], 'W2', R, 'n', true),
    guide([1 + 2.8 / 0.7, 4.4], 'L1', ''), guide([1 + 4.6 / 0.7, 2.6], 'L2', '')]);
  var shiftFig = fig([axes('Wage', 'Number of workers'),
    { t: 'seg', a: [1.6, mrp(1.6)], b: [8.2, mrp(8.2)], color: B, w: 2.4 }, tx([8.2, mrp(8.2)], 'MRP1', B, 's'),
    { t: 'seg', a: [2.2, mrp(2.2, 1.6)], b: [9.4, mrp(9.4, 1.6)], color: G, w: 2.4 }, tx([9.4, mrp(9.4, 1.6)], 'MRP2', G, 'n'),
    { t: 'seg', a: [1, 4], b: [9.6, 4], color: R, w: 2 }, tx([1, 4], 'W', K, 'w', true),
    guide([1 + 3.2 / 0.7, 4], 'L1', ''), guide([1 + 3.2 / 0.7 + 1.6, 4], 'L2', ''),
    { t: 'seg', a: [5.0, 5.6], b: [6.4, 5.6], color: K, w: 1.4, arrow: true }]);

  var LESSON = {
    id: 'labour-demand',
    subject: 'economics',
    title: 'The demand for labour: marginal productivity theory',
    spec: ['3.1.6.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Diminishing marginal returns: in the short run, adding workers to fixed capital eventually adds less and less output',
        'Marginal revenue (MR): the extra revenue from selling one more unit; in perfect competition MR = price',
        'Profit maximisation: do anything whose extra benefit is greater than its extra cost'] },

      { id: 'b-h', type: 'h', text: 'Labour demand is a derived demand' },
      { id: 'b-1', type: 'p', lines: ['Firms do not want workers for their own sake: they want the <b>output</b> workers produce',
        '>so the demand for labour is <b>derived</b> from the demand for the product',
        '>e.g. falling demand for coal in the UK cut the demand for miners; rising demand for online shopping raised demand for warehouse and delivery workers',
        'In the labour market the roles reverse',
        '>firms <b>demand</b> labour; households <b>supply</b> it',
        '>the price of labour is the <b>wage</b>'] },

      { id: 'c-h', type: 'h', text: 'Marginal revenue product' },
      { id: 'c-1', type: 'p', lines: ['<b>Marginal physical product (MPP)</b>: the extra output from employing one more worker',
        '<b>Marginal revenue product (MRP)</b>: the extra revenue from employing one more worker'] },
      { id: 'c-eq', type: 'eq', tex: '\\text{MRP} = \\text{MPP} \\times \\text{MR}' },
      { id: 'c-2', type: 'p', lines: ['If the firm sells in a perfectly competitive product market, MR = price, so MRP = MPP × P',
        '>if the firm has to cut price to sell more (monopoly power), MR < P, and MRP falls faster',
        'Because of <b>diminishing marginal returns</b>, MPP eventually falls as more workers are added, so MRP falls'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: how many workers to hire', lines: ['A firm sells its product at £15 in a competitive market. The wage is £100 a day',
        '>1 worker: total output 10, MPP 10, MRP = 10 × 15 = £150',
        '>2 workers: output 22, MPP 12, MRP £180',
        '>3 workers: output 32, MPP 10, MRP £150',
        '>4 workers: output 40, MPP 8, MRP £120',
        '>5 workers: output 46, MPP 6, MRP £90',
        '>6 workers: output 50, MPP 4, MRP £60',
        'Hire while MRP ≥ wage: the 4th worker adds £120 revenue for £100 cost (+£20); the 5th adds £90 for £100 (−£10)',
        '>so the firm hires <b>4 workers</b>',
        'If the wage fell to £80, the 5th worker (MRP £90) would be hired too: a lower wage raises quantity of labour demanded',
        'If the price rose to £20, MRP of the 5th worker = 6 × 20 = £120 > £100: higher product price raises demand for labour'] },

      { id: 'd-h', type: 'h', text: 'The MRP curve is the demand curve for labour' },
      { id: 'd-1', type: 'p', lines: ['A profit-maximising firm hires workers up to the point where <b>MRP = wage</b> (the marginal cost of labour in a competitive labour market)',
        '>below that point each worker adds more to revenue than to cost',
        '>beyond it each worker adds more to cost than to revenue',
        'So for any wage, the quantity of labour demanded is read from the (falling part of the) MRP curve: <b>MRP is the firm’s labour demand curve</b>',
        'A fall in the wage from W1 to W2 is a <b>movement along</b> the curve: more workers are hired (L1 to L2)'] },
      { id: 'd-fig', type: 'fig', geo: hireFig, alt: 'The downward-sloping MRP curve is the demand curve for labour. At wage W1 the firm hires L1 workers where MRP equals W1; at the lower wage W2 it hires more, L2.' },

      { id: 'e-h', type: 'h', text: 'What shifts the demand for labour' },
      { id: 'e-1', type: 'p', lines: ['Anything that changes MRP at each level of employment, other than the wage',
        '><b>productivity</b> of labour (training, better capital, better management) raises MPP',
        '><b>demand for the product</b> rises, raising its price and so MRP (derived demand)',
        '><b>price of other factors</b>',
        '>>if capital is a <b>substitute</b> (self-checkouts replacing cashiers), cheaper capital reduces demand for labour',
        '>>if capital is a <b>complement</b> (workers needed to operate new machines), cheaper capital can raise demand for labour',
        '><b>number of firms</b> in the industry (market demand is the sum of firms’ demand)',
        '><b>non-wage costs</b> of employment (employer National Insurance, pension contributions) raise the cost of each worker'] },
      { id: 'e-fig', type: 'fig', geo: shiftFig, alt: 'An increase in labour productivity shifts the MRP curve right from MRP1 to MRP2. At the same wage W, employment rises from L1 to L2.' },

      { id: 'f-h', type: 'h', text: 'Elasticity of demand for labour' },
      { id: 'f-1', type: 'p', lines: ['The <b>wage elasticity of demand for labour</b> = % change in quantity of labour demanded ÷ % change in the wage',
        'Demand for labour is more <b>elastic</b> when',
        '>the <b>product’s demand is price elastic</b>: higher wages raise prices, so sales and jobs fall a lot',
        '>labour costs are a <b>large share</b> of total costs (e.g. care homes, hairdressing)',
        '>labour is easy to <b>substitute</b> with capital or other workers (routine tasks)',
        '>the <b>time period</b> is longer (firms have time to automate or relocate)',
        'Example: a 10% wage rise reduces employment by 4%: elasticity = −4 ÷ 10 = −0.4, inelastic'] },
      { id: 'f-2', type: 'p', lines: ['Limits of marginal productivity theory',
        '>MPP of one worker is hard to measure in teams and services (nurses, teachers)',
        '>many wages are set by bargaining, law or custom, not by MRP',
        '>firms may not profit maximise',
        '>it assumes competitive markets; with monopsony or unions, wages differ from MRP'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Derived demand</b>: demand for a factor of production that depends on the demand for the goods it produces',
        '<b>Marginal physical product</b>: the change in total output from employing one more worker',
        '<b>Marginal revenue product</b>: the change in total revenue from employing one more worker; MRP = MPP × MR',
        '<b>Marginal productivity theory</b>: firms hire workers up to the point where the wage equals MRP'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Wage changes move along MRP; productivity, product demand and other factor prices shift it',
        'In calculations, multiply MPP by MR (or price) and compare with the wage one worker at a time',
        'Evaluate the theory with measurement problems and imperfect labour markets'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A firm sells its product for £8 in a competitive market. Employing a sixth worker raises output from 95 to 105 units. What is the marginal revenue product of the sixth worker?<br>A: £10<br>B: £80<br>C: £105<br>D: £840', scheme: 'B. MPP = 10; MRP = 10 × £8 = £80.' },
      { id: 'q2', marks: 2, tex: 'Explain why the demand for labour is a derived demand.', scheme: 'B1 labour is demanded for the output it produces, not for itself. B1 so demand for labour depends on demand for the product; e.g. a fall in product demand reduces demand for workers.' },
      { id: 'q3', marks: 2, tex: 'A firm sells output at £12. The marginal physical products of the 1st to 4th workers are 20, 15, 10 and 6. The daily wage is £100. How many workers will a profit-maximising firm employ? Show your working.', scheme: 'M1 MRPs: 240, 180, 120, 72. A1 3 workers: the 3rd worker’s MRP (£120) exceeds the wage; the 4th (£72) does not.' },
      { id: 'q4', marks: 4, tex: 'Explain two factors that could shift a firm’s demand curve for labour to the right.', scheme: 'For each factor (2 × 2): B1 identify (higher productivity, higher product demand/price, cheaper complementary capital, dearer substitute capital, more firms). B1 explain via MRP: e.g. training raises MPP so MRP is higher at each employment level, so more workers are demanded at each wage.' },
      { id: 'q5', marks: 4, tex: 'A 5% rise in wages leads to a 2% fall in employment in industry X and an 8% fall in industry Y. Calculate the wage elasticity of demand for labour in each industry and give one reason why they might differ.', scheme: 'A1 X: −2 ÷ 5 = −0.4. A1 Y: −8 ÷ 5 = −1.6. B1 reason, e.g. labour easier to replace with capital in Y / labour a larger share of costs in Y / product demand more elastic in Y. B1 developed: so the wage rise passes into a larger price rise or substitution, and employment falls more.' },
      { id: 'q6', marks: 9, tex: 'Explain why, according to marginal productivity theory, the MRP curve is the firm’s demand curve for labour.', scheme: '9-mark levels. Indicative content: MRP = MPP × MR; diminishing marginal returns make MRP fall; profit-maximising firm hires while MRP > wage, stops where MRP = wage (competitive labour market: wage = MCL); so at each wage the number of workers demanded is read from MRP; diagram with two wage levels; numerical illustration; derived demand. Level 3: developed logical chain with diagram.' },
      { id: 'q7', marks: 15, tex: 'Explain how technological change may affect the demand for labour in different industries.', scheme: '15-mark levels. Indicative content: capital as substitute (automation, self-checkouts, AI): demand for routine labour falls, MRP curve shifts left; capital as complement: higher MPP for skilled workers raises MRP and demand; derived demand: lower costs and prices raise product sales, which can raise demand for labour (output effect vs substitution effect); new industries create new demand; elasticity of labour demand rises with substitutability; examples; distributional effects. Level 5: developed analysis of competing effects with diagrams.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that marginal productivity theory explains why some workers are paid much more than others.', scheme: '25-mark levels. Analysis for: wages reflect MRP; high-productivity or scarce skills (surgeons, software engineers) have high MRP; high product price raises MRP (footballers in a high-revenue league); derived demand; supply side also matters (scarcity, training). Analysis against: MRP hard to measure (public sector, teams); wages set by bargaining power (unions, monopsony), discrimination, minimum wages, custom and pay scales; executive pay and boards; public sector wages set by government; imperfect information and immobility; economic rent. Evaluation: theory explains broad patterns but not all differences; demand and supply together, with institutions; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
