/* A level Mathematics (Pearson Edexcel 9MA0): the topics, and the lessons in each, in teaching order.
   Spec references: P = Pure (Papers 1 and 2), S = Statistics and M = Mechanics (Paper 3), numbered as in src/constants/mathsSpecALevel.ts.
   Lesson ids start al- so they never clash with the GCSE lessons. Each lesson is a file beside this one and teaches its own prerequisites.
   Questions are in the style of the papers, with M/A/B mark schemes.
   Built by scripts/build-lessons.js into lastmind-frontend/assets/lessons/maths-a/ (for the site) and src/constants/lessons/generated.ts (for the tutor). */
module.exports = {
  subject: 'maths-a',
  title: 'Maths',
  level: 'A-level (Edexcel 9MA0)',
  topics: [
    { id: 'al-t-proof', title: 'Proof', lessons: [
      { id: 'al-proof', title: 'Proof by deduction, exhaustion and counter-example', spec: ['P1'] },
      { id: 'al-proof-contradiction', title: 'Proof by contradiction', spec: ['P1'] },
    ] },
    { id: 'al-t-algebra', title: 'Algebra and functions', lessons: [
      { id: 'al-indices-surds', title: 'Indices and surds', spec: ['P2.1', 'P2.2'] },
      { id: 'al-quadratics', title: 'Quadratics and the discriminant', spec: ['P2.3'] },
      { id: 'al-simultaneous', title: 'Simultaneous equations', spec: ['P2.4'] },
      { id: 'al-inequalities', title: 'Inequalities and regions', spec: ['P2.5'] },
      { id: 'al-polynomials', title: 'Polynomials, algebraic division and the factor theorem', spec: ['P2.6'] },
      { id: 'al-curve-sketching', title: 'Sketching curves and proportion', spec: ['P2.7'] },
      { id: 'al-modulus', title: 'The modulus function', spec: ['P2.7'] },
      { id: 'al-functions', title: 'Functions: domain, range, composite and inverse', spec: ['P2.8', 'P2.11'] },
      { id: 'al-transformations', title: 'Transformations of graphs', spec: ['P2.9'] },
      { id: 'al-partial-fractions', title: 'Algebraic fractions and partial fractions', spec: ['P2.6', 'P2.10'] },
    ] },
    { id: 'al-t-coord', title: 'Coordinate geometry', lessons: [
      { id: 'al-straight-lines', title: 'Straight lines', spec: ['P3.1'] },
      { id: 'al-circles', title: 'Circles', spec: ['P3.2'] },
      { id: 'al-parametric', title: 'Parametric equations', spec: ['P3.3', 'P3.4'] },
    ] },
    { id: 'al-t-series', title: 'Sequences and series', lessons: [
      { id: 'al-binomial', title: 'The binomial expansion', spec: ['P4.1'] },
      { id: 'al-binomial-rational', title: 'The binomial expansion for any rational n', spec: ['P4.1'] },
      { id: 'al-sequences', title: 'Sequences, recurrence relations and sigma notation', spec: ['P4.2', 'P4.3', 'P4.4'] },
      { id: 'al-arithmetic', title: 'Arithmetic sequences and series', spec: ['P4.5', 'P4.7'] },
      { id: 'al-geometric', title: 'Geometric sequences and series', spec: ['P4.6', 'P4.7'] },
    ] },
    { id: 'al-t-trig', title: 'Trigonometry', lessons: [
      { id: 'al-trig-triangles', title: 'Sine rule, cosine rule and area', spec: ['P5.1'] },
      { id: 'al-radians', title: 'Radians, arcs and sectors', spec: ['P5.1'] },
      { id: 'al-trig-graphs', title: 'Trigonometric graphs and exact values', spec: ['P5.1', 'P5.3'] },
      { id: 'al-small-angles', title: 'Small angle approximations', spec: ['P5.2'] },
      { id: 'al-trig-equations', title: 'Identities and solving trigonometric equations', spec: ['P5.5', 'P5.7'] },
      { id: 'al-reciprocal-trig', title: 'Sec, cosec and cot', spec: ['P5.4', 'P5.5'] },
      { id: 'al-inverse-trig', title: 'Inverse trigonometric functions', spec: ['P5.4'] },
      { id: 'al-compound-angles', title: 'Compound and double angle formulae', spec: ['P5.6', 'P5.8'] },
      { id: 'al-harmonic-form', title: 'R cos(θ ± α) and modelling with trigonometry', spec: ['P5.6', 'P5.9'] },
    ] },
    { id: 'al-t-explog', title: 'Exponentials and logarithms', lessons: [
      { id: 'al-exponentials', title: 'Exponential functions and e', spec: ['P6.1', 'P6.2'] },
      { id: 'al-logarithms', title: 'Logarithms and their laws', spec: ['P6.3', 'P6.4', 'P6.5', 'P6.6'] },
      { id: 'al-log-graphs', title: 'Logarithmic graphs: reducing to a straight line', spec: ['P6.7'] },
      { id: 'al-exp-models', title: 'Exponential models', spec: ['P6.8'] },
    ] },
    { id: 'al-t-diff', title: 'Differentiation', lessons: [
      { id: 'al-first-principles', title: 'Differentiation from first principles', spec: ['P7.1', 'P7.2'] },
      { id: 'al-differentiating-powers', title: 'Differentiating powers, tangents and normals', spec: ['P7.3', 'P7.5'] },
      { id: 'al-stationary-points', title: 'Stationary points, increasing functions and the second derivative', spec: ['P7.1', 'P7.5'] },
      { id: 'al-diff-functions', title: 'Differentiating exponentials, logarithms and trigonometric functions', spec: ['P7.3'] },
      { id: 'al-chain-product-quotient', title: 'The chain, product and quotient rules', spec: ['P7.4'] },
      { id: 'al-implicit-parametric', title: 'Parametric and implicit differentiation', spec: ['P7.6'] },
      { id: 'al-rates-of-change', title: 'Connected rates of change and forming differential equations', spec: ['P7.5', 'P7.7'] },
    ] },
    { id: 'al-t-int', title: 'Integration', lessons: [
      { id: 'al-integration', title: 'Integrating powers of x', spec: ['P8.1', 'P8.2'] },
      { id: 'al-definite-area', title: 'Definite integrals and areas', spec: ['P8.3', 'P8.4'] },
      { id: 'al-integrating-functions', title: 'Integrating exponentials, 1/x and trigonometric functions', spec: ['P8.2'] },
      { id: 'al-substitution', title: 'Integration by substitution', spec: ['P8.5'] },
      { id: 'al-by-parts', title: 'Integration by parts', spec: ['P8.5'] },
      { id: 'al-int-partial-fractions', title: 'Integration with partial fractions and trigonometric identities', spec: ['P8.2', 'P8.6'] },
      { id: 'al-differential-equations', title: 'Solving differential equations', spec: ['P8.7', 'P8.8'] },
    ] },
    { id: 'al-t-numerical', title: 'Numerical methods', lessons: [
      { id: 'al-locating-roots', title: 'Locating roots', spec: ['P9.1'] },
      { id: 'al-iteration', title: 'Iteration', spec: ['P9.2'] },
      { id: 'al-newton-raphson', title: 'The Newton–Raphson method', spec: ['P9.2', 'P9.4'] },
      { id: 'al-trapezium-rule', title: 'The trapezium rule', spec: ['P9.3'] },
    ] },
    { id: 'al-t-vectors', title: 'Vectors', lessons: [
      { id: 'al-vectors', title: 'Vectors in two and three dimensions', spec: ['P10.1', 'P10.2', 'P10.3', 'P10.4'] },
      { id: 'al-vector-geometry', title: 'Solving geometric problems with vectors', spec: ['P10.3', 'P10.5'] },
    ] },
    { id: 'al-t-stats-data', title: 'Statistics: sampling and data', lessons: [
      { id: 'al-sampling', title: 'Sampling and the large data set', spec: ['S1'] },
      { id: 'al-averages-spread', title: 'Measures of location and spread', spec: ['S2.3'] },
      { id: 'al-data-diagrams', title: 'Representing data and outliers', spec: ['S2.1', 'S2.4'] },
      { id: 'al-correlation', title: 'Correlation and regression', spec: ['S2.2'] },
    ] },
    { id: 'al-t-stats-prob', title: 'Statistics: probability and distributions', lessons: [
      { id: 'al-probability', title: 'Probability', spec: ['S3.1'] },
      { id: 'al-conditional', title: 'Conditional probability', spec: ['S3.2'] },
      { id: 'al-binomial-distribution', title: 'Discrete distributions and the binomial distribution', spec: ['S4.1', 'S4.2'] },
      { id: 'al-normal', title: 'The normal distribution', spec: ['S4.3'] },
    ] },
    { id: 'al-t-stats-hyp', title: 'Statistics: hypothesis testing', lessons: [
      { id: 'al-hypothesis-binomial', title: 'Hypothesis testing with the binomial distribution', spec: ['S5.1', 'S5.2'] },
      { id: 'al-hypothesis-normal', title: 'Testing a normal mean and testing correlation', spec: ['S5.2', 'S5.3'] },
    ] },
    { id: 'al-t-kinematics', title: 'Mechanics: kinematics', lessons: [
      { id: 'al-modelling-units', title: 'Modelling in mechanics, quantities and units', spec: ['M6'] },
      { id: 'al-motion-graphs', title: 'Motion graphs', spec: ['M7.1', 'M7.2'] },
      { id: 'al-suvat', title: 'Constant acceleration (suvat)', spec: ['M7.3'] },
      { id: 'al-variable-acceleration', title: 'Variable acceleration and motion in two dimensions', spec: ['M7.4'] },
      { id: 'al-projectiles', title: 'Projectiles', spec: ['M7.5'] },
    ] },
    { id: 'al-t-forces', title: 'Mechanics: forces and moments', lessons: [
      { id: 'al-forces', title: 'Forces and Newton’s laws', spec: ['M8.1', 'M8.2', 'M8.3'] },
      { id: 'al-connected-particles', title: 'Connected particles and pulleys', spec: ['M8.4'] },
      { id: 'al-resolving', title: 'Resolving forces and inclined planes', spec: ['M8.5'] },
      { id: 'al-friction', title: 'Friction', spec: ['M8.6'] },
      { id: 'al-moments', title: 'Moments', spec: ['M9'] },
    ] },
  ],
};
