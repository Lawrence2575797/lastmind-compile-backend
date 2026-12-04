/* Lesson: Geometric sequences and series (Edexcel A level 9MA0, P4.6, P4.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'al-geometric',
    subject: 'maths-a',
    title: 'Geometric sequences and series',
    spec: ['P4.6', 'P4.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Geometric sequences' },
      { id: 'a-1', type: 'p', lines: ['A <b>geometric</b> sequence multiplies by the same <b>common ratio</b> $r$ each time',
        '>$a, ar, ar^2, \\dots$, so $u_n = ar^{n - 1}$',
        '>$r$ = any term ÷ the term before it',
        'Two terms given: divide them to remove $a$',
        '>$u_3 = 18$, $u_6 = 486$: $\\dfrac{ar^5}{ar^2} = r^3 = 27$, so $r = 3$, $a = 2$'] },
      { id: 'a-2', type: 'p', lines: ['“Which term first exceeds…” needs logarithms (see the logarithms lesson)',
        '>$2 \\times 3^{n - 1} > 10^6$: $(n - 1)\\ln 3 > \\ln(500\\,000)$, $n - 1 > 11.94$, so $n = 13$'] },

      { id: 'b-h', type: 'h', text: 'Geometric series' },
      { id: 'b-1', type: 'p', lines: ['Proof of the sum',
        '>$S_n = a + ar + \\dots + ar^{n - 1}$',
        '>$rS_n = ar + ar^2 + \\dots + ar^n$',
        '>subtract: everything cancels except the ends: $S_n - rS_n = a - ar^n$',
        '>$S_n(1 - r) = a(1 - r^n)$'] },
      { id: 'b-eq', type: 'eq', tex: 'S_n = \\frac{a(1 - r^n)}{1 - r} = \\frac{a(r^n - 1)}{r - 1}, \\quad r \\neq 1' },

      { id: 'c-h', type: 'h', text: 'Sum to infinity' },
      { id: 'c-1', type: 'p', lines: ['If $|r| < 1$, then $r^n \\to 0$ as $n$ grows, so $S_n \\to \\dfrac{a}{1 - r}$',
        '>the series is <b>convergent</b>; $S_\\infty = \\dfrac{a}{1 - r}$',
        '>if $|r| \\geq 1$ the terms do not shrink and the series has no sum to infinity (it is divergent)'] },
      { id: 'c-fig', type: 'fig', plot: { x: [0, 16], y: [0, 52], w: 420, h: 280, stepY: 8, gridY: 8, xLabel: 'n', yLabel: 'Sₙ', polylines: [{ pts: (function () { var p = []; for (var n = 1; n <= 15; n++) p.push([n, 48 * (1 - Math.pow(0.75, n))]); return p; })(), color: G, dots: true }], lines: [{ from: [0, 48], to: [16, 48], color: M, dash: true }], labels: [{ at: [10, 44], text: 'S∞ = 48', color: M, pos: 'c' }] }, alt: 'Partial sums of 12 + 9 + 6.75 + …, with a = 12 and r = 3/4, rising towards the dashed line at 48, the sum to infinity.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Second term 6, sum to infinity 27', lines: ['$ar = 6$ and $\\dfrac{a}{1 - r} = 27$',
        '>$a = 27(1 - r)$, so $27r(1 - r) = 6$, $9r^2 - 9r + 2 = 0$',
        '>$(3r - 1)(3r - 2) = 0$: $r = \\tfrac{1}{3}$, $a = 18$ or $r = \\tfrac{2}{3}$, $a = 9$'] },

      { id: 'd-h', type: 'h', text: 'Modelling' },
      { id: 'd-1', type: 'p', lines: ['Anything that grows or shrinks by a fixed percentage each period',
        '>a salary of £$25\\,000$ rising $3\\%$ a year: $r = 1.03$',
        '>salary in year $n$: $25\\,000 \\times 1.03^{n - 1}$; total earned over $10$ years: $\\dfrac{25\\,000(1.03^{10} - 1)}{0.03} \\approx$ £$286\\,597$',
        'Comment: is a constant percentage rise realistic for decades?'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['$u_n = ar^{n - 1}$, but $S_n$ uses $r^n$',
        'State $|r| < 1$ before using $S_\\infty$',
        'Use logarithms to solve for $n$, then round to the right whole number'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'The third term of a geometric sequence is $18$ and the sixth term is $486$. Find the common ratio, the first term and the sum of the first $8$ terms.', scheme: 'Answer r = 3, a = 2, S8 = 6560. M1 r³ = 486/18 = 27. A1 r = 3. A1 a = 2. A1 S8 = 2(3⁸ − 1)/2 = 6560.' },
      { id: 'q2', marks: 4, tex: 'A geometric series has first term $12$ and common ratio $\\tfrac{3}{4}$. (a) Find the sum to infinity. (b) Find the least value of $n$ for which the sum of the first $n$ terms exceeds $47.9$.', scheme: '(a) B1 48. (b) M1 48(1 − 0.75ⁿ) > 47.9. M1 0.75ⁿ < 1/480, n > ln 480 / ln(4/3) = 21.46 (sign reversal when dividing by ln 0.75 handled). A1 n = 22.' },
      { id: 'q3', marks: 5, tex: 'The second term of a geometric series is $6$ and its sum to infinity is $27$. Find the two possible values of the common ratio, and the first term in each case.', scheme: 'M1 ar = 6, a/(1 − r) = 27. M1 27r(1 − r) = 6. A1 9r² − 9r + 2 = 0. M1 (3r − 1)(3r − 2) = 0. A1 r = 1/3, a = 18; r = 2/3, a = 9.' },
      { id: 'q4', marks: 4, tex: 'A worker’s salary is £$25\\,000$ in year $1$ and rises by $3\\%$ each year. (a) In which year does the salary first exceed £$40\\,000$? (b) Find the total earned over the first $10$ years.', scheme: '(a) M1 25 000 × 1.03^(n − 1) > 40 000. M1 n − 1 > ln 1.6 / ln 1.03 = 15.9. A1 year 17. (b) A1 25 000(1.03¹⁰ − 1)/0.03 = £286 597 (3 s.f. £287 000).' },
      { id: 'q5', marks: 3, tex: 'Prove that the sum of the first $n$ terms of a geometric series with first term $a$ and common ratio $r \\neq 1$ is $\\dfrac{a(1 - r^n)}{1 - r}$.', scheme: 'B1 S = a + ar + … + ar^(n − 1) and rS = ar + … + arⁿ. M1 S − rS = a − arⁿ. A1 S(1 − r) = a(1 − rⁿ), so S = a(1 − rⁿ)/(1 − r).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
