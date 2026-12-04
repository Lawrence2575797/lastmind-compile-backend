/* Lesson: Long-run costs: economies and diseconomies of scale (AQA A-level Economics 7136, 3.1.4.4, 3.1.4.5). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function cv(f, x0, x1, c, lab, pos, dash) { var p = []; for (var i = 0; i <= 40; i++) { var x = x0 + (x1 - x0) * i / 40; p.push([x, f(x)]); } var o = [{ t: 'poly', pts: p, open: true, color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: p[40], text: lab, color: c, pos: pos || 'e' }); return o; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var lrac = function (x) { return 2.6 + 0.16 * (x - 5.5) * (x - 5.5); };
  function srac(xi) { var s = 0.32 * (xi - 5.5); return function (x) { return lrac(xi) + s * (x - xi) + 0.55 * (x - xi) * (x - xi); }; }
  var lshape = function (x) { return 2.4 + 3.2 * Math.exp(-(x - 1.3) / 1.1); };

  var LESSON = {
    id: 'economies-of-scale',
    subject: 'economics',
    title: 'Long-run costs: economies and diseconomies of scale',
    spec: ['3.1.4.4', '3.1.4.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Long run: all factors are variable, so the firm can change its scale',
        'Returns to scale: increasing, constant or decreasing',
        'Average cost (unit cost) = total cost ÷ output'] },

      { id: 'b-h', type: 'h', text: 'The long-run average cost curve' },
      { id: 'b-1', type: 'p', lines: ['In the short run a firm is stuck with one size of plant, and has a short-run average cost curve (SRAC) for it',
        'In the long run it can choose any size of plant',
        '>for each output it chooses the plant with the lowest average cost',
        '>so the <b>long-run average cost curve (LRAC)</b> is made of the lowest points available on all the possible SRACs: it is the <b>envelope</b> of them',
        '>each SRAC touches the LRAC at one point and lies above it everywhere else'] },
      { id: 'b-fig', type: 'fig', geo: fig([axes('Average cost', 'Output'),
        cv(srac(3), 1.7, 4.4, M, 'SRAC1', 'n'), cv(srac(5.5), 4.2, 6.8, M, 'SRAC2', 'n'), cv(srac(8), 6.8, 9.3, M, 'SRAC3', 'n'),
        cv(lrac, 1.5, 9.5, B, 'LRAC', 'e'),
        { t: 'text', at: [2.6, 1.6], text: 'economies of scale', pos: 'c', small: true, color: G }, { t: 'text', at: [8.3, 1.6], text: 'diseconomies', pos: 'c', small: true, color: R },
        { t: 'seg', a: [5.5, 2.6], b: [5.5, 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [5.5, 1], text: 'MES', pos: 's', small: true }]), alt: 'A U-shaped long-run average cost curve enveloping three short-run average cost curves. Average cost falls with output (economies of scale), reaches its minimum at the minimum efficient scale, then rises (diseconomies of scale).' },
      { id: 'b-2', type: 'p', lines: ['The LRAC is U-shaped for a different reason from the SRAC',
        '>SRAC: diminishing returns (short run, one factor fixed)',
        '>LRAC: <b>economies of scale</b> (falling part) and <b>diseconomies of scale</b> (rising part)',
        '<b>Economies of scale</b>: the cost advantages a firm gains from growing larger: long-run average cost <b>falls</b> as output (scale) rises',
        '<b>Diseconomies of scale</b>: long-run average cost <b>rises</b> as scale rises'] },

      { id: 'c-h', type: 'h', text: 'Internal economies of scale' },
      { id: 'c-1', type: 'p', lines: ['<b>Internal</b> economies arise from the growth of the <b>firm itself</b>; there are several types',
        '><b>Technical</b>: big firms can use large, efficient, specialised machinery',
        '>><b>indivisibilities</b>: some equipment only comes in large units (a car-body press, a blast furnace); a small firm cannot use half a machine, so its cost per unit is high',
        '>>the <b>law of increased dimensions</b>: doubling the dimensions of a container ship roughly multiplies its capacity by 8 but its steel and crew by much less',
        '>>specialisation and the division of labour on a larger scale',
        '><b>Purchasing</b> (bulk-buying): large orders win discounts (Tesco negotiates lower prices from suppliers than a corner shop)',
        '><b>Managerial</b>: large firms employ specialist managers (finance, HR, marketing), each more productive than a generalist owner',
        '><b>Financial</b>: big firms borrow more cheaply (lower risk to lenders) and can issue shares and bonds',
        '><b>Marketing</b>: the cost of a national TV advert is spread over millions of units',
        '><b>Risk-bearing</b>: large firms diversify across products and countries, so a failure in one is absorbed',
        '><b>Research and development</b>: only large firms can afford big research budgets, spread over large output',
        '><b>Network economies</b> (beyond the spec): a platform is more valuable the more users it has (Uber, Facebook)'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: spreading a fixed cost', lines: ['Designing a new car model costs £1 billion',
        '>at 100 000 cars: £10 000 per car',
        '>at 1 million cars: £1000 per car',
        'This is why car makers merge and share platforms (e.g. Volkswagen uses one platform across VW, Audi, Škoda and SEAT)'] },

      { id: 'd-h', type: 'h', text: 'Internal diseconomies of scale' },
      { id: 'd-1', type: 'p', lines: ['As a firm grows very large, average costs can rise',
        '><b>Coordination</b>: many divisions, products and sites are harder to plan and control; decisions conflict or duplicate',
        '><b>Communication</b>: longer chains of command; messages are slow or distorted; more meetings and paperwork',
        '><b>Motivation</b>: workers feel like a small cog; less loyalty and effort; more absence and staff turnover',
        '><b>Control</b> and the <b>principal–agent problem</b>: owners cannot monitor managers and workers easily, so slack and waste grow',
        '><b>Bureaucracy</b>: more layers of management, each an overhead',
        'These are mainly <b>managerial</b> problems; good management, decentralisation and technology can delay them'] },

      { id: 'e-h', type: 'h', text: 'External economies and diseconomies of scale' },
      { id: 'e-1', type: 'p', lines: ['<b>External</b> economies arise from the growth of the <b>industry</b> (often in one area), not of the firm',
        '>they lower the average costs of <b>all</b> firms in the industry: the whole LRAC <b>shifts down</b>',
        'Examples',
        '>a pool of <b>skilled labour</b> (software engineers in Cambridge and Silicon Valley): less training needed',
        '>specialist <b>suppliers</b> locate nearby (component makers near car plants in the Midlands)',
        '>better <b>infrastructure</b> (roads, ports, broadband) built for the industry',
        '>shared <b>knowledge</b>: ideas spread between firms; universities train for the industry',
        '>specialist services: the City of London’s lawyers and accountants serving banks',
        '<b>External diseconomies</b>: when the industry grows too big in one place',
        '>congestion raises transport costs; competition for land and workers raises rents and wages',
        '>the whole LRAC <b>shifts up</b> (e.g. high costs of office space and wages in central London)'] },

      { id: 'f-h', type: 'h', text: 'Minimum efficient scale' },
      { id: 'f-1', type: 'p', lines: ['<b>Minimum efficient scale (MES)</b>: the lowest level of output at which long-run average cost is minimised',
        '>the point where economies of scale are exhausted',
        'Many real industries have an <b>L-shaped</b> LRAC',
        '>costs fall as output grows, then stay roughly constant over a wide range (constant returns to scale)',
        '>firms can be very large without diseconomies, perhaps because modern management and IT reduce coordination problems'] },
      { id: 'f-fig', type: 'fig', geo: fig([axes('Average cost', 'Output'), cv(lshape, 1.6, 9.4, B, 'LRAC', 'n'),
        { t: 'seg', a: [5.2, 2.5], b: [5.2, 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [5.2, 1], text: 'MES', pos: 's', small: true }, { t: 'dot', at: [5.2, lshape(5.2)], color: K }]), alt: 'An L-shaped long-run average cost curve: average cost falls steeply then flattens out. The minimum efficient scale is where it stops falling.' },
      { id: 'f-2', type: 'p', lines: ['MES and market structure',
        '>if MES is <b>large relative to the size of the market</b>, only a few firms can each produce at MES',
        '>>a new firm entering at a small scale would have much higher average costs than the incumbents: MES is a <b>barrier to entry</b>',
        '>>so the market tends towards oligopoly or monopoly (aircraft manufacturing: Airbus and Boeing; water supply)',
        '>>if MES is greater than the whole market’s demand, only one firm can produce efficiently: a <b>natural monopoly</b>',
        '>if MES is <b>small</b> relative to the market, many firms can survive (hairdressers, cafés, plumbers)'] },

      { id: 'g-h', type: 'h', text: 'Returns to scale and economies of scale' },
      { id: 'g-1', type: 'p', lines: ['Increasing returns to scale: output rises proportionately more than inputs, so if input prices are unchanged, cost per unit falls: <b>economies of scale</b>',
        'Constant returns: LRAC flat (the flat part of the L)',
        'Decreasing returns: LRAC rises: diseconomies of scale',
        'But economies of scale are wider: bulk-buying and cheaper finance lower costs without changing returns to scale (they change input <b>prices</b>)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Economies of scale</b>: falling long-run average costs as the scale of output increases',
        '<b>Diseconomies of scale</b>: rising long-run average costs as the scale of output increases',
        '<b>Internal economies of scale</b>: cost savings from the growth of the firm itself',
        '<b>External economies of scale</b>: cost savings to firms from the growth of the industry, often in one area',
        '<b>Minimum efficient scale</b>: the lowest output at which long-run average cost is at its minimum'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Internal economies → movement <b>along</b> the LRAC; external economies → a <b>shift</b> of the LRAC',
        'Name the type of economy and explain the <b>mechanism</b> by which it lowers cost per unit',
        'Evaluate mergers and growth with diseconomies, MES, and whether savings are passed on to consumers'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which one of the following is an external economy of scale?<br>A: a large supermarket negotiating discounts from suppliers<br>B: a car maker spreading research costs over more cars<br>C: firms in a region benefiting from a local pool of skilled workers<br>D: a large firm borrowing at a lower interest rate', scheme: 'C.' },
      { id: 'q2', marks: 2, tex: 'Explain what is meant by the minimum efficient scale of production.', scheme: 'B1 the lowest level of output. B1 at which long-run average cost is minimised / economies of scale are exhausted.' },
      { id: 'q3', marks: 2, tex: 'A firm produces 20 000 units at a total cost of £300 000. After expanding its plant it produces 50 000 units at a total cost of £600 000. Calculate the change in average cost and state whether it has experienced economies of scale.', scheme: 'B1 average cost falls from £15 to £12, a fall of £3 (20%). B1 economies of scale (long-run average cost falls as scale rises).' },
      { id: 'q4', marks: 4, tex: 'Explain two types of internal economy of scale a large supermarket chain might benefit from.', scheme: 'Two of, B1 + B1 each, applied: purchasing/bulk-buying (discounts from suppliers), marketing (national advertising spread over many stores), managerial (specialist buyers, logistics experts), financial (cheaper loans, share issues), technical (large distribution centres, automated warehouses, IT systems), risk-bearing (diversified product range).' },
      { id: 'q5', marks: 4, tex: 'Explain why a firm may experience diseconomies of scale as it grows very large.', scheme: 'Two of, developed: coordination problems (harder to plan/control many sites); communication problems (long chains of command, slow, distorted messages); motivation (workers feel unimportant, lower productivity, absenteeism); control/principal–agent (owners cannot monitor managers, slack); bureaucracy. B1 + B1 for each; must link to rising long-run average cost.' },
      { id: 'q6', marks: 9, tex: 'Using a diagram, explain the relationship between short-run and long-run average cost curves.', scheme: '9-mark levels. Indicative content: in the short run plant size fixed, SRAC U-shaped because of diminishing returns; in the long run firm chooses plant size, so LRAC is the envelope of SRACs, each SRAC tangent to LRAC and above it elsewhere; LRAC U-shaped because of economies then diseconomies of scale (or L-shaped); minimum efficient scale; moving between SRACs requires changing scale; diagram with several SRACs and LRAC correctly drawn. Level 3: accurate diagram used in a developed explanation distinguishing the causes of each shape.' },
      { id: 'q7', marks: 15, tex: 'Explain how the minimum efficient scale of production in an industry can influence the number of firms in that industry.', scheme: '15-mark levels. Indicative content: MES definition; compare MES with total market demand; if MES is small relative to the market, many firms can produce at lowest cost, competition, fragmented markets (hairdressers); if MES is large relative to market, only a few firms can reach it, oligopoly (aircraft, car manufacturing, supermarkets); new entrants at small scale face higher average costs, so cannot compete on price: a barrier to entry; natural monopoly where MES exceeds market demand (water, rail track, electricity grid); LRAC shape: L-shaped vs U-shaped; changes in technology can change MES (3D printing, cloud computing reduce MES), market growth (globalisation) allows more firms; diagrams. Level 5: developed reasoning linking MES to structure with examples.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that consumers will benefit when firms grow larger and exploit economies of scale.', scheme: '25-mark levels. Analysis for: lower long-run average costs; in competitive markets lower costs passed on as lower prices; greater output; R&D funded by large firms leads to new products (dynamic efficiency); external economies benefit whole industries; international competitiveness. Analysis against: firms may keep cost savings as supernormal profit rather than cutting prices, especially if growth brings market power (monopoly pricing, higher prices, less choice); large MES creates barriers to entry, less competition, X-inefficiency; diseconomies of scale beyond MES raise costs; less variety and standardised products; suppliers squeezed (supermarkets and farmers); growth by merger may aim at market power rather than efficiency; regulation and competition policy matter (CMA). Evaluation: depends on market structure and contestability, whether firms operate beyond MES, the type of economies (purchasing economies redistribute rather than create value), regulation; Williamson trade-off of cost savings vs higher prices may be credited; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
