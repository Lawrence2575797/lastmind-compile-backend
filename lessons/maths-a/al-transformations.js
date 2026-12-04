/* Lesson: Transformations of graphs (Edexcel A level 9MA0, P2.9). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var f = function (x) { return x * (x - 2) * (x - 2) / 2; };
  var LESSON = {
    id: 'al-transformations',
    subject: 'maths-a',
    title: 'Transformations of graphs',
    spec: ['P2.9'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Changes outside the function act on y' },
      { id: 'a-1', type: 'p', lines: ['$y = f(x) + a$: every $y$-value goes up by $a$: a translation by $\\begin{pmatrix} 0 \\\\ a \\end{pmatrix}$',
        '$y = af(x)$: every $y$-value is multiplied by $a$: a stretch parallel to the $y$-axis, scale factor $a$',
        '>points on the $x$-axis stay put ($0 \\times a = 0$)',
        '$y = -f(x)$: a reflection in the $x$-axis',
        'These act exactly as they look, because they are done after $f$'] },

      { id: 'b-h', type: 'h', text: 'Changes inside the function act on x, the opposite way' },
      { id: 'b-1', type: 'p', lines: ['$y = f(x + a)$: a translation by $\\begin{pmatrix} -a \\\\ 0 \\end{pmatrix}$, so to the <b>left</b> for $a > 0$',
        '>why: the new graph reaches the value $f(3)$ when $x + a = 3$, i.e. at $x = 3 - a$: $a$ earlier',
        '$y = f(ax)$: a stretch parallel to the $x$-axis, scale factor $\\dfrac{1}{a}$',
        '>$f(2x)$ reaches $f(6)$ already at $x = 3$: the graph is squashed to half its width',
        '>points on the $y$-axis stay put',
        '$y = f(-x)$: a reflection in the $y$-axis'] },
      { id: 'b-fig', type: 'fig', plots: [
        { x: [-2, 5], y: [-3, 4], w: 280, h: 230, noTicks: true, curves: [{ fn: f, color: G }, { fn: function (x) { return f(x - 1); }, color: B, dash: true }], dots: [{ at: [2, 0], color: G, label: '(2, 0)', pos: 'sw' }, { at: [3, 0], color: B, label: '(3, 0)', pos: 'se' }], labels: [{ at: [-1.6, 3.3], text: 'f(x)  and  f(x − 1) dashed', color: 'ink', pos: 'e' }] },
        { x: [-2, 4], y: [-3, 4], w: 280, h: 230, noTicks: true, curves: [{ fn: f, color: G }, { fn: function (x) { return f(2 * x); }, color: R, dash: true }], dots: [{ at: [2, 0], color: G, label: '(2, 0)', pos: 'se' }, { at: [1, 0], color: R, label: '(1, 0)', pos: 'sw' }], labels: [{ at: [-1.6, 3.3], text: 'f(x)  and  f(2x) dashed', color: 'ink', pos: 'e' }] }],
        alt: 'Left: a cubic f(x) touching the axis at (2, 0), and f(x − 1), the same curve moved 1 to the right, touching at (3, 0). Right: f(x) and f(2x), squashed horizontally by a factor of ½, so the touching point moves from (2, 0) to (1, 0).' },

      { id: 'c-h', type: 'h', text: 'Following a point' },
      { id: 'c-1', type: 'p', lines: ['A point $(p, q)$ on $y = f(x)$ goes to',
        '>$f(x) + a$: $(p, q + a)$; $af(x)$: $(p, aq)$; $-f(x)$: $(p, -q)$',
        '>$f(x + a)$: $(p - a, q)$; $f(ax)$: $\\left(\\dfrac{p}{a}, q\\right)$; $f(-x)$: $(-p, q)$',
        'Asymptotes move in the same way: $y = \\dfrac{1}{x}$ has $x = 0$; $y = \\dfrac{1}{x - 3}$ has $x = 3$'] },

      { id: 'd-h', type: 'h', text: 'Combining transformations' },
      { id: 'd-1', type: 'p', lines: ['Do the inside ($x$) changes and the outside ($y$) changes separately; within each, the order matters',
        '>$y = 3f(x) - 2$: stretch by $3$ <b>then</b> move down $2$ (the $\\times 3$ is applied before the $-2$)',
        '>$y = f(2x + 6)$: stretch by $\\tfrac{1}{2}$ then translate left $3$ (since $f(2(x + 3))$), or translate left $6$ then stretch by $\\tfrac{1}{2}$ (since $f(x + 6)$ with $x$ replaced by $2x$)',
        'Safest: track key points algebraically. $(p, q)$ on $y = f(x)$ is on $y = 3f(2x + 6) - 2$ at $x$ with $2x + 6 = p$: $\\left(\\dfrac{p - 6}{2}, 3q - 2\\right)$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Outside: $y$ changes, as expected',
        'Inside: $x$ changes, the opposite way (subtract to move right; multiply by $a$ to shrink)',
        'Track the axis intercepts, turning points and asymptotes'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'The curve $y = f(x)$ has a maximum point at $(4, 6)$. Write down the coordinates of the maximum point of (a) $y = f(x - 2)$ (b) $y = 3f(x)$ (c) $y = f(2x)$.', scheme: 'B1 (6, 6). B1 (4, 18). B1 (2, 6).' },
      { id: 'q2', marks: 2, tex: 'The curve $y = f(x)$ has a minimum point at $(-2, 5)$. Find the minimum or maximum point of $y = -f(x) + 1$, saying which it is.', scheme: 'B1 (−2, −4). B1 it is a maximum (reflection in the x-axis turns a minimum into a maximum).' },
      { id: 'q3', marks: 4, tex: 'Sketch $y = \\dfrac{1}{x + 2} + 3$, stating the equations of its asymptotes and the coordinates of any points where it meets the axes.', scheme: 'B1 shape of 1/x moved left 2 and up 3. B1 asymptotes x = −2 and y = 3. B1 y-intercept (0, 3.5). B1 x-intercept (−7/3, 0), from 1/(x + 2) = −3.' },
      { id: 'q4', marks: 3, tex: 'The point $P(6, -4)$ lies on $y = f(x)$. Find the coordinates of the image of $P$ on $y = 2f(3x) + 1$.', scheme: 'M1 x-coordinate 6/3 = 2. M1 y-coordinate 2 × (−4) + 1. A1 (2, −7).' },
      { id: 'q5', marks: 3, tex: 'Describe fully a sequence of two transformations that maps $y = x^2$ onto $y = (x - 3)^2 + 5$.', scheme: 'B1 translation. B1 by vector (3, 0) [3 right]. B1 translation by (0, 5), or one translation by vector (3, 5).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
