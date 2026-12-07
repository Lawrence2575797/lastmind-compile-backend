/* Lesson: Investment, expectations and Tobin's q (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-investment',
    subject: 'warwick-macro',
    title: 'Investment, expectations and Tobin’s q',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Present value: £$X$ in $t$ years is worth $\\dfrac{X}{(1 + r)^t}$ today; a constant flow $X$ forever is worth $\\dfrac{X}{r}$',
        'Investment $I$ as a component of demand, multiplied in the goods market (goods market lesson)',
        'Real vs nominal interest rates (prices lesson)'] },

      { id: 'b-h', type: 'h', text: 'What counts as investment' },
      { id: 'b-1', type: 'p', lines: ['In macroeconomics <b>investment</b> means buying new physical capital, not buying shares',
        '><b>business investment</b>: machines, software, buildings, research (now counted as investment)',
        '><b>residential</b>: newly built homes',
        '><b>inventories</b>: changes in stocks of unsold goods',
        '>government investment: roads, schools, hospitals',
        'UK total investment is about 18% of GDP; UK business investment, about 10% of GDP, has been the lowest in the G7 for most years since the 1990s',
        'Investment is far more <b>volatile</b> than consumption: in 2008–09 UK business investment fell about 20% while consumption fell about 4%; most of a recession’s fall in GDP is often investment'] },

      { id: 'c-h', type: 'h', text: 'Should a firm buy a machine?' },
      { id: 'c-1', type: 'p', lines: ['A machine costs $P_K$ today and earns profit $\\pi$ each year; it wears out at rate $\\delta$ (depreciation): each year a fraction $\\delta$ is lost, so expected profits shrink by $(1 - \\delta)$ a year',
        'Present value of the profits, starting a year from now: $V = \\dfrac{\\pi}{1 + r} + \\dfrac{\\pi(1 - \\delta)}{(1 + r)^2} + \\dfrac{\\pi(1 - \\delta)^2}{(1 + r)^3} + \\dots$',
        '>a geometric series with ratio $\\dfrac{1 - \\delta}{1 + r}$, which sums to $V = \\dfrac{\\pi}{r + \\delta}$',
        'Invest if $V \\ge P_K$, i.e. if $\\pi \\ge (r + \\delta)P_K$',
        '>$(r + \\delta)P_K$ is the <b>user cost of capital</b> (Jorgenson): the cost of the money tied up plus the wear and tear',
        '>investment falls when the <b>real</b> interest rate rises and rises when expected profits rise'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'A bakery buys an oven', lines: ['Oven costs £100,000; expected profit £15,000 a year; depreciation 10%',
        'At a real rate of 4%: $V = \\dfrac{15{,}000}{0.04 + 0.10} \\approx 107{,}143 > 100{,}000$: buy',
        'At 6%: $V = \\dfrac{15{,}000}{0.16} = 93{,}750 < 100{,}000$: do not buy',
        'Break-even rate: $\\dfrac{15{,}000}{r + 0.1} = 100{,}000 \\Rightarrow r = 5\\%$',
        'Across the many projects in the economy, a higher interest rate removes the marginal ones: investment falls smoothly as $r$ rises'] },
      { id: 'c-fig', type: 'fig', plot: { w: 440, h: 320, x: [0, 0.1], y: [0, 160], stepX: 0.02, stepY: 20, xLabel: 'real interest rate r', yLabel: '£000', curves: [{ fn: function (r) { return 15 / (r + 0.1); }, color: 'navy' }], polylines: [{ pts: [[0, 100], [0.1, 100]], color: 'red' }, { pts: [[0.05, 0], [0.05, 100]], color: 'muted', dash: true }], dots: [{ at: [0.05, 100], color: 'ink', label: 'break-even 5%', pos: 'ne' }], labels: [{ at: [0.012, 140], text: 'V = 15 / (r + 0.1), £000', color: 'navy', pos: 'e' }, { at: [0.088, 100], text: 'price of oven', color: 'red', pos: 's' }] }, alt: 'The present value of the oven’s profits falls as the interest rate rises, from 150,000 at r = 0 to 75,000 at r = 10%. It equals the oven’s price of 100,000 at r = 5%: invest below that rate, not above.' },

      { id: 'd-h', type: 'h', text: 'Expectations and the accelerator' },
      { id: 'd-1', type: 'p', lines: ['$\\pi$ is an <b>expected</b> profit over many years: investment depends on beliefs about future sales',
        '>Keynes’s "animal spirits": waves of optimism and pessimism move investment more than interest rates do',
        '<b>Accelerator</b>: if firms want capital proportional to sales, $K^* = vY$, then investment depends on the <b>change</b> in sales: $I \\approx v\\,\\Delta Y$ (plus replacement)',
        '>a slowdown in sales growth, even with sales still rising, can make investment fall',
        '>this, combined with the multiplier, amplifies booms and busts (Samuelson’s multiplier–accelerator, 1939)',
        '<b>Cash flow</b>: firms that cannot borrow easily invest out of current profits, so investment follows profits more closely than the present-value model predicts; small firms especially'] },

      { id: 'e-h', type: 'h', text: 'Tobin’s q' },
      { id: 'e-1', type: 'p', lines: ['The stock market does the present-value sum for us: a firm’s share price reflects investors’ expectations of future profits',
        '<b>Tobin’s q</b> $= \\dfrac{\\text{market value of the firm}}{\\text{replacement cost of its capital}}$',
        '>$q > 1$: the market values installed capital above what it costs to buy, so adding capital raises the firm’s value: invest',
        '>$q < 1$: cheaper to buy capital by buying existing firms than new machines: do not invest (or take over rivals)',
        'Example: a supermarket chain’s shares are worth £12bn and replacing its stores and equipment would cost £10bn: $q = 1.2$, so new stores are worth building',
        'Limits: share prices can be driven by bubbles; much modern value is intangible (brands, software, data), which inflates measured $q$ for tech firms'] },

      { id: 'f-h', type: 'h', text: 'Uncertainty and waiting' },
      { id: 'f-1', type: 'p', lines: ['Most investment is <b>irreversible</b>: a factory cannot be sold back for its cost',
        'When the future is uncertain, there is value in <b>waiting</b> to learn more (an "option value"), so firms delay even projects with positive NPV',
        'Brexit: surveys of thousands of UK firms suggest uncertainty after the 2016 vote reduced business investment by about 11% over three years (Bloom and coauthors, 2019)',
        'Covid and energy price shocks did the same; policy certainty itself is a form of investment support'] },

      { id: 'g-h', type: 'h', text: 'Policy: taxes and the user cost' },
      { id: 'g-1', type: 'p', lines: ['Corporation tax reduces after-tax profits; allowances let firms deduct investment spending from taxable profit',
        '<b>Full expensing</b> (UK, from April 2023, made permanent in November 2023): firms deduct 100% of spending on plant and machinery in the first year',
        '>with corporation tax at 25%, a £100,000 oven now saves £25,000 of tax straight away: the effective price falls',
        '>this lowers the user cost of capital, so projects near the break-even become worth doing',
        'Monetary policy works partly through investment: a rise in Bank Rate raises the user cost and lowers housing and business investment (IS–LM lessons)'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Investment: new capital (business, housing, inventories); very volatile',
        'Invest if $V = \\dfrac{\\pi}{r + \\delta} \\ge P_K$; user cost $(r + \\delta)P_K$',
        'Expectations, the accelerator and cash flow drive investment',
        'Tobin’s q: market value / replacement cost; invest if $q > 1$',
        'Irreversibility + uncertainty → waiting; tax allowances lower the user cost'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Show the present-value comparison and the break-even interest rate',
        'Use the real interest rate, and explain the role of expectations'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A machine costs £50,000 and is expected to generate profit of £9,000 a year, depreciating at 12% a year. Using $V = \\pi/(r + \\delta)$, decide whether to invest when the real interest rate is 3% and when it is 7%.', scheme: 'M1 at 3%: V = 9,000/0.15. A1 = 60,000 > 50,000: invest. M1 at 7%: V = 9,000/0.19. A1 ≈ 47,368 < 50,000: do not.' },
      { id: 'q2', marks: 6, tex: 'For the machine in question 1, find the break-even real interest rate. Explain how each of the following changes it: (a) firms expect profits to rise to £10,000; (b) faster technological change raises depreciation to 15%.', scheme: 'M1 9,000/(r + 0.12) = 50,000. A1 r = 6%. M1 (a) 10,000/(r + 0.12) = 50,000. A1 r = 8%: higher expected profits raise the break-even rate, more investment. M1 (b) 9,000/(r + 0.15) = 50,000. A1 r = 3%: faster depreciation raises the user cost and lowers the break-even rate.' },
      { id: 'q3', marks: 8, tex: 'A firm’s shares are worth £6bn and the replacement cost of its capital is £5bn. (a) Calculate Tobin’s q and its implication. (b) A wave of optimism raises its share price 20%; find the new q. (c) Explain why q may overstate the incentive to invest for a software company. (d) Why might investment respond little to a lower interest rate in a deep recession?', scheme: 'A1 (a) q = 1.2 > 1: invest. A1 (b) 7.2/5 = 1.44. B1 rising share prices encourage investment; link to animal spirits/bubbles. B1 (c) replacement cost excludes intangibles (code, brand, data, staff). B1 so measured q is high even without profitable new physical investment. B1 (d) expected profits (π) fall sharply; accelerator. B1 uncertainty and irreversibility raise the value of waiting. B1 cash-flow and credit constraints bind.' },
      { id: 'q4', marks: 10, tex: 'Evaluate permanent full expensing as a policy to raise UK business investment.', scheme: 'Up to 10, levels. Knowledge (up to 3): full expensing lets firms deduct 100% of plant and machinery spending in year 1; user cost of capital; UK weak business investment. Analysis (up to 4): lowers the effective price of capital by the tax rate (25%), raising NPV of marginal projects; permanence matters (reduces uncertainty; temporary allowances only bring spending forward); helps capital-intensive firms more; little use to loss-making firms with no tax to deduct, or to intangible-heavy firms (structures and software treated differently); fiscal cost; other constraints—demand, uncertainty (Brexit), skills, planning—may matter more. Evaluation (up to 3): likely to raise investment modestly; strongest where tax was the binding constraint; best alongside policy stability and demand; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
