/* Lesson: Globalisation and multinationals (AQA A-level Economics 7136, 3.2.6.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // openness bars: y = 1 + 0.04 * %
  function bar(x, pct, lab, fill) { var y = 1 + 0.04 * pct; return [{ t: 'rect', x0: x - 0.7, y0: 1, x1: x + 0.7, y1: y, fill: fill, color: K, w: 1 }, tx([x, y], pct + '%', K, 'n', true), tx([x, 1], lab, K, 's', true)]; }
  var openFig = fig([axes('(X + M) ÷ GDP', 'Country'),
    bar(2.6, 32, 'A (large)', 'navySoft'), bar(5.2, 64, 'B (medium)', 'greenSoft'), bar(7.8, 150, 'C (small hub)', 'redSoft')]);

  var LESSON = {
    id: 'globalisation',
    subject: 'economics',
    title: 'Globalisation and multinationals',
    spec: ['3.2.6.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Exports (X) and imports (M) are parts of AD',
        'Economies of scale and specialisation',
        'Foreign direct investment (FDI): a firm buying or building productive assets abroad'] },

      { id: 'b-h', type: 'h', text: 'What globalisation is' },
      { id: 'b-1', type: 'p', lines: ['<b>Globalisation</b>: the growing integration and interdependence of the world’s economies',
        'Its main characteristics',
        '>more <b>trade</b> in goods and services as a share of world output',
        '>more <b>international flows of capital</b>: FDI and portfolio investment',
        '>global <b>supply chains</b>: production split into stages located in different countries (a phone designed in the US, with parts from Japan, Korea and Taiwan, assembled in China or India)',
        '>growth of <b>multinational corporations (MNCs)</b>',
        '>movement of <b>labour</b> (migration) and spread of <b>technology and ideas</b>',
        '>greater cultural and political integration'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{trade openness} = \\dfrac{\\text{exports} + \\text{imports}}{\\text{GDP}} \\times 100' },
      { id: 'b-fig', type: 'fig', geo: openFig, alt: 'Bar chart of trade openness for three hypothetical countries: A, a large economy, 32%; B, a medium-sized economy, 64%; C, a small trading hub, 150%.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: measuring openness', lines: ['Country B: exports £880bn, imports £912bn, GDP £2,800bn',
        '>openness = (880 + 912) ÷ 2,800 × 100 = 1,792 ÷ 2,800 × 100 = <b>64%</b>',
        'Openness can exceed 100%: small hubs (Singapore, Luxembourg) import parts and re-export them, and exports are measured as gross sales while GDP measures value added',
        'Large economies (the US) are usually less open: much of their trade is internal'] },

      { id: 'c-h', type: 'h', text: 'Causes of globalisation' },
      { id: 'c-1', type: 'p', lines: ['<b>Lower transport costs</b>: containerisation (from the 1960s), bigger ships, cheaper air freight',
        '<b>Information and communication technology</b>: the internet and cheap communication make it possible to manage supply chains and trade services across the world',
        '<b>Trade liberalisation</b>: lower tariffs through GATT and the WTO; regional trade agreements',
        '<b>Liberalisation of capital flows</b>: removal of exchange controls (UK 1979), financial deregulation',
        '<b>Opening of large economies</b>: China’s reforms from 1978 and WTO entry in 2001; India’s reforms from 1991; the end of central planning in Eastern Europe',
        '<b>Growth of MNCs</b>, seeking lower costs, new markets and economies of scale',
        '<b>Rising incomes</b> raise demand for variety and foreign goods'] },

      { id: 'd-h', type: 'h', text: 'Multinational corporations' },
      { id: 'd-1', type: 'p', lines: ['<b>MNC</b>: a firm with production or service operations in more than one country',
        'Why firms become multinational',
        '>lower costs (cheaper labour, raw materials), economies of scale',
        '>access to markets and avoidance of tariffs by producing inside a trade bloc (Japanese car plants in the UK in the 1980s)',
        '>access to skills, technology or natural resources',
        '>lower taxes (profit shifting to low-tax countries)',
        'Effects on host countries',
        '>benefits: jobs, FDI inflows, tax revenue, transfer of technology and management skills, exports, better infrastructure',
        '>costs: profits repatriated (primary income outflows); low wages and poor conditions in some countries; environmental damage; tax avoidance via transfer pricing; may crowd out local firms; footloose (may leave); political influence',
        '<b>Transfer pricing</b>: an MNC sets the prices of goods and services traded between its own subsidiaries so that profits appear in low-tax countries'] },

      { id: 'e-h', type: 'h', text: 'Consequences of globalisation' },
      { id: 'e-1', type: 'p', lines: ['<b>For developed countries</b> (e.g. the UK)',
        '>cheaper and more varied goods: higher real incomes, lower inflation',
        '>larger markets for exports, especially services (finance, education, creative industries)',
        '>economies of scale; competition raises efficiency and innovation',
        '>but loss of manufacturing jobs: structural unemployment in old industrial regions; pressure on low-skilled wages; more inequality',
        '<b>For developing countries</b>',
        '>export-led growth: hundreds of millions lifted out of extreme poverty in East Asia',
        '>FDI, jobs and technology transfer',
        '>but exploitation of workers, dependence on MNCs and volatile commodity prices; some countries (much of sub-Saharan Africa) gained less',
        '<b>For the world</b>',
        '>greater efficiency through specialisation; faster spread of technology',
        '>but environmental costs (transport emissions, ‘pollution havens’); faster spread of financial crises (2008) and pandemics; fragile supply chains (2020–2021 shortages)',
        '>tax competition between countries; loss of national policy control',
        'Since 2008 trade has grown no faster than world GDP (‘slowbalisation’); tariffs, sanctions and ‘friend-shoring’ have risen'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Globalisation</b>: the increasing integration of economies through trade, capital flows, migration and technology',
        '<b>Multinational corporation</b>: a firm that produces in more than one country',
        '<b>Foreign direct investment</b>: investment in productive assets abroad with a controlling interest',
        '<b>Trade openness</b>: (exports + imports) as a percentage of GDP',
        '<b>Transfer pricing</b>: setting prices for trade within an MNC to shift profits to low-tax countries'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Give specific causes (containerisation, ICT, WTO, China) rather than ‘technology’ in general',
        'Separate the effects on developed and developing countries, and on different groups within them',
        'Evaluate: winners and losers; short run vs long run; whether government policy (training, regional policy) can spread the gains'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A country has exports of $300bn, imports of $340bn and GDP of $1,600bn. Its trade openness is:<br>A: 2.5%<br>B: 18.75%<br>C: 21.25%<br>D: 40%', scheme: 'D. (300 + 340) ÷ 1,600 = 40%.' },
      { id: 'q2', marks: 2, tex: 'Explain one reason why globalisation has increased since the 1980s.', scheme: 'B1 identifies a cause, e.g. trade liberalisation through the WTO / ICT / containerisation / China joining the world economy. B1 explains, e.g. lower tariffs make imports cheaper and trade more profitable.' },
      { id: 'q3', marks: 2, tex: 'Explain what is meant by transfer pricing.', scheme: 'B1 the prices an MNC charges for goods or services traded between its own subsidiaries in different countries. B1 set to shift profits to countries with lower tax rates, reducing total tax paid.' },
      { id: 'q4', marks: 4, tex: 'Explain two reasons why a firm may choose to become a multinational corporation.', scheme: 'For each reason (max 2): B1 identifies, e.g. lower production costs / access to markets / avoiding tariffs / access to resources / lower taxes. B1 explains, e.g. producing inside the EU avoided its common external tariff.' },
      { id: 'q5', marks: 4, tex: 'Explain how globalisation may have increased income inequality in a developed country such as the UK.', scheme: 'B1 competition from imports from low-wage countries reduced demand for low-skilled workers in manufacturing. B1 their wages fell or they became structurally unemployed (regional decline). B1 high-skilled workers and owners of capital gained from larger markets and cheaper inputs. B1 so the gap between high and low incomes widened.' },
      { id: 'q6', marks: 9, tex: 'Explain the possible benefits and costs to a developing country of inward investment by multinational corporations.', scheme: '9-mark levels. Indicative content: benefits: FDI and jobs, multiplier, tax revenue, technology and skills transfer, exports and foreign currency, infrastructure; costs: profit repatriation, low wages and poor conditions, environmental damage, transfer pricing, crowding out local firms, dependence and footloose investment, political influence. Level 3: well-developed analysis of both benefits and costs.' },
      { id: 'q7', marks: 15, tex: 'Discuss whether globalisation has benefited developing countries.', scheme: '15-mark levels. Indicative content: benefits: export-led growth (China, Vietnam, Bangladesh), poverty reduction, FDI and technology, access to larger markets and cheaper inputs; costs: exploitation, dependence on primary products and volatile prices, deindustrialisation in some, debt crises, environmental damage, brain drain, unequal gains within countries; role of institutions and policy. Evaluation: benefits depend on openness combined with good governance, education and infrastructure; uneven across regions. Level 5: balanced analysis with a supported judgement.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that the benefits of globalisation for the UK economy outweigh the costs.', scheme: '25-mark levels. Benefits: lower prices and wider choice, lower inflation, export markets for services, FDI inflows, efficiency through competition and specialisation, economies of scale, access to labour and capital, London financial centre. Costs: deindustrialisation and regional decline, structural unemployment, inequality, vulnerability to global shocks (2008, Covid supply chains, energy 2022), tax competition and avoidance, loss of policy control, environmental costs, current account deficits. Evaluation: aggregate gains likely positive but unevenly distributed; depends on domestic policies to compensate losers; time period; deglobalisation trends; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
