/* Lesson: Macroeconomic indicators and index numbers (AQA A-level Economics 7136, 3.2.1.2–3.2.1.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  // year t (0–4) → x = 1.6 + 1.8t; index (95–125) → y = 1 + 0.22(index − 95)
  function P(t, v) { return [1.6 + 1.8 * t, 1 + 0.22 * (v - 95)]; }
  var nom = [100, 104, 109, 116, 122], real = [100, 102, 103.5, 104, 105.5];
  var idxFig = { w: 460, h: 340, view: [0, 10, 0, 8], items: [].concat(
    [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, tx([1, 7.8], 'Index (year 1 = 100)', K, 'e', true), tx([9.8, 1], 'Year', K, 'sw', true),
     { t: 'seg', a: P(0, 100), b: [9.4, P(0, 100)[1]], color: M, w: 1, dash: true }, tx([1, P(0, 100)[1]], '100', K, 'w', true), tx([1, P(0, 120)[1]], '120', K, 'w', true),
     { t: 'poly', pts: nom.map(function (v, i) { return P(i, v); }), open: true, color: B, w: 2.4 }, tx(P(4, 122), 'nominal GDP', B, 'w', true),
     { t: 'poly', pts: real.map(function (v, i) { return P(i, v); }), open: true, color: G, w: 2.4 }, tx(P(4, 105.5), 'real GDP', G, 'n', true)],
    nom.map(function (v, i) { return { t: 'dot', at: P(i, v), color: B }; }), real.map(function (v, i) { return { t: 'dot', at: P(i, v), color: G }; }),
    [1, 2, 3, 4, 5].map(function (y, i) { return tx([P(i, 95)[0], 1], String(y), K, 's', true); })) };

  var LESSON = {
    id: 'macro-indicators',
    subject: 'economics',
    title: 'Macroeconomic indicators and index numbers',
    spec: ['3.2.1.2', '3.2.1.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Percentage change = (new − old) ÷ old × 100',
        'Nominal (money) values vs real (inflation-adjusted) values',
        'The four main objectives: growth, inflation, unemployment, current account'] },

      { id: 'b-h', type: 'h', text: 'Measuring growth: GDP' },
      { id: 'b-1', type: 'p', lines: ['<b>Gross domestic product (GDP)</b>: the total value of goods and services produced in a country in a year',
        '>measured three ways that should give the same answer: output, income and expenditure',
        '><b>nominal GDP</b> is at current prices; <b>real GDP</b> removes the effect of price changes',
        '><b>GDP per capita</b> = GDP ÷ population: a better guide to average living standards',
        '>a <b>recession</b>: two consecutive quarters of falling real GDP',
        'Growth is published quarterly by the ONS, and revised as more data arrive'] },

      { id: 'c-h', type: 'h', text: 'Index numbers' },
      { id: 'c-1', type: 'p', lines: ['An <b>index number</b> shows how a value changes compared with a <b>base year</b>, which is set to 100',
        '>it makes changes easy to compare, even between series measured in different units (£, tonnes, people)'] },
      { id: 'c-eq', type: 'eq', tex: '\\text{Index} = \\dfrac{\\text{value in the year}}{\\text{value in the base year}} \\times 100' },
      { id: 'c-2', type: 'p', lines: ['Reading index numbers',
        '>an index of 112 means a value 12% above the base year',
        '>the % change between two non-base years is <b>not</b> the difference in points',
        '>>index rises from 120 to 126: a 6-<b>point</b> rise, but a 6 ÷ 120 × 100 = <b>5%</b> rise',
        'Changing the base year: divide every value by the new base year’s index and multiply by 100'] },
      { id: 'c-fig', type: 'fig', geo: idxFig, alt: 'Line chart with year 1 set to 100. Nominal GDP rises to an index of 122 by year 5, while real GDP rises only to 105.5: most of the nominal rise is inflation.' },

      { id: 'd-h', type: 'h', text: 'Measuring inflation: CPI and RPI' },
      { id: 'd-1', type: 'p', lines: ['The <b>Consumer Prices Index (CPI)</b> measures the average change in prices of a representative “basket” of about 700 goods and services',
        'How it is built',
        '>a <b>household spending survey</b> finds what people buy and how much of their budget goes on each item',
        '>prices are collected each month from shops and online (about 180 000 price quotes)',
        '>each item’s price change is <b>weighted</b> by its share of spending: a 10% rise in petrol matters more than a 10% rise in matches',
        '>the basket is updated every year (e.g. adding streaming subscriptions, removing items no longer bought)',
        '<b>Inflation rate</b> = % change in the CPI over 12 months',
        '<b>RPI</b> (Retail Prices Index): an older measure that includes mortgage interest payments and council tax, and uses a formula that tends to give higher figures; still used for some rail fares and index-linked gilts',
        '<b>CPIH</b>: CPI plus owner-occupiers’ housing costs; the ONS’s headline measure'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example: a weighted price index', lines: ['Base year index = 100. Spending weights: food 20%, housing 30%, transport 15%, other 35%',
        'Price changes this year: food +8%, housing +3%, transport −2%, other +4%',
        'Weighted inflation = 0.20 × 8 + 0.30 × 3 + 0.15 × (−2) + 0.35 × 4',
        '>= 1.6 + 0.9 − 0.3 + 1.4 = <b>3.6%</b>',
        'New index = 100 × 1.036 = <b>103.6</b>',
        'A household that spends 40% on food would face higher personal inflation than this average'] },
      { id: 'd-2', type: 'p', lines: ['Limitations of the CPI',
        '>an average: households with different spending patterns (pensioners, renters, low-income families) face different inflation',
        '>quality changes are hard to measure (is a dearer phone dearer, or better?)',
        '>new products enter the basket with a delay',
        '>substitution: when a price rises people switch to cheaper items, which a fixed basket misses'] },

      { id: 'e-h', type: 'h', text: 'Real and nominal values' },
      { id: 'e-1', type: 'p', lines: ['To turn a nominal value into a real value, remove inflation using a price index'] },
      { id: 'e-eq', type: 'eq', tex: '\\text{Real value} = \\text{nominal value} \\times \\dfrac{\\text{price index in base year}}{\\text{price index in current year}}' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: real growth and real wages', lines: ['Nominal GDP rises from £2000bn to £2150bn; the GDP deflator (price index) rises from 100 to 105',
        '>real GDP this year = 2150 × 100 ÷ 105 = £2047.6bn',
        '>real growth = (2047.6 − 2000) ÷ 2000 × 100 = <b>2.4%</b>',
        '>nominal growth was 7.5%: quick approximation real ≈ 7.5 − 5 = 2.5%',
        'Wages rise 4% while CPI inflation is 6%: real wages change by about 4 − 6 = <b>−2%</b>',
        '>exactly: 1.04 ÷ 1.06 − 1 = −1.9%'] },

      { id: 'f-h', type: 'h', text: 'Measuring unemployment' },
      { id: 'f-1', type: 'p', lines: ['<b>Labour Force Survey (ILO measure)</b>: a survey of about 40 000 households',
        '>unemployed = without a job, actively looked for work in the past 4 weeks, and able to start within 2 weeks',
        '>unemployment rate = unemployed ÷ economically active (employed + unemployed) × 100',
        '>internationally comparable; includes people not claiming benefits; but subject to sampling error, and response rates have fallen',
        '<b>Claimant count</b>: people claiming unemployment-related benefits',
        '>quick and cheap, but changes when benefit rules change; misses people not entitled or not claiming',
        'Other indicators: employment rate, <b>economic inactivity</b> (not working and not seeking work: students, carers, long-term sick), underemployment',
        'Example: 1.6 million unemployed, 33.4 million employed: rate = 1.6 ÷ 35.0 × 100 = <b>4.6%</b>'] },

      { id: 'g-h', type: 'h', text: 'Balance of payments indicators' },
      { id: 'g-1', type: 'p', lines: ['The <b>current account</b> balance is usually shown as a % of GDP',
        '>UK: in deficit every year since the early 1980s, often 2–5% of GDP',
        'Other indicators: the trade balance in goods and in services, exchange rates, productivity (output per hour), the Gini coefficient for inequality'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Index number</b>: a value expressed relative to a base year, which is given the value 100',
        '<b>Consumer Prices Index</b>: a weighted measure of the average change in prices of a basket of goods and services',
        '<b>Real value</b>: a value adjusted for inflation',
        '<b>ILO unemployment</b>: people without a job who have actively sought work in the past four weeks and can start within two weeks',
        '<b>Claimant count</b>: the number of people claiming unemployment-related benefits'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Percentage change ≠ change in index points (unless from the base of 100)',
        'Falling inflation means prices rise more slowly, not that prices fall',
        'Say whether figures are nominal or real, and adjust before comparing over time'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A price index rises from 125 to 130. What is the rate of inflation?<br>A: 3.8%<br>B: 4.0%<br>C: 5.0%<br>D: 30%', scheme: 'B. 5 ÷ 125 × 100 = 4%.' },
      { id: 'q2', marks: 2, tex: 'Explain why the inflation rate falling from 6% to 3% does not mean that prices are falling.', scheme: 'B1 inflation is the rate of increase in the price level. B1 a positive rate of 3% means prices are still rising, just more slowly (disinflation, not deflation).' },
      { id: 'q3', marks: 2, tex: 'In a country, 30.5 million people are employed and 1.5 million are unemployed (ILO). Calculate the unemployment rate.', scheme: 'M1 1.5 ÷ (30.5 + 1.5) × 100 = 1.5 ÷ 32 × 100. A1 4.7% (4.69%).' },
      { id: 'q4', marks: 4, tex: 'A basket has weights of 0.25 for food, 0.40 for housing and 0.35 for other goods. Prices rise by 10%, 2% and 4% respectively. Calculate the inflation rate and the new index if the base is 100.', scheme: 'M1 0.25 × 10 = 2.5; 0.40 × 2 = 0.8; 0.35 × 4 = 1.4. M1 sum. A1 4.7%. A1 index 104.7.' },
      { id: 'q5', marks: 4, tex: 'Nominal GDP rises from £1800bn to £1926bn while the price index rises from 100 to 104. Calculate the real growth rate.', scheme: 'M1 real GDP = 1926 × 100 ÷ 104. A1 £1851.9bn. M1 (1851.9 − 1800) ÷ 1800 × 100. A1 2.9%.' },
      { id: 'q6', marks: 9, tex: 'Explain how the Consumer Prices Index is constructed and why it may not accurately measure the inflation experienced by every household.', scheme: '9-mark levels. Indicative content: household spending survey; representative basket; weights by share of spending; monthly price collection; weighted average; base year; annual basket update; limitations: average household, different spending patterns (pensioners, renters, poor), quality change, new goods, substitution bias, housing costs excluded from CPI; RPI and CPIH alternatives. Level 3: developed explanation of construction and limitations.' },
      { id: 'q7', marks: 15, tex: 'Explain the different ways unemployment is measured in the UK and assess their strengths and weaknesses.', scheme: '15-mark levels. Indicative content: ILO/LFS definition and rate calculation; strengths: international comparability, includes non-claimants; weaknesses: sampling error, falling response rates, excludes discouraged workers; claimant count: cheap, timely, local data; weaknesses: affected by benefit rules (Universal Credit changes), excludes non-claimants; other indicators (inactivity, underemployment, employment rate); use together. Level 5: developed analysis of both measures.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the usefulness of macroeconomic indicators such as GDP growth, CPI inflation and the unemployment rate in judging the performance of an economy.', scheme: '25-mark levels. Analysis of usefulness: summarise key objectives, comparable over time and between countries, guide policy (inflation target, output gap); index numbers simplify comparison. Limitations: GDP misses inequality, informal economy, environment, wellbeing, revisions; CPI average basket, quality change, excludes owner-occupier housing; unemployment measures exclude inactivity and underemployment; data lags and revisions; need for other indicators (productivity, real wages, Gini, current account, HDI, wellbeing). Evaluation: useful together and in context but not sufficient alone; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
