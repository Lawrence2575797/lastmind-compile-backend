/* Lesson: Production possibility diagrams (AQA A-level Economics 7136, 3.1.1.5). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(a, b, c, lab, pos, dash) { var o = [{ t: 'seg', a: a, b: b, color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: b, text: lab, color: c, pos: pos || 'e' }); return o; }
  function guide(x, y, lx, ly) { var o = [{ t: 'seg', a: [1, y], b: [x, y], color: M, w: 1.2, dash: true }, { t: 'seg', a: [x, y], b: [x, 1], color: M, w: 1.2, dash: true }]; if (ly) o.push({ t: 'text', at: [1, y], text: ly, pos: 'w', small: true }); if (lx) o.push({ t: 'text', at: [x, 1], text: lx, pos: 's', small: true }); return o; }
  function cv(f, x0, x1, c, lab, pos, dash) { var p = []; for (var i = 0; i <= 40; i++) { var x = x0 + (x1 - x0) * i / 40; p.push([x, f(x)]); } var o = [{ t: 'poly', pts: p, open: true, color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: p[40], text: lab, color: c, pos: pos || 'e' }); return o; }
  function dot(x, y, lab, pos, c) { return { t: 'dot', at: [x, y], color: c || K, label: lab, pos: pos || 'ne' }; }
  function arrow(a, b, c) { return { t: 'seg', a: a, b: b, arrow: true, color: c || K, w: 1.8 }; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var ppf = function (r) { return function (x) { var u = (x - 1) / (r * 7); return u >= 1 ? 1 : 1 + r * 6 * Math.sqrt(1 - u * u); }; };

  var LESSON = {
    id: 'production-possibilities',
    subject: 'economics',
    title: 'Production possibility diagrams',
    spec: ['3.1.1.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Scarcity: limited resources, unlimited wants, so choices must be made',
        'Opportunity cost: the next best alternative forgone',
        'The factors of production: land, labour, capital, enterprise'] },

      { id: 'b-h', type: 'h', text: 'Building the curve' },
      { id: 'b-1', type: 'p', lines: ['Imagine an economy that makes only two goods: food and machines',
        '>this simplification lets the choice be drawn on a two-axis diagram',
        'It has fixed resources and fixed technology',
        'The <b>production possibility frontier (PPF)</b> shows the <b>maximum</b> combinations of the two goods the economy can produce when it uses <b>all</b> its resources <b>fully and efficiently</b>',
        '>also called the production possibility curve (PPC) or boundary'] },
      { id: 'b-tab', type: 'box', kind: 'example', title: 'From a table to the curve', lines: ['Possible maximum combinations (thousands of units):',
        '>A: 0 machines, 100 food',
        '>B: 10 machines, 90 food',
        '>C: 20 machines, 70 food',
        '>D: 30 machines, 40 food',
        '>E: 40 machines, 0 food',
        'Moving A → B: 10 machines cost 10 food: <b>1 food per machine</b>',
        'B → C: 10 machines cost 20 food: <b>2 food per machine</b>',
        'C → D: 30 food: <b>3</b> per machine; D → E: 40 food: <b>4</b> per machine',
        '>each extra machine costs <b>more</b> food than the last: rising opportunity cost'] },
      { id: 'b-fig', type: 'fig', geo: fig([axes('Food', 'Machines'),
        cv(ppf(1), 1, 8, G), { t: 'text', at: [7.3, 3.6], text: 'PPF', color: G, pos: 'e' },
        dot(4.6, 6.15, 'A', 'ne'), dot(3.5, 3.4, 'B', 'ne'), dot(7, 6, 'C', 'ne'),
        { t: 'text', at: [3.5, 3.4], text: 'unemployed resources', pos: 'se', small: true, color: M },
        { t: 'text', at: [7, 6], text: 'unattainable now', pos: 'se', small: true, color: M },
      ]), alt: 'A production possibility frontier bowed out from the origin, with point A on the curve, B inside it and C outside it.' },
      { id: 'b-2', type: 'p', lines: ['A point <b>on</b> the PPF (A): all resources fully employed and used efficiently',
        '>to make more of one good, the economy <b>must</b> make less of the other: a <b>trade-off</b>',
        'A point <b>inside</b> the PPF (B): resources are unemployed or used inefficiently',
        '>e.g. in a recession: idle factories and unemployed workers',
        '>>the economy could make more of <b>both</b> goods by moving to the frontier: no opportunity cost to that move',
        'A point <b>outside</b> the PPF (C): unattainable with current resources and technology',
        '>it can be reached only if the frontier shifts out (growth), or by trade with other countries'] },

      { id: 'c-h', type: 'h', text: 'Why the curve is bowed out: increasing opportunity cost' },
      { id: 'c-1', type: 'p', lines: ['Resources are <b>not equally good</b> at producing both goods',
        '>some land is fertile farmland; some workers are skilled engineers',
        'Starting at all food, the first machines are made with the resources <b>best at machines and worst at food</b>',
        '>e.g. engineers who were poor farmers: little food is lost',
        'As more machines are made, resources that are <b>better at food</b> must be switched',
        '>e.g. the best farmers and the best farmland: much food is lost for each extra machine',
        'So the opportunity cost of each extra machine <b>rises</b>, and the curve gets steeper: it is <b>concave</b> to the origin',
        'The slope of the PPF at a point = the opportunity cost of one more unit of the good on the horizontal axis',
        '>if resources were equally good at both, the opportunity cost would be constant and the PPF a <b>straight line</b>'] },

      { id: 'd-h', type: 'h', text: 'Shifts: economic growth and decline' },
      { id: 'd-fig', type: 'fig', geo: fig([axes('Food', 'Machines'),
        cv(ppf(0.78), 1, 6.46, B), { t: 'text', at: [5.5, 3.65], text: 'PPF1', color: B, pos: 'sw' },
        cv(ppf(1), 1, 8, G), { t: 'text', at: [7.3, 3.6], text: 'PPF2', color: G, pos: 'e' },
        arrow([4.0, 4.9], [4.6, 5.95], G),
      ]), alt: 'Two production possibility frontiers, PPF2 outside PPF1, with an arrow showing an outward shift.' },
      { id: 'd-1', type: 'p', lines: ['An <b>outward shift</b> of the PPF = <b>long-run economic growth</b>: the economy’s productive potential rises',
        'Causes: more or better resources, or better technology',
        '>more labour: immigration, a higher retirement age, more women in work',
        '>better labour: education and training raise <b>labour productivity</b>',
        '>more capital: investment in machines and infrastructure',
        '>new technology: produces more from the same inputs',
        '>new natural resources discovered (North Sea oil in the 1970s)',
        'An <b>inward shift</b>: productive potential falls',
        '>a war or natural disaster destroying capital, mass emigration, exhausted resources, a pandemic killing workers',
        'Moving from <b>inside</b> the curve to it is not long-run growth: it is using spare capacity (short-run growth, or recovery)'] },
      { id: 'd-2', type: 'p', lines: ['A shift can be <b>uneven</b>',
        '>new technology in machine-making only: the curve pivots outward along the machines axis; the food intercept stays',
        'The choice <b>today</b> affects the frontier <b>tomorrow</b>',
        '>choosing more <b>capital goods</b> now (fewer consumer goods) means more machines to produce with later',
        '>>so the PPF shifts out further: lower living standards now, faster growth later',
        '>>e.g. China in the 2000s invested over 40% of its GDP'] },

      { id: 'e-h', type: 'h', text: 'Efficiency on the PPF' },
      { id: 'e-1', type: 'p', lines: ['<b>Productive efficiency</b>: producing the maximum output from the resources available, at the lowest cost',
        '><b>every point on</b> the PPF is productively efficient: you cannot make more of one good without making less of the other',
        '>points inside are productively inefficient',
        '<b>Allocative efficiency</b>: resources produce the combination of goods that best matches what consumers want: it maximises society’s welfare',
        '>only <b>one</b> point on the PPF is allocatively efficient: the mix consumers value most',
        '>e.g. a point making nothing but machines is productively efficient, but nobody can eat machines',
        'So all allocatively efficient points are productively efficient, but not the other way round'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: reading opportunity cost from a PPF', lines: ['An economy moves from 30 machines and 40 food to 20 machines and 70 food',
        '>it gains 30 food and gives up 10 machines',
        '>opportunity cost of the 30 extra food = 10 machines',
        '>>per unit of food: $10 \\div 30 = \\tfrac{1}{3}$ machine',
        'It wants to go from 20 to 30 machines: it gives up 70 − 40 = 30 food',
        '>opportunity cost of each extra machine: 3 food'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Production possibility frontier</b>: a curve showing the maximum combinations of two goods an economy can produce when all its resources are fully and efficiently employed',
        '<b>Productive efficiency</b>: producing the maximum output from given resources / at the lowest possible cost; any point on the PPF',
        '<b>Allocative efficiency</b>: resources are allocated to produce the combination of goods that maximises society’s welfare',
        '<b>Economic growth (long-run)</b>: an increase in the productive potential of the economy; an outward shift of the PPF'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Label both axes with the goods, the curve PPF1/PPF2, and the points',
        'Distinguish <b>a movement from inside to the curve</b> (using unemployed resources) from <b>a shift of the curve</b> (more productive potential)',
        'For opportunity cost from a PPF: what is <b>given up</b> divided by what is <b>gained</b>',
        'A diagram earns marks only if your writing refers to it: "the PPF shifts from PPF1 to PPF2 because…"'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'An economy is producing at a point inside its production possibility frontier. Which one of the following is most likely to be true?<br>A: It cannot produce more of one good without producing less of the other.<br>B: Some of its resources are unemployed.<br>C: It has achieved allocative efficiency.<br>D: It is experiencing long-run economic growth.', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Explain why a production possibility frontier is usually drawn concave (bowed outwards) to the origin.', scheme: 'B1 resources are not equally suited / productive in making both goods. B1 so as more of one good is produced, the opportunity cost of each extra unit rises (more and more of the other good is given up).' },
      { id: 'q3', marks: 2, tex: 'An economy can produce the combinations (cars, wheat): (0, 500), (10, 450), (20, 350), (30, 200). Calculate the opportunity cost of each car when production rises from 20 to 30 cars.', scheme: 'M1 wheat given up = 350 − 200 = 150. A1 150 ÷ 10 = 15 units of wheat per car.' },
      { id: 'q4', marks: 4, tex: 'Using the figures in question 3, show that the opportunity cost of cars rises as more cars are produced, and explain why.', scheme: 'B1 0→10 cars: 50 wheat, 5 per car. B1 10→20: 100, 10 per car; 20→30: 150, 15 per car: rising. B1 resources are not equally productive in both uses. B1 the resources switched first are those best at cars / worst at wheat; later ones are better at wheat, so more wheat is lost per car.' },
      { id: 'q5', marks: 4, tex: 'Draw a production possibility diagram to show the effect of a large rise in the number of working-age migrants entering a country, and explain the change.', scheme: 'B1 correctly labelled axes (two goods) and original PPF. B1 PPF shifts outwards (PPF1 to PPF2). B1 more labour = more factors of production / higher productive potential. B1 so more of both goods can be produced; previously unattainable combinations become attainable (may note a parallel shift if workers suit both goods).' },
      { id: 'q6', marks: 9, tex: 'Using a production possibility diagram, explain the difference between productive efficiency and allocative efficiency.', scheme: '9-mark levels. Indicative content: diagram with PPF, points on and inside the curve; productive efficiency: maximum output from given resources / lowest cost, every point on the PPF, cannot produce more of one without less of the other; inside points inefficient (unemployed or misused resources); allocative efficiency: the combination that best meets consumer preferences / maximises welfare; only one point on the PPF; an economy at an extreme point is productively but not allocatively efficient; all allocatively efficient points are productively efficient but not vice versa; link to market forces or price signals. Level 3 needs an accurate diagram used in the explanation.' },
      { id: 'q7', marks: 15, tex: 'Explain, using production possibility diagrams, how an economy’s choice between consumer goods and capital goods today affects its living standards in the future.', scheme: '15-mark levels. Indicative content: PPF with capital goods and consumer goods on axes; scarcity means choosing more capital goods means fewer consumer goods now (opportunity cost), lower current living standards; capital goods increase productive capacity: more machines, infrastructure, technology embodied; so the PPF shifts out further in future, allowing more consumer goods later; two-diagram comparison: economy A choosing more capital goods grows faster than economy B; depreciation: if capital investment is too low the PPF may shift inwards as capital wears out; examples (China’s high investment share, the UK’s relatively low investment). Level 5 needs developed chains with accurate, used diagrams.' },
      { id: 'q8', marks: 25, tex: 'Some economists argue that production possibility diagrams are too simple to be useful in understanding real economies. Evaluate this view.', scheme: '25-mark levels. Analysis of usefulness: shows scarcity, choice and opportunity cost clearly; trade-offs (guns versus butter, public versus private sector, current versus future consumption, environment versus output); points inside show unemployment/recession, so a case for demand-side policy; shifts show long-run growth and its causes, so supply-side policy; productive and allocative efficiency; increasing opportunity cost explains specialisation and the basis of comparative advantage and trade. Limitations: only two goods; assumes fixed resources and technology at a point in time; does not show how the allocation is chosen (markets or planning) or who gets the output (distribution); cannot be measured precisely in practice; ignores externalities and environmental costs unless the environment is put on an axis; static, while economies change continually. Evaluation: all models simplify (ceteris paribus), and usefulness depends on purpose: excellent for illustrating concepts and policy trade-offs, poor for prediction or measurement; can be adapted (sustainability, capital vs consumer goods); a judgement on whether simplicity is a weakness or the source of usefulness, supported by reasoning, needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
