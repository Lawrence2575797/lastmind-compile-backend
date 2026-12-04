/* Lesson: Straight lines (Edexcel A level 9MA0, P3.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'al-straight-lines',
    subject: 'maths-a',
    title: 'Straight lines',
    spec: ['P3.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Gradient' },
      { id: 'a-1', type: 'p', lines: ['The gradient is how much $y$ changes for each $1$ that $x$ increases',
        '>between $(x_1, y_1)$ and $(x_2, y_2)$: $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$',
        '>a straight line has the same gradient everywhere, which is what makes it straight'] },

      { id: 'b-h', type: 'h', text: 'Equations of a line' },
      { id: 'b-1', type: 'p', lines: ['A point $(x, y)$ is on the line through $(x_1, y_1)$ with gradient $m$ exactly when the gradient from $(x_1, y_1)$ to it is $m$',
        '>$\\dfrac{y - y_1}{x - x_1} = m$, so $y - y_1 = m(x - x_1)$',
        '>this is the quickest form to use when you know a point and the gradient',
        'Other forms',
        '>$y = mx + c$: gradient $m$, $y$-intercept $c$',
        '>$ax + by + c = 0$ with $a, b, c$ integers: asked for in many questions; rearrange and clear fractions'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'The line through (−2, 5) and (4, 1)', lines: ['$m = \\dfrac{1 - 5}{4 - (-2)} = -\\dfrac{4}{6} = -\\dfrac{2}{3}$',
        '>$y - 5 = -\\dfrac{2}{3}(x + 2)$',
        '>multiply by $3$: $3y - 15 = -2x - 4$',
        '>$2x + 3y - 11 = 0$'] },

      { id: 'c-h', type: 'h', text: 'Parallel and perpendicular lines' },
      { id: 'c-1', type: 'p', lines: ['Parallel lines have equal gradients',
        'Perpendicular lines have gradients that multiply to $-1$: $m_1 m_2 = -1$, so $m_2 = -\\dfrac{1}{m_1}$',
        '>why: turning a step of ($1$ across, $m$ up) through $90°$ gives a step of ($m$ back, $1$ up), so the new gradient is $\\dfrac{1}{-m}$'] },
      { id: 'c-fig', type: 'fig', geo: { w: 360, h: 320, view: [-1, 7, -1, 6], axes: true, grid: true, items: [
        { t: 'seg', a: [0, 1], b: [6, 4], color: G, w: 2.4 }, { t: 'seg', a: [2, 2], b: [4, 2], color: M, dash: true }, { t: 'seg', a: [4, 2], b: [4, 3], color: M, dash: true },
        { t: 'text', at: [3, 2], text: '2', pos: 's' }, { t: 'text', at: [4, 2.5], text: '1', pos: 'e' },
        { t: 'seg', a: [3, 2.5], b: [1.5, 5.5], color: B, w: 2.4 }, { t: 'seg', a: [3, 2.5], b: [2, 2.5], color: M, dash: true }, { t: 'seg', a: [2, 2.5], b: [2, 4.5], color: M, dash: true },
        { t: 'text', at: [2.5, 2.5], text: '1', pos: 's' }, { t: 'text', at: [2, 3.5], text: '2', pos: 'w' },
        { t: 'angle', at: [3, 2.5], a: [6, 4], b: [1.5, 5.5], right: true },
        { t: 'text', at: [6, 4], text: 'gradient ½', color: G, pos: 'e' }, { t: 'text', at: [1.5, 5.5], text: 'gradient −2', color: B, pos: 'e' }] },
        alt: 'A line of gradient ½ (2 across, 1 up) and a perpendicular line of gradient −2 (1 back, 2 up), meeting at a right angle: ½ × (−2) = −1.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'The perpendicular bisector of A(1, 3) and B(7, −1)', lines: ['Midpoint: $\\left(\\dfrac{1 + 7}{2}, \\dfrac{3 - 1}{2}\\right) = (4, 1)$',
        'Gradient $AB = \\dfrac{-4}{6} = -\\dfrac{2}{3}$, so the perpendicular gradient is $\\dfrac{3}{2}$',
        '$y - 1 = \\dfrac{3}{2}(x - 4)$, so $2y - 2 = 3x - 12$: $3x - 2y - 10 = 0$'] },

      { id: 'd-h', type: 'h', text: 'Lengths, areas and models' },
      { id: 'd-1', type: 'p', lines: ['Distance between two points: Pythagoras, $\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$',
        'Area of a triangle: find a base and the perpendicular height, often using where lines meet the axes',
        'A straight-line model $y = mx + c$: $m$ is the rate of change, $c$ the starting value; check it is sensible outside the data'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$ax + by + c = 0$ needs integers',
        'Perpendicular: negative reciprocal, not just a sign change',
        'Use $y - y_1 = m(x - x_1)$ with the point you were given'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Find the equation of the line through $(3, -2)$ that is perpendicular to $2x - 5y + 7 = 0$. Give your answer in the form $ax + by + c = 0$, where $a, b, c$ are integers.', scheme: 'Answer 5x + 2y − 11 = 0. B1 gradient of given line 2/5. M1 perpendicular gradient −5/2 used with (3, −2). A1 5x + 2y − 11 = 0.' },
      { id: 'q2', marks: 4, tex: 'The points $A(-1, 4)$ and $B(5, 8)$. Find the equation of the perpendicular bisector of $AB$.', scheme: 'Answer y = −(3/2)x + 9 (or 3x + 2y − 18 = 0). B1 midpoint (2, 6). B1 gradient AB = 2/3. M1 gradient −3/2 through (2, 6). A1 3x + 2y − 18 = 0.' },
      { id: 'q3', marks: 5, tex: 'The line $l_1$ has equation $y = 2x - 3$. The line $l_2$ passes through $(0, 7)$ and is perpendicular to $l_1$. (a) Find the coordinates of the point where $l_1$ and $l_2$ meet. (b) Find the area of the triangle formed by $l_1$, $l_2$ and the $y$-axis.', scheme: '(a) Answer (4, 5). B1 l2: y = −x/2 + 7. M1 2x − 3 = −x/2 + 7. A1 x = 4, y = 5. (b) Answer 20. M1 base on the y-axis from −3 to 7, length 10, height 4. A1 ½ × 10 × 4 = 20.' },
      { id: 'q4', marks: 3, tex: 'Show that the triangle with vertices $P(1, 1)$, $Q(4, 3)$ and $R(2, 6)$ has a right angle at $Q$.', scheme: 'M1 gradients PQ = 2/3 and QR = 3/(−2) = −3/2. M1 product (2/3)(−3/2). A1 = −1, so PQ ⊥ QR and angle PQR = 90°.' },
      { id: 'q5', marks: 3, tex: 'The cost $C$ (£) of hiring a van for $d$ days is modelled by a straight line. A 2-day hire costs £130 and a 5-day hire costs £265. Find $C$ in terms of $d$ and interpret the gradient.', scheme: 'Answer C = 45d + 40. M1 gradient (265 − 130)/3 = 45. A1 C = 45d + 40. B1 gradient: each extra day costs £45.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
