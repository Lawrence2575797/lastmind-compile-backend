/* Lesson: Bonds, yields, risk and financial markets (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var yc = function (base, slope) { return function (t) { return base + slope * Math.log(1 + t); }; };
  var LESSON = {
    id: 'wma-bonds',
    subject: 'warwick-macro',
    title: 'Bonds, yields, risk and financial markets',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Present value and discounting (investment lesson)',
        'Bank Rate as the short-term interest rate set by the central bank (interest rates lesson)',
        'Expected value and risk aversion (uncertainty lesson in micro)'] },

      { id: 'b-h', type: 'h', text: 'What a bond is' },
      { id: 'b-1', type: 'p', lines: ['A <b>bond</b>: a promise to pay fixed amounts on fixed dates; the buyer lends money to the issuer',
        '><b>face value</b> (principal): repaid at <b>maturity</b>',
        '><b>coupon</b>: regular interest payment, fixed as a percentage of face value',
        'UK government bonds are <b>gilts</b> (about £2.6 trillion outstanding); companies issue <b>corporate bonds</b>',
        'Bonds are traded every day, so their prices change; the <b>yield to maturity</b> is the single interest rate that makes the present value of the payments equal the price'] },

      { id: 'c-h', type: 'h', text: 'Prices and yields move in opposite directions' },
      { id: 'c-1', type: 'p', lines: ['One-year bond paying £100 in a year, price $P$: yield $i$ solves $P = \\dfrac{100}{1 + i}$',
        '>price £95.24: $i = \\dfrac{100}{95.24} - 1 = 5\\%$; price £97.09: $i = 3\\%$',
        'Two-year bond, face £100, coupon 5%: price $P = \\dfrac{5}{1 + i} + \\dfrac{105}{(1 + i)^2}$',
        '>yield 4%: $P = 4.81 + 97.08 = 101.89$ (above face value: the coupon beats market rates)',
        '>yield 6%: $P = 4.72 + 93.45 = 98.17$',
        'A <b>perpetuity</b> paying $C$ forever: $P = \\dfrac{C}{i}$',
        '>a £3 coupon: at 3%, price £100; at 5%, price £60: a 40% loss',
        'The <b>longer</b> the bond, the more its price moves when yields change (its <b>duration</b> is longer)'] },
      { id: 'c-box', type: 'box', kind: 'example', title: 'The September 2022 gilt crisis', lines: ['On 23 September 2022 the government announced about £45bn of unfunded tax cuts',
        'Investors demanded higher yields: 30-year gilt yields jumped from about 3.7% to over 5% within days, the fastest rise on record',
        'Long gilt prices fell sharply; pension funds using <b>liability-driven investment</b> (LDI) strategies had borrowed against gilts and faced calls for cash',
        'To raise cash they sold gilts, pushing prices down further: a fire-sale spiral',
        'The Bank of England stepped in on 28 September, offering to buy up to £65bn of long gilts to stop it; the policies were reversed within weeks'] },

      { id: 'd-h', type: 'h', text: 'The yield curve' },
      { id: 'd-1', type: 'p', lines: ['The <b>yield curve</b> plots yields against maturity on the same day',
        '<b>Expectations hypothesis</b>: a two-year bond must offer about the same return as rolling over two one-year bonds',
        '>$(1 + i_{2})^2 = (1 + i_1)(1 + i^e_{1,\\text{next}})$, so $i_2 \\approx \\dfrac{i_1 + i^e_{1,\\text{next}}}{2}$',
        '>one-year rate 4%, expected 6% next year: two-year yield ≈ 5%',
        'So the curve reveals what markets expect short rates to do',
        '><b>upward-sloping</b>: rates expected to rise (often in a recovery)',
        '><b>inverted</b>: rates expected to fall, often because markets expect a slowdown; in the US an inverted curve has preceded most recessions since the 1960s, though the 2022–24 inversion was followed by no recession',
        'Long yields also include a <b>term premium</b> for the extra risk of tying money up for longer, so the curve usually slopes up a little even when rates are expected to stay flat'] },
      { id: 'd-fig', type: 'fig', plot: { w: 440, h: 300, x: [0, 30], y: [0, 7], stepX: 5, stepY: 1, xLabel: 'maturity (years)', yLabel: 'yield (%)', curves: [{ fn: yc(2, 0.8), color: 'green' }, { fn: function (t) { return 5.2 - 0.5 * Math.log(1 + t); }, color: 'red' }], labels: [{ at: [22, 4.6], text: 'normal: rates expected to rise', color: 'green', pos: 'n', dy: -6 }, { at: [22, 3.6], text: 'inverted: cuts expected', color: 'red', pos: 's', dy: 6 }] }, alt: 'Two yield curves: a normal one rising from 2% at short maturities to about 4.7% at 30 years, and an inverted one falling from about 5% at short maturities to about 3.5% at 30 years.' },

      { id: 'e-h', type: 'h', text: 'Risk premiums' },
      { id: 'e-1', type: 'p', lines: ['Investors require extra yield for the risk of default: $i_{\\text{corporate}} = i_{\\text{gilt}} + x$, where $x$ is the <b>risk premium</b> (spread)',
        '>credit rating agencies grade issuers: AAA (safest) down to "junk" (below BBB−)',
        '>spreads widen in crises: in 2008 US junk bond spreads rose above 15 percentage points',
        '>governments pay premiums too: in 2011–12 Greek 10-year yields went above 30% while Germany’s were under 2%',
        'Why the UK paid more in 2022: markets added a premium for policy credibility'] },

      { id: 'f-h', type: 'h', text: 'Shares: the same logic' },
      { id: 'f-1', type: 'p', lines: ['A share entitles the owner to future dividends; its price is their present value, discounted at the safe rate plus an equity premium $x$',
        '>if dividends grow at $g$ forever (Gordon model): $P = \\dfrac{D_1}{i + x - g}$',
        'Example: next dividend £4, growth 3%, $i + x = 7\\%$: $P = \\dfrac{4}{0.04} = 100$',
        '>if interest rates rise one point: $P = \\dfrac{4}{0.05} = 80$: a 20% fall from a small rate change',
        '>if expected growth rises to 4%: $P = \\dfrac{4}{0.03} \\approx 133$',
        'So share prices react strongly to news about rates and growth: much of their volatility is news, not irrationality',
        '<b>Bubbles</b>: prices can rise above fundamentals if buyers expect to sell at an even higher price; the 1999–2000 dot-com boom and the US housing boom before 2007 are standard examples'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Bond price = PV of coupons and face value; price and yield move inversely; long bonds move most',
        'Expectations hypothesis: long yields ≈ average of expected short rates, plus a term premium',
        'Yield curve: upward normally; inverted when cuts (often a slowdown) are expected',
        'Risk premiums for default and credibility',
        'Shares: $P = D/(i + x - g)$; sensitive to rates and growth news'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Write the price formula, then substitute each yield; show the inverse relation numerically',
        'For the yield curve, state what the slope implies about expected short rates'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A one-year bond pays £100 at maturity. Find its yield if its price is £96. If the market yield rises to 6%, what is its new price?', scheme: 'M1 96 = 100/(1 + i). A1 i ≈ 4.17%. M1 P = 100/1.06. A1 ≈ £94.34.' },
      { id: 'q2', marks: 6, tex: 'A three-year gilt has face value £100 and a 4% annual coupon. Find its price when the yield is 4% and when it is 6%. Compare the percentage change with that of a perpetuity paying £4 a year.', scheme: 'M1 P = 4/1.04 + 4/1.04² + 104/1.04³. A1 = 100. M1 at 6%: 4/1.06 + 4/1.1236 + 104/1.191016. A1 ≈ 3.774 + 3.560 + 87.320 = 94.65 (−5.3%). A1 perpetuity: 4/0.04 = 100 to 4/0.06 = 66.67 (−33.3%). B1 longer duration makes the price far more sensitive to yields.' },
      { id: 'q3', marks: 8, tex: 'The one-year rate is 5% and markets expect one-year rates of 4% next year and 3% the year after. Using the expectations hypothesis (approximate version, no term premium), find the two-year and three-year yields and describe the yield curve. Explain what it suggests, and why a term premium might change the shape.', scheme: 'M1 i₂ ≈ (5 + 4)/2. A1 4.5%. M1 i₃ ≈ (5 + 4 + 3)/3. A1 4%. A1 inverted curve (5, 4.5, 4). B1 markets expect the central bank to cut rates, often because of an expected slowdown or falling inflation. B1 a positive term premium rising with maturity raises long yields. B1 could make the curve flatter or even upward-sloping despite expected cuts.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the Bank of England’s decision to buy long-dated gilts in September 2022.', scheme: 'Up to 10, levels. Knowledge (up to 3): mini-budget; gilt yields jump; LDI collateral calls; Bank’s temporary purchase programme. Analysis (up to 4): fire-sale dynamics threatened financial stability and pension funds; buying gilts lowered yields and broke the spiral; temporary and targeted (financial stability, not monetary stimulus); but conflicted with plans to sell gilts (QT) and to raise rates against 11% inflation; moral hazard for LDI funds; risk of looking like financing the government (fiscal dominance); actual purchases about £19bn, far below £65bn limit, suggesting announcement effect. Evaluation (up to 3): justified as lender/market-maker of last resort given systemic risk; success depended on clear time limit and on the government reversing policy; lessons for regulation of leverage in pension funds; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
