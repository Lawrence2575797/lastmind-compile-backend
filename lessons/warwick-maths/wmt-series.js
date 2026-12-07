/* Lesson: Sequences, series and present value (Warwick EC140 Mathematical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wmt-series',
    subject: 'warwick-maths',
    title: 'Sequences, series and present value',
    spec: ['EC140'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Summation notation (algebra lesson)',
        'Exponentials, logs and compounding (previous lesson)'] },

      { id: 'b-h', type: 'h', text: 'Sequences' },
      { id: 'b-1', type: 'p', lines: ['A <b>sequence</b> is an ordered list $u_1, u_2, u_3, \\dots$: a function whose domain is $\\mathbb{N}$',
        '<b>Arithmetic</b>: add the same difference $d$ each time: $u_n = a + (n - 1)d$',
        '>a salary starting at £30,000 rising by £1,500 a year: year 10 salary $30{,}000 + 9 \\times 1{,}500 = £43{,}500$',
        '<b>Geometric</b>: multiply by the same ratio $r$ each time: $u_n = ar^{n-1}$',
        '>a salary rising 3% a year: $30{,}000 \\times 1.03^{n-1}$',
        'Convergence: a sequence <b>converges</b> to $L$ if its terms get and stay arbitrarily close to $L$; $r^n \\to 0$ when $|r| < 1$'] },

      { id: 'c-h', type: 'h', text: 'Arithmetic series' },
      { id: 'c-1', type: 'p', lines: ['Write the sum forwards and backwards and add: each pair sums to first + last',
        '$S_n = \\dfrac{n}{2}\\,(2a + (n - 1)d) = \\dfrac{n}{2}(\\text{first} + \\text{last})$',
        '>$1 + 2 + \\dots + 100 = 50 \\times 101 = 5050$',
        '>total salary over 10 years in the example: $\\tfrac{10}{2}(30{,}000 + 43{,}500) = £367{,}500$'] },

      { id: 'd-h', type: 'h', text: 'Geometric series' },
      { id: 'd-1', type: 'p', lines: ['$S_n = a + ar + ar^2 + \\dots + ar^{n-1}$',
        'Multiply by $r$: $rS_n = ar + ar^2 + \\dots + ar^n$',
        'Subtract: $S_n - rS_n = a - ar^n$, so'] },
      { id: 'd-eq', type: 'eq', tex: 'S_n = a\\,\\frac{1 - r^n}{1 - r}, \\qquad S_\\infty = \\frac{a}{1 - r} \\ \\ (|r| < 1)' },
      { id: 'd-2', type: 'p', lines: ['The infinite sum exists only when $|r| < 1$, because then $r^n \\to 0$',
        'The <b>Keynesian multiplier</b>: £1 of extra spending becomes income; $c$ of it is spent again, then $c^2$, …',
        '>total $= 1 + c + c^2 + \\dots = \\dfrac{1}{1 - c}$; with $c = 0.8$, 5',
        '>after $n$ rounds, $\\dfrac{1 - 0.8^n}{0.2}$: 3.36 after 5 rounds, 4.46 after 10'] },
      { id: 'd-fig', type: 'fig', plot: { w: 420, h: 280, x: [0, 20], y: [0, 6], stepX: 2, stepY: 1, xLabel: 'rounds of spending n', yLabel: 'cumulative effect', polylines: [{ pts: [[1, 1], [2, 1.8], [3, 2.44], [4, 2.952], [5, 3.3616], [6, 3.6893], [7, 3.9514], [8, 4.1611], [9, 4.3289], [10, 4.4631], [11, 4.5705], [12, 4.6564], [13, 4.7251], [14, 4.7801], [15, 4.8241], [16, 4.8593], [17, 4.8874], [18, 4.9099], [19, 4.9279], [20, 4.9424]], color: 'navy', dots: true }, { pts: [[0, 5], [20, 5]], color: 'red', dash: true }], labels: [{ at: [19, 5.1], text: 'limit 1/(1 − 0.8) = 5', color: 'red', pos: 'nw' }, { at: [6, 3.2], text: '(1 − 0.8ⁿ)/0.2', color: 'navy', pos: 'se' }] }, alt: 'Partial sums of the multiplier series with c = 0.8 rise from 1 after one round to about 3.36 after five, 4.46 after ten and 4.94 after twenty, approaching the limit of 5.' },

      { id: 'e-h', type: 'h', text: 'Present value' },
      { id: 'e-1', type: 'p', lines: ['£1 invested at interest rate $r$ grows to $(1 + r)^t$ after $t$ years',
        'So £$X$ received in $t$ years is worth $\\dfrac{X}{(1 + r)^t}$ today: its <b>present value</b>; $\\dfrac{1}{(1 + r)^t}$ is the <b>discount factor</b>',
        '>£1,000 in 10 years at 5%: $1000 / 1.05^{10} \\approx £613.91$',
        'Discounting is compounding in reverse; a higher $r$ or a longer wait lowers present value'] },

      { id: 'f-h', type: 'h', text: 'Annuities and perpetuities' },
      { id: 'f-1', type: 'p', lines: ['<b>Annuity</b>: $C$ a year for $n$ years, first payment in one year',
        '>PV $= \\dfrac{C}{1 + r} + \\dfrac{C}{(1 + r)^2} + \\dots + \\dfrac{C}{(1 + r)^n}$: geometric with $a = \\dfrac{C}{1 + r}$, ratio $\\dfrac{1}{1 + r}$',
        '>$\\text{PV} = \\dfrac{C}{r}\\left[1 - (1 + r)^{-n}\\right]$',
        '>£100 a year for 10 years at 5%: $2000 \\times (1 - 1.05^{-10}) \\approx £772.17$',
        '<b>Perpetuity</b> ($n \\to \\infty$): $\\text{PV} = \\dfrac{C}{r}$',
        '>UK government consols paid a fixed coupon for ever; the last were redeemed in 2015, some dating back to the 1750s',
        '<b>Growing perpetuity</b> (growth $g < r$): $\\text{PV} = \\dfrac{C}{r - g}$: the Gordon model for share prices; dividend 5, $r = 6\\%$, $g = 2\\%$: price 125'] },

      { id: 'g-h', type: 'h', text: 'Applications' },
      { id: 'g-ex', type: 'box', kind: 'example', title: 'Bonds, mortgages, projects', lines: ['<b>Bond</b>: 10 years, coupon 5 a year on 100, market yield 4%: price $5 \\times \\dfrac{1 - 1.04^{-10}}{0.04} + \\dfrac{100}{1.04^{10}} \\approx 108.11$ (above 100 because the coupon beats the yield)',
        '<b>Mortgage</b>: borrow £200,000 over 25 years at 5% a year, paid monthly ($r = 0.05/12$, $n = 300$): set the annuity PV equal to the loan, $M = \\dfrac{200{,}000 \\times r}{1 - (1 + r)^{-300}} \\approx £1{,}169$ a month; total repaid about £350,750',
        '<b>Investment project</b>: cost £1,000 now, then £300 a year for 4 years',
        '>at 8%: PV of returns $\\approx 993.64$, NPV $\\approx -6.36$: reject',
        '>at 6%: PV $\\approx 1039.53$, NPV $\\approx +39.53$: accept',
        '>the <b>internal rate of return</b> (the $r$ making NPV zero) is about 7.7%: accept if the cost of funds is below it'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Arithmetic: $u_n = a + (n - 1)d$, $S_n = \\tfrac{n}{2}(\\text{first} + \\text{last})$',
        'Geometric: $S_n = a(1 - r^n)/(1 - r)$; $S_\\infty = a/(1 - r)$ if $|r| < 1$',
        'PV $= X/(1 + r)^t$; annuity $\\tfrac{C}{r}[1 - (1 + r)^{-n}]$; perpetuity $C/r$; growing $C/(r - g)$',
        'Multiplier, bond prices, mortgages and NPV are all geometric series'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Identify $a$ and $r$ before using the formula; check whether the first payment is now or in one year',
        'Derive the geometric sum by multiply-and-subtract if asked to "show"'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A graduate’s salary starts at £30,000 and rises by £1,500 a year. Find the salary in year 10 and the total earned over the first 10 years. If instead it rose by 4% a year, find the total over 10 years.', scheme: 'A1 £43,500. A1 £367,500. M1 30,000 × (1.04¹⁰ − 1)/0.04. A1 ≈ £360,183.' },
      { id: 'q2', marks: 6, tex: 'The marginal propensity to consume is 0.75. Write the total effect of a £1 rise in spending as a geometric series and find its sum. Find the effect after 5 rounds, and the number of rounds needed to reach 90% of the total effect.', scheme: 'M1 1 + 0.75 + 0.75² + … A1 sum 1/(1 − 0.75) = 4. A1 (1 − 0.75⁵)/0.25 ≈ 3.05. M1 need 1 − 0.75ⁿ ≥ 0.9, so 0.75ⁿ ≤ 0.1. M1 n ≥ ln 0.1/ln 0.75 ≈ 8.004. A1 9 rounds (0.75⁸ ≈ 0.1001 just above 0.1).' },
      { id: 'q3', marks: 8, tex: 'A 10-year government bond pays a coupon of 3 a year on a face value of 100. Find its price when the market yield is (a) 3%, (b) 5%, (c) 2%. (d) Find the price of a perpetual bond paying 3 a year at a 5% yield. Explain why the perpetual bond’s price falls by more when yields rise from 3% to 5%.', scheme: 'A1 (a) 100 (coupon equals yield). M1 (b) 3(1 − 1.05⁻¹⁰)/0.05 + 100/1.05¹⁰. A1 ≈ 23.17 + 61.39 = 84.56. A1 (c) ≈ 108.98. A1 (d) 3/0.05 = 60 (100 at 3%). B1 perpetual falls 40%, 10-year falls ≈ 15%. B1 payments further in the future are discounted more heavily. B1 longer duration means greater sensitivity to yields (link to 2022 gilt sell-off).' },
      { id: 'q4', marks: 10, tex: 'A firm can invest £1,000 now to receive £300 at the end of each of the next 4 years. (a) Find the NPV at 6% and 8%. (b) Show the IRR lies between them and estimate it by linear interpolation. (c) A rival project costs £1,000 and pays £1,250 at the end of year 4. Find its NPV at 6% and compare. (d) Explain why the timing of cash flows matters for which project is preferred as the discount rate changes.', scheme: 'M1 annuity formula. A1 NPV(6%) ≈ +39.53. A1 NPV(8%) ≈ −6.36. B1 NPV changes sign, so IRR between. M1 6 + 2 × 39.53/(39.53 + 6.36). A1 ≈ 7.72% (true ≈ 7.71%). M1 (c) 1250/1.06⁴ − 1000. A1 ≈ 990.12 − 1000 = −9.88: reject; first project better. B1 (d) later cash flows lose more value as r rises; at low r the back-loaded project can win (at 3%: 1250/1.03⁴ ≈ 1110.6 vs 1115.1, close). B1 NPV ranking can change with r; use NPV at the correct cost of capital.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
