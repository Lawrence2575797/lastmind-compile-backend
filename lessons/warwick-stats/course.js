/* Warwick EC124 Statistical Techniques B (first year, BSc Economics): topics and lessons in teaching order. Built by scripts/build-lessons.js. */
module.exports = {
  subject: 'warwick-stats',
  title: 'Statistical Techniques B',
  level: 'University (Warwick EC124)',
  aliases: ['statistical techniques', 'statistical techniques b', 'stats techniques', 'statistics', 'ec124', 'stats'],
  topics: [
    { id: 'describing', title: 'Describing data', lessons: [
      { id: 'wst-data', title: 'Types of data and how to show them', spec: ['EC124'] },
      { id: 'wst-summary', title: 'Averages, spread and shape', spec: ['EC124'] },
      { id: 'wst-index', title: 'Index numbers', spec: ['EC124'] },
    ] },
    { id: 'probability', title: 'Probability', lessons: [
      { id: 'wst-probability', title: 'Probability: events and rules', spec: ['EC124'] },
      { id: 'wst-conditional', title: 'Conditional probability, independence and Bayes’ theorem', spec: ['EC124'] },
      { id: 'wst-counting', title: 'Counting: permutations and combinations', spec: ['EC124'] },
    ] },
    { id: 'random-variables', title: 'Random variables and distributions', lessons: [
      { id: 'wst-discrete', title: 'Discrete random variables: expectation and variance', spec: ['EC124'] },
      { id: 'wst-binomial-poisson', title: 'The binomial and Poisson distributions', spec: ['EC124'] },
      { id: 'wst-continuous', title: 'Continuous random variables and the normal distribution', spec: ['EC124'] },
      { id: 'wst-joint', title: 'Joint distributions, covariance and correlation', spec: ['EC124'] },
    ] },
    { id: 'inference', title: 'Inference', lessons: [
      { id: 'wst-sampling', title: 'Sampling distributions and the central limit theorem', spec: ['EC124'] },
      { id: 'wst-estimation', title: 'Estimators and their properties', spec: ['EC124'] },
      { id: 'wst-confidence', title: 'Confidence intervals', spec: ['EC124'] },
      { id: 'wst-testing', title: 'Hypothesis testing', spec: ['EC124'] },
      { id: 'wst-two-sample', title: 'Comparing two groups', spec: ['EC124'] },
      { id: 'wst-chi-squared', title: 'Chi-squared tests', spec: ['EC124'] },
    ] },
    { id: 'regression', title: 'Correlation and regression', lessons: [
      { id: 'wst-correlation', title: 'Correlation and causation', spec: ['EC124'] },
      { id: 'wst-regression', title: 'Simple linear regression', spec: ['EC124'] },
    ] },
  ],
};
