/* Lesson: Cost curves in the short and long run (Warwick EC109 Microeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var lrac = function (q) { return 20 + (q - 6) * (q - 6) / 2; };
  var srac = function (k) { var s = lrac(k), d = k - 6; return function (q) { return s + d * (q - k) + 1.5 * (q - k) * (q - k); }; };
  var LESSON = {
    id: 'wmi-cost-curves',
    subject: 'warwick-micro',
    title: 'Cost curves: short run, long run and economies of scale',
    spec: ['EC109'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The cost function $C(Q)$ from cost minimisation (last lesson)',
        'Marginal and average product, and why MP cuts AP at its maximum (production lesson)',
        'Differentiating polynomials; finding a minimum where the derivative is zero'] },

      { id: 'b-h', type: 'h', text: 'Short-run costs' },
      { id: 'b-1', type: 'p', lines: ['With capital fixed, costs split into two kinds',
        '<b>Fixed cost</b> $FC$: does not change with output in the short run (rent, insurance, the lease on the machine)',
        '<b>Variable cost</b> $VC(Q)$: rises with output (staff hours, ingredients, energy)',
        '$TC(Q) = FC + VC(Q)$',
        'Per unit of output',
        '>$AFC = FC/Q$: falls forever as fixed cost is spread',
        '>$AVC = VC/Q$',
        '>$ATC = TC/Q = AFC + AVC$',
        '>$MC = dTC/dQ = dVC/dQ$: the cost of one more unit; fixed cost does not affect it'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'A bakery', lines: ['$TC = 256 + 60Q - 12Q^2 + Q^3$ ($Q$ in hundreds of loaves a day, cost in £)',
        '$MC = 60 - 24Q + 3Q^2$: minimum where $-24 + 6Q = 0$, $Q = 4$, $MC = 12$',
        '$AVC = 60 - 12Q + Q^2$: minimum at $Q = 6$, $AVC = 24$; check $MC(6) = 60 - 144 + 108 = 24$',
        '$ATC = 60 - 12Q + Q^2 + 256/Q$: at $Q = 8$, $ATC = 60 - 96 + 64 + 32 = 60$ and $MC(8) = 60 - 192 + 192 = 60$, so this is the minimum'] },
      { id: 'b-fig', type: 'fig', plot: { w: 460, h: 320, x: [0, 12], y: [0, 120], stepX: 2, stepY: 20, xLabel: 'Q', yLabel: '£ per unit', curves: [{ fn: function (q) { return 60 - 24 * q + 3 * q * q; }, color: 'red' }, { fn: function (q) { return 60 - 12 * q + q * q; }, color: 'green' }, { fn: function (q) { return q < 2.3 ? NaN : 60 - 12 * q + q * q + 256 / q; }, color: 'navy' }, { fn: function (q) { return q < 2.3 ? NaN : 256 / q; }, color: 'muted', dash: true }], dots: [{ at: [4, 12], color: 'red' }, { at: [6, 24], color: 'green' }, { at: [8, 60], color: 'navy' }], labels: [{ at: [10.8, 117], text: 'MC', color: 'red', pos: 'w' }, { at: [11.6, 61], text: 'AVC', color: 'green', pos: 'w' }, { at: [11.6, 104], text: 'ATC', color: 'navy', pos: 'w' }, { at: [11.6, 22], text: 'AFC', color: 'muted', pos: 'n' }] }, alt: 'Marginal cost falls to a minimum of 12 at Q = 4 then rises steeply, passing through the minimum of AVC (24 at Q = 6) and the minimum of ATC (60 at Q = 8). AFC falls throughout. The gap between ATC and AVC is AFC.' },

      { id: 'c-h', type: 'h', text: 'Why the curves have these shapes' },
      { id: 'c-1', type: 'p', lines: ['With one variable input, labour, at wage $w$',
        '>$VC = wL$, so $AVC = \\dfrac{wL}{Q} = \\dfrac{w}{AP_L}$',
        '>one more unit of output needs $1/MP_L$ more hours, so $MC = \\dfrac{w}{MP_L}$',
        'So cost curves are product curves turned upside down',
        '>rising $MP_L$ (specialisation) → falling $MC$; diminishing marginal returns → rising $MC$',
        '>$AVC$ is lowest where $AP_L$ is highest',
        'The <b>marginal–average rule</b> again: MC below an average pulls it down, above pushes it up, so MC cuts AVC and ATC at their minima',
        'The minimum of ATC is to the right of the minimum of AVC: beyond AVC’s minimum, falling AFC still outweighs the rise in AVC for a while'] },

      { id: 'd-h', type: 'h', text: 'Long-run costs' },
      { id: 'd-1', type: 'p', lines: ['In the long run the firm chooses its plant size (capital) too',
        'For every plant size there is a short-run ATC curve; the <b>long-run average cost</b> (LRAC) is the lowest cost of each output when plant size can be chosen',
        '>so LRAC is the lower <b>envelope</b> of all the SRAC curves: it touches each one once and lies below all of them elsewhere',
        '>at any output, the short run can do no better than the long run, because the long run has more choices',
        'Each SRAC touches LRAC at the output its plant is best for; away from that output, the fixed plant is the wrong size'] },
      { id: 'd-fig', type: 'fig', plot: { w: 460, h: 320, x: [0, 12], y: [0, 50], stepX: 2, stepY: 10, xLabel: 'Q', yLabel: '£ per unit', curves: [{ fn: lrac, color: 'navy' }, { fn: srac(2), color: 'green', dash: true }, { fn: srac(6), color: 'green', dash: true }, { fn: srac(10), color: 'green', dash: true }], dots: [{ at: [2, lrac(2)], color: 'green' }, { at: [6, 20], color: 'red', label: 'MES', pos: 's' }, { at: [10, lrac(10)], color: 'green' }], labels: [{ at: [11.8, lrac(11.8)], text: 'LRAC', color: 'navy', pos: 'w', dy: 14 }, { at: [3.2, 45], text: 'SRAC curves', color: 'green', pos: 'c' }] }, alt: 'A U-shaped long-run average cost curve with three short-run average cost curves, each touching it once from above, at Q = 2, 6 and 10. The lowest point of LRAC, at Q = 6, is the minimum efficient scale.' },
      { id: 'd-2', type: 'p', lines: ['Shape of LRAC follows returns to scale',
        '>falling: <b>economies of scale</b> (IRS)',
        '>flat: constant returns',
        '>rising: <b>diseconomies of scale</b> (DRS)',
        'The <b>minimum efficient scale</b> (MES): the smallest output at which LRAC reaches its minimum',
        '>if MES is large relative to market demand, only a few firms fit: car assembly plants are typically built for 200,000 to 500,000 cars a year (Nissan’s Sunderland plant has built over 500,000 in a year)',
        '>if MES is small, many firms can survive: hairdressers, cafés, plumbers'] },

      { id: 'e-h', type: 'h', text: 'Beyond scale: scope and learning' },
      { id: 'e-1', type: 'p', lines: ['<b>Economies of scope</b>: producing two goods together is cheaper than separately, $C(Q_1, Q_2) < C(Q_1, 0) + C(0, Q_2)$',
        '>shared inputs: an airline carries passengers and cargo in the same plane; Amazon’s warehouses and data centres serve retail and its cloud business',
        '<b>Learning curve</b>: unit cost falls with <b>cumulative</b> output, not current scale',
        '>solar panel module prices have fallen by roughly 20% with each doubling of cumulative production since the 1970s',
        '>aircraft makers price early planes below cost expecting costs to fall as they learn'] },

      { id: 'f-h', type: 'h', text: 'Sunk costs versus fixed costs' },
      { id: 'f-1', type: 'p', lines: ['Fixed costs do not vary with output; <b>sunk</b> costs cannot be recovered',
        '>a lease you can sublet is fixed but not sunk; a specialised machine with no resale value is sunk',
        'Short-run decisions ignore sunk costs entirely: this decides when a firm shuts down (next lesson)',
        'Large sunk costs deter entry: a new entrant must sink them, an incumbent already has'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$TC = FC + VC$; $AFC$, $AVC$, $ATC$, $MC = dTC/dQ$',
        '$MC = w/MP_L$, $AVC = w/AP_L$; MC cuts AVC and ATC at their minima',
        'LRAC is the envelope of SRAC curves; its shape reflects returns to scale; MES',
        'Scope economies, learning curves; sunk vs fixed'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Draw MC through the minimum points of AVC and ATC; ATC’s minimum is to the right of AVC’s',
        'Draw SRACs tangent to LRAC, not at their own minima (except at the MES)'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A firm has $TC = 50 + 4Q + Q^2$. Write down $FC$, $AVC$, $ATC$ and $MC$, and find the output that minimises ATC and the minimum ATC.', scheme: 'B1 FC = 50, AVC = 4 + Q. B1 ATC = 50/Q + 4 + Q, MC = 4 + 2Q. M1 dATC/dQ = −50/Q² + 1 = 0, Q = √50 ≈ 7.07. A1 ATC ≈ 4 + 2(7.07) ≈ 18.14 (= MC there).' },
      { id: 'q2', marks: 6, tex: 'With labour the only variable input, show that $MC = w/MP_L$ and $AVC = w/AP_L$. Use these to explain the U-shape of the short-run MC and AVC curves.', scheme: 'M1 VC = wL, so AVC = wL/Q = w/(Q/L). A1 AVC = w/AP_L. M1 MC = dVC/dQ = w dL/dQ. A1 dL/dQ = 1/MP_L, so MC = w/MP_L. B1 MP_L rises at first (specialisation) so MC falls; then diminishing returns make MP_L fall and MC rise. B1 AVC is lowest where AP_L is highest; shapes are mirror images.' },
      { id: 'q3', marks: 8, tex: 'A bakery has $TC = 256 + 60Q - 12Q^2 + Q^3$. Find the outputs at which MC, AVC and ATC are minimised, and the minimum value of each. Verify that MC equals AVC and ATC at their minima.', scheme: 'M1 MC = 60 − 24Q + 3Q²; dMC/dQ = 0 at Q = 4. A1 MC = 12. M1 AVC = 60 − 12Q + Q²; minimum at Q = 6. A1 AVC = 24; MC(6) = 24 ✓. M1 ATC = AVC + 256/Q; set dATC/dQ = 2Q − 12 − 256/Q² = 0. A1 Q = 8 (2·512 − 12·64 = 256 ✓). A1 ATC = 60. B1 MC(8) = 60 = ATC ✓.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the claim that larger firms always have lower average costs.', scheme: 'Up to 10, levels. Knowledge (up to 3): LRAC as envelope; economies and diseconomies of scale; MES. Analysis (up to 4): sources of economies (specialisation, indivisibilities, geometry, purchasing power, finance); diseconomies (coordination, management, motivation); flat LRAC over a wide range in many industries; MES differs by industry (cars, chips vs hairdressing); scope and learning give large firms other cost advantages; in the short run a large plant operating below capacity has high average cost (e.g. airlines in 2020). Evaluation (up to 3): evidence that LRAC is L-shaped in many industries rather than U-shaped; size can raise costs through X-inefficiency when competition is weak; a supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
