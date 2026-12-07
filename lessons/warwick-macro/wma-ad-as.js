/* Lesson: Aggregate demand and aggregate supply (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-ad-as',
    subject: 'warwick-macro',
    title: 'Aggregate demand and aggregate supply',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['IS–LM with a fixed money stock (IS–LM lesson): output and the interest rate for a given price level',
        'Wage setting, price setting and natural output $Y_n$ (natural rate lesson)',
        'Expected vs actual prices (Phillips curve lesson)'] },

      { id: 'b-h', type: 'h', text: 'Letting prices move' },
      { id: 'b-1', type: 'p', lines: ['IS–LM held $P$ fixed: fine for a few quarters. Over a few years, prices respond to how hard the economy is running',
        'AD–AS combines',
        '><b>aggregate demand</b> (AD): goods and money markets: what output is demanded at each price level',
        '><b>aggregate supply</b> (AS): labour market: what price level firms set at each output level',
        'This lesson uses the traditional version with a fixed money stock $M$ (the dynamic version with inflation and a central bank rule is the same idea with growth rates)'] },

      { id: 'c-h', type: 'h', text: 'The AD curve' },
      { id: 'c-1', type: 'p', lines: ['A higher price level $P$ lowers real money balances $M/P$',
        '>LM shifts up: the interest rate rises',
        '>investment falls; output demanded falls',
        'So AD slopes <b>down</b> in $(Y, P)$ space',
        'AD shifts right with anything that raises demand at a given $P$: higher $M$, higher $G$, lower $T$, more confidence',
        'Example used below: $Y = 500 + \\dfrac{500M}{P}$, with $M = 1$'] },

      { id: 'd-h', type: 'h', text: 'The AS curve' },
      { id: 'd-1', type: 'p', lines: ['From wage and price setting: $P = P^e (1 + m) F\\!\\left(1 - \\dfrac{Y}{L}, z\\right)$',
        '>higher output means lower unemployment, stronger wage claims, higher costs, higher prices: AS slopes <b>up</b>',
        '>when $P = P^e$, output is at its natural level $Y_n$: AS always passes through $(Y_n, P^e)$',
        '>a rise in $P^e$ shifts AS up: workers demand higher nominal wages, firms raise prices',
        'Example: $P = P^e + 0.001(Y - 1000)$, so $Y_n = 1000$'] },

      { id: 'e-h', type: 'h', text: 'Short run and medium run' },
      { id: 'e-1', type: 'p', lines: ['Start: $M = 1$, $P^e = 1$: AD gives $Y = 500 + 500 = 1000$ at $P = 1$: on AS too. Equilibrium at $Y_n$',
        '<b>Monetary expansion</b>: $M$ rises 20% to 1.2',
        '>short run ($P^e$ still 1): solve $P = 0.5 + \\dfrac{0.6}{P}$: $P \\approx 1.064$, $Y \\approx 1064$',
        '>output is above natural: prices exceed expectations',
        '>next year $P^e = 1.064$, AS shifts up: $P \\approx 1.106$, $Y \\approx 1042$',
        '>then $Y \\approx 1029$, $1020$, $1014$, $1010$, ... converging to 1000 with $P \\to 1.2$',
        '<b>Medium run</b>: output back at $Y_n$, prices 20% higher, $M/P$ and the interest rate back where they started',
        '>money is <b>neutral</b> in the medium run: it changes prices, not output'] },
      { id: 'e-fig', type: 'fig', plot: { w: 460, h: 340, x: [900, 1150], y: [0.9, 1.3], stepX: 50, stepY: 0.1, xLabel: 'Y', yLabel: 'P', curves: [{ fn: function (y) { var p = 500 / (y - 500); return p > 1.3 || p < 0.9 ? NaN : p; }, color: 'navy' }, { fn: function (y) { var p = 600 / (y - 500); return p > 1.3 || p < 0.9 ? NaN : p; }, color: 'navy', dash: true }], polylines: [{ pts: [[900, 0.9], [1150, 1.15]], color: 'red' }, { pts: [[900, 1.1], [1150, 1.35]], color: 'red', dash: true }, { pts: [[1000, 0.9], [1000, 1.3]], color: 'muted', dash: true }], dots: [{ at: [1000, 1], color: 'ink', label: 'A', pos: 'nw' }, { at: [1063.9, 1.0639], color: 'green', label: 'B (short run)', pos: 'se' }, { at: [1000, 1.2], color: 'green', label: 'C (medium run)', pos: 'w' }], labels: [{ at: [1048, 0.92], text: 'AD', color: 'navy', pos: 'e' }, { at: [1128, 0.97], text: 'AD′', color: 'navy', pos: 'n' }, { at: [1140, 1.14], text: 'AS (Pᵉ = 1)', color: 'red', pos: 'w', dy: 16 }, { at: [1060, 1.26], text: 'AS (Pᵉ = 1.2)', color: 'red', pos: 'nw' }, { at: [1000, 1.29], text: 'Yₙ', color: 'muted', pos: 'e' }] }, alt: 'AD: P = 500/(Y − 500) and AS: P = 1 + 0.001(Y − 1000) meet at A (1000, 1). Raising M by 20% shifts AD right to P = 600/(Y − 500); the short-run equilibrium is B (1064, 1.064). As expected prices adjust, AS shifts up until C (1000, 1.2): output back at natural, prices 20% higher.' },

      { id: 'f-h', type: 'h', text: 'Fiscal consolidation' },
      { id: 'f-1', type: 'p', lines: ['Cut $G$: AD shifts left',
        '>short run: output falls below $Y_n$, prices below expectations',
        '>over time $P^e$ falls, AS shifts down; lower $P$ raises $M/P$, lowering interest rates, until output returns to $Y_n$',
        'Medium run: same output, lower price level, <b>lower interest rate</b>, so investment is higher and public spending lower: composition changes',
        'So consolidation may raise long-run growth through more investment, at the cost of a short-run recession; and if rates cannot fall (zero lower bound), the adjustment mechanism fails'] },

      { id: 'g-h', type: 'h', text: 'Supply shocks' },
      { id: 'g-1', type: 'p', lines: ['A rise in the oil price acts like a higher mark-up $m$ (higher non-labour costs): the natural rate rises and $Y_n$ falls',
        '>AS shifts up: short run, output falls and prices rise: <b>stagflation</b>',
        '>medium run: output settles at the new, lower $Y_n$; prices permanently higher',
        'Policy dilemma: expanding demand to protect output raises inflation further; tightening to fight inflation deepens the slump (next lesson)'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['AD slopes down: higher $P$ → lower $M/P$ → higher $i$ → lower $Y$',
        'AS slopes up and passes through $(Y_n, P^e)$; shifts up as $P^e$ rises',
        'Demand shocks move output in the short run; in the medium run output returns to $Y_n$',
        'Money is neutral in the medium run; fiscal policy changes composition',
        'Supply shocks lower $Y_n$ and raise prices'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Show the short-run point, then the AS shift as expectations adjust, then the medium-run point',
        'Say what happens to $Y$, $P$, $i$ and investment at each stage'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Explain why the AD curve slopes downward and why the AS curve slopes upward.', scheme: 'B1 higher P lowers real money M/P. B1 interest rate rises, investment and output fall: AD down. B1 higher output → lower unemployment → higher wage claims. B1 higher wages passed on in prices: AS up.' },
      { id: 'q2', marks: 6, tex: 'AD is $Y = 500 + \\dfrac{500M}{P}$ and AS is $P = P^e + 0.001(Y - 1000)$. Starting with $M = 1$ and $P^e = 1$, $M$ falls to 0.8. Find the short-run price level and output (to 3 decimal places for $P$) and the medium-run values.', scheme: 'M1 AD: Y = 500 + 400/P. M1 P = 1 + 0.001(400/P − 500) = 0.5 + 0.4/P. M1 P² − 0.5P − 0.4 = 0. A1 P = (0.5 + √1.85)/2 ≈ 0.930. A1 Y = 500 + 400/0.930 ≈ 930. A1 medium run Y = 1000, P = 0.8.' },
      { id: 'q3', marks: 8, tex: 'Using AD–AS (and IS–LM where needed), explain the short-run and medium-run effects of a permanent cut in government spending on output, prices, the interest rate and investment. What happens if the interest rate is at the zero lower bound?', scheme: 'B1 AD shifts left. B1 short run: Y below Yₙ, P below Pᵉ. B1 interest rate falls somewhat (less money demand). B1 Pᵉ falls, AS shifts down over time. B1 medium run: Y = Yₙ, P lower, M/P higher. B1 interest rate lower, investment higher; composition shifts from G to I. B1 at the ZLB, lower prices cannot reduce i further. B1 deflation may raise real rates, so the economy may not return to Yₙ automatically: case for not consolidating then.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the claim that "monetary policy cannot affect output in the medium run".', scheme: 'Up to 10, levels. Knowledge (up to 3): AD–AS neutrality; expectations adjust; vertical long-run Phillips curve. Analysis (up to 4): neutrality rests on expectations adjusting and on Yₙ being independent of demand; evidence supports long-run neutrality on average; but hysteresis: long recessions raise uₙ (skills loss, discouraged workers), so tight policy may permanently lower output, and well-timed stimulus may prevent lasting damage; investment and capital stock respond to interest rates (supply-side effect); financial crises have persistent effects; the medium run can be long (years) and matters for welfare. Evaluation (up to 3): broadly true for anticipated monetary expansions aimed at raising output above Yₙ; less true when policy prevents or prolongs deep recessions; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
