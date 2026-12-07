/* Lesson: The zero lower bound and unconventional policy (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-zlb',
    subject: 'warwick-macro',
    title: 'The zero lower bound and unconventional policy',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['IS–LM with the central bank setting $i$ (IS–LM and policy-mix lessons)',
        'Real interest rate $r \\approx i - \\pi^e$ (prices lesson)',
        'Bond prices, yields and the term premium (bonds lesson)'] },

      { id: 'b-h', type: 'h', text: 'Why rates cannot fall far below zero' },
      { id: 'b-1', type: 'p', lines: ['Cash pays an interest rate of exactly zero',
        '>if a bank charged depositors −3%, people could withdraw notes and keep them in a safe',
        '>so nominal rates can go only slightly negative (storage and insurance of cash cost something): an <b>effective lower bound</b>',
        'Lowest policy rates: Bank of England 0.1% (2020–21); European Central Bank −0.5%; Swiss National Bank −0.75%; Bank of Japan −0.1%',
        'Banks found it hard to pass negative rates on to ordinary depositors, which squeezed their profits: another reason central banks stopped near zero'] },

      { id: 'c-h', type: 'h', text: 'The liquidity trap' },
      { id: 'c-1', type: 'p', lines: ['Once $i = 0$, money and short-term bonds are the same thing to investors: both pay zero',
        '>extra money created by the central bank is simply held; it cannot push the short rate lower',
        '>the LM curve is <b>flat at zero</b>: Keynes’s <b>liquidity trap</b>',
        'If a large shock shifts IS far left, the rate needed to restore full output may be negative'] },
      { id: 'c-fig', type: 'fig', plot: { w: 460, h: 330, x: [900, 1350], y: [-3, 5], stepX: 50, stepY: 1, xLabel: 'Y', yLabel: 'i (%)', polylines: [{ pts: [[1050, 5], [1350, -1]], color: 'navy' }, { pts: [[950, 3], [1250, -3]], color: 'red' }, { pts: [[900, 0], [1350, 0]], color: 'green' }, { pts: [[1200, -3], [1200, 5]], color: 'muted', dash: true }, { pts: [[1100, 0], [1100, -3]], color: 'muted', dash: true }], dots: [{ at: [1200, 2], color: 'navy', label: 'before', pos: 'e' }, { at: [1100, 0], color: 'red', label: 'stuck at i = 0', pos: 'ne' }, { at: [1200, -2], color: 'red', label: 'needs −2%', pos: 'e' }], labels: [{ at: [1205, 4.6], text: 'Yₙ (potential)', color: 'muted', pos: 'e' }, { at: [1080, 4.4], text: 'IS', color: 'navy', pos: 'e' }, { at: [975, 2.5], text: 'IS after shock', color: 'red', pos: 'e' }, { at: [1330, 0], text: 'floor', color: 'green', pos: 'n' }] }, alt: 'Potential output 1200. Before the shock IS passes through (1200, 2%). A large negative shock shifts IS left so that potential output would need i = −2%. The rate cannot go below 0, so output is stuck at 1100: a gap of 100 that interest rates cannot close.' },
      { id: 'c-2', type: 'p', lines: ['<b>Deflation makes it worse</b>: $r = i - \\pi^e$; with $i = 0$ and expected inflation −2%, the real rate is +2%',
        '>falling prices raise real rates, which cuts demand further, which pushes prices down more: a <b>deflation spiral</b>',
        '>and falling prices raise the real burden of debts (Fisher’s debt deflation, 1933)',
        'Japan: after its asset bubble burst in 1990, rates reached zero by 1999 and prices fell slowly for most of 1998–2012; growth stayed weak for two decades',
        'So central banks prefer a target of 2% rather than 0%: it leaves room to cut real rates below zero'] },

      { id: 'd-h', type: 'h', text: 'Unconventional tool 1: quantitative easing' },
      { id: 'd-1', type: 'p', lines: ['<b>QE</b>: the central bank creates reserves and uses them to buy long-term bonds (mostly gilts) from investors',
        'The Bank of England’s stock of purchases: £200bn (2009) → £375bn (2012) → £445bn (2016) → £895bn (2020–21)',
        'Channels',
        '><b>portfolio balance</b>: sellers now hold cash and buy other assets (corporate bonds, shares), raising their prices and lowering long-term borrowing costs',
        '><b>signalling</b>: QE shows the central bank intends to keep rates low for long',
        '><b>market functioning</b>: in March 2020 gilt markets seized up; purchases restored order',
        'Evidence: the first £200bn is estimated to have lowered gilt yields by about 1 percentage point (Joyce and coauthors, 2011)',
        'Costs and risks',
        '>raised asset prices, which benefits those who own them: concerns about wealth inequality',
        '>when Bank Rate rose above the yield on the gilts held, the scheme started losing money; the Treasury covers the losses, expected to total over £100bn',
        '><b>quantitative tightening</b> (QT): since 2022 the Bank has been shrinking the stock by letting gilts mature and selling some'] },

      { id: 'e-h', type: 'h', text: 'Other tools' },
      { id: 'e-1', type: 'p', lines: ['<b>Forward guidance</b>: promising future rates to move long rates now',
        '>August 2013: the Bank said it would not consider raising rates until unemployment fell to 7%; unemployment fell faster than expected and the guidance was dropped within months, showing its limits',
        '<b>Negative rates</b> (euro area, Switzerland, Japan, Denmark, Sweden)',
        '<b>Funding for lending</b>: cheap central bank loans to banks that lend to firms and households (UK Funding for Lending Scheme, 2012; Term Funding Scheme, 2016 and 2020)',
        '<b>Yield curve control</b>: Japan from 2016 capped its 10-year yield near 0%',
        '<b>Fiscal policy</b>: at the zero lower bound the central bank does not raise rates in response, so fiscal multipliers are larger (policy-mix lesson); many economists argued for more public investment in 2010–15'] },

      { id: 'f-h', type: 'h', text: 'A lower bound on the future' },
      { id: 'f-1', type: 'p', lines: ['The <b>neutral real rate</b> $r^*$ (the real rate consistent with full employment and stable inflation) appears to have fallen from about 2–3% in the 1990s to around 0–1% by the 2010s',
        '>causes debated: ageing and higher saving, slower productivity growth, demand for safe assets (Summers: "secular stagnation")',
        'Lower $r^*$ means normal nominal rates are lower, so the zero lower bound binds more often in recessions',
        'Responses debated: a higher inflation target (3–4%), stronger automatic stabilisers, readier fiscal policy'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Cash pays 0, so policy rates cannot go far below zero',
        'Liquidity trap: LM flat at 0; a big negative IS shift leaves output below potential',
        'Deflation raises real rates and debt burdens; hence 2% targets',
        'QE, forward guidance, negative rates, lending schemes, yield caps; and fiscal policy is stronger',
        'Falling $r^*$ makes the bound bind more often'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Find the interest rate needed for full output; if negative, show the gap at $i = 0$',
        'Explain QE’s channels and evaluate with evidence'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Explain why nominal interest rates cannot fall much below zero, and what happens to the real interest rate if the nominal rate is 0% and prices are expected to fall by 1.5%.', scheme: 'B1 cash pays zero, so savers would hold cash rather than accept a negative rate. B1 only small negative rates possible, due to storage costs. M1 r = i − πᵉ = 0 − (−1.5). A1 r = 1.5%.' },
      { id: 'q2', marks: 6, tex: 'IS is $Y = 1300 - 5000i$ and potential output is 1200. A collapse in confidence shifts IS left by 200. Find the interest rate needed to keep output at potential and the output gap if the policy rate cannot fall below 0. What size of fiscal expansion would close the gap if the multiplier is $\\tfrac{1}{0.3}$?', scheme: 'M1 new IS Y = 1100 − 5000i. A1 1200 requires i = −2%. A1 at i = 0, Y = 1100. A1 gap 100 (8.3% of potential). M1 IS must shift right by 100. A1 ΔG = 100 × 0.3 = 30.' },
      { id: 'q3', marks: 8, tex: 'Explain how quantitative easing is meant to raise demand when the policy rate is at its floor, and assess the evidence on its effects in the UK.', scheme: 'B1 Bank creates reserves to buy gilts. B1 lowers long-term gilt yields via portfolio balance (sellers buy other assets). B1 signalling commitment to low rates. B1 higher asset prices raise wealth and lower borrowing costs; weaker pound. B1 evidence: first £200bn lowered gilt yields ≈ 1 point. B1 estimated boost to GDP and inflation, but uncertain; smaller effects in later rounds. B1 March 2020 restored market functioning. B1 costs: asset-price inequality, Treasury losses, QT unwind risks.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the case for raising the Bank of England’s inflation target from 2% to 4%.', scheme: 'Up to 10, levels. Knowledge (up to 3): ZLB; real rate = i − π; falling neutral rate. Analysis (up to 4): higher normal nominal rates (about 2 points) give more room to cut in recessions, reducing ZLB episodes; helps real wage adjustment (downward nominal rigidity); but higher inflation costs: menu costs, uncertainty, redistribution, fiscal drag, more variable inflation; credibility risk: changing the target once suggests it can change again, de-anchoring expectations, especially right after 2022’s inflation; alternatives (QE, fiscal stabilisers, price-level targeting). Evaluation (up to 3): benefits depend on how often ZLB binds; credibility costs high now; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
