/* Lesson: Diminishing returns and returns to scale (AQA A-level Economics 7136, 3.1.4.3). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // the table below, plotted: workers 1..8 on x (x = 1 + L), output per worker on y (y = 1 + v / 5)
  var MP = [10, 20, 30, 20, 15, 10, 5, 0], AP = [10, 15, 20, 20, 19, 17.5, 15.7, 13.75];
  function series(v, c, lab, li, pos) { var pts = v.map(function (y, i) { return [2 + i, 1 + y / 5]; }); return [{ t: 'poly', pts: pts, open: true, color: c, w: 2.4 }].concat(pts.map(function (p) { return { t: 'dot', at: p, color: c, r: 3 }; }), [{ t: 'text', at: pts[li], text: lab, color: c, pos: pos }]); }
  function ticks() { var o = []; for (var i = 1; i <= 8; i++) o.push({ t: 'text', at: [1 + i, 1], text: String(i), pos: 's', small: true }); [10, 20, 30].forEach(function (v) { o.push({ t: 'text', at: [1, 1 + v / 5], text: String(v), pos: 'w', small: true }); }); return o; }

  var LESSON = {
    id: 'diminishing-returns',
    subject: 'economics',
    title: 'Diminishing returns and returns to scale',
    spec: ['3.1.4.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Productivity = output per unit of input',
        '“Marginal” = the extra from one more unit; “average” = the total divided by the number of units'] },

      { id: 'b-h', type: 'h', text: 'The short run and the long run' },
      { id: 'b-1', type: 'p', lines: ['The <b>short run</b>: the period in which at least one factor of production is <b>fixed</b>',
        '>usually capital: the size of the factory, the number of machines',
        '>the firm can change output only by changing its <b>variable</b> factors (labour, raw materials, energy)',
        'The <b>long run</b>: the period in which <b>all</b> factors are variable',
        '>the firm can build a new factory, buy more machines: change its <b>scale</b> of production',
        'These are not fixed lengths of time',
        '>a café can add tables within weeks; a power station or a car plant takes years',
        '(Beyond the spec: the <b>very long run</b> is when technology itself changes)'] },

      { id: 'c-h', type: 'h', text: 'Total, marginal and average returns' },
      { id: 'c-1', type: 'p', lines: ['<b>Total product (TP)</b> (total returns): total output from a given number of workers',
        '<b>Marginal product (MP)</b> (marginal returns): the extra output from employing one more worker',
        '>$MP = \\Delta TP \\div \\Delta L$',
        '<b>Average product (AP)</b> (average returns): output per worker',
        '>$AP = TP \\div L$'] },
      { id: 'c-tab', type: 'box', kind: 'example', title: 'Worked example: a workshop with 2 machines (fixed capital)', lines: ['Workers → TP: 1 → 10, 2 → 30, 3 → 60, 4 → 80, 5 → 95, 6 → 105, 7 → 110, 8 → 110',
        'MP: 1st worker 10, 2nd $30 - 10 = 20$, 3rd $60 - 30 = 30$, 4th 20, 5th 15, 6th 10, 7th 5, 8th 0',
        'AP: $10, 15, 20, 20, 19, 17.5, 15.7, 13.75$ (e.g. with 6 workers, $105 \\div 6 = 17.5$)',
        'Increasing marginal returns for the first 3 workers; diminishing marginal returns from the 4th'] },
      { id: 'c-fig', type: 'fig', geo: fig([axes('Output per worker', 'Workers'), ticks(), series(MP, R, 'MP', 2, 'e'), series(AP, B, 'AP', 7, 'e')]), alt: 'Marginal product rises to 30 with the third worker and then falls to zero by the eighth. Average product rises to 20 and then falls. MP is above AP while AP rises, and below it while AP falls.' },

      { id: 'd-h', type: 'h', text: 'The law of diminishing returns' },
      { id: 'd-1', type: 'p', lines: ['The <b>law of diminishing (marginal) returns</b>: in the short run, as more units of a variable factor are added to a fixed factor, eventually the marginal product of the variable factor falls',
        'Why marginal returns <b>rise</b> at first',
        '>with very few workers, the machines are under-used',
        '>adding workers allows them to <b>specialise</b> and work as a team: each extra worker adds more than the last',
        'Why they eventually <b>fall</b>',
        '>the fixed factor does not grow: more and more workers share the same 2 machines and the same floor space',
        '>each new worker has less capital to work with: they queue for machines, get in each other’s way',
        '>so each extra worker adds less output than the one before',
        '>eventually MP can reach zero or turn negative (overcrowding)',
        'Diminishing returns is a <b>short-run</b> idea: it only happens because something is fixed'] },
      { id: 'd-2', type: 'p', lines: ['The marginal–average rule (a pattern used throughout the course)',
        '>when MP is <b>above</b> AP, AP <b>rises</b> (a new worker producing more than the average pulls the average up)',
        '>when MP is <b>below</b> AP, AP <b>falls</b>',
        '>so MP cuts AP at the <b>maximum</b> of AP',
        '>>like a class average: a new student scoring above the average raises it',
        'Why this matters: diminishing returns explains why short-run <b>marginal cost rises</b>',
        '>if each worker adds less output but costs the same wage, the cost of each extra unit of output rises',
        '>so the MC curve slopes up, and so does the supply curve'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example: from returns to costs', lines: ['Each worker costs £200 a day. The 3rd worker adds 30 units; the 6th adds 10',
        '>marginal cost of output from the 3rd worker $= 200 \\div 30 = £6.67$ per unit',
        '>from the 6th worker $= 200 \\div 10 = £20$ per unit',
        '>diminishing returns → rising marginal cost'] },

      { id: 'e-h', type: 'h', text: 'Returns to scale (the long run)' },
      { id: 'e-1', type: 'p', lines: ['In the long run a firm changes <b>all</b> its inputs together: its scale',
        '<b>Returns to scale</b>: how output changes when all inputs change by the same proportion',
        '><b>Increasing returns to scale</b>: output rises by a <b>bigger</b> proportion than inputs',
        '>>double all inputs → output more than doubles',
        '>>e.g. a bigger plant allows more specialisation, bigger more efficient machines, and some geometric effects (doubling the dimensions of a tank more than doubles its volume)',
        '><b>Constant returns to scale</b>: output rises by the <b>same</b> proportion',
        '><b>Decreasing returns to scale</b>: output rises by a <b>smaller</b> proportion',
        '>>e.g. a huge firm becomes hard to manage and coordinate'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A firm uses 10 workers and 4 machines to make 1000 units',
        'It doubles to 20 workers and 8 machines',
        '>output 2400: inputs ×2, output ×2.4 → increasing returns to scale',
        '>output 2000: constant returns',
        '>output 1700: decreasing returns'] },
      { id: 'e-2', type: 'p', lines: ['Do not confuse the two ideas',
        '>diminishing returns: <b>short run</b>, <b>one</b> factor varied, others fixed',
        '>returns to scale: <b>long run</b>, <b>all</b> factors varied',
        'Returns to scale is closely linked to economies and diseconomies of scale',
        '>increasing returns to scale → lower long-run average cost (economies of scale), as long as input prices do not rise'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Short run</b>: the period in which at least one factor of production is fixed',
        '<b>Long run</b>: the period in which all factors of production are variable',
        '<b>Marginal product (returns)</b>: the change in total output from employing one more unit of a variable factor',
        '<b>Law of diminishing returns</b>: as more of a variable factor is added to a fixed factor, the marginal product of the variable factor eventually falls',
        '<b>Returns to scale</b>: the proportional change in output when all inputs are changed by the same proportion'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Always state the condition: “in the short run, with capital fixed”',
        'Diminishing returns means MP is <b>falling</b>, not that total output is falling',
        'Use it to explain the shape of the MC and short-run AC curves'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A firm doubles all of its inputs and its output rises by 70%. The firm is experiencing<br>A: diminishing marginal returns<br>B: increasing returns to scale<br>C: constant returns to scale<br>D: decreasing returns to scale', scheme: 'D.' },
      { id: 'q2', marks: 2, tex: 'With 5 workers a café serves 150 customers an hour; with 6 workers, 168. Calculate the marginal product of the 6th worker and the average product of 6 workers.', scheme: 'B1 MP = 18. B1 AP = 168 ÷ 6 = 28.' },
      { id: 'q3', marks: 2, tex: 'Explain the difference between the short run and the long run in economics.', scheme: 'B1 short run: at least one factor of production is fixed (e.g. capital). B1 long run: all factors are variable / the firm can change its scale.' },
      { id: 'q4', marks: 4, tex: 'Total output for 1 to 5 workers is 8, 20, 30, 36 and 40 units. Calculate the marginal product of each worker, and state the number of workers at which diminishing returns begin.', scheme: 'M1 MP = 8, 12, 10, 6, 4. A1 all correct. B1 diminishing returns begin with the 3rd worker. B1 because MP falls from 12 to 10 (MP starts to fall).' },
      { id: 'q5', marks: 4, tex: 'Explain why the law of diminishing returns applies only in the short run.', scheme: 'B1 diminishing returns happen when a variable factor is added to a fixed factor. B1 each extra worker has less of the fixed factor to work with, so adds less output. B1 in the long run all factors are variable. B1 so the firm can expand capital alongside labour; the cause disappears (long run analysed by returns to scale instead).' },
      { id: 'q6', marks: 9, tex: 'Explain the law of diminishing returns and how it determines the shape of a firm’s short-run marginal cost curve.', scheme: '9-mark levels. Indicative content: short run, fixed capital; increasing marginal returns at first from specialisation and better use of fixed capital; then diminishing returns as each worker has less capital; MP falls; with a constant wage, the cost of each extra unit of output = wage ÷ MP; so as MP rises MC falls, and as MP falls MC rises; MC is the mirror image of MP; U-shaped MC; worked figures; link to upward-sloping supply. Level 3: developed reasoning linking MP to MC with figures or diagram.' },
      { id: 'q7', marks: 15, tex: 'Explain the difference between diminishing returns and decreasing returns to scale, and why a firm might experience each.', scheme: '15-mark levels. Indicative content: diminishing returns: short run, one variable factor added to fixed factors, MP eventually falls; caused by crowding, less capital per worker; decreasing returns to scale: long run, all factors increased in proportion, output rises less than proportionately; caused by coordination and communication problems, managerial diseconomies, motivation problems in large organisations, shortages of specialised inputs; increasing and constant returns to scale contrasted; links to MC and LRAC; examples and numbers. Level 5: clear, developed distinction with reasons for each.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that a firm facing diminishing returns should always expand its capital rather than employ more workers.', scheme: '25-mark levels. Analysis for: diminishing returns arise from fixed capital; adding capital raises the productivity of each worker, so raises MP and lowers MC; increasing returns to scale may bring economies of scale; automation reduces labour costs over time; long-run growth of the firm. Analysis against: capital investment is costly, lumpy and takes time (long run); finance may be expensive (interest rates) or unavailable; uncertain future demand: if demand is temporary, hiring labour (or overtime, temporary staff) is cheaper and reversible; diseconomies or decreasing returns to scale at large scale; spare capacity elsewhere; minimum efficient scale; labour may be cheap relative to capital; risk of over-capacity; substitution between labour and capital depends on relative factor prices and technology. Evaluation: depends on time horizon, expected demand, costs of capital vs labour, access to finance, returns to scale; “always” too strong; a supported conclusion is needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
