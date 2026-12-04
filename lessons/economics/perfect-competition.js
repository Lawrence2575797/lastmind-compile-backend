/* Lesson: Perfect competition (AQA A-level Economics 7136, 3.1.5.3). Built by scripts/build-lessons.js. */
(function (root) {
  // two panels in a 20 × 8.6 view: the industry (origin x = 1.2) and one firm (origin x = 11.2)
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function panel(ox, title, xl) { return [{ t: 'seg', a: [ox, 1], b: [ox, 7.6], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [ox, 1], b: [ox + 8.2, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [ox, 7.6], text: 'Price / cost', pos: 'e', small: true }, { t: 'text', at: [ox + 8.2, 1], text: xl, pos: 'sw', small: true }, { t: 'text', at: [ox + 4.2, 8.2], text: title, pos: 'c' }]; }
  function seg(a, b, c, lab, pos, dash) { var o = [{ t: 'seg', a: a, b: b, color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: b, text: lab, color: c, pos: pos || 'e' }); return o; }
  function hl(x0, x1, y, lab, c) { return [{ t: 'seg', a: [x0, y], b: [x1, y], color: c || M, w: c ? 2.2 : 1.2, dash: !c }, { t: 'text', at: [x0, y], text: lab, pos: 'w', small: true }]; }
  function vl(x, y, lab) { return [{ t: 'seg', a: [x, y], b: [x, 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [x, 1], text: lab, pos: 's', small: true }]; }
  function fig(items) { return { w: 720, h: 330, view: [0, 20, 0, 8.6], items: [].concat.apply([], items) }; }
  // the firm: cost functions of output q, drawn at x = 11.2 + 0.75q, y = 1 + 0.5 × cost
  var FX = function (q) { return 11.2 + q * 0.75; }, FY = function (c) { return 1 + c * 0.5; };
  var avc = function (q) { return 10 - 2 * q + 0.2 * q * q; }, mc = function (q) { return 10 - 4 * q + 0.6 * q * q; }, atc = function (q) { return avc(q) + 20 / q; };
  function fc(f, q0, q1, c, lab, pos) { var p = []; for (var i = 0; i <= 50; i++) { var q = q0 + (q1 - q0) * i / 50; p.push([FX(q), FY(f(q))]); } return [{ t: 'poly', pts: p, open: true, color: c, w: 2.4 }, { t: 'text', at: p[50], text: lab, color: c, pos: pos || 'e' }]; }
  function qAt(p) { return (4 + Math.sqrt(16 - 2.4 * (10 - p))) / 1.2; }   // where MC = p on the rising part
  var firm = [].concat(fc(mc, 0.8, 7.3, R, 'MC', 'n'), fc(atc, 2.8, 9.6, B, 'ATC', 'e'), fc(avc, 0.6, 9.6, G, 'AVC', 'e'));
  var pHi = 11, pLR = 8.52, pLo = 7, qHi = qAt(pHi), qLR = 6.2, qLo = qAt(pLo);
  // the industry: D and S lines, with equilibrium prices matching the firm's
  var D = [[2, FY(13)], [8.8, FY(2)]];
  function yD(x) { return D[0][1] + (D[1][1] - D[0][1]) * (x - D[0][0]) / (D[1][0] - D[0][0]); }
  function xD(y) { return D[0][0] + (D[1][0] - D[0][0]) * (y - D[0][1]) / (D[1][1] - D[0][1]); }
  function S(x0) { return [[x0, FY(3)], [x0 + 2.2, FY(13)]]; }
  function sThrough(y) { var x = xD(y); return S(x - 2.2 * (y - FY(3)) / (FY(13) - FY(3))); }

  var LESSON = {
    id: 'perfect-competition',
    subject: 'economics',
    title: 'Perfect competition',
    spec: ['3.1.5.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Profit maximised where MC = MR',
        'Normal profit: AR = ATC; supernormal: AR > ATC',
        'Short-run cost curves: MC cuts AVC and ATC at their minimum points',
        'A price taker’s demand curve is horizontal: P = AR = MR'] },

      { id: 'b-h', type: 'h', text: 'The assumptions' },
      { id: 'b-1', type: 'p', lines: ['<b>Very many buyers and sellers</b>, each tiny relative to the market',
        '>no single firm can affect the market price',
        '<b>Identical (homogeneous) products</b>',
        '>consumers have no reason to prefer one firm’s product',
        '<b>Freedom of entry and exit</b>: no barriers',
        '>firms can join or leave the industry in the long run at no cost',
        '<b>Perfect information</b>: everyone knows all prices and production methods',
        '>so no firm can charge more than others, and all firms can use the best technology',
        'Together these mean each firm is a <b>price taker</b>',
        '>if it charged even slightly above the market price, every customer would buy from a rival (identical product, perfect information)',
        '>it has no reason to charge below: it can sell all it wants at the market price',
        '>so its demand curve is perfectly elastic: <b>P = AR = MR</b>',
        'No real market fits perfectly; some come close (agricultural commodities, foreign exchange, some online markets). It is a <b>benchmark</b> for judging real markets'] },

      { id: 'c-h', type: 'h', text: 'The short run: supernormal profit' },
      { id: 'c-fig', type: 'fig', geo: fig([panel(1.2, 'Industry', 'Quantity'), panel(11.2, 'Firm', 'Output'),
        seg(D[0], D[1], B, 'D', 'e'), seg(sThrough(FY(pHi))[0], sThrough(FY(pHi))[1], G, 'S', 'e'), hl(1.2, xD(FY(pHi)), FY(pHi), 'P1'),
        { t: 'rect', x0: 11.2, y0: FY(atc(qHi)), x1: FX(qHi), y1: FY(pHi), fill: 'greenSoft', color: 'none', w: 0 },
        firm, hl(11.2, 19, FY(pHi), 'P1', G), { t: 'text', at: [12.9, FY(pHi)], text: 'AR = MR', color: G, pos: 'n', small: true }, vl(FX(qHi), FY(pHi), 'q1'),
        { t: 'text', at: [11.2, FY(atc(qHi))], text: 'AC', pos: 'w', small: true }]), alt: 'Left: industry demand and supply set the price P1. Right: the firm takes P1 as its AR = MR line, produces q1 where MC = MR, and makes supernormal profit (the shaded area) because P1 is above ATC at q1.' },
      { id: 'c-1', type: 'p', lines: ['The <b>market</b> (industry) demand and supply set the price, P1',
        'The <b>firm</b> takes P1 and chooses its output where <b>MC = MR</b> (= P1): q1',
        '>it produces every unit whose extra cost is below the price',
        'At q1, price is above ATC, so the firm makes <b>supernormal profit</b> (the shaded rectangle)',
        '>profit per unit = P1 − ATC; total = (P1 − ATC) × q1'] },

      { id: 'd-h', type: 'h', text: 'The long run: back to normal profit' },
      { id: 'd-fig', type: 'fig', geo: fig([panel(1.2, 'Industry', 'Quantity'), panel(11.2, 'Firm', 'Output'),
        seg(D[0], D[1], B, 'D', 'e'), seg(sThrough(FY(pHi))[0], sThrough(FY(pHi))[1], G, 'S1', 'n'), seg(sThrough(FY(pLR))[0], sThrough(FY(pLR))[1], G, 'S2', 'e', true),
        hl(1.2, xD(FY(pHi)), FY(pHi), 'P1'), hl(1.2, xD(FY(pLR)), FY(pLR), 'P2'),
        firm, hl(11.2, 19, FY(pHi), 'P1'), hl(11.2, 19, FY(pLR), 'P2', G), { t: 'text', at: [12.9, FY(pLR)], text: 'AR = MR', color: G, pos: 's', small: true }, vl(FX(qLR), FY(pLR), 'q2'), { t: 'dot', at: [FX(qLR), FY(pLR)], color: K }]), alt: 'Supernormal profit attracts new firms, so industry supply shifts from S1 to S2 and the price falls from P1 to P2, equal to the minimum of the firm’s ATC. The firm produces q2 and makes only normal profit.' },
      { id: 'd-1', type: 'p', lines: ['Supernormal profit is a <b>signal</b> and an <b>incentive</b>',
        '>with perfect information, other entrepreneurs see it; with no barriers, they can enter',
        '>new firms enter: <b>industry supply shifts right</b> (S1 → S2)',
        '>so the market price falls',
        '>each firm’s AR = MR line moves down',
        '>entry continues until price = <b>minimum ATC</b> (P2): only normal profit remains, and there is no more incentive to enter',
        'Long-run equilibrium: <b>P = MC = minimum ATC</b>; every firm makes normal profit'] },
      { id: 'd-2', type: 'p', lines: ['If firms make <b>losses</b> (price below ATC)',
        '>in the long run, some firms leave the industry',
        '>industry supply shifts left; price rises',
        '>until price = minimum ATC again: normal profit for those that remain'] },

      { id: 'e-h', type: 'h', text: 'Losses in the short run, and the shutdown point' },
      { id: 'e-1', type: 'p', lines: ['If price falls below ATC, the firm makes a loss. Should it carry on producing in the short run?',
        '>it must pay its <b>fixed costs</b> whether it produces or not',
        '>so producing is worthwhile if revenue covers at least the <b>variable</b> costs: then something is left over towards the fixed costs',
        'Rule: in the short run, keep producing if <b>P ≥ AVC</b>; shut down if <b>P < AVC</b>',
        '>between minimum AVC and minimum ATC: produce, at a loss smaller than the fixed cost',
        '>below minimum AVC: shut down (the loss from producing would exceed the fixed costs)',
        'In the long run, all costs are variable: the firm must cover ATC or leave',
        'So the firm’s <b>short-run supply curve</b> is its MC curve <b>above minimum AVC</b>; its long-run supply is MC above minimum ATC'] },
      { id: 'e-fig', type: 'fig', geo: { w: 400, h: 330, view: [9.4, 20, 0, 8.6], items: [].concat.apply([], [panel(11.2, 'Firm making a loss', 'Output'), firm,
        { t: 'rect', x0: 11.2, y0: FY(pLo), x1: FX(qLo), y1: FY(atc(qLo)), fill: 'redSoft', color: 'none', w: 0 },
        hl(11.2, 18.6, FY(pLo), 'P', G), { t: 'text', at: [18.6, FY(pLo)], text: 'AR = MR', color: G, pos: 'e', small: true },
        hl(11.2, FX(qLo), FY(atc(qLo)), 'ATC'), vl(FX(qLo), FY(atc(qLo)), 'q'), { t: 'dot', at: [FX(qLo), FY(pLo)], color: K },
        { t: 'text', at: [FX(qLo) - 1.1, (FY(pLo) + FY(atc(qLo))) / 2], text: 'loss', color: R, pos: 'c', small: true },
        { t: 'dot', at: [FX(5), FY(5)], color: K }, { t: 'text', at: [FX(5), FY(5)], text: 'shutdown point (min AVC)', pos: 'se', small: true }]) },
        alt: 'One firm in perfect competition with price P below minimum ATC but above minimum AVC. It produces q where MC = MR. ATC at q is above P, so the shaded rectangle between ATC and P is the loss. The lowest point of AVC, where MC cuts it, is labelled the shutdown point: if price fell below this, the firm would stop producing.' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: produce or shut down?', lines: ['Fixed costs £20 000 a month. The firm can sell 10 000 units at £5. Its AVC at that output is £4 and its ATC is £6',
        '>produce: TR £50 000, TC £60 000 → loss £10 000',
        '>shut down: TR 0, still pays fixed costs → loss £20 000',
        '>so producing loses less: carry on in the short run (P = £5 ≥ AVC = £4)',
        'If the price fell to £3.50 (below AVC £4): producing loses $20\\,000 + 10\\,000 \\times 0.50 = £25\\,000$, more than shutting down'] },

      { id: 'f-h', type: 'h', text: 'Efficiency and critical assessment' },
      { id: 'f-1', type: 'p', lines: ['In long-run equilibrium, perfect competition achieves',
        '><b>Allocative efficiency</b>: P = MC',
        '>>price shows what consumers value the last unit at; MC is what it costs society to make it',
        '>>so exactly the right amount is produced: no unit is made that costs more than it is worth, and none is left unmade that is worth more than it costs',
        '><b>Productive efficiency</b>: production at the minimum of ATC: the lowest possible cost per unit',
        '>(this holds if there are <b>no externalities</b>: private costs = social costs)',
        '>no supernormal profit, so consumers get the lowest sustainable price',
        '>X-efficiency: competition forces firms to keep costs down or be driven out',
        'Criticisms',
        '>unrealistic: few markets have identical products and perfect information',
        '>no supernormal profit to fund research: <b>dynamic efficiency</b> may be low (and with perfect information, any innovation is copied at once, so there is no reward for it)',
        '>firms are too small to benefit from <b>economies of scale</b>; a monopoly might produce at lower cost',
        '>no product variety: consumers may value choice',
        '>externalities are ignored: a perfectly competitive market in a polluting good still over-produces'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Perfect competition</b>: a market with many buyers and sellers, identical products, freedom of entry and exit, and perfect information',
        '<b>Price taker</b>: a firm that must accept the market price because it is too small to influence it',
        '<b>Shutdown point</b>: the price equal to minimum average variable cost, below which a firm stops producing in the short run',
        '<b>Allocative efficiency</b>: P = MC; resources produce what consumers value most',
        '<b>Productive efficiency</b>: production at the minimum point of the average cost curve'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Always draw <b>two diagrams</b>: industry (Q) and firm (q), with the price carried across',
        'The long-run firm diagram: AR = MR tangent to the bottom of ATC, with MC passing through the same point',
        'Explain the adjustment step by step: profit → entry → supply shifts → price falls → normal profit',
        'Use perfect competition as a benchmark to evaluate other market structures'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'In the long run, a firm in perfect competition will produce where<br>A: price is above average total cost<br>B: price equals marginal cost equals minimum average total cost<br>C: marginal revenue is zero<br>D: price equals average variable cost', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Explain why a firm in perfect competition is a price taker.', scheme: 'B1 it is one of very many firms, too small to affect market supply / price. B1 products are identical and information perfect, so if it raised its price it would lose all its customers to rivals.' },
      { id: 'q3', marks: 2, tex: 'A perfectly competitive firm sells 800 units at the market price of £12. Its average total cost is £10.50. Calculate its supernormal profit.', scheme: 'M1 (12 − 10.50) × 800. A1 £1200.' },
      { id: 'q4', marks: 4, tex: 'A firm has fixed costs of £3000 a week. At the market price of £8 it would produce 1000 units, at an average variable cost of £7. Calculate its profit or loss if it produces, and explain whether it should produce in the short run.', scheme: 'M1 TC = 3000 + 7000 = £10 000; TR = £8000. A1 loss of £2000. B1 if it shuts down it loses its fixed costs of £3000. B1 so it should produce in the short run because P (£8) ≥ AVC (£7): revenue covers variable costs and contributes £1000 to fixed costs.' },
      { id: 'q5', marks: 4, tex: 'Explain why firms in perfect competition earn only normal profit in the long run.', scheme: 'B1 in the short run firms may make supernormal profit. B1 with perfect information and no barriers, new firms enter. B1 industry supply shifts right and the price falls. B1 until P = minimum ATC, where only normal profit is made and entry stops (or exit if losses).' },
      { id: 'q6', marks: 9, tex: 'Using diagrams, explain how a perfectly competitive industry adjusts to a permanent increase in demand.', scheme: '9-mark levels. Indicative content: start in long-run equilibrium (P = min ATC); demand shifts right, price rises; each firm’s AR = MR rises; firms expand output along MC; supernormal profit; new firms enter, supply shifts right; price falls back towards min ATC (to the original level with constant costs); industry output much higher, each firm back at original output; two-panel diagrams. Level 3: accurate industry and firm diagrams with developed adjustment.' },
      { id: 'q7', marks: 15, tex: 'Explain why perfect competition is said to lead to both allocative and productive efficiency in the long run.', scheme: '15-mark levels. Indicative content: allocative efficiency: firms maximise profit at MC = MR = P, so P = MC; price reflects marginal benefit to consumers, MC reflects the marginal cost to society (no externalities), so output is where marginal benefit = marginal cost, maximising welfare; productive efficiency: in the long run entry/exit forces price to min ATC, so firms produce at the lowest point of ATC; competition forces X-efficiency; normal profit only; consumer surplus maximised; diagrams. Level 5: developed reasoning for both types with diagrams.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that perfect competition is the best market structure for consumers.', scheme: '25-mark levels. Analysis for: allocative efficiency (P = MC), productive efficiency (min ATC), lowest sustainable prices, normal profit only, consumer sovereignty, X-efficiency, maximum combined consumer and producer surplus; benchmark for welfare. Analysis against: unrealistic assumptions; lack of supernormal profit for R&D and innovation, so low dynamic efficiency; small firms cannot exploit economies of scale, so costs and prices may be higher than in a large firm or natural monopoly (water, rail); identical products means no choice or variety (consumers value differentiation, monopolistic competition); externalities and information problems mean even competitive markets misallocate; Schumpeter: monopoly profits fund innovation that benefits consumers more in the long run; contestable markets may achieve similar outcomes with few firms. Evaluation: depends on whether static or dynamic efficiency matters more in the industry, scale economies, and consumers’ value of variety; best as a benchmark rather than a realistic aim; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
