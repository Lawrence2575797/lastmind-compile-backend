/* Lesson: Monopolistic competition (AQA A-level Economics 7136, 3.1.5.4). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; output u = x − 1, price p drawn at y = 1 + p
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function cu(f, u0, u1, c, lab, pos) { var p = []; for (var i = 0; i <= 50; i++) { var u = u0 + (u1 - u0) * i / 50; p.push([1 + u, 1 + f(u)]); } return [{ t: 'poly', pts: p, open: true, color: c, w: 2.4 }, { t: 'text', at: p[50], text: lab, color: c, pos: pos || 'e' }]; }
  function mark(u, p, lx, ly) { return [{ t: 'seg', a: [1, 1 + p], b: [1 + u, 1 + p], color: M, w: 1.2, dash: true }, { t: 'seg', a: [1 + u, 1 + p], b: [1 + u, 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [1, 1 + p], text: ly, pos: 'w', small: true }, { t: 'text', at: [1 + u, 1], text: lx, pos: 's', small: true }, { t: 'dot', at: [1 + u, 1 + p], color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var AC = function (u) { return 4.2 - 0.9 * u + 0.09 * u * u + 2 / u; }, MC = function (u) { return 4.2 - 1.8 * u + 0.27 * u * u; };
  var ARs = function (u) { return 5.6 - 0.55 * u; }, MRs = function (u) { return 5.6 - 1.1 * u; }, uS = 3.92;
  var ARl = function (u) { return 4.53 - 0.519 * u; }, MRl = function (u) { return 4.53 - 1.038 * u; }, uL = 3.2;
  var costs = [].concat(cu(MC, 0.4, 7.2, R, 'MC', 'n'), cu(AC, 0.8, 8.5, G, 'AC', 'e'));

  var LESSON = {
    id: 'monopolistic-competition',
    subject: 'economics',
    title: 'Monopolistic competition',
    spec: ['3.1.5.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A firm facing a downward-sloping demand curve has MR below AR',
        'Profit maximised where MC = MR; supernormal profit where AR > AC',
        'Perfect competition: free entry drives profit to normal in the long run'] },

      { id: 'b-h', type: 'h', text: 'Characteristics' },
      { id: 'b-1', type: 'p', lines: ['Edward Chamberlin (1933): a market between perfect competition and monopoly',
        '><b>Many</b> firms, each small relative to the market',
        '>>so each acts independently: it does not need to worry about rivals’ reactions',
        '><b>Differentiated</b> products: each firm’s product is slightly different (location, brand, quality, style, service)',
        '>>so each firm has a little market power: it faces a <b>downward-sloping</b> demand curve, but a fairly <b>elastic</b> one (there are many close substitutes)',
        '><b>Low barriers</b> to entry and exit',
        'Examples: restaurants, cafés, hairdressers, clothes shops, estate agents, plumbers',
        '>a café can charge 20p more than the one next door and keep some customers (its location, its coffee, its staff), but charge £1 more and most leave'] },

      { id: 'c-h', type: 'h', text: 'The short run' },
      { id: 'c-fig', type: 'fig', geo: fig([axes('Price / cost', 'Output'),
        { t: 'rect', x0: 1, y0: 1 + AC(uS), x1: 1 + uS, y1: 1 + ARs(uS), fill: 'greenSoft', color: 'none', w: 0 },
        cu(ARs, 0, 8.3, B, 'AR', 'e'), cu(MRs, 0, 5.09, B, '', 'e'), { t: 'text', at: [5.6, 1 + MRs(4.6)], text: 'MR', color: B, pos: 'e' }, costs,
        mark(uS, ARs(uS), 'Q1', 'P1'), { t: 'text', at: [1, 1 + AC(uS)], text: 'AC1', pos: 'w', small: true }]), alt: 'Short run in monopolistic competition: the firm produces Q1 where MC = MR, charges P1 from the demand curve, and makes supernormal profit because P1 is above average cost.' },
      { id: 'c-1', type: 'p', lines: ['Exactly like a monopolist in the short run',
        '>produce where <b>MC = MR</b>: Q1',
        '>charge the price consumers will pay for Q1, read from the AR (demand) curve: P1',
        '>if P1 > AC, the firm makes <b>supernormal profit</b>: e.g. a new restaurant that becomes fashionable'] },

      { id: 'd-h', type: 'h', text: 'The long run' },
      { id: 'd-1', type: 'p', lines: ['Supernormal profit attracts new firms (low barriers)',
        '>new firms offer close substitutes, so each existing firm loses some customers',
        '>its demand (AR) curve shifts <b>left</b>, and becomes more <b>elastic</b> (more substitutes)',
        '>this continues until the AR curve just <b>touches</b> the AC curve (is tangent to it)',
        '>>at that output P = AC: only <b>normal profit</b>',
        '>>at every other output AR < AC: a loss',
        '>>and MC = MR at exactly that output, so the firm is maximising profit, which is now normal',
        'If firms were making losses, some would leave; demand for the remaining firms shifts right until normal profit is restored'] },
      { id: 'd-fig', type: 'fig', geo: fig([axes('Price / cost', 'Output'),
        cu(ARl, 0, 8.6, B, 'AR', 'e'), cu(MRl, 0, 4.36, B, '', 'e'), { t: 'text', at: [5, 1 + MRl(4)], text: 'MR', color: B, pos: 'e' }, costs,
        mark(uL, ARl(uL), 'Q2', 'P2'), { t: 'dot', at: [1 + 5.38, 1 + AC(5.38)], color: G }, { t: 'text', at: [1 + 5.38, 1 + AC(5.38)], text: 'min AC', pos: 'se', small: true, color: G }]), alt: 'Long run in monopolistic competition: the demand curve has shifted left until it is tangent to the AC curve at Q2, where MC = MR. Price P2 equals average cost, so only normal profit is made. Q2 is to the left of the minimum point of AC.' },

      { id: 'e-h', type: 'h', text: 'Efficiency: the excess capacity theorem' },
      { id: 'e-1', type: 'p', lines: ['In the long run, the tangency is on the <b>falling</b> part of AC (the AR curve slopes down, so it can only touch AC where AC is also falling)',
        '>so the firm produces <b>less</b> than the output of minimum AC',
        '>it is <b>not productively efficient</b>: it has <b>excess capacity</b> (it could produce more at a lower cost per unit)',
        '>>e.g. half-empty restaurants at lunchtime, many hairdressers on one street',
        'Price is above MC (P2 > MC at Q2): <b>not allocatively efficient</b>',
        '>consumers value one more unit above its cost, but it is not produced',
        'But only normal profit is made, as in perfect competition',
        'Is the inefficiency a real cost? Many argue the extra cost is the <b>price of variety</b>',
        '>consumers value choice: different cuisines, styles, locations',
        '>competition still keeps prices close to cost and drives innovation in service and quality'] },

      { id: 'f-h', type: 'h', text: 'Non-price competition' },
      { id: 'f-1', type: 'p', lines: ['Firms try to make their product stand out, so that demand becomes <b>less elastic</b> and they can keep prices up',
        '>branding and advertising',
        '>quality and design',
        '>customer service, loyalty schemes, convenient locations and opening hours',
        '>after-sales service, packaging, ethical credentials (fair trade, sustainable sourcing)',
        'Successful differentiation shifts the firm’s demand right and makes it steeper: supernormal profit',
        '>but rivals copy, and new firms enter, so the profit is usually temporary'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Monopolistic competition</b>: a market with many firms selling differentiated products, with low barriers to entry',
        '<b>Product differentiation</b>: making a product different from rivals’ products, actually or in consumers’ perception',
        '<b>Excess capacity</b>: producing below the output at which average cost is minimised',
        '<b>Non-price competition</b>: competing through branding, advertising, quality, service and other features rather than price'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Long-run diagram: AR tangent to AC on its falling part, MC = MR directly below the tangency',
        'Compare with perfect competition: same normal profit, but not productively or allocatively efficient; more choice',
        'Evaluate with the value of variety and the strength of non-price competition'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'In long-run equilibrium, a firm in monopolistic competition will<br>A: make supernormal profit<br>B: produce at the minimum point of its average cost curve<br>C: charge a price equal to average cost<br>D: charge a price equal to marginal cost', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'State two characteristics of monopolistic competition.', scheme: 'B1 each, up to 2: many firms; differentiated products; low (or no) barriers to entry and exit; firms act independently; firms face downward-sloping demand.' },
      { id: 'q3', marks: 2, tex: 'A hairdresser sells 300 haircuts a month at £30. Its average cost is £26. Calculate its supernormal profit, and state what is likely to happen to it in the long run.', scheme: 'B1 (30 − 26) × 300 = £1200. B1 new firms enter (low barriers), so its demand falls / shifts left until only normal profit remains.' },
      { id: 'q4', marks: 4, tex: 'Explain why a firm in monopolistic competition faces a downward-sloping but relatively elastic demand curve.', scheme: 'B1 products are differentiated, so some customers prefer this firm’s product. B1 so it can raise its price without losing all its customers: downward-sloping demand / some market power. B1 there are many firms with close substitutes. B1 so a price rise causes a large fall in quantity demanded: demand is relatively elastic.' },
      { id: 'q5', marks: 4, tex: 'Explain why firms in monopolistic competition use non-price competition.', scheme: 'B1 to differentiate their product from many close rivals. B1 this increases brand loyalty, so demand becomes less price elastic. B1 and may shift demand to the right. B1 allowing higher prices / supernormal profit without starting a price war; examples (branding, service, quality, location).' },
      { id: 'q6', marks: 9, tex: 'Using diagrams, explain how a firm in monopolistic competition moves from short-run to long-run equilibrium.', scheme: '9-mark levels. Indicative content: short run: MC = MR, price from AR, supernormal profit when AR > AC at Q1 (diagram); low barriers, new firms enter with close substitutes; each firm’s demand shifts left and becomes more elastic; until AR is tangent to AC: normal profit, MC = MR at the tangency output; losses lead to exit and the opposite adjustment; long-run diagram. Level 3: two accurate diagrams with developed explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain why firms in monopolistic competition are neither allocatively nor productively efficient in the long run, and why this may not matter to consumers.', scheme: '15-mark levels. Indicative content: long-run tangency on falling part of AC, output below minimum AC: productive inefficiency / excess capacity; P > MC at that output: allocative inefficiency; compared with perfect competition; diagram; why it may not matter: price of variety, consumers value choice and differentiation; only normal profit in long run so prices close to costs; competitive pressure for quality and innovation; inefficiency may be small if demand is very elastic (tangency close to minimum AC). Level 5: developed analysis with diagram, both efficiencies and the counter-argument.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that monopolistic competition is better for consumers than oligopoly.', scheme: '25-mark levels. Analysis for: many firms and low barriers mean only normal profit in the long run, so prices close to average cost; firms act independently so no collusion; variety and choice; easy entry rewards innovation in service; consumer sovereignty. Analysis against: excess capacity and higher average costs; small firms cannot exploit economies of scale, so costs and prices may be higher than in oligopoly (supermarkets have lower costs than corner shops); little R&D funding; oligopolies may compete fiercely (price wars, non-price competition, innovation: mobile phones, supermarkets offering low prices and quality), and supernormal profits fund dynamic efficiency; oligopoly risk: collusion, high prices, barriers (CMA intervention). Evaluation: depends on economies of scale in the industry (MES), the degree of competition within the oligopoly (contestability, competition policy), what consumers value (variety vs low price vs innovation); supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
