/* Warwick EC109 Microeconomics 1 (first year, BSc Economics): the topics, and the lessons in each, in teaching order.
   Each lesson teaches its own prerequisites, mechanism first, with real examples throughout. Built by scripts/build-lessons.js. */
module.exports = {
  subject: 'warwick-micro',
  title: 'Microeconomics 1',
  level: 'University (Warwick EC109)',
  aliases: ['microeconomics', 'microeconomics 1', 'micro', 'micro 1', 'ec109', 'microeconomics i'],
  topics: [
    { id: 'markets', title: 'Markets', lessons: [
      { id: 'wmi-demand-supply', title: 'Demand, supply and equilibrium', spec: ['EC109'] },
      { id: 'wmi-elasticity', title: 'Elasticities: price, income and cross', spec: ['EC109'] },
      { id: 'wmi-surplus', title: 'Consumer surplus, producer surplus and efficiency', spec: ['EC109'] },
      { id: 'wmi-interventions', title: 'Taxes, subsidies, price controls and who really pays', spec: ['EC109'] },
    ] },
    { id: 'consumer', title: 'Consumer theory', lessons: [
      { id: 'wmi-budget', title: 'Budget constraints', spec: ['EC109'] },
      { id: 'wmi-preferences', title: 'Preferences and every kind of indifference curve', spec: ['EC109'] },
      { id: 'wmi-utility', title: 'Utility functions and the marginal rate of substitution', spec: ['EC109'] },
      { id: 'wmi-choice', title: 'Optimal choice: tangencies, kinks and corners', spec: ['EC109'] },
      { id: 'wmi-demand-derivation', title: 'Deriving demand: income and price changes', spec: ['EC109'] },
      { id: 'wmi-slutsky', title: 'Substitution and income effects: Slutsky and Hicks', spec: ['EC109'] },
      { id: 'wmi-welfare', title: 'Measuring welfare: compensating and equivalent variation', spec: ['EC109'] },
      { id: 'wmi-endowments', title: 'Endowments: labour supply and saving', spec: ['EC109'] },
      { id: 'wmi-uncertainty', title: 'Choice under uncertainty: expected utility and attitudes to risk', spec: ['EC109'] },
      { id: 'wmi-behavioural', title: 'Behavioural critiques of rational choice', spec: ['EC109'] },
    ] },
    { id: 'producer', title: 'Production and costs', lessons: [
      { id: 'wmi-production', title: 'Technology and production functions', spec: ['EC109'] },
      { id: 'wmi-returns', title: 'Isoquants, substitution between inputs and returns to scale', spec: ['EC109'] },
      { id: 'wmi-cost-min', title: 'Cost minimisation and conditional input demands', spec: ['EC109'] },
      { id: 'wmi-cost-curves', title: 'Cost curves in the short run and the long run', spec: ['EC109'] },
    ] },
    { id: 'competition', title: 'Competitive markets', lessons: [
      { id: 'wmi-firm-supply', title: 'Profit maximisation and the competitive firm’s supply curve', spec: ['EC109'] },
      { id: 'wmi-industry', title: 'Industry supply, entry, exit and long-run equilibrium', spec: ['EC109'] },
      { id: 'wmi-exchange', title: 'Exchange, the Edgeworth box and the efficiency of markets', spec: ['EC109'] },
    ] },
    { id: 'market-power', title: 'Market power', lessons: [
      { id: 'wmi-monopoly', title: 'Monopoly', spec: ['EC109'] },
      { id: 'wmi-price-discrimination', title: 'Price discrimination', spec: ['EC109'] },
      { id: 'wmi-monopolistic', title: 'Monopolistic competition and product differentiation', spec: ['EC109'] },
      { id: 'wmi-oligopoly', title: 'Oligopoly: Cournot, Bertrand and Stackelberg', spec: ['EC109'] },
      { id: 'wmi-collusion', title: 'Collusion, cartels and competition policy', spec: ['EC109'] },
    ] },
    { id: 'games', title: 'Game theory', lessons: [
      { id: 'wmi-nash', title: 'Strategic games, dominance and Nash equilibrium', spec: ['EC109'] },
      { id: 'wmi-mixed', title: 'Mixed strategies', spec: ['EC109'] },
      { id: 'wmi-sequential', title: 'Sequential games, backward induction and commitment', spec: ['EC109'] },
    ] },
  ],
};
