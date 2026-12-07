/* Warwick EC140 Mathematical Techniques B (first year, BSc Economics): topics and lessons in teaching order. Built by scripts/build-lessons.js. */
module.exports = {
  subject: 'warwick-maths',
  title: 'Mathematical Techniques B',
  level: 'University (Warwick EC140)',
  aliases: ['mathematical techniques', 'mathematical techniques b', 'maths techniques', 'math techniques', 'ec140', 'mathematical methods', 'maths for economics'],
  topics: [
    { id: 'foundations', title: 'Foundations', lessons: [
      { id: 'wmt-algebra', title: 'Algebra, equations and inequalities', spec: ['EC140'] },
      { id: 'wmt-functions', title: 'Functions, graphs and inverses', spec: ['EC140'] },
      { id: 'wmt-exp-log', title: 'Exponentials, logarithms and growth', spec: ['EC140'] },
      { id: 'wmt-series', title: 'Sequences, series and present value', spec: ['EC140'] },
    ] },
    { id: 'one-variable', title: 'Calculus of one variable', lessons: [
      { id: 'wmt-derivative', title: 'Limits, continuity and the derivative', spec: ['EC140'] },
      { id: 'wmt-diff-rules', title: 'Rules of differentiation', spec: ['EC140'] },
      { id: 'wmt-marginal', title: 'Marginal analysis and elasticity', spec: ['EC140'] },
      { id: 'wmt-optim1', title: 'Optimisation in one variable', spec: ['EC140'] },
      { id: 'wmt-concavity', title: 'Concavity, convexity and global optima', spec: ['EC140'] },
      { id: 'wmt-taylor', title: 'Approximation and Taylor’s theorem', spec: ['EC140'] },
    ] },
    { id: 'several-variables', title: 'Calculus of several variables', lessons: [
      { id: 'wmt-partial', title: 'Partial derivatives', spec: ['EC140'] },
      { id: 'wmt-total-diff', title: 'The total differential, the chain rule and implicit differentiation', spec: ['EC140'] },
      { id: 'wmt-homogeneous', title: 'Homogeneous functions and Euler’s theorem', spec: ['EC140'] },
      { id: 'wmt-optim2', title: 'Unconstrained optimisation in two variables', spec: ['EC140'] },
      { id: 'wmt-lagrange', title: 'Constrained optimisation: Lagrange multipliers', spec: ['EC140'] },
      { id: 'wmt-envelope', title: 'Shadow prices and the envelope theorem', spec: ['EC140'] },
      { id: 'wmt-inequality', title: 'Inequality constraints and corner solutions', spec: ['EC140'] },
    ] },
    { id: 'integration', title: 'Integration', lessons: [
      { id: 'wmt-integration', title: 'Integration: antiderivatives and rules', spec: ['EC140'] },
      { id: 'wmt-definite', title: 'Definite integrals and their uses in economics', spec: ['EC140'] },
    ] },
    { id: 'matrices', title: 'Matrices', lessons: [
      { id: 'wmt-matrices', title: 'Matrices and systems of linear equations', spec: ['EC140'] },
      { id: 'wmt-determinants', title: 'Determinants, inverses and Cramer’s rule', spec: ['EC140'] },
    ] },
  ],
};
