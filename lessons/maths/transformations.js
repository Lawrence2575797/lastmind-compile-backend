/* Lesson: Transformations (Edexcel GCSE Higher, G7, G8). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var A = [[1, 1], [3, 1], [1, 2]];
  var LESSON = {
    id: 'transformations',
    subject: 'maths',
    title: 'Transformations',
    spec: ['G7', 'G8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Four ways to move a shape' },
      { id: 'a-1', type: 'p', lines: ['The starting shape is the <b>object</b>; where it lands is the <b>image</b>',
        'Translation, reflection and rotation keep the size and shape: the image is congruent',
        'Enlargement changes the size: the image is similar'] },

      { id: 'b-h', type: 'h', text: 'Translation' },
      { id: 'b-1', type: 'p', lines: ['Every point slides the same distance in the same direction',
        'Written as a column vector $\\begin{pmatrix} x \\\\ y \\end{pmatrix}$',
        '>top number: right (positive) or left (negative)',
        '>bottom number: up (positive) or down (negative)',
        '>>$\\begin{pmatrix} -3 \\\\ 4 \\end{pmatrix}$ moves $(2, 5)$ to $(-1, 9)$'] },

      { id: 'c-h', type: 'h', text: 'Reflection and rotation' },
      { id: 'c-fig', type: 'fig', geo: {
        w: 440, h: 400, view: [-4.5, 4.5, -4, 4.2], grid: true, axes: true,
        items: [
          { t: 'seg', a: [-3.8, -3.8], b: [4, 4], color: M, dash: true },
          { t: 'text', at: [3.4, 3.9], text: 'y = x', color: M, small: true },
          { t: 'poly', pts: A, fill: 'greenSoft', color: G, w: 2.4 },
          { t: 'poly', pts: [[1, 1], [1, 3], [2, 1]], fill: 'navySoft', color: B, w: 2.2 },
          { t: 'poly', pts: [[1, -1], [1, -3], [2, -1]], fill: 'mutedSoft', color: M, w: 2.2 },
          { t: 'dot', at: [0, 0], color: 'ink', r: 3.5 },
          { t: 'text', at: [2.1, 1.35], text: 'A', color: G }, { t: 'text', at: [1.35, 2.2], text: 'B', color: B }, { t: 'text', at: [1.35, -2.1], text: 'C', color: M },
        ] },
        callouts: [
          { at: [1.35, 2.2], lines: ['$B$: $A$ reflected in $y = x$', '>each point the same distance from the mirror, on the other side', '>>$(x, y) \\to (y, x)$'] },
          { at: [1.35, -2.1], lines: ['$C$: $A$ rotated $90°$ clockwise about $(0, 0)$', '>$(x, y) \\to (y, -x)$'] },
        ],
        alt: 'Triangle A at (1,1), (3,1), (1,2). Its reflection B in the line y = x is at (1,1), (1,3), (2,1). Its rotation C, 90° clockwise about the origin, is at (1,−1), (1,−3), (2,−1).' },
      { id: 'c-1', type: 'p', lines: ['A <b>reflection</b> is described by its mirror line',
        '>$x = a$ is vertical, $y = b$ horizontal; also $y = x$ and $y = -x$',
        'A <b>rotation</b> needs three things',
        '>the centre, the angle, and the direction (clockwise or anticlockwise)',
        '>>tracing paper: pin it at the centre and turn',
        'Useful rules about the origin',
        '>$90°$ anticlockwise: $(x, y) \\to (-y, x)$',
        '>$180°$: $(x, y) \\to (-x, -y)$'] },

      { id: 'd-h', type: 'h', text: 'Enlargement' },
      { id: 'd-1', type: 'p', lines: ['An enlargement has a <b>centre</b> and a <b>scale factor</b> $k$',
        '>every point moves along a ray from the centre, ending $k$ times as far away'] },
      { id: 'd-fig', type: 'fig', geo: {
        w: 440, h: 360, view: [-3.8, 7, -2.6, 4.8], grid: true, axes: true,
        items: [
          { t: 'seg', a: [-2.5, -2.5], b: [4.5, 4.5], color: M, dash: true, w: 1.2 }, { t: 'seg', a: [-3.5, -3.5 / 3], b: [6.6, 2.2], color: M, dash: true, w: 1.2 }, { t: 'seg', a: [-1.25, -2.5], b: [2.3, 4.6], color: M, dash: true, w: 1.2 },
          { t: 'poly', pts: [[1, 1], [3, 1], [1, 2]], fill: 'greenSoft', color: G, w: 2.4 },
          { t: 'poly', pts: [[2, 2], [6, 2], [2, 4]], fill: 'navySoft', color: B, w: 2.2 },
          { t: 'poly', pts: [[-1, -1], [-3, -1], [-1, -2]], fill: 'mutedSoft', color: M, w: 2.2 },
          { t: 'dot', at: [0, 0], color: 'ink', r: 4 },
        ] },
        callouts: [
          { at: [4, 2.6], lines: ['Scale factor $2$, centre $(0, 0)$', '>each point twice as far from the centre'] },
          { at: [-2, -1.2], lines: ['Scale factor $-1$: through the centre and out the other side', '>the image is upside down'] },
        ],
        alt: 'Triangle at (1,1), (3,1), (1,2), its enlargement by scale factor 2 from the origin at (2,2), (6,2), (2,4), and its enlargement by scale factor −1 at (−1,−1), (−3,−1), (−1,−2). Dashed rays run from the origin through matching corners.' },
      { id: 'd-2', type: 'p', lines: ['$k > 1$: bigger; $0 < k < 1$: smaller (still called an enlargement)',
        '$k$ negative: the image is on the opposite side of the centre, turned upside down',
        'To find the centre from an object and image, draw lines through matching corners: they meet at the centre'] },
      { id: 'd-ex1', type: 'box', kind: 'example', title: 'Centre not at the origin', lines: ['Enlarge $(2, 3)$ by scale factor $-2$, centre $(1, 1)$',
        '>from the centre to the point: $\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$',
        '>multiply by $-2$: $\\begin{pmatrix} -2 \\\\ -4 \\end{pmatrix}$',
        '>>from the centre: $(1 - 2, 1 - 4) = (-1, -3)$'] },

      { id: 'e-h', type: 'h', text: 'Describing a transformation' },
      { id: 'e-1', type: 'p', lines: ['“Describe fully the single transformation” needs every detail, and exactly one transformation',
        '>translation: the column vector',
        '>reflection: the equation of the mirror line',
        '>rotation: centre, angle, direction',
        '>enlargement: centre, scale factor',
        'Points that do not move are <b>invariant</b>',
        '>in a reflection, every point on the mirror line is invariant'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Checklist', ordered: true, lines: ['Translation: vector',
        'Reflection: mirror line',
        'Rotation: centre, angle, direction',
        'Enlargement: centre, scale factor (can be fractional or negative)',
        'Name one transformation only'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'The point $(2, 5)$ is translated by $\\begin{pmatrix} -3 \\\\ 4 \\end{pmatrix}$. Find its image.', scheme: 'Answer (−1, 9). B1.' },
      { id: 'q2', marks: 2, tex: 'Reflect the point $(4, 1)$ in the line $y = x$, and separately in the line $y = -x$.', scheme: 'Answer (1, 4) and (−1, −4). B1 for each.' },
      { id: 'q3', marks: 2, tex: 'Rotate the point $(3, 1)$ through $90°$ anticlockwise about the origin.', scheme: 'Answer (−1, 3). B2 (B1 for (1, −3), the clockwise image).' },
      { id: 'q4', marks: 3, tex: 'Triangle $T$ has vertices $(1, 1)$, $(2, 1)$ and $(1, 3)$. Enlarge it by scale factor $3$, centre $(0, 0)$. By what factor does its area increase?', scheme: 'Answer (3, 3), (6, 3), (3, 9); area × 9. B2 for all three vertices (B1 for two). B1 for 9.' },
      { id: 'q5', marks: 2, tex: 'Enlarge the point $(2, 3)$ by scale factor $-2$, centre $(1, 1)$.', scheme: 'Answer (−1, −3). M1 for vector from centre (1, 2) multiplied by −2. A1 for (−1, −3).' },
      { id: 'q6', marks: 3, tex: 'Triangle $A$ has vertices $(1, 1)$, $(3, 1)$, $(1, 2)$. Triangle $B$ has vertices $(-1, 1)$, $(-1, 3)$, $(-2, 1)$. Describe fully the single transformation that maps $A$ onto $B$.', scheme: 'Answer rotation 90° anticlockwise about (0, 0). B1 for rotation. B1 for 90° anticlockwise. B1 for centre (0, 0). Any extra transformation named: max B2.' },
      { id: 'q7', marks: 3, tex: 'A shape is reflected in $x = 2$ and then in $x = 5$. Describe the single transformation equivalent to these two.', scheme: 'Answer translation by (6, 0). M1 for tracking a point, e.g. (1, 0) → (3, 0) → (7, 0). A1 for translation. A1 for vector (6 over 0).' },
      { id: 'q8', marks: 2, tex: 'Enlarge the point $(4, 2)$ by scale factor $\\tfrac{1}{2}$, centre $(0, 6)$.', scheme: 'Answer (2, 4). M1 for vector from centre (4, −4) halved to (2, −2). A1 for (2, 4).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
