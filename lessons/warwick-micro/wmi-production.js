/* Lesson: Production functions, marginal product and isoquants (Warwick EC109 Microeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var Q = function (o) { var b = { w: 280, h: 250, x: [0, 10], y: [0, 10], noTicks: true, xLabel: 'labour L', yLabel: 'capital K' }; for (var k in o) b[k] = o[k]; return b; };
  var L = function (l, k) { return [[l, 10], [l, k], [10, k]]; };
  var LESSON = {
    id: 'wmi-production',
    subject: 'warwick-micro',
    title: 'Production: marginal product and isoquants',
    spec: ['EC109'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Indifference curves and the MRS (consumer theory): this lesson reuses the same geometry for firms',
        'Partial derivatives; the product rule; maxima where the derivative is zero',
        'Why it is easier for firms: output is measurable, so unlike utility the numbers on a production function mean something (it is <b>cardinal</b>)'] },

      { id: 'b-h', type: 'h', text: 'The production function' },
      { id: 'b-1', type: 'p', lines: ['A firm turns <b>inputs</b> (factors of production) into output',
        '>labour $L$ (hours of work), capital $K$ (machines, buildings, software), land, materials, energy',
        'The <b>production function</b> $Q = f(L, K)$ gives the <b>most</b> output possible from each input combination with current technology',
        '>a firm producing less than $f(L, K)$ is technically inefficient: it could make more with what it already uses',
        'Inputs are <b>flows</b> per period: worker-hours per week, machine-hours per week',
        '<b>Short run</b>: at least one input (usually capital) is fixed',
        '>a coffee shop can add baristas this week, but not a second espresso machine or a bigger shop',
        '<b>Long run</b>: every input can change',
        '>how long that is depends on the industry: weeks for a café, a decade for a nuclear power station (Hinkley Point C, approved 2016, is expected to start generating around 2030 or later)'] },

      { id: 'c-h', type: 'h', text: 'Short run: total, average and marginal product' },
      { id: 'c-1', type: 'p', lines: ['Fix $K$; vary $L$',
        '<b>Total product</b> $TP_L = f(L, \\bar{K})$',
        '<b>Average product</b> $AP_L = Q/L$: output per worker (labour productivity)',
        '<b>Marginal product</b> $MP_L = \\partial Q/\\partial L$: extra output from one more unit of labour'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'A café with one machine', lines: ['$Q = 12L^2 - L^3$ (coffees per hour, $L$ = baristas, $0 \\le L \\le 8$)',
        '$MP_L = 24L - 3L^2$; it rises to a peak at $L = 4$ ($MP = 48$), then falls',
        '$AP_L = 12L - L^2$; it peaks at $L = 6$ ($AP = 36$)',
        '>at $L = 6$: $MP = 144 - 108 = 36 = AP$',
        '$TP$ peaks where $MP = 0$: $L = 8$, $Q = 256$; a ninth barista would get in the way'] },
      { id: 'c-fig', type: 'fig', plots: [
        { w: 320, h: 270, x: [0, 9], y: [0, 280], stepX: 2, stepY: 50, xLabel: 'L', yLabel: 'Q', curves: [{ fn: function (l) { return l > 8.6 ? NaN : 12 * l * l - l * l * l; }, color: 'navy' }], dots: [{ at: [4, 128], color: 'red', label: 'inflection', pos: 'nw' }, { at: [8, 256], color: 'navy', label: 'max TP', pos: 's' }], polylines: [{ pts: [[0, 0], [6, 216]], color: 'muted', dash: true }], labels: [{ at: [6, 216], text: 'steepest ray: max AP', color: 'muted', pos: 'w' }] },
        { w: 320, h: 270, x: [0, 9], y: [-20, 55], stepX: 2, stepY: 10, xLabel: 'L', yLabel: 'per worker', curves: [{ fn: function (l) { return 24 * l - 3 * l * l; }, color: 'red' }, { fn: function (l) { return 12 * l - l * l; }, color: 'navy' }], dots: [{ at: [6, 36], color: 'navy', label: 'MP = AP', pos: 'ne' }], labels: [{ at: [8.4, 2], text: 'MP', color: 'red', pos: 'w' }, { at: [8.7, 26], text: 'AP', color: 'navy', pos: 'n' }] }
      ], alt: 'Left: total product rises steeply then flattens, peaking at L = 8 with Q = 256; the ray from the origin is steepest at L = 6. Right: marginal product peaks at L = 4 and cuts average product at its maximum, L = 6, where both are 36; MP reaches zero at L = 8.' },
      { id: 'c-2', type: 'p', lines: ['<b>Law of diminishing marginal returns</b>: with other inputs fixed, adding more of one input eventually raises output by less and less',
        '>each barista shares the same machine and counter; the fifth has to wait for the grinder',
        '>it is about the <b>short run</b>: one input changes, others do not',
        'Early increasing returns (MP rising) come from <b>specialisation</b>: one takes orders, one makes drinks',
        '<b>MP and AP</b>: when $MP > AP$, average rises; when $MP < AP$, average falls; so $MP$ cuts $AP$ at its maximum',
        '>same logic as marks: a module mark above your current average pulls the average up',
        'Proof: $\\dfrac{d}{dL}\\left(\\dfrac{Q}{L}\\right) = \\dfrac{L\\,MP - Q}{L^2} = \\dfrac{MP - AP}{L}$, zero exactly when $MP = AP$'] },

      { id: 'd-h', type: 'h', text: 'Long run: isoquants' },
      { id: 'd-1', type: 'p', lines: ['An <b>isoquant</b>: all combinations of $L$ and $K$ that produce the same output',
        '>the producer’s version of an indifference curve, but each one carries a real number',
        'Properties with both inputs productive: slope down, further out means more output, cannot cross',
        '<b>Marginal rate of technical substitution</b> (MRTS): the size of the isoquant’s slope'] },
      { id: 'd-eq', type: 'eq', tex: 'MRTS = -\\frac{dK}{dL}\\bigg|_{Q \\text{ fixed}} = \\frac{MP_L}{MP_K}' },
      { id: 'd-2', type: 'p', lines: ['Same derivation as the MRS: along an isoquant $dQ = MP_L\\,dL + MP_K\\,dK = 0$',
        'Meaning: how many units of capital one more worker can replace while keeping output fixed',
        '<b>Diminishing MRTS</b>: as the firm uses more labour and less capital, each extra worker replaces less capital: isoquants are convex',
        '>a warehouse with few robots and many workers gets a lot from one more robot; with many robots and few workers, little'] },

      { id: 'e-h', type: 'h', text: 'Every isoquant shape' },
      { id: 'e-1', type: 'p', lines: ['<b>Cobb–Douglas</b> $Q = AL^{\\alpha}K^{\\beta}$: smooth, convex; $MRTS = \\dfrac{\\alpha}{\\beta}\\cdot\\dfrac{K}{L}$',
        '>the workhorse of applied economics; with $\\alpha + \\beta = 1$, labour gets share $\\alpha$ of income in a competitive market; UK labour share has stayed near 55 to 60% of GDP for decades, close to this prediction',
        '<b>Perfect substitutes</b> $Q = aL + bK$: straight isoquants, constant MRTS $a/b$',
        '>self-service tills vs cashiers, approximately; or gas vs oil in a dual-fuel boiler',
        '<b>Fixed proportions (Leontief)</b> $Q = \\min\\{aL, bK\\}$: L-shaped isoquants',
        '>one driver per bus; one surgeon per operating theatre; extra drivers without buses produce nothing, so $MP_L = 0$ beyond the corner',
        '<b>Input as a bad</b>: if too many workers crowd a site, $MP_L < 0$ and isoquants bend back (upward-sloping sections); a firm never chooses to operate there',
        '<b>CES</b> $Q = (aL^{\\rho} + bK^{\\rho})^{1/\\rho}$: includes the three above as special cases; the elasticity of substitution $\\sigma = 1/(1 - \\rho)$ measures how easily one input replaces the other'] },
      { id: 'e-fig', type: 'fig', plots: [
        Q({ curves: [{ fn: function (l) { return 4 / l; }, color: 'navy' }, { fn: function (l) { return 12 / l; }, color: 'navy' }, { fn: function (l) { return 25 / l; }, color: 'navy' }], labels: [{ at: [6, 9.4], text: 'Cobb–Douglas', pos: 'c' }] }),
        Q({ polylines: [{ pts: [[0, 3], [4.5, 0]], color: 'navy' }, { pts: [[0, 6], [9, 0]], color: 'navy' }, { pts: [[0, 9], [10, 2.33]], color: 'navy' }], labels: [{ at: [6, 9.4], text: 'substitutes', pos: 'c' }] }),
        Q({ polylines: [{ pts: L(2, 2), color: 'navy' }, { pts: L(4, 4), color: 'navy' }, { pts: L(6, 6), color: 'navy' }, { pts: [[0, 0], [9, 9]], color: 'muted', dash: true }], labels: [{ at: [4, 9.4], text: 'fixed proportions', pos: 'c' }] })
      ], alt: 'Three isoquant maps: smooth convex Cobb–Douglas curves; straight parallel lines for perfect substitutes; L shapes on a ray for fixed proportions.' },

      { id: 'f-h', type: 'h', text: 'Productivity in the real economy' },
      { id: 'f-1', type: 'p', lines: ['Labour productivity = output per hour worked = $AP_L$ for the whole economy',
        'It rises with more capital per worker (moving along the production function) and with better technology (shifting it up, $A$ rising)',
        'The UK "productivity puzzle": output per hour grew about 2% a year from 1970 to 2007, then under 0.5% a year since',
        '>candidate explanations: weak business investment (low $K/L$), slower spread of new technology from leading firms to the rest, the shift into low-productivity sectors, measurement problems with digital services',
        'Growth accounting (macro module) splits growth into capital deepening and total factor productivity, using exactly these production functions'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$Q = f(L, K)$: maximum output; short run has a fixed input',
        '$MP_L = \\partial Q/\\partial L$; $AP_L = Q/L$; diminishing marginal returns in the short run; MP cuts AP at its maximum',
        'Isoquants: equal-output curves; $MRTS = MP_L/MP_K$, diminishing when isoquants are convex',
        'Cobb–Douglas smooth; substitutes straight; fixed proportions L-shaped; CES nests them all'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Draw TP above MP and AP with the same horizontal axis; mark max MP, max AP (where MP = AP) and max TP (MP = 0)',
        'Keep "diminishing marginal returns" (short run) separate from "returns to scale" (long run, next lesson)'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A firm’s short-run production function is $Q = 12L^2 - L^3$. Find $MP_L$ and $AP_L$, the labour input at which each is maximised, and verify that $MP_L = AP_L$ where $AP_L$ is at its maximum.', scheme: 'B1 MP = 24L − 3L², AP = 12L − L². B1 MP max: 24 − 6L = 0, L = 4. B1 AP max: 12 − 2L = 0, L = 6. B1 at L = 6, MP = 144 − 108 = 36 and AP = 72 − 36 = 36.' },
      { id: 'q2', marks: 6, tex: 'For $Q = L^{1/2}K^{1/2}$, find $MP_L$, $MP_K$ and the MRTS. Write the isoquant for $Q = 10$ and evaluate the MRTS at $L = 5$. Interpret the number, and explain why the MRTS falls as $L$ rises along the isoquant.', scheme: 'B1 MP_L = ½L^(−½)K^(½), MP_K = ½L^(½)K^(−½). B1 MRTS = K/L. B1 isoquant LK = 100, K = 100/L. A1 at L = 5, K = 20, MRTS = 4. B1 one more worker can replace 4 units of capital keeping output at 10. B1 as L rises and K falls, K/L falls: labour is less productive relative to capital when there is little capital per worker.' },
      { id: 'q3', marks: 8, tex: 'A courier firm needs one van ($K$) for every two drivers ($L$): $Q = \\min\\{L/2, K\\}$ delivery rounds per day. (a) Sketch three isoquants. (b) With 5 vans and 14 drivers, find output and the marginal products of a driver and of a van. (c) What is the cheapest way to produce 7 rounds, and what does this imply about the firm’s response to a rise in drivers’ wages?', scheme: 'B1 (a) L-shapes with corners on L = 2K. M1 (b) Q = min{7, 5} = 5. A1 MP_L = 0 (vans bind), A1 MP_K = 1 (one more van gives a sixth round, drivers available: 14/2 = 7). M1 (c) at the corner L = 14, K = 7. A1 no other combination is cheaper; any extra input is wasted. B1 a wage rise does not change the input mix (no substitution possible); it only raises costs, so any fall in labour demand comes from lower output. B1 contrast with Cobb–Douglas, where the firm would switch towards capital.' },
      { id: 'q4', marks: 10, tex: 'Using the production function, evaluate explanations for slow UK productivity growth since 2008.', scheme: 'Up to 10, levels. Knowledge (up to 3): labour productivity as output per hour = AP_L; Q = A f(L, K); capital deepening raises AP_L; technology shifts A. Analysis (up to 4): weak investment after 2008 and Brexit uncertainty lowered K/L; low interest rates may have kept low-productivity firms alive; slow diffusion from frontier firms; growth of low-productivity service jobs (composition); flexible labour market made labour cheap relative to capital, so firms substituted towards labour (MRTS reasoning); mismeasurement of digital output. Evaluation (up to 3): relative importance (evidence suggests weak TFP growth accounts for most of the gap); common to many advanced economies, not just the UK; policies (investment allowances, full expensing from 2023, skills) follow from which channel dominates; a supported judgement.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
