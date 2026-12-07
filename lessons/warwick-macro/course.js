/* Warwick EC108 Macroeconomics 1 (first year, BSc Economics): topics and lessons in teaching order. Built by scripts/build-lessons.js. */
module.exports = {
  subject: 'warwick-macro',
  title: 'Macroeconomics 1',
  level: 'University (Warwick EC108)',
  aliases: ['macroeconomics', 'macroeconomics 1', 'macro', 'macro 1', 'ec108', 'macroeconomics i'],
  topics: [
    { id: 'data', title: 'Measuring the economy', lessons: [
      { id: 'wma-gdp', title: 'GDP: three ways to measure output', spec: ['EC108'] },
      { id: 'wma-prices', title: 'Price indices and inflation', spec: ['EC108'] },
      { id: 'wma-labour-data', title: 'Employment, unemployment and labour market flows', spec: ['EC108'] },
    ] },
    { id: 'goods', title: 'The goods market', lessons: [
      { id: 'wma-goods-market', title: 'The goods market, the Keynesian cross and the multiplier', spec: ['EC108'] },
      { id: 'wma-consumption', title: 'Consumption: Keynes, the life cycle and permanent income', spec: ['EC108'] },
      { id: 'wma-investment', title: 'Investment, expectations and Tobin’s q', spec: ['EC108'] },
    ] },
    { id: 'money', title: 'Money and financial markets', lessons: [
      { id: 'wma-money', title: 'Money, banks and how money is created', spec: ['EC108'] },
      { id: 'wma-interest', title: 'Money demand, interest rates and the central bank', spec: ['EC108'] },
      { id: 'wma-bonds', title: 'Bonds, yields, risk and financial markets', spec: ['EC108'] },
    ] },
    { id: 'islm', title: 'The short run: IS–LM', lessons: [
      { id: 'wma-islm', title: 'The IS–LM model', spec: ['EC108'] },
      { id: 'wma-policy-mix', title: 'Fiscal and monetary policy in IS–LM', spec: ['EC108'] },
      { id: 'wma-zlb', title: 'The zero lower bound and unconventional policy', spec: ['EC108'] },
    ] },
    { id: 'medium-run', title: 'The medium run', lessons: [
      { id: 'wma-labour-market', title: 'Wage setting, price setting and the natural rate of unemployment', spec: ['EC108'] },
      { id: 'wma-phillips', title: 'The Phillips curve and expectations', spec: ['EC108'] },
      { id: 'wma-ad-as', title: 'Aggregate demand and aggregate supply', spec: ['EC108'] },
      { id: 'wma-shocks', title: 'Demand shocks, supply shocks and stagflation', spec: ['EC108'] },
    ] },
    { id: 'government', title: 'Government', lessons: [
      { id: 'wma-fiscal', title: 'Deficits, debt and fiscal sustainability', spec: ['EC108'] },
    ] },
    { id: 'open', title: 'The open economy', lessons: [
      { id: 'wma-open-goods', title: 'Openness, trade and the balance of payments', spec: ['EC108'] },
      { id: 'wma-exchange-rates', title: 'Exchange rates and interest parity', spec: ['EC108'] },
      { id: 'wma-mundell-fleming', title: 'The open economy IS–LM (Mundell–Fleming)', spec: ['EC108'] },
      { id: 'wma-regimes', title: 'Fixed and floating exchange rates, and currency crises', spec: ['EC108'] },
    ] },
    { id: 'long-run', title: 'The long run and inequality', lessons: [
      { id: 'wma-growth-facts', title: 'The facts of growth', spec: ['EC108'] },
      { id: 'wma-solow', title: 'The Solow model', spec: ['EC108'] },
      { id: 'wma-technology', title: 'Technology, growth and convergence', spec: ['EC108'] },
      { id: 'wma-inequality', title: 'Inequality: measurement and causes', spec: ['EC108'] },
    ] },
  ],
};
