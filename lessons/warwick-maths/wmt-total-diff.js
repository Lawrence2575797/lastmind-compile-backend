/* Lesson: The total differential, the chain rule and implicit differentiation (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-total-diff',
    subject: 'warwick-maths',
    title: 'The total differential, the chain rule and implicit differentiation',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Partial derivatives and level curves (previous lesson)',
        'Linear approximation $\\Delta y \\approx f\'(x)\\Delta x$ (Taylor lesson)',
        'The one-variable chain rule (rules lesson)'] },

      { id: 'b-h', type: 'h', text: 'The total differential' },
      { id: 'b-1', type: 'p', lines: ['If both inputs change, the change in $z = f(x, y)$ is approximately the sum of the separate effects:'] },
      { id: 'b-eq', type: 'eq', tex: 'dz = f_x\\,dx + f_y\\,dy' },
      { id: 'b-2', type: 'p', lines: ['This is the tangent plane: the two-variable version of $\\Delta y \\approx f\'\\Delta x$',
        'Example: $Q = 4K^{1/2}L^{1/2}$ at $(16, 25)$ with $MP_K = 2.5$, $MP_L = 1.6$',
        '>one more unit of capital, one fewer worker: $dQ \\approx 2.5(1) + 1.6(-1) = 0.9$',
        '>exact: $4\\sqrt{17 \\times 24} \\approx 80.80$, a rise of 0.80',
        'Example: $z = x^2y + 3y^2$ at $(2, 1)$: $dz = 4\\,dx + 10\\,dy$; with $dx = 0.1$, $dy = -0.05$: $dz \\approx -0.1$ (exact $-0.103$)'] },

      { id: 'c-h', type: 'h', text: 'The chain rule with several variables' },
      { id: 'c-1', type: 'p', lines: ['If $x$ and $y$ both depend on $t$: $\\dfrac{dz}{dt} = f_x\\dfrac{dx}{dt} + f_y\\dfrac{dy}{dt}$',
        '>divide the total differential by $dt$',
        'If $x$ and $y$ depend on $s$ and $t$: $\\dfrac{\\partial z}{\\partial s} = f_x\\dfrac{\\partial x}{\\partial s} + f_y\\dfrac{\\partial y}{\\partial s}$'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Growth accounting derived', lines: ['$Y = A K^{\\alpha}L^{1 - \\alpha}$, all three growing over time',
        'Take logs: $\\ln Y = \\ln A + \\alpha\\ln K + (1 - \\alpha)\\ln L$',
        'Differentiate with respect to $t$ (chain rule: $\\tfrac{d}{dt}\\ln X = \\dot X / X$):',
        '$g_Y = g_A + \\alpha g_K + (1 - \\alpha)g_L$',
        'With $\\alpha = 0.3$, $g_A = 1\\%$, $g_K = 3\\%$, $g_L = 0.5\\%$: $g_Y = 1 + 0.9 + 0.35 = 2.25\\%$, output per worker 1.75%',
        'This is the formula used in the facts-of-growth lesson (macro)'] },

      { id: 'd-h', type: 'h', text: 'Implicit differentiation' },
      { id: 'd-1', type: 'p', lines: ['Along a level curve $F(x, y) = c$, $dF = 0$: $F_x\\,dx + F_y\\,dy = 0$, so'] },
      { id: 'd-eq', type: 'eq', tex: '\\frac{dy}{dx} = -\\frac{F_x}{F_y} \\quad (F_y \\ne 0)' },
      { id: 'd-2', type: 'p', lines: ['Slope of an indifference curve: $-\\dfrac{MU_x}{MU_y} = -MRS$; of an isoquant: $-\\dfrac{MP_L}{MP_K}$',
        'No need to solve for $y$ first: $x^2 + xy + y^3 = 7$ at $(2, 1)$: $\\dfrac{dy}{dx} = -\\dfrac{2x + y}{x + 3y^2} = -\\dfrac{5}{5} = -1$',
        'The <b>implicit function theorem</b> says such a $y(x)$ exists near the point when $F_y \\ne 0$'] },

      { id: 'e-h', type: 'h', text: 'Comparative statics' },
      { id: 'e-1', type: 'p', lines: ['An equilibrium is defined by an equation linking an endogenous variable to parameters; implicit differentiation shows how it moves',
        'Market: $D(P, Y) = S(P)$; write $F(P, Y) = D(P, Y) - S(P) = 0$',
        '>$\\dfrac{dP}{dY} = -\\dfrac{F_Y}{F_P} = \\dfrac{D_Y}{S_P - D_P}$',
        '>with $D_Y > 0$, $D_P < 0$, $S_P > 0$: positive: richer consumers, higher price, without any specific functional form',
        'Numbers: $Q_d = 100 - 2P + 0.01Y$, $Q_s = -20 + 4P$: $\\dfrac{dP}{dY} = \\dfrac{0.01}{6}$; a rise in income of 600 raises the price by 1',
        'The same method gives the IS curve slope, the effect of a tax on equilibrium, and how a firm’s optimal output responds to a cost change'] },

      { id: 'f-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$dz = f_x dx + f_y dy$: tangent plane approximation',
        'Chain rule: $dz/dt = f_x\\dot x + f_y\\dot y$; growth accounting follows',
        'Implicit: $dy/dx = -F_x/F_y$; slope of level curves',
        'Comparative statics: differentiate the equilibrium condition'] },
      { id: 'f-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Check the point lies on the curve before differentiating implicitly',
        'For comparative statics, state the signs you assume and conclude the sign of the effect'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'For $z = x^2y + 3y^2$, find the total differential at $(2, 1)$ and estimate the change in $z$ when $x$ rises by 0.1 and $y$ falls by 0.05. Compare with the exact change.', scheme: 'A1 dz = 2xy dx + (x² + 6y) dy = 4dx + 10dy. A1 ≈ 0.4 − 0.5 = −0.1. M1 z(2.1, 0.95) = 6.897. A1 exact −0.103.' },
      { id: 'q2', marks: 6, tex: 'The curve $x^2 + xy + y^3 = 7$ passes through $(2, 1)$. Find $dy/dx$ there by implicit differentiation, and the equation of the tangent. Estimate $y$ when $x = 2.1$.', scheme: 'B1 check 4 + 2 + 1 = 7. M1 F_x = 2x + y, F_y = x + 3y². M1 dy/dx = −F_x/F_y. A1 −1. A1 tangent y = 3 − x. A1 y ≈ 0.9.' },
      { id: 'q3', marks: 8, tex: 'Output is $Y = AK^{0.3}L^{0.7}$. (a) Use the chain rule to derive the growth of $Y$ in terms of the growth of $A$, $K$ and $L$. (b) If TFP grows 1%, capital 3% and labour 0.5% a year, find output growth and output per worker growth. (c) If capital per worker grows at 2.5%, how much does it add to output per worker growth?', scheme: 'M1 ln Y = ln A + 0.3 ln K + 0.7 ln L. M1 differentiate w.r.t. t. A1 g_Y = g_A + 0.3g_K + 0.7g_L. A1 (b) 2.25%. A1 per worker 1.75%. M1 (c) y = Y/L = Ak^{0.3} with k = K/L, so g_y = g_A + 0.3g_k. A1 0.3 × 2.5 = 0.75 points. B1 rest from TFP.' },
      { id: 'q4', marks: 10, tex: 'Demand is $Q_d = D(P, Y)$ and supply $Q_s = S(P, w)$, where $w$ is the wage. (a) Find $dP/dY$ and $dP/dw$ by implicit differentiation, stating the sign assumptions. (b) For $Q_d = 100 - 2P + 0.01Y$ and $Q_s = -20 + 4P - 0.5w$, evaluate both. (c) Find the change in equilibrium quantity when $w$ rises by 6.', scheme: 'M1 F = D(P, Y) − S(P, w) = 0. A1 dP/dY = D_Y/(S_P − D_P) > 0. A1 dP/dw = −S_w/(S_P − D_P) > 0 since S_w < 0. B1 assumptions D_P < 0, S_P > 0, D_Y > 0, S_w < 0. A1 (b) dP/dY = 0.01/6. A1 dP/dw = 0.5/6 = 1/12. M1 (c) ΔP = 6/12 = 0.5. M1 ΔQ = D_P ΔP. A1 −1. B1 higher costs: higher price, lower quantity.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
