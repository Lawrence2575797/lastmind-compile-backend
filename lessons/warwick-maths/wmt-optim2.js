/* Lesson: Unconstrained optimisation in two variables (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-optim2',
    subject: 'warwick-maths',
    title: 'Unconstrained optimisation in two variables',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['First- and second-order conditions in one variable (optimisation lesson)',
        'Partial and cross-partial derivatives (partial derivatives lesson)',
        'Solving two simultaneous linear equations (algebra lesson)'] },

      { id: 'b-h', type: 'h', text: 'First-order conditions' },
      { id: 'b-1', type: 'p', lines: ['At an interior maximum or minimum of $f(x, y)$ the surface is flat in every direction, so both partials vanish:',
        '>$f_x(x^*, y^*) = 0$ and $f_y(x^*, y^*) = 0$',
        'Two equations in two unknowns: solve simultaneously',
        'As in one variable, these find candidates only: maxima, minima, and a new possibility, <b>saddle points</b>'] },

      { id: 'c-h', type: 'h', text: 'Second-order conditions: the Hessian' },
      { id: 'c-eq', type: 'eq', tex: 'H = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{xy} & f_{yy} \\end{pmatrix}, \\qquad |H| = f_{xx}f_{yy} - f_{xy}^2' },
      { id: 'c-1', type: 'p', lines: ['At a stationary point:',
        '>$f_{xx} < 0$ and $|H| > 0$: local <b>maximum</b>',
        '>$f_{xx} > 0$ and $|H| > 0$: local <b>minimum</b>',
        '>$|H| < 0$: <b>saddle point</b> (a maximum in one direction, a minimum in another, like a mountain pass)',
        '>$|H| = 0$: the test is inconclusive',
        'Why both conditions: $f_{xx} < 0$ and $f_{yy} < 0$ are not enough; a strong cross-effect $f_{xy}$ can make the surface rise along a diagonal',
        '>$f = -x^2 - y^2 + 3xy$: $f_{xx} = f_{yy} = -2$ but $|H| = 4 - 9 < 0$: a saddle, since along $y = x$, $f = x^2$ rises',
        'If $|H| > 0$ and $f_{xx} < 0$ <b>everywhere</b>, $f$ is concave and the stationary point is the global maximum'] },

      { id: 'd-h', type: 'h', text: 'A two-product firm' },
      { id: 'd-1', type: 'p', lines: ['A competitive firm sells two goods at 50 and 70; producing them together has cost $C = q_1^2 + q_1q_2 + q_2^2$ (shared inputs make one raise the cost of the other)',
        '>$\\pi = 50q_1 + 70q_2 - q_1^2 - q_1q_2 - q_2^2$',
        '>FOCs: $50 - 2q_1 - q_2 = 0$ and $70 - q_1 - 2q_2 = 0$',
        '>from the first, $q_2 = 50 - 2q_1$; substitute: $70 - q_1 - 100 + 4q_1 = 0 \\Rightarrow q_1 = 10$, $q_2 = 30$',
        '>$\\pi = 500 + 2100 - (100 + 300 + 900) = 1300$',
        '>Hessian $\\begin{pmatrix} -2 & -1 \\\\ -1 & -2 \\end{pmatrix}$: $f_{xx} = -2 < 0$, $|H| = 3 > 0$, everywhere: global maximum'] },

      { id: 'e-h', type: 'h', text: 'Third-degree price discrimination' },
      { id: 'e-1', type: 'p', lines: ['A firm sells in two separate markets: $P_1 = 100 - q_1$, $P_2 = 80 - 2q_2$, marginal cost 20',
        '>$\\pi = (100 - q_1)q_1 + (80 - 2q_2)q_2 - 20(q_1 + q_2)$',
        '>FOCs: $MR_1 = 100 - 2q_1 = 20 \\Rightarrow q_1 = 40$, $P_1 = 60$; $MR_2 = 80 - 4q_2 = 20 \\Rightarrow q_2 = 15$, $P_2 = 50$',
        '>$|\\varepsilon_1| = \\tfrac{60}{40} = 1.5$; $|\\varepsilon_2| = 0.5 \\times \\tfrac{50}{15} \\approx 1.67$: the higher price is in the <b>less elastic</b> market',
        '>profit 2,050, against about 2,017 with one uniform price ($P \\approx 56.67$)',
        'Examples: student and adult cinema tickets, peak and off-peak rail fares, software priced differently by country'] },

      { id: 'f-h', type: 'h', text: 'Least squares: fitting a line' },
      { id: 'f-1', type: 'p', lines: ['Choose $a$ and $b$ to minimise the sum of squared errors $S(a, b) = \\sum_i (y_i - a - bx_i)^2$',
        'FOCs (the <b>normal equations</b>):',
        '>$\\dfrac{\\partial S}{\\partial a} = -2\\sum(y_i - a - bx_i) = 0 \\Rightarrow a = \\bar y - b\\bar x$',
        '>$\\dfrac{\\partial S}{\\partial b} = -2\\sum x_i(y_i - a - bx_i) = 0 \\Rightarrow b = \\dfrac{\\sum(x_i - \\bar x)(y_i - \\bar y)}{\\sum(x_i - \\bar x)^2}$',
        'Data $(1, 2), (2, 3), (3, 5)$: $\\bar x = 2$, $\\bar y = \\tfrac{10}{3}$; $b = \\dfrac{(-1)(-\\tfrac{4}{3}) + 0 + (1)(\\tfrac{5}{3})}{2} = 1.5$; $a = \\tfrac{10}{3} - 3 = \\tfrac{1}{3}$',
        'The Hessian is positive definite whenever the $x_i$ are not all equal: a global minimum',
        'This is the regression line of statistics and econometrics (Stats B)'] },
      { id: 'f-fig', type: 'fig', plot: { w: 400, h: 280, x: [0, 4], y: [0, 7], stepX: 1, stepY: 1, xLabel: 'x', yLabel: 'y', curves: [{ fn: function (x) { return 1 / 3 + 1.5 * x; }, color: 'navy' }], dots: [{ at: [1, 2], color: 'red', label: '(1, 2)', pos: 'nw' }, { at: [2, 3], color: 'red', label: '(2, 3)', pos: 'se' }, { at: [3, 5], color: 'red', label: '(3, 5)', pos: 'nw' }], lines: [{ from: [1, 2], to: [1, 1.8333], color: 'muted' }, { from: [2, 3], to: [2, 3.3333], color: 'muted' }, { from: [3, 5], to: [3, 4.8333], color: 'muted' }], labels: [{ at: [0.6, 5.5], text: 'y = 1/3 + 1.5x', color: 'navy', pos: 'e' }] }, alt: 'Three data points (1, 2), (2, 3) and (3, 5) with the least-squares line y = 1/3 + 1.5x. Short vertical segments show the errors, which are 1/6, −1/3 and 1/6.' },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['FOCs: $f_x = f_y = 0$',
        'Max: $f_{xx} < 0$, $|H| > 0$; min: $f_{xx} > 0$, $|H| > 0$; saddle: $|H| < 0$',
        'Global if the conditions hold everywhere (concave or convex $f$)',
        'Multi-product firms, price discrimination ($MR_1 = MR_2 = MC$), least squares'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Always compute $|H|$ including the cross-partial',
        'State the profit or value at the optimum and interpret it'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find and classify the stationary point of $f(x, y) = x^2 + xy + y^2 - 6x$.', scheme: 'M1 2x + y − 6 = 0, x + 2y = 0. A1 (4, −2). M1 |H| = 4 − 1 = 3 > 0, f_xx = 2 > 0. A1 minimum, f = −12.' },
      { id: 'q2', marks: 6, tex: 'Find and classify all stationary points of $f(x, y) = x^3 - 3x + y^2 - 4y$.', scheme: 'M1 3x² − 3 = 0, 2y − 4 = 0. A1 (1, 2), (−1, 2). M1 f_xx = 6x, f_yy = 2, f_xy = 0. A1 (1, 2): |H| = 12 > 0, f_xx > 0: minimum, f = −6. A1 (−1, 2): |H| = −12 < 0: saddle. B1 no global min: f → −∞ as x → −∞.' },
      { id: 'q3', marks: 8, tex: 'A competitive firm sells two goods at prices 50 and 70, with cost $C = q_1^2 + q_1q_2 + q_2^2$. Find the profit-maximising outputs, check the second-order conditions, and find maximum profit. If the price of good 1 rises to 56, find the new outputs and explain why $q_2$ falls.', scheme: 'M1 FOCs 50 − 2q₁ − q₂ = 0, 70 − q₁ − 2q₂ = 0. A1 q₁ = 10, q₂ = 30. A1 |H| = 3 > 0, f_xx = −2: max. A1 π = 1300. M1 56 − 2q₁ − q₂ = 0, 70 − q₁ − 2q₂ = 0. A1 q₁ = 14, q₂ = 28. B1 q₁ rises, and because ∂²C/∂q₁∂q₂ = 1 > 0, more of good 1 raises the marginal cost of good 2. B1 so q₂ falls: goods compete for shared inputs.' },
      { id: 'q4', marks: 10, tex: 'A firm sells in two markets with $P_1 = 100 - q_1$ and $P_2 = 80 - 2q_2$; marginal cost is 20. (a) Find the profit-maximising quantities and prices with price discrimination, checking second-order conditions. (b) Find the price elasticity in each market and relate it to the prices. (c) Find the single price that maximises profit if discrimination is banned, and compare profits.', scheme: 'M1 π = (100 − q₁)q₁ + (80 − 2q₂)q₂ − 20(q₁ + q₂). A1 q₁ = 40, P₁ = 60. A1 q₂ = 15, P₂ = 50. A1 |H| = (−2)(−4) − 0 = 8 > 0, f_xx < 0. A1 |ε₁| = 1.5, |ε₂| ≈ 1.67. B1 higher price in less elastic market (Lerner: (P − MC)/P = 1/|ε|). M1 (c) total demand Q = 140 − 1.5P (both markets served). A1 Q = 55, P ≈ 56.67. A1 profit ≈ 2016.7 vs 2050 with discrimination.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
