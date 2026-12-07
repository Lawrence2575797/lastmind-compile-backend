/* Lesson: From choices to demand curves (Warwick EC109 Microeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var Q = function (o) { var b = { w: 300, h: 260, x: [0, 32], y: [0, 14], stepX: 5, stepY: 2, xLabel: 'meals', yLabel: 'films' }; for (var k in o) b[k] = o[k]; return b; };
  var hyp = function (k) { return function (x) { return k / x; }; };
  var path = function (f) { var p = []; for (var i = 0; i <= 40; i++) { var m = i / 40 * 10; p.push([f(m), m]); } return p; };
  var LESSON = {
    id: 'wmi-demand-derivation',
    subject: 'warwick-micro',
    title: 'From choices to demand curves: income, price and market demand',
    spec: ['EC109'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Optimal choice: tangency and corners (last lesson)',
        'Income and price elasticity (lesson 2)',
        'The idea of this lesson: solve the choice problem for <b>every</b> price and income, and read off a function'] },
      { id: 'a-eq', type: 'eq', tex: 'x_1 = x_1(p_1, p_2, m), \\qquad x_2 = x_2(p_1, p_2, m)' },
      { id: 'a-2', type: 'p', lines: ['These are the <b>demand functions</b> (also called Marshallian or ordinary demand)',
        'Change one input at a time and trace what happens'] },

      { id: 'b-h', type: 'h', text: 'Changing income: the income offer curve and Engel curve' },
      { id: 'b-1', type: 'p', lines: ['Hold prices fixed and raise $m$: the budget line shifts out parallel; join the chosen bundles',
        '>this path is the <b>income offer curve</b> (or income expansion path)',
        'Plot $x_1$ against $m$ for the same changes: the <b>Engel curve</b> for good 1',
        'For the student with $u = x_1^{1/2}x_2^{1/2}$, meals £6, films £10',
        '>$x_1 = \\dfrac{m}{12}$, $x_2 = \\dfrac{m}{20}$',
        '>$m = 60, 120, 180$ gives $(5, 3)$, $(10, 6)$, $(15, 9)$: a straight ray from the origin',
        '>this is true of any homothetic preferences: the income offer curve is a ray and Engel curves are straight lines through the origin'] },
      { id: 'b-fig', type: 'fig', plots: [
        Q({ polylines: [{ pts: [[0, 6], [10, 0]], color: 'green' }, { pts: [[0, 12], [20, 0]], color: 'green' }, { pts: [[0, 18], [30, 0]], color: 'green' }, { pts: [[0, 0], [22, 13.2]], color: 'red', dash: true }], curves: [{ fn: hyp(15), color: 'navy' }, { fn: hyp(60), color: 'navy' }, { fn: hyp(135), color: 'navy' }], dots: [{ at: [5, 3], color: 'red' }, { at: [10, 6], color: 'red' }, { at: [15, 9], color: 'red' }], labels: [{ at: [23, 12], text: 'income offer curve', color: 'red', pos: 'e', dx: -60, dy: 12 }] }),
        { w: 300, h: 260, x: [0, 20], y: [0, 200], stepX: 5, stepY: 50, xLabel: 'meals', yLabel: 'income m', polylines: [{ pts: [[0, 0], [16.7, 200]], color: 'red' }], dots: [{ at: [5, 60], color: 'red' }, { at: [10, 120], color: 'red' }, { at: [15, 180], color: 'red' }], labels: [{ at: [12, 60], text: 'Engel curve m = 12x₁', color: 'red', pos: 'c' }] }
      ], alt: 'Left: as income rises from 60 to 120 to 180 the budget line moves out and the chosen bundles (5, 3), (10, 6), (15, 9) lie on a ray. Right: the Engel curve plots meals against income, a straight line m = 12x₁.' },

      { id: 'c-h', type: 'h', text: 'Normal, inferior, necessities and luxuries' },
      { id: 'c-1', type: 'p', lines: ['<b>Normal good</b>: demand rises with income ($\\partial x_1/\\partial m > 0$)',
        '><b>necessity</b>: rises less than proportionally, income elasticity between 0 and 1, so its budget share falls as income rises (food, utilities)',
        '><b>luxury</b>: rises more than proportionally, income elasticity above 1, budget share rises (foreign holidays, private school fees)',
        '<b>Inferior good</b>: demand falls as income rises ($\\partial x_1/\\partial m < 0$)',
        '>supermarket value ranges, bus travel in many UK studies, instant noodles',
        '>no good can be inferior at every income: from zero income, demand has to rise before it can fall',
        '>so an inferior good’s Engel curve bends backwards',
        '<b>Engel’s law</b> (Ernst Engel, 1857): food is a necessity, so the poorer a household the larger the share of its budget spent on food',
        '>in the UK the poorest tenth of households spend around twice the share of their budget on food and energy that the richest tenth do; that is why the 2022 to 2023 food and energy price surge raised the cost of living most for poorer households'] },
      { id: 'c-fig', type: 'fig', plot: { w: 460, h: 280, x: [0, 12], y: [0, 10], noTicks: true, xLabel: 'quantity of the good', yLabel: 'income m', polylines: [{ pts: path(function (m) { return 0.11 * m * m; }), color: 'navy' }, { pts: path(function (m) { return 3.4 * Math.sqrt(m); }), color: 'green' }, { pts: path(function (m) { return m * (11 - m) / 4; }), color: 'red' }], labels: [{ at: [9.5, 9.3], text: 'luxury', color: 'navy', pos: 'w' }, { at: [10.7, 9.5], text: 'necessity', color: 'green', pos: 'e', dx: -40, dy: 20 }, { at: [7.7, 5.5], text: 'inferior at high income', color: 'red', pos: 'e' }] }, alt: 'Three Engel curves with income on the vertical axis. A luxury’s quantity grows faster and faster with income. A necessity’s grows ever more slowly. An inferior good’s quantity rises at low incomes and then falls, bending backwards.' },

      { id: 'd-h', type: 'h', text: 'Changing a price: the price offer curve and the demand curve' },
      { id: 'd-1', type: 'p', lines: ['Hold $p_2$ and $m$ fixed and vary $p_1$: the budget line pivots; join the chosen bundles',
        '>this is the <b>price offer curve</b>',
        'Plot $x_1$ against $p_1$: the <b>demand curve</b>',
        '>by convention price goes on the vertical axis, so we usually draw the inverse demand curve',
        'For the student: $x_1 = \\dfrac{60}{p_1}$ whatever $p_1$, and $x_2 = 6$ always',
        '>$p_1 = 12, 6, 4$ gives $x_1 = 5, 10, 15$',
        '>the price offer curve is flat: with Cobb–Douglas, spending on films does not change when meals get cheaper'] },
      { id: 'd-fig', type: 'fig', plots: [
        Q({ polylines: [{ pts: [[0, 12], [10, 0]], color: 'green' }, { pts: [[0, 12], [20, 0]], color: 'green' }, { pts: [[0, 12], [30, 0]], color: 'green' }, { pts: [[2, 6], [30, 6]], color: 'red', dash: true }], curves: [{ fn: hyp(30), color: 'navy' }, { fn: hyp(60), color: 'navy' }, { fn: hyp(90), color: 'navy' }], dots: [{ at: [5, 6], color: 'red' }, { at: [10, 6], color: 'red' }, { at: [15, 6], color: 'red' }], labels: [{ at: [30, 6], text: 'price offer curve', color: 'red', pos: 'nw' }] }),
        { w: 300, h: 260, x: [0, 20], y: [0, 14], stepX: 5, stepY: 2, xLabel: 'meals', yLabel: 'price p₁', curves: [{ fn: hyp(60), color: 'navy' }], dots: [{ at: [5, 12], color: 'red' }, { at: [10, 6], color: 'red' }, { at: [15, 4], color: 'red' }], labels: [{ at: [13, 9], text: 'demand x₁ = 60/p₁', color: 'navy', pos: 'c' }] }
      ], alt: 'Left: as the price of meals falls from 12 to 6 to 4 the budget line pivots out from 12 films, and the chosen bundles (5, 6), (10, 6), (15, 6) lie on a horizontal line. Right: the demand curve through (5, 12), (10, 6), (15, 4), the hyperbola p₁ = 60/x₁.' },

      { id: 'e-h', type: 'h', text: 'Ordinary goods, Giffen goods, and cross-price effects' },
      { id: 'e-1', type: 'p', lines: ['<b>Ordinary good</b>: demand falls when its own price rises; the demand curve slopes down',
        '<b>Giffen good</b>: demand <b>rises</b> when its own price rises',
        '>the theory allows it, and the next lesson shows exactly when: the good must be inferior, and so important in the budget that a price rise makes the person much poorer',
        '>Jensen and Miller (2008) subsidised rice for very poor households in Hunan, China, at random: the poorest households bought <b>less</b> rice when it became cheaper, using the money saved to buy meat; a price rise does the reverse',
        '>the story of potatoes in the Irish famine is often told, but the evidence for it is weak',
        '<b>Cross-price</b>: how $x_1$ responds to $p_2$',
        '>gross <b>substitutes</b>: $x_1$ rises when $p_2$ rises (train and coach tickets)',
        '>gross <b>complements</b>: $x_1$ falls when $p_2$ rises (cars and petrol)',
        '>Cobb–Douglas: neither; $x_1 = \\tfrac{c}{c+d}\\cdot\\tfrac{m}{p_1}$ does not contain $p_2$'] },

      { id: 'f-h', type: 'h', text: 'Demand functions for the other standard preferences' },
      { id: 'f-1', type: 'p', lines: ['<b>Perfect substitutes</b> $u = x_1 + x_2$: $x_1 = m/p_1$ if $p_1 < p_2$, $0$ if $p_1 > p_2$, anything on the line if equal',
        '>demand curve: zero above $p_2$, flat at $p_2$, then the hyperbola $m/p_1$ below',
        '<b>Perfect complements</b> $u = \\min\\{x_1, x_2\\}$: $x_1 = x_2 = \\dfrac{m}{p_1 + p_2}$',
        '>a rise in $p_2$ lowers $x_1$: strong complements',
        '>Engel curve: straight line through the origin (homothetic)',
        '<b>Quasilinear</b> $u = v(x_1) + x_2$ with $p_2 = 1$: $v^{\\prime}(x_1) = p_1$ so $x_1$ does not depend on $m$, once income is high enough',
        '>Engel curve vertical above a threshold: zero income effect; this is why consumer surplus is exact for these preferences'] },

      { id: 'g-h', type: 'h', text: 'Market demand: adding people up' },
      { id: 'g-1', type: 'p', lines: ['Market demand at each price = the sum of all individual demands at that price',
        '>graphically: add demand curves <b>horizontally</b>',
        'If individual curves start at different prices, the market curve has <b>kinks</b> where new buyers join',
        '>this is one reason market demand is flatter (more elastic) at lower prices: new people enter, not just existing buyers buying more',
        '>the "extensive margin" (whether to buy at all) and the "intensive margin" (how much to buy)',
        'Real case: when Netflix raised UK prices and then launched a cheaper ad-supported plan (2022), the aim was to reach buyers whose reservation price was below the old price',
        'Market demand also depends on the <b>distribution</b> of income, not just its total: give £100 from a rich to a poor household and spending on necessities rises'] },
      { id: 'g-ex', type: 'box', kind: 'example', title: 'Adding two buyers', lines: ['Ana: $x_A = 20 - 2p$ for $p \\le 10$; Ben: $x_B = 30 - p$ for $p \\le 30$',
        'For $10 \\le p \\le 30$ only Ben buys: $X = 30 - p$',
        'For $p < 10$ both buy: $X = 50 - 3p$',
        '>kink at $p = 10$, where $X = 20$ on both pieces',
        'At $p = 5$: $X = 35$; elasticity $-3 \\times \\tfrac{5}{35} \\approx -0.43$'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Demand functions $x_i(p_1, p_2, m)$ come from solving the choice problem everywhere',
        'Income offer curve → Engel curve; price offer curve → demand curve',
        'Normal (necessity, luxury) vs inferior; Engel’s law; inferior goods bend back',
        'Giffen goods: demand rises with price, possible only for strongly inferior goods with a big budget share',
        'Market demand = horizontal sum; kinks where new buyers enter; depends on the income distribution'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Draw the indifference-curve diagram directly above the demand-curve diagram, with the same horizontal axis, and link the points with dashed lines'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A consumer has $u = x_1^{1/4}x_2^{3/4}$. Find the demand function for good 1, and state its income elasticity and own-price elasticity.', scheme: 'M1 Cobb–Douglas share 1/4. A1 x₁ = m/(4p₁). B1 income elasticity (∂x₁/∂m)(m/x₁) = 1. B1 own-price elasticity −1.' },
      { id: 'q2', marks: 6, tex: 'A consumer has $u = 2\\sqrt{x_1} + x_2$ with $p_2 = 1$. Find the demand for good 1 when income is high, find the income at which the consumer starts to buy any good 2, and sketch the Engel curve for good 1.', scheme: 'M1 MRS = MU₁/MU₂ = 1/√x₁. M1 set equal to p₁: √x₁ = 1/p₁. A1 x₁ = 1/p₁². M1 spending on good 1 is p₁x₁ = 1/p₁, so good 2 is bought only when m > 1/p₁. B1 below that income all income goes on good 1: x₁ = m/p₁ (corner). B1 Engel curve: rising line x₁ = m/p₁ up to m = 1/p₁, then vertical at x₁ = 1/p₁².' },
      { id: 'q3', marks: 8, tex: 'Two people buy concert tickets: Ana’s demand is $x_A = 20 - 2p$ (zero for $p > 10$) and Ben’s is $x_B = 30 - p$ (zero for $p > 30$). Find and sketch market demand. Find the quantity and the price elasticity of market demand at $p = 5$ and at $p = 15$, and explain why elasticity changes as it does.', scheme: 'B1 p ≥ 10: X = 30 − p. B1 p < 10: X = 50 − 3p. B1 sketch with kink at (20, 10). A1 p = 5: X = 35. A1 elasticity −3 × 5/35 = −0.43. A1 p = 15: X = 15, elasticity −1 × 15/15 = −1. B1 at 15 only Ben buys; demand becomes flatter (more responsive per £) below 10 as Ana enters. B1 elasticity also depends on the P/Q ratio: high price and low quantity give larger elasticity, so it is more elastic at 15 despite the steeper curve.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the claim that demand curves always slope downwards.', scheme: 'Up to 10, levels. Knowledge (up to 3): ordinary vs Giffen goods; normal and inferior goods; demand derived from utility maximisation. Analysis (up to 4): for normal goods a price rise lowers quantity; for inferior goods the income effect of a price rise pushes demand up; Giffen requires strong inferiority and a large budget share (very poor households, staple foods); Jensen and Miller (2008) evidence from Hunan; market demand can slope down even if a few individuals have Giffen behaviour; Veblen goods and price as a quality signal are other exceptions but they change preferences rather than moving along fixed preferences. Evaluation (up to 3): Giffen goods are theoretically possible and empirically rare; for market demand the downward slope is a strong empirical regularity; the law of demand holds for compensated demand always (next lesson); a supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
