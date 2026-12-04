/* Lesson: Profit: normal and supernormal (AQA A-level Economics 7136, 3.1.4.7). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var X = function (q) { return 1 + q * 0.85; }, Y = function (c) { return 1 + c * 0.5; };
  function cq(f, q0, q1, c, lab, pos) { var p = []; for (var i = 0; i <= 50; i++) { var q = q0 + (q1 - q0) * i / 50; p.push([X(q), Y(f(q))]); } return [{ t: 'poly', pts: p, open: true, color: c, w: 2.4 }, { t: 'text', at: p[50], text: lab, color: c, pos: pos || 'e' }]; }
  var avc = function (q) { return 10 - 2 * q + 0.2 * q * q; }, mc = function (q) { return 10 - 4 * q + 0.6 * q * q; }, atc = function (q) { return avc(q) + 20 / q; };
  var P = 11, q1 = 6.91;

  var LESSON = {
    id: 'profit',
    subject: 'economics',
    title: 'Profit: normal and supernormal',
    spec: ['3.1.4.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Total revenue = price × quantity; total cost = fixed + variable costs',
        'Opportunity cost: the next best alternative forgone',
        'Enterprise is the factor of production whose reward is profit'] },

      { id: 'b-h', type: 'h', text: 'What profit is' },
      { id: 'b-1', type: 'p', lines: ['<b>Profit</b> = total revenue − total cost',
        '>$\\Pi = TR - TC$',
        '>or per unit: $(AR - ATC) \\times Q$',
        'If TC > TR the firm makes a <b>loss</b>'] },
      { id: 'b-2', type: 'p', lines: ['Economists count costs differently from accountants',
        '>accountants count only money actually paid out (explicit costs)',
        '>economists also count the <b>opportunity cost</b> of the owner’s resources (implicit costs)',
        '>>the salary the owner could earn working elsewhere',
        '>>the return the owner’s capital could earn in its next best use',
        'So an economist’s “total cost” includes a <b>normal</b> return to the entrepreneur'] },

      { id: 'c-h', type: 'h', text: 'Normal and supernormal profit' },
      { id: 'c-1', type: 'p', lines: ['<b>Normal profit</b>: the minimum profit needed to keep the entrepreneur in this business in the long run',
        '>it equals the opportunity cost of the entrepreneur’s time and capital',
        '>it is treated as a <b>cost</b> and included in ATC',
        '>so when TR = TC, the firm earns normal profit (an economist calls this zero “economic profit”)',
        '<b>Supernormal profit</b> (abnormal profit): profit above normal profit',
        '>TR > TC, when TC includes normal profit',
        '>it is a signal: resources earn more here than elsewhere',
        '<b>Subnormal profit</b> (a loss): TR < TC; the entrepreneur would do better elsewhere'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['Priya runs a bakery. Revenue £180 000 a year. Wages, ingredients, rent and energy: £130 000',
        '>accounting profit $= 180\\,000 - 130\\,000 = £50\\,000$',
        'She could earn £38 000 as a manager elsewhere, and her £100 000 of savings in the business could earn 4% (£4000) in a bank',
        '>normal profit (opportunity cost) $= 38\\,000 + 4000 = £42\\,000$',
        '>supernormal profit $= 50\\,000 - 42\\,000 = £8000$',
        'If revenue fell to £170 000: accounting profit £40 000, below normal profit: an economic loss of £2000, so in the long run she would leave'] },
      { id: 'c-fig', type: 'fig', geo: fig([axes('Cost / revenue', 'Output'),
        { t: 'rect', x0: 1, y0: Y(atc(q1)), x1: X(q1), y1: Y(P), fill: 'greenSoft', color: 'none', w: 0 },
        cq(mc, 0.8, 7.3, R, 'MC', 'n'), cq(atc, 2.8, 9.3, B, 'ATC', 'se'),
        { t: 'seg', a: [1, Y(P)], b: [9.4, Y(P)], color: G, w: 2.4 }, { t: 'text', at: [9.4, Y(P)], text: 'P = AR = MR', color: G, pos: 'n' },
        { t: 'seg', a: [X(q1), Y(P)], b: [X(q1), 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [X(q1), 1], text: 'Q', pos: 's', small: true },
        { t: 'text', at: [1, Y(P)], text: 'P', pos: 'w', small: true }, { t: 'text', at: [1, Y(atc(q1))], text: 'AC', pos: 'w', small: true },
        { t: 'text', at: [3.6, (Y(P) + Y(atc(q1))) / 2], text: 'supernormal profit', pos: 'c', small: true }]), alt: 'A firm produces Q where MC = MR. Price is above average cost at that output, and the shaded rectangle between price and average cost, up to Q, is supernormal profit.' },
      { id: 'c-2', type: 'p', lines: ['Reading profit from a diagram',
        '>find the output (Q), usually where MC = MR',
        '>read AR (price) and ATC at that output',
        '>profit per unit = AR − ATC; total = (AR − ATC) × Q: the shaded rectangle'] },

      { id: 'd-h', type: 'h', text: 'Profit maximisation: MC = MR' },
      { id: 'd-1', type: 'p', lines: ['A firm maximises profit where <b>marginal cost = marginal revenue</b>',
        '>if MR > MC, one more unit adds more to revenue than to cost: profit rises, so produce more',
        '>if MR < MC, the last unit added more to cost than to revenue: profit fell, so produce less',
        '>so profit is greatest where MR = MC (with MC rising through MR)'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example: finding the best output', lines: ['Q → TR → TC: 1 → 40 → 36; 2 → 72 → 58; 3 → 96 → 76; 4 → 112 → 96; 5 → 120 → 126',
        'Profit: 4, 14, 20, 16, −6 → best at Q = 3 (£20)',
        'MR: 40, 32, 24, 16, 8; MC: 36, 22, 18, 20, 30',
        '>3rd unit: MR 24 > MC 18, worth making; 4th: MR 16 < MC 20, not worth making → Q = 3'] },

      { id: 'e-h', type: 'h', text: 'The role of profit in a market economy' },
      { id: 'e-1', type: 'p', lines: ['<b>Signal</b>: high profits show where consumers want more resources; losses show where they want fewer',
        '<b>Incentive</b>: supernormal profit attracts new firms and investment; losses push resources out',
        '>so profit moves resources towards what consumers value most',
        '<b>Reward for risk</b>: entrepreneurs risk their own money; without the chance of profit, nobody would start a firm',
        '<b>Source of finance</b>: retained profit is the main source of funds for investment (cheaper than borrowing)',
        '<b>Rewards efficiency</b>: firms that cut costs or innovate earn more; inefficient firms are driven out',
        'Criticisms',
        '>very high profits may come from <b>monopoly power</b> rather than efficiency, at consumers’ expense',
        '>short-term profit seeking can lead to under-investment, environmental damage, or poor working conditions'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Profit</b>: total revenue minus total cost',
        '<b>Normal profit</b>: the minimum level of profit needed to keep a firm in the industry in the long run; it covers the opportunity cost of the entrepreneur’s resources',
        '<b>Supernormal (abnormal) profit</b>: profit above normal profit; total revenue exceeds total cost including normal profit',
        '<b>Profit maximisation</b>: the output where marginal cost equals marginal revenue'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Normal profit is included in costs: TR = TC means normal profit, not zero profit in the everyday sense',
        'Shade profit as a rectangle: height AR − ATC at the profit-maximising Q, width Q',
        'Link supernormal profit to entry of new firms in the long run (if barriers are low)'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A firm earns total revenue of £500 000 and pays explicit costs of £420 000. The owner could earn £60 000 elsewhere, and their capital could earn £10 000. The firm’s supernormal profit is<br>A: £80 000<br>B: £20 000<br>C: £10 000<br>D: £70 000', scheme: 'C. 80 000 − 70 000.' },
      { id: 'q2', marks: 2, tex: 'Explain what is meant by normal profit.', scheme: 'B1 the minimum profit needed to keep a firm in the industry in the long run. B1 equal to the opportunity cost of the entrepreneur’s resources; it is counted as a cost (TR = TC).' },
      { id: 'q3', marks: 2, tex: 'At its profit-maximising output of 400 units, a firm sells at £25 each and its average total cost is £19. Calculate its supernormal profit.', scheme: 'M1 (25 − 19) × 400. A1 £2400.' },
      { id: 'q4', marks: 4, tex: 'A firm’s total revenue for 1 to 5 units is £50, £90, £120, £140, £150 and its total cost is £30, £50, £75, £105, £145. Calculate the profit-maximising output using marginal cost and marginal revenue, and the profit made.', scheme: 'M1 MR: 50, 40, 30, 20, 10. M1 MC: 30, 20, 25, 30, 40. A1 produce 3 units (MR 30 > MC 25; for the 4th MR 20 < MC 30). A1 profit = 120 − 75 = £45.' },
      { id: 'q5', marks: 4, tex: 'Explain why a firm maximises profit where marginal cost equals marginal revenue.', scheme: 'B1 if MR > MC, producing one more unit adds more to revenue than cost, so profit rises: expand. B1 if MR < MC, the last unit reduced profit: cut output. B1 so profit cannot be increased when MR = MC. B1 with MC rising through MR / diagram or numbers.' },
      { id: 'q6', marks: 9, tex: 'Explain the role of profit in allocating resources in a market economy.', scheme: '9-mark levels. Indicative content: signalling: profit shows where demand is strong relative to supply; incentive: supernormal profit attracts entry and investment, losses cause exit, so resources move from low-valued to high-valued uses; rationing via prices; reward for risk-taking and enterprise; source of investment funds; rewards efficiency and innovation; long-run outcome normal profit in competitive markets; caveats: monopoly profit may persist with barriers. Level 3: developed chains linking profit to movement of resources, with examples.' },
      { id: 'q7', marks: 15, tex: 'Explain, using diagrams, the difference between normal profit, supernormal profit and losses, and what each means for the number of firms in a competitive industry in the long run.', scheme: '15-mark levels. Indicative content: normal profit: AR = ATC (TR = TC including opportunity cost), no incentive to enter or leave; supernormal profit: AR > ATC, rectangle; attracts entry (low barriers), market supply shifts right, price falls until normal profit; losses: AR < ATC, firms exit in the long run, supply shifts left, price rises until normal profit restored; short run: firms stay if P ≥ AVC (may be credited); diagrams for each. Level 5: accurate diagrams and developed long-run adjustment.' },
      { id: 'q8', marks: 25, tex: 'Some people argue that high profits made by large companies are harmful. Evaluate this view.', scheme: '25-mark levels. Analysis for harm: high profits may come from monopoly power and barriers to entry: higher prices, lower output, allocative inefficiency, deadweight loss, consumer surplus transferred to producers; little pressure to cut costs (X-inefficiency); profits may come from exploiting suppliers or workers (monopsony), avoiding taxes, or ignoring externalities; inequality: profits go to shareholders, often wealthy; short-termism. Analysis for benefits: profits reward innovation and risk, finance investment and R&D (dynamic efficiency: pharmaceuticals, tech); signals for resource allocation; attract entry that increases competition; high profits may reflect lower costs from economies of scale; pension funds own shares; corporation tax revenue; profit-led growth. Evaluation: depends on the source of profit (efficiency and innovation vs market power), whether it is temporary (contestable markets erode it), how it is used (investment vs dividends and buybacks), regulation and competition policy; windfall taxes debate (energy profits levy 2022) may be used; a supported conclusion is needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
