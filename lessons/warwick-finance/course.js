/* Introduction to Finance (Warwick Business School, first-year introductory module): topics and lessons in teaching order. Built by scripts/build-lessons.js. */
module.exports = {
  subject: 'warwick-finance',
  title: 'Introduction to Finance',
  level: 'University (Warwick Business School)',
  aliases: ['introduction to finance', 'intro to finance', 'finance', 'principles of finance', 'foundations of finance'],
  topics: [
    { id: 'value', title: 'Time and value', lessons: [
      { id: 'wfi-system', title: 'The financial system: what it is for', spec: ['WBS'] },
      { id: 'wfi-time-value', title: 'The time value of money', spec: ['WBS'] },
      { id: 'wfi-annuities', title: 'Annuities, perpetuities, loans and mortgages', spec: ['WBS'] },
      { id: 'wfi-rates', title: 'Interest rates: APR, EAR, real and nominal', spec: ['WBS'] },
    ] },
    { id: 'securities', title: 'Valuing securities', lessons: [
      { id: 'wfi-bonds', title: 'Bonds: prices, yields and the yield curve', spec: ['WBS'] },
      { id: 'wfi-stocks', title: 'Shares: dividend discount models and multiples', spec: ['WBS'] },
    ] },
    { id: 'risk', title: 'Risk and return', lessons: [
      { id: 'wfi-risk-return', title: 'Measuring risk and return', spec: ['WBS'] },
      { id: 'wfi-portfolios', title: 'Diversification and portfolios', spec: ['WBS'] },
      { id: 'wfi-capm', title: 'The CAPM and the cost of capital', spec: ['WBS'] },
      { id: 'wfi-efficiency', title: 'Market efficiency and its critics', spec: ['WBS'] },
    ] },
    { id: 'corporate', title: 'Corporate finance', lessons: [
      { id: 'wfi-appraisal', title: 'Investment appraisal: NPV, IRR and payback', spec: ['WBS'] },
      { id: 'wfi-capital-structure', title: 'Capital structure, dividends and Modigliani–Miller', spec: ['WBS'] },
    ] },
  ],
};
