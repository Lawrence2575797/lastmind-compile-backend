/* Lesson: Vectors in two and three dimensions (Edexcel A level 9MA0, P10.1, P10.2, P10.3, P10.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-vectors',
    subject: 'maths-a',
    title: 'Vectors in two and three dimensions',
    spec: ['P10.1', 'P10.2', 'P10.3', 'P10.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Writing vectors' },
      { id: 'a-1', type: 'p', lines: ['A <b>vector</b> has size and direction; a <b>scalar</b> has size only',
        '$\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$ are unit vectors along the $x$, $y$, $z$ axes',
        '>$3\\mathbf{i} - 4\\mathbf{j} + 2\\mathbf{k} = \\begin{pmatrix} 3 \\\\ -4 \\\\ 2 \\end{pmatrix}$ (column form)',
        'Add, subtract and multiply by scalars component by component',
        '>$2\\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix} - \\begin{pmatrix} 4 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} -2 \\\\ 7 \\end{pmatrix}$',
        'Two vectors are <b>parallel</b> if one is a scalar multiple of the other: $2\\mathbf{i} - 3\\mathbf{j}$ and $6\\mathbf{i} - 9\\mathbf{j}$'] },
      { id: 'a-fig', type: 'fig', geo: { w: 320, h: 260, view: [-1, 6, -1, 5], axes: true, grid: true, items: [
        { t: 'vec', a: [0, 0], b: [4, 1], color: G, label: 'a', pos: 's' }, { t: 'vec', a: [4, 1], b: [5, 4], color: B, label: 'b', pos: 'e' }, { t: 'vec', a: [0, 0], b: [5, 4], color: R, label: 'a + b', pos: 'nw' }] },
        alt: 'Triangle law: vector a followed by vector b gives the resultant a + b from the start of a to the end of b.' },

      { id: 'b-h', type: 'h', text: 'Magnitude and direction' },
      { id: 'b-1', type: 'p', lines: ['Magnitude by Pythagoras (in 3D, twice)',
        '>$|x\\mathbf{i} + y\\mathbf{j} + z\\mathbf{k}| = \\sqrt{x^2 + y^2 + z^2}$',
        '>$|3\\mathbf{i} - 4\\mathbf{j}| = 5$',
        'A <b>unit vector</b> has magnitude $1$: divide by the magnitude, $\\hat{\\mathbf{a}} = \\dfrac{\\mathbf{a}}{|\\mathbf{a}|}$',
        '>unit vector along $2\\mathbf{i} + \\mathbf{j} - 2\\mathbf{k}$: $\\tfrac{1}{3}(2\\mathbf{i} + \\mathbf{j} - 2\\mathbf{k})$'] },
      { id: 'b-2', type: 'p', lines: ['Direction in 2D: the angle with $\\mathbf{i}$, from $\\tan\\theta = \\dfrac{y}{x}$ (sketch to get the quadrant)',
        '>$3\\mathbf{i} - 4\\mathbf{j}$ makes $53.1°$ below the positive $x$-axis',
        'In 3D, the angle with an axis: $\\cos\\theta_x = \\dfrac{x}{|\\mathbf{a}|}$',
        '>$2\\mathbf{i} + 3\\mathbf{j} - \\mathbf{k}$: $\\cos\\theta_x = \\dfrac{2}{\\sqrt{14}}$, $\\theta_x = 57.7°$'] },

      { id: 'c-h', type: 'h', text: 'Position vectors' },
      { id: 'c-1', type: 'p', lines: ['The <b>position vector</b> of $A$ is $\\overrightarrow{OA} = \\mathbf{a}$, from the origin',
        '>$\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$ (go back to $O$, then out to $B$)',
        '>distance $AB = |\\mathbf{b} - \\mathbf{a}|$',
        '>$A(1, 2, 3)$, $B(4, -2, 15)$: $\\overrightarrow{AB} = 3\\mathbf{i} - 4\\mathbf{j} + 12\\mathbf{k}$, $AB = \\sqrt{9 + 16 + 144} = 13$'] },
      { id: 'c-2', type: 'p', lines: ['Forces are vectors: the <b>resultant</b> is their sum',
        '>$(3\\mathbf{i} + 4\\mathbf{j}) + (-\\mathbf{i} + 2\\mathbf{j}) = 2\\mathbf{i} + 6\\mathbf{j}$ N, magnitude $\\sqrt{40} = 6.32$ N at $71.6°$ to $\\mathbf{i}$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$\\overrightarrow{AB}$ is end minus start',
        'Magnitude squares every component, including negatives',
        'Sketch the vector before quoting a direction angle'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Points $A$ and $B$ have position vectors $\\mathbf{i} + 2\\mathbf{j} + 3\\mathbf{k}$ and $4\\mathbf{i} - 2\\mathbf{j} + 15\\mathbf{k}$. Find $\\overrightarrow{AB}$ and the distance $AB$.', scheme: 'M1 b − a. A1 3i − 4j + 12k. A1 13.' },
      { id: 'q2', marks: 2, tex: 'Find the unit vector in the direction of $2\\mathbf{i} + \\mathbf{j} - 2\\mathbf{k}$.', scheme: 'M1 magnitude 3. A1 ⅓(2i + j − 2k).' },
      { id: 'q3', marks: 3, tex: 'Find the angle between the vector $2\\mathbf{i} + 3\\mathbf{j} - \\mathbf{k}$ and the positive $x$-axis.', scheme: 'B1 magnitude √14. M1 cos θ = 2/√14. A1 57.7°.' },
      { id: 'q4', marks: 2, tex: 'Given that $2\\mathbf{i} + k\\mathbf{j}$ is parallel to $6\\mathbf{i} - 9\\mathbf{j}$, find $k$.', scheme: 'M1 6i − 9j = 3(2i − 3j). A1 k = −3.' },
      { id: 'q5', marks: 4, tex: 'Two forces $(3\\mathbf{i} + 4\\mathbf{j})$ N and $(-\\mathbf{i} + 2\\mathbf{j})$ N act on a particle. Find the magnitude of the resultant force and the angle it makes with $\\mathbf{i}$.', scheme: 'M1 adds: 2i + 6j. A1 √40 = 6.32 N. M1 tan θ = 6/2. A1 71.6°.' },
      { id: 'q6', marks: 3, tex: 'The vector $a\\mathbf{i} + 2a\\mathbf{j}$ has magnitude $10$. Find the possible values of $a$, in surd form.', scheme: 'M1 a² + 4a² = 100. A1 a² = 20. A1 a = ±2√5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
