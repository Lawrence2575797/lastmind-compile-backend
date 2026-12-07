/* Lesson: Algebra, equations and inequalities (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-algebra',
    subject: 'warwick-maths',
    title: 'Algebra, equations and inequalities',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['GCSE and A-level algebra: expanding brackets, solving linear equations',
        'This lesson rebuilds the toolkit carefully, because every later topic (calculus, optimisation, matrices) is algebra underneath'] },

      { id: 'b-h', type: 'h', text: 'Numbers' },
      { id: 'b-1', type: 'p', lines: ['$\\mathbb{N}$: natural numbers $1, 2, 3, \\dots$ (number of firms, of periods)',
        '$\\mathbb{Z}$: integers, including negatives and 0',
        '$\\mathbb{Q}$: rationals, $\\dfrac{p}{q}$ with $p, q$ integers, $q \\ne 0$',
        '$\\mathbb{R}$: reals, including irrationals like $\\sqrt{2}$, $\\pi$, $e$; prices and quantities are usually modelled as reals',
        'Intervals: $[a, b]$ includes the ends, $(a, b)$ excludes them; $[0, \\infty)$ is all non-negative reals'] },

      { id: 'c-h', type: 'h', text: 'Powers (indices)' },
      { id: 'c-eq', type: 'eq', tex: '\\begin{array}{ll} a^m a^n = a^{m+n} & \\dfrac{a^m}{a^n} = a^{m-n} \\\\[6pt] (a^m)^n = a^{mn} & (ab)^n = a^n b^n \\\\[6pt] a^0 = 1 & a^{-n} = \\dfrac{1}{a^n} \\\\[6pt] a^{1/n} = \\sqrt[n]{a} & a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m \\end{array}' },
      { id: 'c-1', type: 'p', lines: ['Why $a^0 = 1$: $\\dfrac{a^n}{a^n} = a^{n - n} = a^0$, and anything divided by itself is 1',
        'Why $a^{-n} = 1/a^n$: $a^n \\cdot a^{-n} = a^0 = 1$',
        'Economics: a Cobb–Douglas production function $Q = K^{1/2}L^{1/2}$; doubling both inputs: $(2K)^{1/2}(2L)^{1/2} = 2^{1/2 + 1/2}K^{1/2}L^{1/2} = 2Q$: constant returns to scale, shown by the index laws alone'] },

      { id: 'd-h', type: 'h', text: 'Expanding and factorising' },
      { id: 'd-1', type: 'p', lines: ['$(a + b)^2 = a^2 + 2ab + b^2$; $(a - b)^2 = a^2 - 2ab + b^2$; $(a + b)(a - b) = a^2 - b^2$',
        'Factorising is the reverse; always take out common factors first: $6x^2 - 9x = 3x(2x - 3)$',
        'Quadratic $x^2 + bx + c$: find two numbers with product $c$ and sum $b$: $x^2 - 7x + 10 = (x - 2)(x - 5)$',
        'Algebraic fractions: add by common denominator: $\\dfrac{1}{x} + \\dfrac{1}{x + 1} = \\dfrac{2x + 1}{x(x + 1)}$',
        'Never cancel terms across a sum: $\\dfrac{x + 2}{x} \\ne 2$; only common <b>factors</b> cancel'] },

      { id: 'e-h', type: 'h', text: 'Linear equations and market equilibrium' },
      { id: 'e-1', type: 'p', lines: ['Rule: do the same to both sides; to isolate $x$, undo operations in reverse order',
        'Demand $Q_d = 100 - 2P$, supply $Q_s = -20 + 4P$',
        '>equilibrium: $100 - 2P = -20 + 4P \\Rightarrow 120 = 6P \\Rightarrow P = 20$, $Q = 60$',
        'With parameters: $Q_d = a - bP$, $Q_s = -c + dP$ gives $P^* = \\dfrac{a + c}{b + d}$, $Q^* = \\dfrac{ad - bc}{b + d}$',
        '>now we can see at once how equilibrium responds: a rise in $a$ (demand) raises $P^*$ by $\\dfrac{1}{b + d}$ per unit'] },

      { id: 'f-h', type: 'h', text: 'Simultaneous equations' },
      { id: 'f-1', type: 'p', lines: ['Two unknowns need two independent equations',
        '<b>Substitution</b>: make one variable the subject of one equation, substitute into the other',
        '<b>Elimination</b>: add multiples of the equations to remove one variable',
        'Example: $2x + 3y = 12$ and $x - y = 1$: from the second, $x = 1 + y$; then $2 + 2y + 3y = 12$, $y = 2$, $x = 3$',
        'Three outcomes: one solution (lines cross), none (parallel lines: $x + y = 2$ and $x + y = 5$), infinitely many (same line written twice)',
        '>the matrices lessons give a test for which case holds'] },

      { id: 'g-h', type: 'h', text: 'Quadratic equations' },
      { id: 'g-1', type: 'p', lines: ['$ax^2 + bx + c = 0$ has solutions $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$',
        'Where it comes from: <b>complete the square</b>: $a\\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2 - 4ac}{4a} = 0$, then take square roots',
        'The <b>discriminant</b> $\\Delta = b^2 - 4ac$: two real roots if $\\Delta > 0$, one repeated root if $\\Delta = 0$, none if $\\Delta < 0$'] },
      { id: 'g-ex', type: 'box', kind: 'example', title: 'Break-even output', lines: ['A firm’s profit is $\\pi(q) = -2q^2 + 40q - 150$',
        'Break-even: $-2q^2 + 40q - 150 = 0 \\Rightarrow q^2 - 20q + 75 = 0 \\Rightarrow (q - 5)(q - 15) = 0$',
        'Profit is positive between $q = 5$ and $q = 15$',
        'Completing the square: $\\pi = -2(q - 10)^2 + 50$, so maximum profit 50 at $q = 10$, halfway between the roots',
        'If fixed costs rose by 60, $\\pi = -2(q - 10)^2 - 10 < 0$ everywhere: $\\Delta < 0$, no break-even output'] },
      { id: 'g-fig', type: 'fig', plot: { w: 420, h: 300, x: [0, 20], y: [-160, 70], stepX: 5, stepY: 50, xLabel: 'output q', yLabel: 'profit', curves: [{ fn: function (q) { return -2 * q * q + 40 * q - 150; }, color: 'navy' }], polylines: [{ pts: [[0, 0], [20, 0]], color: 'muted' }], dots: [{ at: [5, 0], color: 'red', label: 'q = 5', pos: 'se' }, { at: [15, 0], color: 'red', label: 'q = 15', pos: 'sw' }, { at: [10, 50], color: 'green', label: 'max 50 at q = 10', pos: 'n' }] }, alt: 'The profit parabola π = −2q² + 40q − 150 crosses zero at q = 5 and q = 15 and peaks at 50 when q = 10.' },

      { id: 'h-h', type: 'h', text: 'Inequalities' },
      { id: 'h-1', type: 'p', lines: ['Same rules as equations, except: <b>multiplying or dividing by a negative number reverses the inequality</b>',
        '>$-2x < 6 \\Rightarrow x > -3$ (check: $x = 0$ satisfies both)',
        'Budget constraint: $2x + 5y \\le 100$, with $x, y \\ge 0$: the set of affordable bundles is a triangle',
        'Quadratic inequalities: find the roots, then decide the sign between and outside them',
        '>$q^2 - 20q + 75 < 0 \\iff (q - 5)(q - 15) < 0 \\iff 5 < q < 15$ (one factor positive, the other negative)',
        'Absolute value: $|x|$ is the distance from 0; $|x - a| < r \\iff a - r < x < a + r$',
        '>inflation within 1 point of a 2% target: $|\\pi - 2| \\le 1 \\iff 1 \\le \\pi \\le 3$ (the Bank of England writes a letter if it is outside this)'] },

      { id: 'i-h', type: 'h', text: 'Summation notation' },
      { id: 'i-1', type: 'p', lines: ['$\\displaystyle\\sum_{i=1}^{n} x_i = x_1 + x_2 + \\dots + x_n$',
        'Rules: $\\sum (x_i + y_i) = \\sum x_i + \\sum y_i$; $\\sum c x_i = c\\sum x_i$; $\\sum_{i=1}^{n} c = nc$',
        'Example: market demand is the sum of individual demands, $Q = \\sum_{i=1}^{n} q_i(P)$; with 1,000 identical consumers each demanding $10 - P$, $Q = 10{,}000 - 1{,}000P$',
        'Careful: $\\sum x_i^2 \\ne \\left(\\sum x_i\\right)^2$'] },

      { id: 'j-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Index laws, including $a^0 = 1$, $a^{-n} = 1/a^n$, $a^{1/n} = \\sqrt[n]{a}$',
        'Only factors cancel; check fractions with a number',
        'Equilibrium with parameters: $P^* = (a + c)/(b + d)$',
        'Quadratic formula and discriminant; completing the square gives the vertex',
        'Flip inequalities when multiplying by a negative; $|x - a| < r$ is an interval'] },
      { id: 'j-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Show each algebraic step; marks are given for method',
        'Check solutions by substituting back'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Simplify $\\dfrac{(x^3y^{-2})^2}{x^4y^{-1}}$. Solve $3(2x - 1) - 4 > 5x - 2$.', scheme: 'M1 numerator x⁶y⁻⁴. A1 x²y⁻³ = x²/y³. M1 6x − 7 > 5x − 2. A1 x > 5.' },
      { id: 'q2', marks: 6, tex: 'Demand is $Q_d = 120 - 3P$ and supply $Q_s = 2P - 10$. Find the equilibrium. A tax of 5 per unit is placed on sellers, so supply becomes $Q_s = 2(P - 5) - 10$. Find the new price paid by consumers, the price received by sellers and the quantity, and the share of the tax borne by each side.', scheme: 'M1 120 − 3P = 2P − 10. A1 P = 26, Q = 42. M1 120 − 3P = 2P − 20. A1 P = 28, Q = 36. A1 sellers receive 23. A1 consumers bear 2 (40%), sellers 3 (60%).' },
      { id: 'q3', marks: 8, tex: 'A firm’s profit is $\\pi(q) = -q^2 + 30q - F$, where $F$ is fixed cost. (a) With $F = 200$, find the outputs at which profit is non-negative. (b) Complete the square to find maximum profit. (c) Find the largest $F$ for which the firm can break even, using the discriminant.', scheme: 'M1 q² − 30q + 200 ≤ 0. M1 (q − 10)(q − 20) ≤ 0. A1 10 ≤ q ≤ 20. M1 π = −(q − 15)² + 225 − 200. A1 max 25 at q = 15. M1 need 900 − 4F ≥ 0 for q² − 30q + F = 0 to have roots. A1 F ≤ 225. B1 equivalently max profit 225 − F ≥ 0.' },
      { id: 'q4', marks: 10, tex: '(a) Solve $|2x - 3| < 7$. (b) For the system $x + ay = 1$, $2x + 4y = b$, find the values of $a$ and $b$ for which there is (i) exactly one solution, (ii) no solution, (iii) infinitely many solutions. Find the unique solution in terms of $a$ and $b$. (c) Interpret case (ii) as a market model.', scheme: 'M1 −7 < 2x − 3 < 7. A1 −2 < x < 5. M1 eliminate x: (4 − 2a)y = b − 2. A1 (i) a ≠ 2. A1 (ii) a = 2, b ≠ 2. A1 (iii) a = 2, b = 2. M1 y = (b − 2)/(4 − 2a). A1 x = 1 − a(b − 2)/(4 − 2a) = (4 − ab)/(4 − 2a). B1 (c) parallel lines: e.g. demand and supply with the same slope never cross: no equilibrium price. B1 economically: parameters inconsistent, model must be changed.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
