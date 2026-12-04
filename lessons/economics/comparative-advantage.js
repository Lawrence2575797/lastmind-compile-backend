/* Lesson: Trade and comparative advantage (AQA A-level Economics 7136, 3.2.6.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function pax(x0, y, x) { return [{ t: 'seg', a: [x0, 1], b: [x0, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [x0, 1], b: [x0 + 8.4, 1], arrow: true, color: K, w: 1.6 }, tx([x0, 7.8], y, K, 'e', true), tx([x0 + 8.4, 1], x, K, 'sw', true)]; }
  // x = x0 + 0.12 * cloth; y = 1 + 0.06 * wheat
  function P(x0, c, w) { return [x0 + 0.12 * c, 1 + 0.06 * w]; }
  function panel(x0, title, wMax, cMax, pre, post) { return [].concat(pax(x0, 'Wheat', 'Cloth'), [tx([x0 + 4.6, 8.35], title, K, 'c', true),
    { t: 'seg', a: P(x0, 0, wMax), b: P(x0, cMax, 0), color: B, w: 2.4 }, tx(P(x0, 0, wMax), String(wMax), K, 'w', true), tx(P(x0, cMax, 0), String(cMax), K, 's', true),
    { t: 'dot', at: P(x0, pre[0], pre[1]), color: K }, tx(P(x0, pre[0], pre[1]), 'before', K, 'sw', true),
    { t: 'dot', at: P(x0, post[0], post[1]), color: G }, tx(P(x0, post[0], post[1]), 'after trade', G, 'ne', true)]); }
  var caFig = { w: 720, h: 330, view: [0, 21, 0, 8.6], items: [].concat(
    panel(1.2, 'Country A', 100, 50, [25, 50], [28, 53]), panel(11.2, 'Country B', 40, 40, [20, 20], [22, 27])) };

  var LESSON = {
    id: 'comparative-advantage',
    subject: 'economics',
    title: 'Trade and comparative advantage',
    spec: ['3.2.6.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Opportunity cost: the next best alternative given up',
        'The production possibility frontier (PPF)',
        'Specialisation and the division of labour'] },

      { id: 'b-h', type: 'h', text: 'Absolute and comparative advantage' },
      { id: 'b-1', type: 'p', lines: ['<b>Absolute advantage</b>: a country can produce more of a good than another country with the same resources',
        '<b>Comparative advantage</b>: a country can produce a good at a <b>lower opportunity cost</b> than another country',
        'David Ricardo (1817): trade benefits both countries as long as their opportunity costs differ, <b>even if one country is better at producing everything</b>',
        '>each country should specialise in the good in which it has a comparative advantage and trade for the other'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: finding comparative advantage', lines: ['Using all its resources: Country A can make 100 wheat or 50 cloth; Country B can make 40 wheat or 40 cloth',
        'A has an absolute advantage in both goods',
        'Opportunity costs',
        '>A: 1 cloth costs 100 ÷ 50 = <b>2 wheat</b>; 1 wheat costs <b>0.5 cloth</b>',
        '>B: 1 cloth costs 40 ÷ 40 = <b>1 wheat</b>; 1 wheat costs <b>1 cloth</b>',
        'A gives up less cloth for each wheat (0.5 < 1): A has a comparative advantage in <b>wheat</b>',
        'B gives up less wheat for each cloth (1 < 2): B has a comparative advantage in <b>cloth</b>'] },

      { id: 'c-h', type: 'h', text: 'The gains from specialisation and trade' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: gains from trade', lines: ['Before trade, each country splits its resources equally',
        '>A: 50 wheat + 25 cloth; B: 20 wheat + 20 cloth; world: <b>70 wheat, 45 cloth</b>',
        'After specialisation by comparative advantage',
        '>B makes only cloth: 40 cloth',
        '>A makes mostly wheat: 80 wheat, and uses the rest of its resources for 10 cloth (giving up 20 wheat for 10 cloth)',
        '>world: <b>80 wheat, 50 cloth</b>: 10 more wheat and 5 more cloth from the same resources',
        'Trade at a <b>terms of trade</b> of 1 cloth = 1.5 wheat: A exports 27 wheat to B in exchange for 18 cloth',
        '>A consumes 80 − 27 = <b>53 wheat</b> and 10 + 18 = <b>28 cloth</b> (before: 50 and 25)',
        '>B consumes <b>27 wheat</b> and 40 − 18 = <b>22 cloth</b> (before: 20 and 20)',
        'Both countries consume <b>outside</b> their own PPF: both gain'] },
      { id: 'c-fig', type: 'fig', geo: caFig, alt: 'Two straight-line production possibility frontiers. Country A can make 100 wheat or 50 cloth; before trade it consumes 25 cloth and 50 wheat on its frontier, and after trade 28 cloth and 53 wheat, outside it. Country B can make 40 wheat or 40 cloth; before trade it consumes 20 of each, and after trade 22 cloth and 27 wheat, outside its frontier.' },
      { id: 'c-1', type: 'p', lines: ['The <b>terms of trade</b> must lie between the two countries’ opportunity cost ratios for both to gain',
        '>here between 1 cloth = 1 wheat (B’s cost) and 1 cloth = 2 wheat (A’s cost)',
        '>at 1 cloth = 1 wheat, B gains nothing; at 1 cloth = 2 wheat, A gains nothing',
        '>where in the range it settles depends on the strength of demand for each good: the gains are shared, not necessarily equally'] },

      { id: 'd-h', type: 'h', text: 'Measuring the terms of trade' },
      { id: 'd-eq', type: 'eq', tex: '\\text{terms of trade index} = \\dfrac{\\text{index of export prices}}{\\text{index of import prices}} \\times 100' },
      { id: 'd-1', type: 'p', lines: ['A rise in the index is a <b>favourable</b> (improving) movement: each unit of exports buys more imports',
        'A fall is an <b>unfavourable</b> (deteriorating) movement',
        'Worked example: export prices rise 4% and import prices rise 10%',
        '>index = 104 ÷ 110 × 100 = <b>94.5</b>: the terms of trade have deteriorated by 5.5%',
        'Causes of changes: relative inflation rates, exchange rates (an appreciation improves the terms of trade), world commodity prices, productivity',
        '‘Favourable’ is not always good: an appreciation improves the terms of trade but makes exports less competitive, so export volumes may fall',
        'Many developing countries that export primary products have faced long-run falls in their terms of trade (the Prebisch–Singer hypothesis), because demand for primary products is income-inelastic'] },

      { id: 'e-h', type: 'h', text: 'Benefits, costs and limits of the theory' },
      { id: 'e-1', type: 'p', lines: ['Benefits of specialisation and trade',
        '>higher world output and consumption; lower prices; greater choice',
        '>economies of scale from producing for a world market',
        '>competition raises efficiency and innovation',
        '>access to resources a country lacks (oil, rare minerals)',
        '>transfer of technology and ideas',
        'Costs and risks',
        '>over-specialisation: dependence on a few products (vulnerable to price falls or new technology)',
        '>structural unemployment in industries that lose out',
        '>dependence on imports of essentials (food, energy, medicines) in a crisis',
        '>environmental costs of transport',
        'Assumptions of the simple model that may not hold',
        '>constant opportunity costs (straight-line PPFs); in reality diminishing returns limit specialisation',
        '>no transport costs or trade barriers',
        '>factors move freely between industries within a country (in reality, workers cannot easily switch)',
        '>full employment; two countries and two goods; no exchange rates',
        'Comparative advantage is <b>dynamic</b>: it changes with investment, education and technology (Korea moved from textiles to electronics)',
        'Why comparative advantage arises: differences in factor endowments (land, labour, capital, skills), climate, technology, institutions'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Absolute advantage</b>: producing more of a good than another country with the same resources',
        '<b>Comparative advantage</b>: producing a good at a lower opportunity cost than another country',
        '<b>Terms of trade</b>: the rate at which exports exchange for imports; index = export price index ÷ import price index × 100',
        '<b>Specialisation</b>: concentrating production on a narrow range of goods or services'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Calculate opportunity costs for both goods in both countries before deciding',
        'Show the gain in total output and a terms of trade inside the range',
        'Evaluate with the model’s assumptions, transport costs, dynamic comparative advantage and distribution of the gains'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Country X can produce 60 cars or 30 computers; Country Y can produce 20 cars or 20 computers. Which statement is correct?<br>A: X has a comparative advantage in computers<br>B: Y has a comparative advantage in cars<br>C: X has a comparative advantage in cars<br>D: no gains from trade are possible', scheme: 'C. X: 1 car costs 0.5 computers; Y: 1 car costs 1 computer.' },
      { id: 'q2', marks: 2, tex: 'Distinguish between absolute advantage and comparative advantage.', scheme: 'B1 absolute advantage: able to produce more of a good than another country with the same resources. B1 comparative advantage: able to produce a good at a lower opportunity cost.' },
      { id: 'q3', marks: 2, tex: 'A country’s export price index rises from 100 to 108 and its import price index rises from 100 to 102. Calculate the terms of trade index and state whether the change is favourable or unfavourable.', scheme: 'B1 108 ÷ 102 × 100 = 105.9. B1 favourable (improvement).' },
      { id: 'q4', marks: 4, tex: 'Using the figures in Question 1, explain the range of terms of trade within which both countries would gain from trade.', scheme: 'B1 X’s opportunity cost: 1 computer = 2 cars. B1 Y’s opportunity cost: 1 computer = 1 car. B1 terms of trade must lie between 1 and 2 cars per computer. B1 outside this range one country would be better off producing both goods itself.' },
      { id: 'q5', marks: 4, tex: 'Explain two limitations of the theory of comparative advantage.', scheme: 'For each (max 2): B1 identifies, e.g. assumes constant costs / no transport costs / perfect factor mobility / no trade barriers / ignores exchange rates. B1 explains the effect on the gains, e.g. transport costs may exceed the gains from specialisation.' },
      { id: 'q6', marks: 9, tex: 'Explain how specialisation according to comparative advantage can increase economic welfare.', scheme: '9-mark levels. Indicative content: opportunity cost differences; specialisation raises total world output from the same resources; numerical or PPF illustration; trade at terms of trade between cost ratios lets both countries consume beyond their PPFs; lower prices, more choice; economies of scale; competition. Level 3: well-developed explanation, ideally with numbers or diagram.' },
      { id: 'q7', marks: 15, tex: 'Discuss whether developing countries should specialise in the production of primary products in which they have a comparative advantage.', scheme: '15-mark levels. Indicative content: for: gains from trade, export earnings, FDI, uses abundant land and labour; against: price volatility, income-inelastic demand and deteriorating terms of trade (Prebisch–Singer), Dutch disease, resource curse, limited productivity growth, dependency; dynamic comparative advantage and diversification (East Asia); value-added processing. Evaluation: depends on the product, governance, use of revenues, diversification strategy. Level 5: balanced analysis with a supported judgement.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that free trade based on comparative advantage always benefits all countries.', scheme: '25-mark levels. Analysis for: Ricardian gains from specialisation, consumption beyond PPF, economies of scale, competition, lower prices, technology transfer, growth examples. Analysis against: model assumptions (constant costs, no transport costs, factor immobility), gains not shared equally (terms of trade), losers within countries (structural unemployment), dependence and volatility, infant industries, strategic and security concerns, environmental costs, dynamic comparative advantage may need temporary protection. Evaluation: aggregate gains usually positive but ‘always’ and ‘all’ too strong; depends on compensation of losers, adjustment policies, stage of development; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
