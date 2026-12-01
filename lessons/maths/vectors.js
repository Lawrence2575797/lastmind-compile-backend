/* Lesson: Vectors (Edexcel GCSE Higher, G24, G25). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var O = [0, 0], A = [5, 1], Bv = [1.6, 4.2], Mid = [(A[0] + Bv[0]) / 2, (A[1] + Bv[1]) / 2];
  var LESSON = {
    id: 'vectors',
    subject: 'maths',
    title: 'Vectors',
    spec: ['G24', 'G25'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What a vector is' },
      { id: 'a-1', type: 'p', lines: ['A <b>vector</b> has a size and a direction: a movement, not a position',
        'As a column vector: $\\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$ means $3$ right and $1$ down',
        'As a letter: printed bold $\\mathbf{a}$, handwritten underlined $\\underline{a}$',
        '$\\overrightarrow{AB}$ means the journey from $A$ to $B$',
        '>$\\overrightarrow{BA} = -\\overrightarrow{AB}$: same length, opposite direction'] },

      { id: 'b-h', type: 'h', text: 'Adding, subtracting, multiplying' },
      { id: 'b-1', type: 'p', lines: ['Add or subtract the matching numbers',
        '>$$\\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix} + \\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$$',
        'Multiplying by a number scales the length',
        '>$$2\\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ -2 \\end{pmatrix}$$',
        '>>$2\\mathbf{a}$ is parallel to $\\mathbf{a}$ and twice as long; $-\\mathbf{a}$ points backwards'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 420, h: 280, view: [-0.6, 7, -0.8, 4.4], grid: true,
        items: [
          { t: 'vec', a: [0, 0], b: [3, 1], color: G, label: 'a', pos: 'se' },
          { t: 'vec', a: [3, 1], b: [4, 4], color: B, label: 'b', pos: 'e' },
          { t: 'vec', a: [0, 0], b: [4, 4], color: M, dash: true, label: 'a + b', pos: 'nw' },
        ] },
        callouts: [
          { at: [2, 2], lines: ['Nose to tail: do $\\mathbf{a}$, then $\\mathbf{b}$', '>the shortcut is $\\mathbf{a} + \\mathbf{b}$'] },
        ],
        alt: 'Vector a goes 3 right and 1 up; vector b starts where a ends and goes 1 right and 3 up. The dashed vector a + b goes straight from the start of a to the end of b.' },

      { id: 'c-h', type: 'h', text: 'Journeys in a shape' },
      { id: 'c-1', type: 'p', lines: ['To find a vector between two points, travel along known vectors',
        '>going with an arrow: add it; going against an arrow: subtract it'] },
      { id: 'c-fig', type: 'fig', geo: {
        w: 420, h: 330, view: [-0.6, 6.6, -0.8, 5],
        items: [
          { t: 'vec', a: O, b: A, color: G, label: 'a', pos: 's' },
          { t: 'vec', a: O, b: Bv, color: B, label: 'b', pos: 'w' },
          { t: 'vec', a: A, b: Bv, color: M },
          { t: 'vec', a: O, b: Mid, color: M, dash: true },
          { t: 'dot', at: O, color: 'ink', label: 'O', pos: 'sw' }, { t: 'dot', at: A, color: G, label: 'A', pos: 'e' }, { t: 'dot', at: Bv, color: B, label: 'B', pos: 'n' }, { t: 'dot', at: Mid, color: M, label: 'M', pos: 'ne' },
        ] },
        callouts: [
          { at: [(A[0] + Mid[0]) / 2, (A[1] + Mid[1]) / 2], lines: ['$\\overrightarrow{AB}$: back along $\\mathbf{a}$, then along $\\mathbf{b}$', '>$\\overrightarrow{AB} = -\\mathbf{a} + \\mathbf{b} = \\mathbf{b} - \\mathbf{a}$'] },
          { at: [Mid[0] / 2, Mid[1] / 2], lines: ['$M$ is the midpoint of $AB$', '>$\\overrightarrow{OM} = \\mathbf{a} + \\tfrac{1}{2}(\\mathbf{b} - \\mathbf{a}) = \\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b})$'] },
        ],
        alt: 'Triangle OAB with OA = a and OB = b. The vector AB goes from A to B. M is the midpoint of AB, with a dashed vector from O to M.' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'A point dividing a line in a ratio', lines: ['$P$ is on $AB$ with $AP : PB = 1 : 2$. Find $\\overrightarrow{OP}$',
        '>$AP$ is $\\tfrac{1}{3}$ of $AB$ (ratio parts $1 + 2 = 3$)',
        '>$$\\begin{aligned} \\overrightarrow{OP} &= \\overrightarrow{OA} + \\tfrac{1}{3}\\overrightarrow{AB} \\\\ &= \\mathbf{a} + \\tfrac{1}{3}(\\mathbf{b} - \\mathbf{a}) \\\\ &= \\tfrac{2}{3}\\mathbf{a} + \\tfrac{1}{3}\\mathbf{b} \\end{aligned}$$'] },

      { id: 'd-h', type: 'h', text: 'Proofs: parallel and in a straight line' },
      { id: 'd-1', type: 'p', lines: ['Two vectors are <b>parallel</b> if one is a number times the other',
        '>$4\\mathbf{a} + 6\\mathbf{b} = 2(2\\mathbf{a} + 3\\mathbf{b})$: parallel, and twice as long',
        'Three points are <b>collinear</b> (on one straight line) if',
        '>two of the vectors between them are parallel, and',
        '>they share a point',
        '>>e.g. $\\overrightarrow{AC} = 3\\overrightarrow{AB}$: parallel and both start at $A$'] },
      { id: 'd-ex1', type: 'box', kind: 'example', title: 'Proving collinear', lines: ['$\\overrightarrow{OA} = \\mathbf{a}$, $\\overrightarrow{OB} = \\mathbf{b}$, $\\overrightarrow{OC} = 3\\mathbf{b} - 2\\mathbf{a}$. Prove $A$, $B$, $C$ lie on a straight line.',
        '>$\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$',
        '>$\\overrightarrow{AC} = -\\mathbf{a} + 3\\mathbf{b} - 2\\mathbf{a} = 3\\mathbf{b} - 3\\mathbf{a} = 3(\\mathbf{b} - \\mathbf{a})$',
        '>>$\\overrightarrow{AC} = 3\\overrightarrow{AB}$, so they are parallel, and they share point $A$: collinear'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Remember', ordered: true, lines: ['With the arrow: $+$; against it: $-$',
        '$\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}$',
        'Ratio $m : n$ along a line: go $\\dfrac{m}{m + n}$ of the way',
        'Parallel: one is a multiple of the other',
        'Collinear: parallel plus a shared point'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: '$\\mathbf{a} = \\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$. Find $2\\mathbf{a} + \\mathbf{b}$ and $\\mathbf{a} - 3\\mathbf{b}$.', scheme: 'Answer (4, 2) and (9, −13) as column vectors. B1 for each.' },
      { id: 'q2', marks: 1, tex: '$\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OB} = \\mathbf{b}$. Write $\\overrightarrow{AB}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.', scheme: 'Answer b − a. B1.' },
      { id: 'q3', marks: 2, tex: 'With $\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OB} = \\mathbf{b}$, $M$ is the midpoint of $AB$. Find $\\overrightarrow{OM}$ in its simplest form.', scheme: 'Answer ½(a + b). M1 for a + ½(b − a). A1 for ½a + ½b.' },
      { id: 'q4', marks: 3, tex: '$P$ lies on $AB$ with $AP : PB = 2 : 3$. With $\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OB} = \\mathbf{b}$, find $\\overrightarrow{OP}$.', scheme: 'Answer (3/5)a + (2/5)b. B1 for AP = (2/5)AB. M1 for a + (2/5)(b − a). A1 for 3/5 a + 2/5 b.' },
      { id: 'q5', marks: 2, tex: '$\\overrightarrow{XY} = 2\\mathbf{a} + 4\\mathbf{b}$ and $\\overrightarrow{ZW} = \\mathbf{a} + 2\\mathbf{b}$. What two facts does this tell you about $XY$ and $ZW$?', scheme: 'B1 for parallel. B1 for XY is twice the length of ZW (XY = 2ZW).' },
      { id: 'q6', marks: 4, tex: '$\\overrightarrow{OA} = \\mathbf{a}$, $\\overrightarrow{OB} = \\mathbf{b}$ and $\\overrightarrow{OC} = 3\\mathbf{b} - 2\\mathbf{a}$. Prove that $A$, $B$ and $C$ lie on a straight line.', scheme: 'B1 for AB = b − a. M1 for AC = −a + 3b − 2a. A1 for AC = 3(b − a) = 3AB. B1 for conclusion: parallel with common point A, so collinear.' },
      { id: 'q7', marks: 2, tex: 'The vectors $\\begin{pmatrix} 2 \\\\ k \\end{pmatrix}$ and $\\begin{pmatrix} 6 \\\\ 9 \\end{pmatrix}$ are parallel. Find $k$.', scheme: 'Answer k = 3. M1 for scale factor 3 (6 ÷ 2). A1 for 3.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
