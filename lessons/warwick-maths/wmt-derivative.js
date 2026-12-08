/* Lesson: Limits, continuity and the derivative (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-derivative',
    subject: 'warwick-maths',
    title: 'Limits, continuity and the derivative',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Slope of a straight line: $\\dfrac{\\Delta y}{\\Delta x}$ (functions lesson)',
        'Expanding brackets, e.g. $(x + h)^2 = x^2 + 2xh + h^2$ (algebra lesson)',
        'Piecewise functions such as tax schedules (functions lesson)'] },

      { id: 'b-h', type: 'h', text: 'The problem: slope of a curve' },
      { id: 'b-1', type: 'p', lines: ['A straight line has one slope; a curve’s slope changes from point to point',
        'Economics needs these slopes everywhere: marginal cost, marginal utility, marginal product, the rate of growth',
        'Idea: take the slope of a chord between $x$ and a nearby point $x + h$, then let $h$ shrink to zero',
        'To make "shrink to zero" precise we need <b>limits</b>'] },

      { id: 'c-h', type: 'h', text: 'Limits' },
      { id: 'c-1', type: 'p', lines: ['$\\lim_{x \\to a} f(x) = L$ means: $f(x)$ can be made as close to $L$ as we like by taking $x$ close enough to $a$ (but not equal to $a$)',
        'The value <b>at</b> $a$ does not matter, only values <b>near</b> it',
        '>$\\dfrac{x^2 - 9}{x - 3}$ is undefined at $x = 3$, but equals $x + 3$ for every other $x$, so its limit as $x \\to 3$ is 6',
        '<b>One-sided</b> limits: $x \\to a^-$ (from below) and $x \\to a^+$ (from above); the limit exists only if both agree',
        'Limits at infinity: divide by the highest power: $\\lim_{x \\to \\infty}\\dfrac{3x^2 + 2}{5x^2 - x} = \\lim \\dfrac{3 + 2/x^2}{5 - 1/x} = \\dfrac{3}{5}$',
        '>economics: average fixed cost $F/q \\to 0$ as $q \\to \\infty$'] },

      { id: 'd-h', type: 'h', text: 'Continuity' },
      { id: 'd-1', type: 'p', lines: ['$f$ is <b>continuous</b> at $a$ if $\\lim_{x \\to a} f(x) = f(a)$: no jump, no hole, no blow-up',
        'Polynomials, $e^x$, and $\\ln x$ (for $x > 0$) are continuous wherever defined; so are sums, products and compositions of continuous functions',
        'A real discontinuity: UK stamp duty before December 2014 charged one rate on the <b>whole</b> price: 1% up to £250,000, 3% above',
        '>at £250,000 the tax was £2,500; at £250,001 it was about £7,500: a jump of £5,000 for £1 more',
        '>house sales bunched just below £250,000 (Best and Kleven, 2018); the reform to marginal "slices" made the tax continuous'] },

      { id: 'e-h', type: 'h', text: 'The derivative' },
      { id: 'e-eq', type: 'eq', tex: "f'(x) = \\frac{dy}{dx} = \\lim_{h \\to 0}\\frac{f(x + h) - f(x)}{h}" },
      { id: 'e-1', type: 'p', lines: ['The fraction is the slope of the chord from $x$ to $x + h$; its limit is the slope of the <b>tangent</b>',
        'From first principles for $f(x) = x^2$: $\\dfrac{(x + h)^2 - x^2}{h} = \\dfrac{2xh + h^2}{h} = 2x + h \\to 2x$',
        'For $x^3$: $\\dfrac{3x^2h + 3xh^2 + h^3}{h} = 3x^2 + 3xh + h^2 \\to 3x^2$',
        'For $\\dfrac{1}{x}$: $\\dfrac{1}{h}\\left(\\dfrac{1}{x + h} - \\dfrac{1}{x}\\right) = \\dfrac{-1}{x(x + h)} \\to -\\dfrac{1}{x^2}$',
        'The pattern $\\dfrac{d}{dx}x^n = nx^{n-1}$ holds for every real $n$ (next lesson)'] },
      { id: 'e-fig', type: 'fig', plot: { w: 400, h: 320, x: [0, 2.4], y: [0, 5], stepX: 0.5, stepY: 1, xLabel: 'x', yLabel: 'y', curves: [{ fn: function (x) { return x * x; }, color: 'navy' }], lines: [{ from: [0.7, 0.1], to: [2.3, 4.9], color: 'red', dash: true }, { from: [0.7, 0.25], to: [2.3, 4.25], color: 'red', dash: true }, { from: [0.55, 0.1], to: [2.4, 3.8], color: 'green' }], dots: [{ at: [1, 1], color: 'ink', label: '(1, 1)', pos: 'nw' }, { at: [2, 4], color: 'red' }, { at: [1.5, 2.25], color: 'red' }], labels: [{ at: [2.05, 4.15], text: 'chord to x = 2: slope 3', color: 'red', pos: 'w' }, { at: [1.55, 2.55], text: 'x = 1.5: slope 2.5', color: 'red', pos: 'w', dx: -10 }, { at: [2.2, 3.2], text: 'tangent: slope 2', color: 'green', pos: 'se' }, { at: [0.5, 0.45], text: 'y = x²', color: 'navy', pos: 'nw' }] }, alt: 'On y = x squared, chords from (1, 1) to x = 2 and x = 1.5 have slopes 3 and 2.5. As the second point approaches 1, the chord slopes approach 2, the slope of the tangent at (1, 1).' },

      { id: 'f-h', type: 'h', text: 'The derivative as a marginal' },
      { id: 'f-1', type: 'p', lines: ['Total cost $C(q) = 500 + 3q + 0.01q^2$',
        '>marginal cost $C\'(q) = 3 + 0.02q$; at $q = 100$, $MC = 5$',
        '>the cost of actually producing the 101st unit: $C(101) - C(100) = 3 + 0.01(201) = 5.01$',
        'The derivative is the rate of change at a point; the cost of "one more unit" is the chord over $h = 1$: close when one unit is small relative to output',
        'Approximation: $\\Delta y \\approx f\'(x)\\,\\Delta x$ for small $\\Delta x$',
        'Units: $f\'$ is measured in units of $y$ per unit of $x$ (pounds per unit of output, utils per apple, percentage points per year)'] },

      { id: 'g-h', type: 'h', text: 'When there is no derivative' },
      { id: 'g-1', type: 'p', lines: ['Differentiable implies continuous, but not the other way round',
        '$|x|$ is continuous at 0 but has a <b>kink</b>: chord slope is $-1$ from the left, $+1$ from the right; no single tangent',
        'The income tax schedule is continuous with kinks at each threshold: the marginal rate jumps from 20% to 40% at £50,270',
        'A discontinuous function (old stamp duty) cannot be differentiable at its jump',
        'Kinked budget constraints and kinked demand curves are why some economic optima sit at corners rather than where a derivative is zero'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Limit: behaviour near a point, not at it; one-sided limits must agree',
        'Continuous: limit equals value',
        "$f'(x) = \\lim_{h \\to 0}[f(x + h) - f(x)]/h$: slope of the tangent",
        'Derivatives are marginals: $\\Delta y \\approx f\'(x)\\Delta x$',
        'Kinks and jumps: no derivative there'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['"From first principles" means using the limit definition: expand, cancel $h$, then let $h \\to 0$',
        'For piecewise functions check continuity (values match) and differentiability (slopes match) separately'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Find $\\displaystyle\\lim_{x \\to 3}\\frac{x^2 - 9}{x - 3}$ and $\\displaystyle\\lim_{x \\to \\infty}\\frac{3x^2 + 2}{5x^2 - x}$.', scheme: 'M1 factorise (x − 3)(x + 3). A1 6. M1 divide by x². A1 3/5.' },
      { id: 'q2', marks: 6, tex: 'Differentiate $f(x) = 2x^2 - 5x$ from first principles, and find the gradient at $x = 3$.', scheme: 'M1 f(x + h) = 2x² + 4xh + 2h² − 5x − 5h. M1 subtract f(x): 4xh + 2h² − 5h. M1 divide by h: 4x + 2h − 5. A1 limit 4x − 5. A1 f′(3) = 7. B1 statement that h → 0 only after cancelling.' },
      { id: 'q3', marks: 8, tex: 'A firm’s total cost is $C(q) = 1000 + 20q + 0.5q^2$. (a) Find marginal cost and evaluate it at $q = 40$. (b) Find the exact cost of the 41st unit and explain why it differs from (a). (c) Find average cost at $q = 40$ and say whether average cost is rising or falling there.', scheme: 'A1 MC = 20 + q. A1 MC(40) = 60. M1 C(41) − C(40) = 20 + 0.5(41² − 40²). A1 = 60.5. B1 derivative is the slope at q = 40; the chord over one unit includes the curvature (0.5 × 1²). M1 AC = 1000/40 + 20 + 20. A1 65. B1 MC < AC, so AC falling.' },
      { id: 'q4', marks: 10, tex: 'Let $f(x) = x^2$ for $x \\le 1$ and $f(x) = ax + b$ for $x > 1$. (a) Find the condition for $f$ to be continuous at 1. (b) Find $a$ and $b$ so that $f$ is also differentiable at 1. (c) Using the UK stamp duty example, explain the economic difference between a tax schedule that is discontinuous and one that is continuous but kinked.', scheme: 'M1 left limit 1, right limit a + b. A1 a + b = 1. M1 left derivative 2x → 2. A1 a = 2. A1 b = −1. B1 (c) discontinuous: total tax jumps at threshold (old stamp duty: £5,000 more for £1). B1 creates a range of prices no one should choose: bunching below £250,000. B1 kinked: marginal rate jumps, total tax continuous. B1 still some bunching at kink (income tax thresholds) but much less. B1 2014 reform to slices removed the notch.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
