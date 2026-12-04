/* Lesson: Solving geometric problems with vectors (Edexcel A level 9MA0, P10.3, P10.5). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-vector-geometry',
    subject: 'maths-a',
    title: 'Solving geometric problems with vectors',
    spec: ['P10.3', 'P10.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Routes and ratios' },
      { id: 'a-1', type: 'p', lines: ['Any route from one point to another gives the same vector',
        '>$\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{BC}$',
        'A point dividing $AB$ in the ratio $m : n$ is $\\dfrac{m}{m + n}$ of the way from $A$',
        '>$\\mathbf{p} = \\mathbf{a} + \\dfrac{m}{m + n}(\\mathbf{b} - \\mathbf{a})$',
        '>midpoint: $\\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b})$',
        '>$A(2, -1, 4)$, $B(8, 5, 1)$, $AP : PB = 2 : 1$: $\\mathbf{p} = \\mathbf{a} + \\tfrac{2}{3}(6\\mathbf{i} + 6\\mathbf{j} - 3\\mathbf{k}) = 6\\mathbf{i} + 3\\mathbf{j} + 2\\mathbf{k}$'] },
      { id: 'a-2', type: 'p', lines: ['Parallelogram $ABCD$: $\\overrightarrow{AD} = \\overrightarrow{BC}$, so $\\mathbf{d} = \\mathbf{a} + \\mathbf{c} - \\mathbf{b}$',
        '>$A(1, 2, 0)$, $B(4, 3, 1)$, $C(6, 7, 3)$: $D(3, 6, 2)$'] },

      { id: 'b-h', type: 'h', text: 'Proving results' },
      { id: 'b-1', type: 'p', lines: ['<b>Collinear</b> points: $\\overrightarrow{AB} = k\\overrightarrow{BC}$ (parallel) <b>and</b> they share the point $B$',
        '>$A(1, 1)$, $B(3, 5)$, $C(6, 11)$: $\\overrightarrow{AB} = 2\\mathbf{i} + 4\\mathbf{j}$, $\\overrightarrow{BC} = 3\\mathbf{i} + 6\\mathbf{j} = \\tfrac{3}{2}\\overrightarrow{AB}$',
        'Lengths: compare magnitudes (isosceles triangles, rhombuses)'] },
      { id: 'b-fig', type: 'fig', geo: { w: 320, h: 260, view: [-0.5, 6.5, -0.6, 4.6], items: [
        { t: 'poly', pts: [[0, 0], [6, 0], [2, 4]], color: B, w: 2 },
        { t: 'seg', a: [1, 2], b: [4, 2], color: R, w: 2.4 },
        { t: 'vec', a: [0, 0], b: [2, 4], color: G, label: 'a', pos: 'w' }, { t: 'vec', a: [0, 0], b: [6, 0], color: G, label: 'b', pos: 's' },
        { t: 'dot', at: [1, 2], label: 'M', pos: 'w' }, { t: 'dot', at: [4, 2], label: 'N', pos: 'e' },
        { t: 'text', at: [0, 0], text: 'O', pos: 'sw' }, { t: 'text', at: [2, 4], text: 'A', pos: 'n' }, { t: 'text', at: [6, 0], text: 'B', pos: 'se' }] },
        alt: 'Triangle OAB with OA = a and OB = b; M and N are the midpoints of OA and AB, and MN is parallel to OB and half its length.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'The midpoint theorem', lines: ['$M$, $N$ are midpoints of $OA$, $AB$',
        '>$\\overrightarrow{OM} = \\tfrac{1}{2}\\mathbf{a}$, $\\overrightarrow{ON} = \\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b})$',
        '>$\\overrightarrow{MN} = \\overrightarrow{ON} - \\overrightarrow{OM} = \\tfrac{1}{2}\\mathbf{b}$',
        '>so $MN$ is parallel to $OB$ and half as long'] },

      { id: 'c-h', type: 'h', text: 'Forces' },
      { id: 'c-1', type: 'p', lines: ['A particle is in <b>equilibrium</b> when the resultant force is zero: the $\\mathbf{i}$ parts add to $0$ and the $\\mathbf{j}$ parts add to $0$',
        '>$(2\\mathbf{i} - 3\\mathbf{j}) + (a\\mathbf{i} + 5\\mathbf{j}) + (-4\\mathbf{i} + b\\mathbf{j}) = \\mathbf{0}$: $a = 2$, $b = -2$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['For collinearity, say both “parallel” and “common point”',
        'Write each vector in terms of the given ones before comparing',
        'Ratios: check which end you measure from'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: '$ABCD$ is a parallelogram with $A(1, 2, 0)$, $B(4, 3, 1)$ and $C(6, 7, 3)$. Find the coordinates of $D$.', scheme: 'M1 AD = BC. A1 BC = 2i + 4j + 2k. A1 D(3, 6, 2).' },
      { id: 'q2', marks: 3, tex: '$A$ is $(2, -1, 4)$ and $B$ is $(8, 5, 1)$. The point $P$ lies on $AB$ with $AP : PB = 2 : 1$. Find the coordinates of $P$.', scheme: 'M1 AB = 6i + 6j − 3k. M1 a + ⅔AB. A1 (6, 3, 2).' },
      { id: 'q3', marks: 3, tex: 'Show that the points $A(1, 1)$, $B(3, 5)$ and $C(6, 11)$ are collinear.', scheme: 'M1 AB = 2i + 4j, BC = 3i + 6j. A1 BC = 3/2 AB, so parallel. A1 common point B, so collinear.' },
      { id: 'q4', marks: 3, tex: 'Show that the triangle with vertices $P(2, 0, 1)$, $Q(4, 3, 7)$ and $R(-1, 6, 3)$ is isosceles.', scheme: 'M1 finds two side lengths. A1 PQ = √49 = 7, PR = √49 = 7. A1 two equal sides (QR = √50), so isosceles.' },
      { id: 'q5', marks: 4, tex: '$OAB$ is a triangle with $\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OB} = \\mathbf{b}$. $M$ and $N$ are the midpoints of $OA$ and $AB$. Prove that $MN$ is parallel to $OB$ and half its length.', scheme: 'B1 OM = ½a. B1 ON = ½(a + b) (or a + ½(b − a)). M1 MN = ON − OM. A1 ½b, so parallel to OB and half its length.' },
      { id: 'q6', marks: 2, tex: 'A particle is in equilibrium under forces $(2\\mathbf{i} - 3\\mathbf{j})$ N, $(a\\mathbf{i} + 5\\mathbf{j})$ N and $(-4\\mathbf{i} + b\\mathbf{j})$ N. Find $a$ and $b$.', scheme: 'B1 a = 2. B1 b = −2.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
