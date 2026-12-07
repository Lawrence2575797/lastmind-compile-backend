/* Lesson: Returns to scale and technical change (Warwick EC109 Microeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var iso = function (a, q) { return function (l) { return Math.pow(q, 1 / a) / l; }; };
  var P = function (a, title) {
    var r = function (q) { return Math.pow(q, 1 / (2 * a)); };
    return { w: 280, h: 250, x: [0, 6], y: [0, 6], noTicks: true, xLabel: 'L', yLabel: 'K', curves: [{ fn: iso(a, 1), color: 'navy' }, { fn: iso(a, 2), color: 'navy' }, { fn: iso(a, 3), color: 'navy' }], polylines: [{ pts: [[0, 0], [5.6, 5.6]], color: 'muted', dash: true }], dots: [{ at: [r(1), r(1)], color: 'red', label: 'Q=1', pos: 'e' }, { at: [r(2), r(2)], color: 'red', label: 'Q=2', pos: 'e' }, { at: [r(3), r(3)], color: 'red', label: 'Q=3', pos: 'e' }], labels: [{ at: [3, 5.7], text: title, pos: 'c' }] };
  };
  var LESSON = {
    id: 'wmi-returns',
    subject: 'warwick-micro',
    title: 'Returns to scale and technical change',
    spec: ['EC109'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Production functions, marginal products and isoquants (last lesson)',
        'Index laws: $(tL)^{a} = t^aL^a$, so $(tL)^a(tK)^b = t^{a+b}L^aK^b$'] },

      { id: 'b-h', type: 'h', text: 'Scaling everything up' },
      { id: 'b-1', type: 'p', lines: ['Returns to scale ask: if <b>every</b> input is multiplied by $t > 1$, what happens to output?',
        '<b>Constant returns (CRS)</b>: $f(tL, tK) = t\\,f(L, K)$; double inputs, double output',
        '>the "replication argument": a firm can always build an identical second plant next door, so CRS seems the natural benchmark',
        '<b>Increasing returns (IRS)</b>: $f(tL, tK) > t\\,f(L, K)$; double inputs, more than double output',
        '<b>Decreasing returns (DRS)</b>: $f(tL, tK) < t\\,f(L, K)$',
        'This is a <b>long-run</b> idea: all inputs move together. Diminishing marginal returns (last lesson) is <b>short-run</b>: one input moves alone'] },

      { id: 'c-h', type: 'h', text: 'Homogeneous functions' },
      { id: 'c-1', type: 'p', lines: ['$f$ is <b>homogeneous of degree $k$</b> if $f(tL, tK) = t^k f(L, K)$ for all $t > 0$',
        '>$k = 1$: CRS; $k > 1$: IRS; $k < 1$: DRS',
        'Cobb–Douglas $Q = AL^{\\alpha}K^{\\beta}$: $A(tL)^{\\alpha}(tK)^{\\beta} = t^{\\alpha + \\beta}Q$, degree $\\alpha + \\beta$',
        '>$Q = L^{0.6}K^{0.6}$: doubling gives $2^{1.2} \\approx 2.30$ times the output: IRS',
        '>$Q = L^{0.3}K^{0.5}$: $2^{0.8} \\approx 1.74$ times: DRS',
        'Perfect substitutes $aL + bK$ and fixed proportions $\\min\\{aL, bK\\}$: both CRS',
        'Not every function is homogeneous',
        '>$Q = L^{1/2}K^{1/2} + L$ is: scaling gives $tL^{1/2}K^{1/2} + tL = tQ$ (CRS)',
        '>$Q = LK + L$ is not: scaling gives $t^2LK + tL$, which is not $t^kQ$ for any single $k$; its returns to scale change with the size of the firm'] },

      { id: 'd-h', type: 'h', text: 'Seeing returns to scale on isoquants' },
      { id: 'd-1', type: 'p', lines: ['Draw isoquants for $Q = 1, 2, 3$ and walk out along a ray (fixed input mix)',
        '>CRS: evenly spaced; IRS: closer together further out; DRS: further apart'] },
      { id: 'd-fig', type: 'fig', plots: [P(0.5, 'constant'), P(0.75, 'increasing'), P(0.35, 'decreasing')], alt: 'Three isoquant maps for Q = 1, 2, 3 with a 45 degree ray. With constant returns the points on the ray are evenly spaced; with increasing returns they get closer together; with decreasing returns they spread apart.' },
      { id: 'd-2', type: 'p', lines: ['A function can be CRS and still have diminishing marginal products',
        '>$Q = L^{1/2}K^{1/2}$: $MP_L = \\tfrac{1}{2}(K/L)^{1/2}$ falls as $L$ rises with $K$ fixed, yet doubling both doubles output',
        '>the two ideas answer different questions'] },

      { id: 'e-h', type: 'h', text: 'Where increasing returns come from' },
      { id: 'e-1', type: 'p', lines: ['<b>Specialisation and division of labour</b>: Adam Smith’s pin factory (1776), where 10 workers each doing one step made about 48,000 pins a day, against perhaps 20 each working alone',
        '<b>Indivisibilities</b>: some inputs only come in large units (a blast furnace, a railway line, a chip fabrication plant costing over 20 billion dollars); a bigger output spreads them',
        '<b>Geometry</b>: a tank’s volume grows with the cube of its size, its surface (material) with the square',
        '>the engineers’ "0.6 rule": the cost of process plant rises with roughly capacity$^{0.6}$',
        '>container ships: the largest now carry around 24,000 containers, and cost per container falls sharply with size',
        '<b>Learning and data</b>: bigger operations learn faster; a search engine with more users gets more data to improve results'] },
      { id: 'e-2', type: 'p', lines: ['Where decreasing returns come from',
        '>managerial limits: coordination and communication get harder as a firm grows ("diseconomies of scale")',
        '>a hidden fixed input: if entrepreneurial skill or a particular site cannot be doubled, measured returns to the other inputs look decreasing',
        'Real firms often show IRS at small sizes, CRS over a wide middle range, and DRS only at very large sizes',
        '>the output where IRS run out is the <b>minimum efficient scale</b>; it determines how many firms an industry can support (cost-curves lesson)'] },

      { id: 'f-h', type: 'h', text: 'Euler’s theorem: who gets the output?' },
      { id: 'f-1', type: 'p', lines: ['For $f$ homogeneous of degree $k$'] },
      { id: 'f-eq', type: 'eq', tex: 'L\\,MP_L + K\\,MP_K = k\\,Q' },
      { id: 'f-2', type: 'p', lines: ['Proof: differentiate $f(tL, tK) = t^kf(L, K)$ with respect to $t$, then set $t = 1$',
        'With CRS ($k = 1$), paying each input its marginal product uses up output exactly',
        '>for Cobb–Douglas with $\\alpha + \\beta = 1$: labour receives $L\\,MP_L = \\alpha Q$, a constant share $\\alpha$ of output',
        '>this is why Cobb–Douglas fits the long-run stability of labour’s share of income reasonably well (about 55 to 60% of UK GDP)',
        'With IRS ($k > 1$), paying marginal products would cost <b>more</b> than total output: a competitive firm would make losses',
        '>so IRS industries tend not to be perfectly competitive: one reason natural monopolies (water pipes, rail track, the electricity grid) are regulated'] },

      { id: 'g-h', type: 'h', text: 'Technical change' },
      { id: 'g-1', type: 'p', lines: ['Technical progress shifts the production function: more output from the same inputs; isoquants move <b>inwards</b>',
        '<b>Hicks-neutral</b>: $Q = A(t)f(L, K)$; the MRTS is unchanged',
        '<b>Labour-augmenting</b>: $Q = f(A(t)L, K)$; each worker does the work of more workers (as with spreadsheets replacing ledger clerks)',
        '<b>Capital-augmenting</b>: $Q = f(L, A(t)K)$',
        '<b>Biased</b> technical change shifts the MRTS: automation of routine tasks has raised the productivity of capital relative to mid-skill labour, one explanation for the hollowing out of middle-skill jobs since the 1980s',
        'Example: Cobb–Douglas $Q = AL^{0.7}K^{0.3}$; if $A$ rises 2% a year, output rises 2% a year with no change in inputs. Measured as a residual, this is <b>total factor productivity</b>'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Returns to scale: scale <b>all</b> inputs by $t$; CRS, IRS, DRS; long run',
        'Homogeneous of degree $k$: $f(tL, tK) = t^kf$; Cobb–Douglas degree $\\alpha + \\beta$',
        'IRS from specialisation, indivisibilities, geometry, learning; DRS from coordination limits and hidden fixed inputs',
        'Euler: $L\\,MP_L + K\\,MP_K = kQ$; with CRS, factor payments exhaust output',
        'Technical change: neutral, labour- or capital-augmenting, or biased'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Test returns to scale by substituting $tL$ and $tK$ and factoring out $t$',
        'Never confuse returns to scale with diminishing marginal returns'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'State the returns to scale of: (a) $Q = 3L + 2K$; (b) $Q = L^{0.4}K^{0.4}$; (c) $Q = LK$; (d) $Q = \\min\\{2L, K\\}$.', scheme: 'B1 (a) CRS. B1 (b) degree 0.8: DRS. B1 (c) degree 2: IRS. B1 (d) CRS.' },
      { id: 'q2', marks: 6, tex: 'Show that $Q = L^{1/2}K^{1/2}$ has constant returns to scale but diminishing marginal product of labour. Explain why these are not contradictory.', scheme: 'M1 (tL)^½(tK)^½ = tL^½K^½. A1 CRS. M1 MP_L = ½L^(−½)K^½. M1 ∂MP_L/∂L = −¼L^(−3/2)K^½ < 0. A1 diminishing MP. B1 returns to scale vary all inputs together (long run); diminishing MP varies labour alone with K fixed, so each worker has less capital to work with.' },
      { id: 'q3', marks: 8, tex: 'A firm has $Q = L^{0.6}K^{0.4}$ and pays each input its marginal product (output price 1). (a) Use Euler’s theorem to show total payments equal output. (b) If $Q = 100$ with $L = 20$, find the wage. (c) Now suppose $Q = L^{0.7}K^{0.5}$. What happens if each input is paid its marginal product, and what does this suggest about market structure?', scheme: 'M1 (a) L·MP_L = 0.6Q, K·MP_K = 0.4Q. A1 sum = Q. M1 (b) w = MP_L = 0.6Q/L. A1 w = 0.6 × 100/20 = 3. M1 (c) degree 1.2: L·MP_L + K·MP_K = 1.2Q. A1 payments exceed output by 20%: the firm makes a loss. B1 with IRS, marginal-cost pricing is unprofitable. B1 so such industries tend to have few large firms or natural monopoly, needing regulation or subsidy.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the importance of returns to scale in explaining why some industries are dominated by a few very large firms.', scheme: 'Up to 10, levels. Knowledge (up to 3): IRS, CRS, DRS; minimum efficient scale relative to market size; sources of IRS. Analysis (up to 4): where MES is large relative to demand (aircraft manufacture: Airbus and Boeing; chip fabrication: TSMC; container shipping alliances; search engines with data network effects), only a few firms can produce at low cost; DRS from management limits can cap size; other explanations: network effects on the demand side, sunk costs as entry barriers, mergers, regulation, brand advertising; evidence that many concentrated industries (e.g. some retail) have small MES, so returns to scale cannot be the whole story. Evaluation (up to 3): returns to scale are a key factor in capital-intensive and digital industries but less so elsewhere; distinguishing technology from strategic behaviour matters for competition policy; a supported judgement.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
