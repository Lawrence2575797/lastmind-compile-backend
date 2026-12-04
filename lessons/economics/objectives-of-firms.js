/* Lesson: Market structures and the objectives of firms (AQA A-level Economics 7136, 3.1.5.1, 3.1.5.2). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; quantity u = x − 1
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function cv(f, x0, x1, c, lab, pos) { var p = []; for (var i = 0; i <= 50; i++) { var x = x0 + (x1 - x0) * i / 50; p.push([x, f(x)]); } return [{ t: 'poly', pts: p, open: true, color: c, w: 2.4 }, { t: 'text', at: p[50], text: lab, color: c, pos: pos || 'e' }]; }
  function vline(x, y, lab) { return [{ t: 'seg', a: [x, y], b: [x, 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [x, 1], text: lab, pos: 's', small: true }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // demand AR = 7.2 − 0.6u, MR = 7.2 − 1.2u; MC from a cubic cost function
  var AR = function (x) { return 7.2 - 0.6 * (x - 1); }, MR = function (x) { return 7.2 - 1.2 * (x - 1); }, MC = function (x) { var u = x - 1; return 2.6 - 0.9 * u + 0.22 * u * u; };
  var AC = function (x) { var u = x - 1; return 2.6 - 0.45 * u + 0.0733 * u * u + 2 / u; };
  var xPM = 4.94, xRM = 6.17, xS = 7.68;   // MC = MR; MR = 0 (the quantity axis is at y = 1); AR = AC

  var LESSON = {
    id: 'objectives-of-firms',
    subject: 'economics',
    title: 'Market structures and the objectives of firms',
    spec: ['3.1.5.1', '3.1.5.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Profit = TR − TC; normal profit is included in costs',
        'Profit is maximised where MC = MR',
        'MR = 0 where TR is at its maximum',
        'Barriers to entry and minimum efficient scale'] },

      { id: 'b-h', type: 'h', text: 'The spectrum of market structures' },
      { id: 'b-1', type: 'p', lines: ['<b>Market structure</b>: the characteristics of a market that affect how firms behave',
        '>the <b>number</b> and size of firms',
        '>how <b>differentiated</b> the product is',
        '>the <b>barriers to entry</b> (and exit)',
        '>how much <b>information</b> buyers and sellers have',
        'Markets lie on a spectrum from most to least competitive',
        '><b>Perfect competition</b>: very many small firms, identical products, no barriers, perfect information; firms are price takers (approximately: some agricultural and foreign exchange markets)',
        '><b>Monopolistic competition</b>: many firms, slightly differentiated products, low barriers (cafés, hairdressers, restaurants)',
        '><b>Oligopoly</b>: a few large firms dominate, high barriers, interdependent (supermarkets, mobile networks, banks)',
        '><b>Monopoly</b>: a single seller, no close substitutes, very high barriers (pure monopoly: water supply in a region; legal monopoly in the UK: 25%+ market share)',
        'Moving along the spectrum: fewer firms, higher barriers, more <b>market power</b> (ability to set prices above cost)'] },

      { id: 'c-h', type: 'h', text: 'Profit maximisation' },
      { id: 'c-1', type: 'p', lines: ['Traditional theory assumes firms <b>maximise profit</b>: produce where <b>MC = MR</b>',
        '>owners (shareholders) want the biggest return on their capital',
        '>competition punishes firms that do not: rivals with lower costs or better products take their customers',
        '>takeover threat: a badly run firm’s share price falls, and another firm can buy it and run it for profit'] },

      { id: 'd-h', type: 'h', text: 'The divorce of ownership from control' },
      { id: 'd-1', type: 'p', lines: ['In a small firm the owner is the manager: they make the decisions and keep the profit',
        'In large public limited companies (plcs) ownership and control are <b>separated</b>',
        '>owned by thousands of <b>shareholders</b> (the principals)',
        '>run by salaried <b>managers</b> (the agents)',
        'This creates the <b>principal–agent problem</b>',
        '>managers may pursue their <b>own</b> goals: a high salary, power, status, a quiet life, a bigger empire',
        '>>e.g. managers’ pay is often linked to the size of the firm, giving an incentive to grow by takeovers even when this does not raise profit',
        '>shareholders find it hard to monitor managers (asymmetric information: managers know more)',
        'Solutions: pay managers in shares or bonuses linked to profit or share price; independent board directors; the threat of takeover',
        '>but bonuses linked to short-term share prices can cause <b>short-termism</b> (cutting R&D to boost this year’s profits)'] },

      { id: 'e-h', type: 'h', text: 'Other objectives' },
      { id: 'e-1', type: 'p', lines: ['<b>Satisficing</b> (Herbert Simon): aiming for a satisfactory level of profit that keeps shareholders content, rather than the maximum',
        '>managers balance the interests of several groups (shareholders, workers, customers, suppliers, the community)',
        '>follows from bounded rationality: firms lack the information to find MC = MR precisely',
        '<b>Sales revenue maximisation</b> (William Baumol): produce where <b>MR = 0</b>',
        '>managers’ pay and status depend on the firm’s revenue and size',
        '>output is higher and price lower than under profit maximisation',
        '<b>Sales volume maximisation</b> / <b>market share</b>: sell as many units as possible while covering costs (AR = AC, normal profit only)',
        '>to build market power, gain economies of scale, or drive out rivals',
        '<b>Growth</b>: increasing the size of the firm (often by mergers); brings economies of scale, market power, managerial status',
        '<b>Survival</b>: in a recession or for a new firm, the first goal is just to stay in business (covering AVC in the short run)',
        '<b>Quality</b>: e.g. luxury brands and professional firms protect a reputation',
        '<b>Social and environmental goals</b>: corporate social responsibility; social enterprises and co-operatives (John Lewis Partnership is owned by its employees)'] },
      { id: 'e-fig', type: 'fig', geo: fig([axes('Price / cost', 'Output'), cv(AR, 1, 9.2, B, 'AR', 'e'), cv(MR, 1, 6.17, R, '', 'e'), { t: 'text', at: [2.4, MR(2.4)], text: 'MR', color: R, pos: 'sw' }, cv(MC, 1.6, 6.6, R, 'MC', 'n'), cv(AC, 1.5, 9.2, G, 'AC', 'e'),
        vline(xPM, AR(xPM), 'Qπ'), vline(xRM, AR(xRM), 'Qr'), vline(xS, AR(xS), 'Qs'),
        { t: 'dot', at: [xPM, AR(xPM)], color: K }, { t: 'dot', at: [xRM, AR(xRM)], color: K }, { t: 'dot', at: [xS, AR(xS)], color: K }]), alt: 'A firm’s AR, MR, MC and AC curves. Profit maximisation is at Qπ where MC = MR; sales revenue maximisation is at Qr where MR = 0; sales volume maximisation subject to normal profit is at Qs where AR = AC. Each gives a higher output and lower price than the one before.' },
      { id: 'e-2', type: 'p', lines: ['Comparing outputs on the diagram',
        '>profit maximisation: Qπ (MC = MR): highest price, lowest output',
        '>revenue maximisation: Qr (MR = 0): more output, lower price, less profit',
        '>sales volume (with normal profit): Qs (AR = AC): most output, lowest price, only normal profit',
        'So a firm’s objective changes the price consumers pay and the quantity produced'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Market structure</b>: the characteristics of a market (number of firms, product differentiation, barriers to entry) that determine firms’ behaviour',
        '<b>Profit maximisation</b>: producing where MC = MR',
        '<b>Divorce of ownership and control</b>: the separation of the owners (shareholders) of a firm from those who run it (managers)',
        '<b>Principal–agent problem</b>: agents (managers) pursue their own interests rather than those of the principals (owners), who cannot monitor them fully',
        '<b>Satisficing</b>: aiming for a satisfactory level of profit rather than the maximum',
        '<b>Sales revenue maximisation</b>: producing where MR = 0'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Know the condition for each objective: profit MC = MR; revenue MR = 0; sales volume AR = AC',
        'Explain <b>why</b> a firm might not maximise profit: divorce of ownership and control, imperfect information, long-term strategy',
        'Evaluate: in very competitive markets firms that do not maximise profit may not survive'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A firm that aims to maximise sales revenue will produce where<br>A: marginal cost equals marginal revenue<br>B: marginal revenue equals zero<br>C: average revenue equals average cost<br>D: marginal cost equals average cost', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Explain what is meant by satisficing.', scheme: 'B1 aiming for a satisfactory / acceptable level of profit (or performance). B1 rather than the maximum, to balance the interests of different stakeholders / because of the divorce of ownership and control or limited information.' },
      { id: 'q3', marks: 2, tex: 'A firm’s demand is P = 50 − 2Q. Calculate the output and price at which it maximises sales revenue.', scheme: 'M1 TR = 50Q − 2Q², MR = 50 − 4Q = 0 (or TR max at midpoint of demand). A1 Q = 12.5, P = £25.' },
      { id: 'q4', marks: 4, tex: 'Explain how the divorce of ownership from control may lead a firm not to maximise profit.', scheme: 'B1 in large firms shareholders (principals) own, managers (agents) control. B1 managers have their own objectives: salary, status, size/growth, perks. B1 asymmetric information: shareholders cannot monitor managers fully. B1 so managers may pursue sales, growth or satisficing rather than profit maximisation (principal–agent problem).' },
      { id: 'q5', marks: 4, tex: 'Explain two reasons why a new firm might aim for growth in market share rather than profit in its first years.', scheme: 'Two of, B1 + B1: to gain economies of scale and lower costs; to build brand loyalty and a customer base (network effects for platforms); to gain market power to raise prices later; to deter or drive out competitors; to attract investors with growth; survival in a competitive market. Examples (Amazon, Uber) may be credited.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain how the price and output of a firm will differ if it maximises sales revenue rather than profit.', scheme: '9-mark levels. Indicative content: diagram with AR, MR, MC, (AC); profit maximisation at MC = MR, Qπ, price on AR; revenue maximisation at MR = 0, Qr > Qπ, price lower; TR maximised where PED = 1; profit lower at Qr because MC > MR for units between Qπ and Qr; reasons a firm might choose it (managers’ pay linked to sales, market share). Level 3: accurate diagram and developed comparison.' },
      { id: 'q7', marks: 15, tex: 'Explain why firms may have objectives other than profit maximisation.', scheme: '15-mark levels. Indicative content: divorce of ownership and control and principal–agent problem; managerial theories: sales revenue maximisation (Baumol), growth (Marris), managerial utility; behavioural theories: satisficing, stakeholder interests, bounded rationality and lack of information about MC and MR; survival in recessions; market share for long-run power, limit pricing to deter entry; quality, reputation, CSR, ethical objectives, co-operatives and social enterprises, not-for-profit organisations; diagrams showing different outputs. Level 5: developed reasons with examples.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that profit maximisation is the most realistic assumption about the objectives of firms.', scheme: '25-mark levels. Analysis for: shareholders want returns; competition forces firms towards profit maximisation or exit; takeover threat; pay linked to share price aligns managers with owners; most other objectives (growth, market share) are means to long-run profit; it gives clear predictions (MC = MR) that fit evidence of firms raising prices with demand. Analysis against: divorce of ownership and control and principal–agent problem; satisficing and stakeholder goals; firms lack information on MC/MR (rules of thumb, cost-plus pricing in surveys); revenue and growth objectives (tech firms making losses for years for market share); survival in recessions; CSR and ethical firms; public sector and social enterprises; short-termism. Evaluation: depends on market structure (competitive markets leave little choice; firms with market power have discretion), firm size and ownership (owner-managed vs plc), time horizon (long-run profit), corporate governance; profit maximisation as a useful approximation; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
