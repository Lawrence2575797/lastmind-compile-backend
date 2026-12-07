/* Warwick EC133 Linear Algebra (first year, 15 CATS, Economics): topics and lessons in teaching order. Built by scripts/build-lessons.js. */
module.exports = {
  subject: 'warwick-linalg',
  title: 'Linear Algebra',
  level: 'University (Warwick EC133)',
  aliases: ['linear algebra', 'ec133', 'linear algebra for economists'],
  topics: [
    { id: 'systems', title: 'Vectors, systems and matrices', lessons: [
      { id: 'wla-vectors', title: 'Vectors in ℝⁿ', spec: ['EC133'] },
      { id: 'wla-systems', title: 'Linear systems and Gaussian elimination', spec: ['EC133'] },
      { id: 'wla-matrices', title: 'Matrix algebra and inverses', spec: ['EC133'] },
      { id: 'wla-determinants', title: 'Determinants', spec: ['EC133'] },
    ] },
    { id: 'spaces', title: 'Vector spaces', lessons: [
      { id: 'wla-spaces', title: 'Vector spaces, subspaces and span', spec: ['EC133'] },
      { id: 'wla-basis', title: 'Linear independence, basis, dimension and rank', spec: ['EC133'] },
      { id: 'wla-linear-maps', title: 'Linear maps, kernel and image', spec: ['EC133'] },
    ] },
    { id: 'eigen', title: 'Eigenvalues and their uses', lessons: [
      { id: 'wla-eigen', title: 'Eigenvalues and eigenvectors', spec: ['EC133'] },
      { id: 'wla-diagonal', title: 'Diagonalisation and dynamic systems', spec: ['EC133'] },
      { id: 'wla-quadratic', title: 'Quadratic forms and definiteness', spec: ['EC133'] },
      { id: 'wla-orthogonal', title: 'Orthogonality, projections and least squares', spec: ['EC133'] },
    ] },
  ],
};
