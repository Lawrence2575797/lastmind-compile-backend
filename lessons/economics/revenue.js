/* Lesson: Total, average and marginal revenue (AQA A-level Economics 7136, 3.1.4.6). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; a line is [[x, y], [x, y]]
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }); return o; }
  function cv(f, x0, x1, c, lab, pos) { var p = []; for (var i = 0; i <= 40; i++) { var x = x0 + (x1 - x0) * i / 40; p.push([x, f(x)]); } return [{ t: 'poly', pts: p, open: true, color: c, w: 2.4 }, { t: 'text', at: p[20], text: lab, color: c, pos: pos || 'n' }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }

  var LESSON = {
    id: 'revenue',
    subject: 'economics',
    title: 'Total, average and marginal revenue',
    spec: ['3.1.4.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The demand curve shows the price consumers will pay for each quantity',
        'PED: elastic demand → a price cut raises total revenue; inelastic → a price cut lowers it'] },

      { id: 'b-h', type: 'h', text: 'Three revenue measures' },
      { id: 'b-1', type: 'p', lines: ['<b>Total revenue (TR)</b>: all the money a firm receives from selling its output',
        '>$TR = P \\times Q$',
        '<b>Average revenue (AR)</b>: revenue per unit sold',
        '>$AR = TR \\div Q = (P \\times Q) \\div Q = P$',
        '>so <b>AR = price</b>, and the AR curve <b>is the demand curve</b>: it shows the price (revenue per unit) at each quantity',
        '<b>Marginal revenue (MR)</b>: the extra revenue from selling <b>one more</b> unit',
        '>$MR = \\Delta TR \\div \\Delta Q$'] },

      { id: 'c-h', type: 'h', text: 'A firm facing a downward-sloping demand curve' },
      { id: 'c-tab', type: 'box', kind: 'example', title: 'Worked example: demand P = 20 − 2Q', lines: ['Q → P (= AR) → TR → MR',
        '1 → 18 → 18 → 18',
        '2 → 16 → 32 → 14',
        '3 → 14 → 42 → 10',
        '4 → 12 → 48 → 6',
        '5 → 10 → 50 → 2',
        '6 → 8 → 48 → −2',
        '7 → 6 → 42 → −6',
        'e.g. at Q = 3: TR $= 14 \\times 3 = 42$; MR $= 42 - 32 = 10$'] },
      { id: 'c-1', type: 'p', lines: ['Why <b>MR is less than price</b> (MR < AR)',
        '>to sell the 3rd unit the firm cuts the price from £16 to £14',
        '>it gains £14 on the 3rd unit',
        '>but it must also cut the price on the 2 units it was already selling: it loses £2 × 2 = £4 on them',
        '>so MR $= 14 - 4 = £10$',
        'Every extra sale needs a lower price on <b>all</b> units, so MR falls faster than AR',
        '>for a straight-line demand curve, the MR line starts at the same point on the price axis and is <b>twice as steep</b>: it cuts the quantity axis halfway to where AR does',
        'MR can be <b>negative</b>: cutting the price to sell more loses more on existing units than it gains on the new one'] },
      { id: 'c-fig', type: 'fig', geo: fig([axes('Revenue / price', 'Output'), ln([[1, 7], [9, 1]], B, 'AR = D', 'e'), ln([[1, 7], [5, 1]], R, 'MR', 'e'),
        { t: 'seg', a: [3, 5.5], b: [3, 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [3, 1], text: 'MR = 0', pos: 's', small: true },
        { t: 'text', at: [2.2, 6.4], text: 'elastic', pos: 'ne', small: true, color: G }, { t: 'text', at: [6.6, 2.7], text: 'inelastic', pos: 'ne', small: true, color: G }]), alt: 'A straight-line AR (demand) curve and an MR line twice as steep, starting from the same point and cutting the quantity axis halfway. Where MR = 0, demand has unit elasticity; to the left demand is elastic, to the right inelastic.' },

      { id: 'd-h', type: 'h', text: 'Linking MR, TR and PED' },
      { id: 'd-1', type: 'p', lines: ['TR rises when MR is positive, is at its maximum when <b>MR = 0</b>, and falls when MR is negative',
        '>in the table: TR peaks at £50 at Q = 5, where MR is crossing zero',
        'This matches PED',
        '>where MR > 0, a price cut raises TR: demand is <b>elastic</b> (the upper half of the demand line)',
        '>where MR < 0, a price cut lowers TR: demand is <b>inelastic</b> (the lower half)',
        '>where MR = 0: <b>unit</b> elasticity, TR at its maximum',
        'So a firm will never choose to produce where demand is inelastic if it wants to maximise profit',
        '>there, cutting output would raise revenue <b>and</b> lower costs'] },
      { id: 'd-fig', type: 'fig', geo: fig([axes('Total revenue', 'Output'), cv(function (x) { var q = (x - 1) / 0.8; return 1 + (20 * q - 2 * q * q) * 0.12; }, 1, 9, G, 'TR', 'n'),
        { t: 'seg', a: [5, 7], b: [5, 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [5, 1], text: 'TR max (MR = 0)', pos: 's', small: true }]), alt: 'Total revenue rises to a maximum where MR = 0 and then falls, forming a hill shape.' },

      { id: 'e-h', type: 'h', text: 'A price-taking firm' },
      { id: 'e-1', type: 'p', lines: ['Under <b>perfect competition</b>, a firm is so small that it can sell any amount at the market price',
        '>its demand curve is <b>horizontal</b> (perfectly elastic) at the market price',
        '>it does not need to cut the price to sell more, so each extra unit adds exactly the price to revenue',
        '>so <b>P = AR = MR</b>, one horizontal line',
        '>TR is a straight line from the origin with slope = price',
        'Example: a wheat farmer selling at the world price of £200 a tonne: every extra tonne adds £200'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: price taker', lines: ['Market price £5. Q = 100 → TR £500; Q = 101 → TR £505',
        '>MR = £5 = AR = P'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Total revenue</b>: price × quantity sold',
        '<b>Average revenue</b>: total revenue ÷ quantity; equal to price; the AR curve is the demand curve',
        '<b>Marginal revenue</b>: the change in total revenue from selling one more unit'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw MR from the same intercept as AR, cutting the x-axis halfway to AR',
        'In calculations, MR is a <b>change</b>: subtract consecutive TR values',
        'Use “TR is maximised where MR = 0, where PED = 1” to link revenue and elasticity'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A firm sells 10 units at £8 each. To sell 11 units it must cut the price to £7.60. Its marginal revenue from the 11th unit is<br>A: £7.60<br>B: £3.60<br>C: £0.40<br>D: −£0.40', scheme: 'B. TR 80 → 83.60.' },
      { id: 'q2', marks: 2, tex: 'Explain why average revenue is always equal to price.', scheme: 'B1 AR = TR ÷ Q and TR = P × Q. B1 so AR = (P × Q) ÷ Q = P (when every unit is sold at the same price).' },
      { id: 'q3', marks: 2, tex: 'A firm’s demand is P = 30 − Q. Calculate total revenue when Q = 12 and when Q = 13, and the marginal revenue of the 13th unit.', scheme: 'M1 TR at 12 = 18 × 12 = 216; at 13 = 17 × 13 = 221. A1 MR = £5.' },
      { id: 'q4', marks: 4, tex: 'A firm’s total revenue at outputs of 1 to 5 units is £40, £72, £96, £112 and £120. Calculate the price (AR) and marginal revenue at each output.', scheme: 'B1 AR: 40, 36, 32, 28, 24. B1 all AR correct. B1 MR: 40, 32, 24, 16, 8. B1 all MR correct.' },
      { id: 'q5', marks: 4, tex: 'Explain why a firm facing a downward-sloping demand curve has a marginal revenue below its price.', scheme: 'B1 to sell an extra unit, the firm must lower the price. B1 the lower price applies to all units sold, not just the extra one. B1 so revenue gained on the extra unit (the new price) is offset by revenue lost on units previously sold at a higher price. B1 so MR < P (and MR falls twice as fast for a linear demand curve).' },
      { id: 'q6', marks: 9, tex: 'Explain the relationships between average revenue, marginal revenue, total revenue and price elasticity of demand for a firm facing a straight-line demand curve.', scheme: '9-mark levels. Indicative content: AR = P = demand curve; MR below AR, twice the slope, because price cuts apply to all units; TR rises while MR > 0, peaks at MR = 0, falls when MR < 0; elastic section above the midpoint: price cut raises TR (MR > 0); inelastic section below: price cut lowers TR; unit elasticity at MR = 0, TR max; diagrams of AR/MR and TR aligned; figures. Level 3: all relationships clearly linked with diagram(s).' },
      { id: 'q7', marks: 15, tex: 'Explain how the revenue curves of a firm in perfect competition differ from those of a monopolist, and why.', scheme: '15-mark levels. Indicative content: perfect competition: many firms, homogeneous product, firm is a price taker, faces a perfectly elastic demand at the market price set by market demand and supply; selling more does not require a lower price; P = AR = MR horizontal; TR a straight line through the origin; monopoly: the firm is the industry and faces the downward-sloping market demand curve; must cut price to sell more; MR < AR, MR twice as steep; TR rises then falls; consequences for pricing power and output decisions (MR = MC); diagrams for both. Level 5: developed reasoning with accurate diagrams.' },
      { id: 'q8', marks: 25, tex: 'A football club is considering cutting its ticket prices to fill its stadium. Evaluate whether this is likely to increase its total revenue.', scheme: '25-mark levels. Analysis: TR = P × Q; whether a price cut raises TR depends on PED: elastic → TR rises, inelastic → TR falls; MR analysis: if the club is currently on the inelastic part of demand (MR < 0), cutting price reduces TR; demand for tickets of a popular club often inelastic (loyal fans, few substitutes, season tickets) and capacity is fixed: if the stadium is already nearly full, a price cut cannot raise Q much (capacity constraint), so TR falls; for a less successful club with empty seats demand may be more elastic (substitutes: TV, other entertainment); secondary revenue: fuller stadiums raise spending on food, drink, merchandise (complements), sponsorship and atmosphere/performance; price discrimination (different prices for children, away fans, cheaper seats) can raise TR more than a single cut; long-run: building a fan base of young supporters. Evaluation: depends on current PED, capacity, complementary spending, whether the cut is targeted, competition from TV, club objectives (not only revenue: community, survival); supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
