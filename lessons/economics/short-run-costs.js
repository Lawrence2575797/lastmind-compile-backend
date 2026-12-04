/* Lesson: Costs of production in the short run (AQA A-level Economics 7136, 3.1.4.4). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; curves drawn from cost functions of output q
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var X = function (q) { return 1 + q * 0.85; }, Y = function (c) { return 1 + c * 0.5; };
  function cq(f, q0, q1, c, lab, pos) { var p = []; for (var i = 0; i <= 50; i++) { var q = q0 + (q1 - q0) * i / 50; p.push([X(q), Y(f(q))]); } return [{ t: 'poly', pts: p, open: true, color: c, w: 2.4 }, { t: 'text', at: p[50], text: lab, color: c, pos: pos || 'e' }]; }
  var avc = function (q) { return 10 - 2 * q + 0.2 * q * q; }, mc = function (q) { return 10 - 4 * q + 0.6 * q * q; }, afc = function (q) { return 20 / q; }, atc = function (q) { return avc(q) + afc(q); };

  var LESSON = {
    id: 'short-run-costs',
    subject: 'economics',
    title: 'Costs of production in the short run',
    spec: ['3.1.4.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Short run: at least one factor is fixed; long run: all factors variable',
        'Diminishing returns: in the short run, each extra worker eventually adds less output',
        'Marginal = the change from one more unit; average = total ÷ quantity'] },

      { id: 'b-h', type: 'h', text: 'Fixed and variable costs' },
      { id: 'b-1', type: 'p', lines: ['<b>Fixed costs (FC)</b>: costs that do <b>not</b> change with output in the short run',
        '>rent, insurance, interest on loans, business rates, salaries of permanent managers',
        '>they must be paid even if output is zero',
        '<b>Variable costs (VC)</b>: costs that change directly with output',
        '>raw materials, energy used in production, wages of hourly or piece-rate workers, packaging',
        '>zero when output is zero',
        '<b>Total cost</b>: $TC = TFC + TVC$',
        'In the long run <b>all costs are variable</b>: leases end, the firm can move or expand'] },

      { id: 'c-h', type: 'h', text: 'Average and marginal costs' },
      { id: 'c-1', type: 'p', lines: ['<b>Average fixed cost</b>: $AFC = TFC \\div Q$',
        '>falls continuously as output rises: the fixed cost is spread over more units',
        '<b>Average variable cost</b>: $AVC = TVC \\div Q$',
        '<b>Average total cost</b> (average cost, unit cost): $ATC = TC \\div Q = AFC + AVC$',
        '<b>Marginal cost</b>: the extra cost of producing one more unit',
        '>$MC = \\Delta TC \\div \\Delta Q$',
        '>fixed costs do not change, so MC also $= \\Delta TVC \\div \\Delta Q$'] },
      { id: 'c-tab', type: 'box', kind: 'example', title: 'Worked example: a cost table (TFC = £50)', lines: ['Q → TC: 0 → 50, 1 → 80, 2 → 100, 3 → 114, 4 → 136, 5 → 170, 6 → 222',
        'TVC = TC − 50: 0, 30, 50, 64, 86, 120, 172',
        'MC (change in TC): 30, 20, 14, 22, 34, 52',
        'AFC = 50 ÷ Q: 50, 25, 16.67, 12.5, 10, 8.33',
        'AVC = TVC ÷ Q: 30, 25, 21.33, 21.5, 24, 28.67',
        'ATC = TC ÷ Q: 80, 50, 38, 34, 34, 37',
        '>check: at Q = 3, AFC + AVC $= 16.67 + 21.33 = 38$ = ATC',
        'MC falls (to 14) then rises: diminishing returns set in after the 3rd unit',
        'ATC is lowest (34) at Q = 4–5; MC rises through ATC there'] },

      { id: 'd-h', type: 'h', text: 'The shapes of the short-run cost curves' },
      { id: 'd-fig', type: 'fig', geo: fig([axes('Cost', 'Output'),
        cq(mc, 0.8, 7.3, R, 'MC', 'n'), cq(atc, 2.8, 9.3, B, 'ATC', 'e'), cq(avc, 0.6, 9.3, G, 'AVC', 'e'), cq(afc, 2.2, 9.3, M, 'AFC', 'e'),
        { t: 'dot', at: [X(5), Y(avc(5))], color: G }, { t: 'dot', at: [X(6.2), Y(atc(6.2))], color: B }]), alt: 'Short-run cost curves: U-shaped MC, AVC and ATC, with MC cutting AVC and ATC at their lowest points; AFC falls continuously, so the gap between ATC and AVC narrows.' },
      { id: 'd-1', type: 'p', lines: ['<b>MC</b> is U-shaped (more precisely, a tick shape)',
        '>at first, increasing marginal returns: each worker adds more output, so the cost of each extra unit <b>falls</b>',
        '>then <b>diminishing returns</b>: each worker adds less output for the same wage, so MC <b>rises</b>',
        '<b>AVC</b> and <b>ATC</b> are U-shaped for the same reason (diminishing returns), and ATC also because AFC falls',
        '>ATC falls at first as fixed costs are spread (AFC falls) and MC is low',
        '>it rises once rising MC outweighs the falling AFC',
        '<b>MC cuts AVC and ATC at their lowest points</b>',
        '>if the extra unit costs less than the average, it pulls the average down; if more, it pulls the average up',
        '>so the average is at its minimum where MC = average',
        'The gap between ATC and AVC = AFC, which gets smaller as output rises',
        '>so ATC and AVC get closer together, but never meet'] },
      { id: 'd-2', type: 'p', lines: ['The point of lowest ATC is the <b>productively efficient</b> output for the firm in the short run',
        '>it is producing at the lowest cost per unit with its existing capital'] },

      { id: 'e-h', type: 'h', text: 'What shifts the cost curves' },
      { id: 'e-1', type: 'p', lines: ['Costs depend on <b>factor prices</b> and <b>productivity</b>',
        'A rise in a variable cost (wages, raw materials, energy)',
        '>shifts MC, AVC and ATC <b>up</b>; AFC is unaffected',
        'A rise in a fixed cost (rent, business rates, insurance)',
        '>shifts AFC and ATC up; <b>MC and AVC do not move</b> (fixed costs do not change with output)',
        '>so it does not change the profit-maximising output (MC = MR), only profit: important later',
        'Higher productivity (better training, technology) lowers MC, AVC and ATC: each worker’s wage buys more output',
        'Example: when the National Living Wage rose 9.8% in 2024, labour-intensive firms (care homes, hospitality) saw MC and AVC rise'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: cost per unit', lines: ['A bakery’s rent and insurance total £6000 a month. Ingredients and energy cost £0.40 per loaf, and hourly wages add £0.35 per loaf. It bakes 15 000 loaves a month',
        '>TFC = £6000; TVC $= 15\\,000 \\times 0.75 = £11\\,250$',
        '>TC = £17 250; ATC $= 17\\,250 \\div 15\\,000 = £1.15$',
        '>AFC $= 6000 \\div 15\\,000 = £0.40$; AVC = £0.75',
        'At 20 000 loaves (same costs per loaf): AFC falls to £0.30, so ATC falls to £1.05'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Fixed costs</b>: costs that do not vary with output in the short run',
        '<b>Variable costs</b>: costs that vary directly with output',
        '<b>Average total cost</b>: total cost divided by output; cost per unit',
        '<b>Marginal cost</b>: the change in total cost from producing one more unit of output'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw MC passing through the <b>lowest points</b> of AVC and ATC: examiners check this',
        'Explain the U shape with <b>diminishing returns</b> in the short run (not economies of scale: that is the long run)',
        'In calculations, show each step (TVC = TC − TFC, then divide by Q)'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A firm’s total fixed cost is £400. At an output of 50 units its average total cost is £20. Its average variable cost is<br>A: £8<br>B: £12<br>C: £20<br>D: £28', scheme: 'B. TC = 1000, TVC = 600, AVC = 12.' },
      { id: 'q2', marks: 2, tex: 'Total cost rises from £2400 to £2460 when output rises from 300 to 310 units. Calculate the marginal cost per unit.', scheme: 'M1 £60 ÷ 10. A1 £6 per unit.' },
      { id: 'q3', marks: 2, tex: 'Explain the difference between fixed costs and variable costs, giving an example of each.', scheme: 'B1 fixed costs do not change with output (in the short run), e.g. rent, insurance. B1 variable costs change with output, e.g. raw materials, hourly wages, energy for production.' },
      { id: 'q4', marks: 4, tex: 'A firm has fixed costs of £120. Total costs for outputs of 1 to 4 units are £150, £170, £186 and £210. Calculate the marginal cost of each unit and the average total cost at 4 units, and state where diminishing returns begin.', scheme: 'M1 MC: 30, 20, 16, 24. A1 all correct. B1 ATC at 4 = 210 ÷ 4 = £52.50. B1 diminishing returns begin at the 4th unit (MC starts to rise).' },
      { id: 'q5', marks: 4, tex: 'Explain why the marginal cost curve cuts the average total cost curve at its lowest point.', scheme: 'B1 if MC < ATC, producing one more unit adds less than the average cost, so ATC falls. B1 if MC > ATC, the extra unit costs more than the average, pulling ATC up. B1 so ATC falls while MC is below it and rises when MC is above it. B1 so they are equal at the minimum point of ATC (MC cuts from below).' },
      { id: 'q6', marks: 9, tex: 'Explain why a firm’s short-run average total cost curve is U-shaped.', scheme: '9-mark levels. Indicative content: short run: capital fixed; ATC = AFC + AVC; AFC falls continuously as fixed costs are spread; AVC falls at first due to increasing marginal returns (specialisation, better use of fixed capital), then rises due to diminishing returns as more variable factors are added to fixed capital; MC falls then rises; at low output ATC falls (spreading and increasing returns), at high output rising AVC outweighs falling AFC; minimum where MC = ATC; diagram. Must not rely on economies of scale (long run) for full marks. Level 3: developed reasoning with a correct diagram.' },
      { id: 'q7', marks: 15, tex: 'Explain how increases in (i) business rates and (ii) the National Living Wage would affect a café’s short-run cost curves.', scheme: '15-mark levels. Indicative content: business rates: fixed cost; TFC rises; AFC and ATC shift up, ATC shifts more at low output; MC and AVC unchanged; the profit-maximising output (MC = MR) unchanged, profit falls; may affect long-run decisions (stay open or close); NLW: for a café most wages are variable (hourly staff), so TVC rises at every output; MC, AVC and ATC shift up; MC = MR output may fall and price may rise; magnitude depends on the share of labour in costs and the number of minimum-wage staff; productivity responses (fewer staff, automation) may offset; diagrams for each. Level 5: well-developed, correctly distinguished analysis with diagrams.' },
      { id: 'q8', marks: 25, tex: 'In 2022 energy prices rose sharply. Evaluate the extent to which rises in energy costs would affect firms’ costs, prices and output.', scheme: '25-mark levels. Analysis: energy is a variable cost for most producers (heating ovens, running machinery), so MC, AVC, ATC shift up; profit-maximising output falls (MC rises to meet MR at lower output), price rises; for energy-intensive firms (steel, glass, chemicals, bakeries, glasshouse growers) large effects; supply curves shift left, prices rise, quantity falls; some firms with fixed-price contracts see energy as fixed for a time; firms may exit if price < AVC; spillover through supply chains (fertiliser, transport). Evaluation: depends on energy’s share of total costs, hedging/fixed contracts, the PED for the firm’s product (inelastic: pass on to consumers; elastic: absorb, profits fall), market structure (competitors facing same costs makes passing on easier), government support (Energy Bill Relief Scheme 2022–23 capped prices for firms), ability to substitute (efficiency investment), time period (short run vs long run); some service firms barely affected; a supported conclusion is needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
