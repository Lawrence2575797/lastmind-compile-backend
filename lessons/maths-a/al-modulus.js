/* Lesson: The modulus function (Edexcel A level 9MA0, P2.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'al-modulus',
    subject: 'maths-a',
    title: 'The modulus function',
    spec: ['P2.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What |x| means' },
      { id: 'a-1', type: 'p', lines: ['$|x|$ is the size of $x$ without its sign: its distance from $0$',
        '>$|5| = 5$, $|-5| = 5$, $|0| = 0$',
        '>so $|x| = x$ when $x \\geq 0$ and $|x| = -x$ when $x < 0$',
        '$|a - b|$ is the distance between $a$ and $b$ on the number line: $|x - 3| = 2$ means $x$ is $2$ away from $3$, so $x = 1$ or $5$'] },

      { id: 'b-h', type: 'h', text: 'Graphs' },
      { id: 'b-1', type: 'p', lines: ['$y = |f(x)|$: the parts of $y = f(x)$ below the $x$-axis are reflected in the axis',
        '>the graph is never below the $x$-axis',
        '$y = f(|x|)$: the part for $x \\geq 0$ is kept and reflected in the $y$-axis',
        '>because $f(|-3|) = f(3)$: the graph is symmetrical about the $y$-axis'] },
      { id: 'b-fig', type: 'fig', plots: [
        { x: [-2, 5], y: [-4, 5], w: 280, h: 240, curves: [{ fn: function (x) { return 2 * x - 3; }, color: M, dash: true }, { fn: function (x) { return Math.abs(2 * x - 3); }, color: G }], dots: [{ at: [1.5, 0], color: B, label: '(1.5, 0)', pos: 's' }, { at: [0, 3], color: B, label: '(0, 3)', pos: 'e' }], labels: [{ at: [3.8, 4.4], text: 'y = |2x − 3|', color: G, pos: 'c' }] },
        { x: [-4, 4], y: [-3, 5], w: 280, h: 240, curves: [{ fn: function (x) { var a = Math.abs(x); return a * a - 2 * a - 1; }, color: B }], labels: [{ at: [0, 4.2], text: 'y = |x|² − 2|x| − 1', color: B, pos: 'c' }] }],
        alt: 'Left: y = |2x − 3| is a V shape with its vertex at (1.5, 0), crossing the y-axis at 3; the dashed line y = 2x − 3 shows the part that was reflected up. Right: y = f(|x|) for f(x) = x² − 2x − 1, a W-like shape symmetrical about the y-axis.' },

      { id: 'c-h', type: 'h', text: 'Solving equations and inequalities' },
      { id: 'c-1', type: 'p', lines: ['Sketch both sides first: the sketch tells you how many solutions to expect and which pieces they are on',
        '>$|f(x)| = g(x)$: solve $f(x) = g(x)$ and $-f(x) = g(x)$, then <b>check</b> each answer, because one may be on the wrong piece',
        '>$|f(x)| = |g(x)|$: square both sides, or solve $f(x) = \\pm g(x)$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Solve |2x − 3| = x', lines: ['$2x - 3 = x$: $x = 3$',
        '$-(2x - 3) = x$: $3 = 3x$, $x = 1$',
        'Check: $|3| = 3$ ✓, $|-1| = 1$ ✓: both valid',
        'Solve $|2x - 3| > x$: from the sketch the V is above the line outside the crossing points: $x < 1$ or $x > 3$'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'A solution that fails the check', lines: ['$|x + 1| = 2x + 5$',
        '>$x + 1 = 2x + 5$: $x = -4$; check: $|-3| = 3$ but $2(-4) + 5 = -3$ ✗',
        '>$-(x + 1) = 2x + 5$: $x = -2$; check: $|-1| = 1$ and $2(-2) + 5 = 1$ ✓',
        'Only $x = -2$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Sketch before solving',
        'Check every solution in the original equation',
        'A modulus is never negative: $|f(x)| = -2$ has no solutions'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Solve $|3x - 1| = x + 5$.', scheme: 'Answers x = 3, x = −1. M1 3x − 1 = x + 5. A1 x = 3. M1 −(3x − 1) = x + 5. A1 x = −1 (both check: 8 = 8, 4 = 4).' },
      { id: 'q2', marks: 4, tex: 'Solve $|x - 2| > 2x + 1$.', scheme: 'Answer x < 1/3. B1 sketch or reasoning shows one intersection, on the left branch. M1 −(x − 2) = 2x + 1. A1 x = 1/3 (x − 2 = 2x + 1 gives x = −3, rejected: |−5| = 5 ≠ −5). A1 x < 1/3.' },
      { id: 'q3', marks: 3, tex: 'Sketch $y = |x^2 - 4|$, showing where it meets the axes.', scheme: 'B1 W shape (parabola with the part between −2 and 2 reflected up). B1 touches the x-axis at (−2, 0) and (2, 0). B1 (0, 4) is a local maximum.' },
      { id: 'q4', marks: 3, tex: 'Solve $|2x + 1| = |x - 4|$.', scheme: 'Answers x = −5, x = 1. M1 2x + 1 = x − 4 or square both sides. A1 x = −5. A1 x = 1 (from 2x + 1 = −(x − 4)).' },
      { id: 'q5', marks: 3, tex: 'Given $f(x) = 4 - |x + 1|$, state the range of $f$ and the coordinates of the maximum point of $y = f(x)$.', scheme: 'B1 maximum point (−1, 4). B1 f(x) ≤ 4. B1 states range clearly as f(x) ≤ 4 (all real values up to 4).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
