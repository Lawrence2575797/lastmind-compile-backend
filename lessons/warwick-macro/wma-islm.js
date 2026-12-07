/* Lesson: The IS-LM model (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-islm',
    subject: 'warwick-macro',
    title: 'The IS–LM model',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Goods market equilibrium and the multiplier (goods market lesson)',
        'Investment falls as the interest rate rises (investment lesson)',
        'Money demand $M^d = PY\\,L(i)$ and how the central bank sets $i$ (interest rates lesson)',
        'Solving two linear equations simultaneously'] },

      { id: 'b-h', type: 'h', text: 'Two markets, two unknowns' },
      { id: 'b-1', type: 'p', lines: ['The goods market determines output <b>given</b> the interest rate; the money market determines the interest rate <b>given</b> output',
        'Hicks (1937) put Keynes’s ideas into one diagram that finds both together: <b>IS</b> (goods market: investment = saving) and <b>LM</b> (money market: liquidity = money)',
        'Short run, fixed price level $P$; closed economy'] },

      { id: 'c-h', type: 'h', text: 'The IS curve' },
      { id: 'c-1', type: 'p', lines: ['Investment now depends on sales and the interest rate: $I = b_0 + b_1 Y - b_2 i$',
        'Goods market: $Y = c_0 + c_1(Y - T) + b_0 + b_1 Y - b_2 i + G$',
        'Example: $c_0 = 110$, $c_1 = 0.6$, $T = 200$, $b_0 = 150$, $b_1 = 0.1$, $b_2 = 1500$, $G = 250$ ($i$ as a decimal)',
        '>$Y(1 - 0.6 - 0.1) = 110 - 120 + 150 + 250 - 1500i$',
        '>$0.3Y = 390 - 1500i$, so <b>IS</b>: $Y = 1300 - 5000i$',
        'Why it slopes down: a higher $i$ lowers investment, and the multiplier ($\\dfrac{1}{0.3}$) amplifies the fall in demand',
        '>$i = 2\\%$: $Y = 1200$; $i = 4\\%$: $Y = 1100$',
        'What shifts it: anything that changes demand at a given $i$: $G$, $T$, consumer or business confidence ($c_0$, $b_0$), and later exports'] },

      { id: 'd-h', type: 'h', text: 'The LM curve' },
      { id: 'd-1', type: 'p', lines: ['<b>Traditional LM</b>: money supply fixed; real money demand $\\dfrac{M}{P} = Y - 10{,}000\\,i$',
        '>with $\\dfrac{M}{P} = 1000$: $i = \\dfrac{Y - 1000}{10{,}000}$',
        '>slopes up: more output means more transactions and more money demand; with fixed money, $i$ must rise to choke it back',
        '>a rise in $M$ shifts LM down/right',
        '<b>Modern LM</b> (Blanchard, Romer): the central bank sets the interest rate, so LM is a <b>horizontal</b> line at the chosen $i$, and money supply adjusts to whatever is demanded',
        '>this matches how the Bank of England works; the traditional version shows what happens if the money stock is held fixed'] },

      { id: 'e-h', type: 'h', text: 'Equilibrium' },
      { id: 'e-1', type: 'p', lines: ['Traditional: substitute LM into IS: $Y = 1300 - 5000 \\times \\dfrac{Y - 1000}{10{,}000} = 1300 - 0.5Y + 500$',
        '>$1.5Y = 1800$: $Y = 1200$, $i = 2\\%$',
        'Modern: the Bank sets $i = 2\\%$: $Y = 1300 - 100 = 1200$, the same point'] },
      { id: 'e-fig', type: 'fig', plot: { w: 460, h: 340, x: [1000, 1500], y: [0, 6], stepX: 100, stepY: 1, xLabel: 'Y', yLabel: 'i (%)', polylines: [{ pts: [[1000, 6], [1300, 0]], color: 'navy' }, { pts: [[1150, 6], [1450, 0]], color: 'navy', dash: true }, { pts: [[1000, 0], [1500, 5]], color: 'red' }, { pts: [[1000, 2], [1500, 2]], color: 'green', dash: true }], dots: [{ at: [1200, 2], color: 'ink', label: 'A (1200, 2%)', pos: 'sw' }, { at: [1300, 3], color: 'red', label: 'B: fixed M', pos: 'w' }, { at: [1350, 2], color: 'green', label: 'C: fixed i', pos: 'ne' }], labels: [{ at: [1040, 5.2], text: 'IS', color: 'navy', pos: 'e' }, { at: [1190, 5.2], text: 'IS′ (G + 45)', color: 'navy', pos: 'e' }, { at: [1480, 4.8], text: 'LM (M fixed)', color: 'red', pos: 'w' }, { at: [1490, 2], text: 'LM (i set at 2%)', color: 'green', pos: 'n' }] }, alt: 'IS: Y = 1300 − 5000i and traditional LM: i = (Y − 1000)/10,000 cross at A (1200, 2%). A rise in G of 45 shifts IS right by 150. With money fixed, the new equilibrium is B (1300, 3%); with the interest rate held at 2%, it is C (1350, 2%).' },

      { id: 'f-h', type: 'h', text: 'Fiscal policy: the multiplier with crowding out' },
      { id: 'f-1', type: 'p', lines: ['$G$ rises by 45: IS shifts right by $\\dfrac{45}{0.3} = 150$: new IS $Y = 1450 - 5000i$',
        '<b>Interest rate held at 2%</b>: $Y = 1450 - 100 = 1350$; output rises by the full 150',
        '<b>Money stock held fixed</b>: $Y = 1450 - 0.5(Y - 1000)$: $1.5Y = 1950$, $Y = 1300$, $i = 3\\%$',
        '>output rises by only 100: higher income raises money demand, pushing up $i$, which cuts investment by $1500 \\times 0.01 = 15$, multiplied to 50',
        '>this is <b>crowding out</b>: public spending partly displaces private investment',
        'So the fiscal multiplier depends on how the central bank responds; it is largest when the central bank keeps rates fixed (or cannot change them, at zero)'] },

      { id: 'g-h', type: 'h', text: 'Monetary policy' },
      { id: 'g-1', type: 'p', lines: ['Bank raises $\\dfrac{M}{P}$ from 1000 to 1150 (or, in the modern view, cuts $i$)',
        '>new LM: $i = \\dfrac{Y - 1150}{10{,}000}$; with original IS: $1.5Y = 1300 + 575$, $Y = 1250$, $i = 1\\%$',
        'Mechanism: lower $i$ → more investment → multiplier; consumption rises with income',
        'Unlike fiscal expansion, it <b>raises</b> investment; but its power depends on how sensitive investment is to rates ($b_2$) and on whether rates can fall at all'] },
      { id: 'g-box', type: 'box', kind: 'example', title: 'Confidence shocks: 2008', lines: ['After Lehman Brothers failed in September 2008, firms and households expected worse times: $b_0$ and $c_0$ fell sharply',
        'IS shifted far left: UK GDP fell about 6% peak to trough',
        'The Bank cut Bank Rate from 5% (October 2008) to 0.5% (March 2009), moving down the new IS; when rates could fall no further it started quantitative easing (zero lower bound lesson)',
        'The government cut VAT and let the deficit rise: shifting IS back right'] },

      { id: 'h-h', type: 'h', text: 'Slopes and effectiveness' },
      { id: 'h-1', type: 'p', lines: ['Steep IS (investment insensitive to $i$): monetary policy weak, fiscal crowding out small',
        'Flat LM (money demand very sensitive to $i$, or central bank fixing rates): fiscal policy strong, little crowding out',
        'Monetarists vs Keynesians in the 1960s–70s argued largely about these slopes'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['IS: goods market, slopes down; shifts with $G$, $T$, confidence',
        'LM: money market; traditional slopes up with fixed $M$; modern is flat at the policy rate',
        'Equilibrium: both markets clear; solve simultaneously',
        'Fiscal expansion: $Y$ up; with fixed $M$, $i$ up and investment crowded out',
        'Monetary expansion: $i$ down, $Y$ and $I$ up'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Derive IS by collecting $Y$ terms; derive LM from money market equilibrium; solve; then redo with the changed parameter',
        'State which LM (fixed $M$ or fixed $i$) you use, and describe the mechanism step by step'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'With $C = 100 + 0.5(Y - T)$, $I = 200 + 0.1Y - 2000i$, $G = 300$, $T = 200$, derive the IS curve and find $Y$ when the central bank sets $i = 5\\%$.', scheme: 'M1 Y = 100 + 0.5Y − 100 + 200 + 0.1Y − 2000i + 300. M1 0.4Y = 500 − 2000i. A1 IS: Y = 1250 − 5000i. A1 at i = 0.05, Y = 1000.' },
      { id: 'q2', marks: 6, tex: 'Add the money market $\\dfrac{M}{P} = 0.5Y - 2500i$ with $\\dfrac{M}{P} = 400$ to question 1. Derive LM, find the equilibrium $Y$ and $i$, and the equilibrium level of investment.', scheme: 'M1 LM: i = (0.5Y − 400)/2500 = 0.0002Y − 0.16. M1 substitute: Y = 1250 − 5000(0.0002Y − 0.16) = 1250 − Y + 800. A1 2Y = 2050, Y = 1025. A1 i = 0.205 − 0.16 = 4.5%. M1 I = 200 + 102.5 − 90. A1 I = 212.5.' },
      { id: 'q3', marks: 8, tex: 'In the economy of question 2, $G$ rises by 40. Find the new equilibrium with the money stock fixed, and compare the change in output with the case where the central bank holds $i$ at its original level. Calculate how much investment is crowded out and explain the mechanism.', scheme: 'M1 new IS: 0.4Y = 540 − 2000i, Y = 1350 − 5000i. M1 with LM: Y = 1350 − Y + 800. A1 Y = 1075, i = 0.215 − 0.16 = 5.5%. M1 fixed i = 4.5%: Y = 1350 − 225. A1 Y = 1125. A1 output rises 50 vs 100. B1 investment: at fixed M, I = 200 + 107.5 − 110 = 197.5, down 15 from 212.5 (vs 222.5 at fixed i). B1 mechanism: higher Y raises money demand; with fixed money, i rises, reducing interest-sensitive investment.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the usefulness of the IS–LM model for understanding the UK economy.', scheme: 'Up to 10, levels. Knowledge (up to 3): curves, equilibrium, policy effects. Analysis (up to 4): clarifies interaction of goods and money markets, crowding out, policy mix; modern horizontal LM fits interest-rate targeting; explains 2008 (IS shift) and policy response; limits: fixed prices (no inflation), closed economy (UK very open: exchange rate channel), static expectations, one interest rate (ignores spreads and long rates), zero lower bound requires extension; investment and consumption depend on expected future, not just current, variables. Evaluation (up to 3): a good first model for short-run demand and policy, extended by AD–AS, open-economy and expectations models; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
