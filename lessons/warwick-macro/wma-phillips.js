/* Lesson: The Phillips curve and expectations (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-phillips',
    subject: 'warwick-macro',
    title: 'The Phillips curve and expectations',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Wage setting $W = P^e F(u, z)$ and price setting $P = (1 + m)W$; the natural rate $u_n$ (natural rate lesson)',
        'Inflation as the growth rate of the price level (prices lesson)'] },

      { id: 'b-h', type: 'h', text: 'Phillips’s discovery' },
      { id: 'b-1', type: 'p', lines: ['A. W. Phillips (1958), at the LSE, plotted UK <b>wage</b> inflation against unemployment for 1861–1957 and found a stable downward-sloping curve: low unemployment, fast wage growth',
        'Samuelson and Solow (1960) found the same for US price inflation and described it as a <b>menu</b>: choose lower unemployment, accept higher inflation',
        'Through the 1960s, data fitted well. In the 1970s the curve fell apart: inflation and unemployment rose <b>together</b> (stagflation)'] },

      { id: 'c-h', type: 'h', text: 'Deriving the Phillips curve' },
      { id: 'c-1', type: 'p', lines: ['Combine the two setting equations: $P = P^e (1 + m) F(u, z)$',
        'With $F(u, z) = 1 - \\alpha u + z$ and taking growth rates (approximately)',
        '>$\\pi = \\pi^e + (m + z) - \\alpha u$',
        'Since $u_n = \\dfrac{m + z}{\\alpha}$ (where $\\pi = \\pi^e$), this is'] },
      { id: 'c-eq', type: 'eq', tex: '\\pi - \\pi^e = -\\alpha\\,(u - u_n)' },
      { id: 'c-2', type: 'p', lines: ['Inflation exceeds expected inflation when unemployment is below its natural rate',
        '>mechanism: low unemployment → strong bargaining → wages rise faster than expected prices → firms pass costs on → prices rise faster than expected',
        'Everything depends on how $\\pi^e$ is formed'] },

      { id: 'd-h', type: 'h', text: 'Three ways expectations can work' },
      { id: 'd-1', type: 'p', lines: ['<b>1. Fixed</b> ($\\pi^e = \\bar\\pi$, e.g. 0 under the gold standard): $\\pi = \\bar\\pi - \\alpha(u - u_n)$; a stable trade-off: Phillips’s original curve',
        '<b>2. Adaptive</b> ($\\pi^e_t = \\pi_{t-1}$, after persistent inflation in the 1960s–70s): $\\pi_t - \\pi_{t-1} = -\\alpha(u_t - u_n)$',
        '>the <b>accelerationist</b> Phillips curve: holding $u$ below $u_n$ makes inflation <b>rise every year</b>',
        '>Friedman (1968) and Phelps (1967) predicted this before the 1970s showed it: there is no permanent trade-off; the long-run Phillips curve is <b>vertical</b> at $u_n$',
        '<b>3. Anchored</b> ($\\pi^e = $ the central bank’s 2% target, if credible): $\\pi = 2\\% - \\alpha(u - u_n)$',
        '>from the late 1990s to 2020, UK inflation stayed close to 2% while unemployment swung from 8% to 4%: the curve looked flat',
        '>the danger: if inflation stays high long enough, expectations may stop being anchored and shift back to adaptive (the fear in 2022–23)'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Accelerating inflation', lines: ['$\\alpha = 1$, $u_n = 5\\%$, adaptive expectations, inflation starts at 2%',
        'Government holds unemployment at 4%: $\\pi_t = \\pi_{t-1} + 1$',
        '>inflation goes 3%, 4%, 5%, 6%, ... for as long as $u$ stays below $u_n$',
        'To bring 6% back to 2%, unemployment must exceed $u_n$: at 7%, inflation falls 2 points a year: two years',
        'The <b>sacrifice ratio</b>: point-years of excess unemployment per point of disinflation; here $\\dfrac{2 \\times 2}{4} = 1$',
        'UK 1980–84: inflation fell from about 18% to 5% while unemployment rose from about 5% to over 11%'] },
      { id: 'd-fig', type: 'fig', plot: { w: 440, h: 330, x: [0, 10], y: [-2, 10], stepX: 1, stepY: 2, xLabel: 'u (%)', yLabel: 'π (%)', polylines: [{ pts: [[1, 6], [9, -2]], color: 'navy' }, { pts: [[1, 10], [9, 2]], color: 'red' }, { pts: [[5, -2], [5, 10]], color: 'green' }], dots: [{ at: [5, 2], color: 'navy', label: 'πᵉ = 2%', pos: 'e' }, { at: [4, 3], color: 'navy', label: 'A', pos: 'sw' }, { at: [5, 6], color: 'red', label: 'πᵉ = 6%', pos: 'e' }], labels: [{ at: [8, 0.8], text: 'SRPC (πᵉ = 2)', color: 'navy', pos: 'n' }, { at: [8.2, 4.8], text: 'SRPC (πᵉ = 6)', color: 'red', pos: 'n' }, { at: [5, 9.6], text: 'LRPC at uₙ', color: 'green', pos: 'e' }] }, alt: 'Short-run Phillips curves with slope −1 for expected inflation 2% and 6%, each crossing the vertical long-run Phillips curve at u = 5% at the expected inflation rate. Moving to A (u = 4%) raises inflation above expectations, which then shift the curve up.' },

      { id: 'e-h', type: 'h', text: 'Supply shocks and the curve' },
      { id: 'e-1', type: 'p', lines: ['Add a cost shock $s$ (energy, import prices): $\\pi = \\pi^e - \\alpha(u - u_n) + s$',
        '>1973–74 and 1979: oil price shocks shifted the curve up: higher inflation at every unemployment rate',
        '>2022: gas prices drove UK CPI to 11.1%; the Bank’s worry was <b>second-round effects</b>: wages chasing prices and expectations rising, turning a one-off shock into persistent inflation'] },

      { id: 'f-h', type: 'h', text: 'Credibility and central bank independence' },
      { id: 'f-1', type: 'p', lines: ['Lesson of the 1970s: governments tempted to push unemployment below $u_n$ before elections end up with higher inflation and no lower unemployment (time inconsistency: Kydland and Prescott, 1977)',
        'So the UK gave the Bank of England operational independence in May 1997 with a symmetric 2% target (originally 2.5% RPIX)',
        '>a credible central bank keeps $\\pi^e$ near target, making the short-run curve sit at 2% and disinflation cheaper',
        'Measures of expectations: surveys of households and firms, and "breakeven" inflation from the gap between conventional and index-linked gilt yields'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$\\pi - \\pi^e = -\\alpha(u - u_n)$, from wage and price setting',
        'Fixed expectations: stable trade-off; adaptive: accelerationist, vertical in the long run; anchored: flat near the target',
        'Supply shocks shift the curve; second-round effects make them persist',
        'Credible independent central banks anchor expectations; sacrifice ratio measures the cost of disinflation'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['State which expectations assumption you use and show its implication numerically year by year',
        'Draw short-run curves for each level of expected inflation crossing a vertical long-run curve at $u_n$'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'The Phillips curve is $\\pi_t = \\pi^e_t + 0.12 - 2u_t$. Find the natural rate of unemployment, and inflation when expected inflation is 3% and unemployment is 5%.', scheme: 'M1 natural rate where π = πᵉ: 0.12 − 2u = 0. A1 uₙ = 6%. M1 π = 0.03 + 0.12 − 0.10. A1 = 5%.' },
      { id: 'q2', marks: 6, tex: 'With the curve in question 1 and adaptive expectations $\\pi^e_t = \\pi_{t-1}$, inflation last year was 2%. The government holds unemployment at 5% for three years. Find inflation in each year. What happens if unemployment then returns to 6%?', scheme: 'M1 π_t = π_{t−1} − 2(u − 0.06). A1 each year +2 points. A1 4%, 6%, 8%. B1 at u = 6%, inflation stays at 8% (no further rise). B1 no permanent gain: unemployment back at natural rate with higher inflation. B1 reducing inflation requires u above 6%.' },
      { id: 'q3', marks: 8, tex: 'Using the curve in question 1 with adaptive expectations, find how many point-years of unemployment above the natural rate are needed to reduce inflation from 8% to 2%, and the sacrifice ratio. Explain how a credible central bank could reduce this cost, and why credibility might fail.', scheme: 'M1 each point-year of excess u lowers inflation by 2 points. A1 6 points needs 3 point-years. A1 sacrifice ratio 3/6 = 0.5. B1 e.g. u = 7.5% for 2 years or 9% for 1 year. B1 if a credible announcement lowers πᵉ directly, inflation can fall with little rise in u. B1 anchored expectations (independence, clear target). B1 credibility fails if the bank has a history of missing, if there is fiscal pressure, or if wage contracts are long and backward-looking. B1 UK 1980s: high sacrifice in practice.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the view that the Phillips curve is no longer useful for UK monetary policy.', scheme: 'Up to 10, levels. Knowledge (up to 3): expectations-augmented curve; anchoring. Analysis (up to 4): flattening 1997–2020 (inflation stable while unemployment varied): consistent with anchored expectations, globalisation, lower union power, so slack seemed to matter little; but 2021–23 showed steepening with tight labour market, wage growth and second-round effects; difficulty measuring uₙ in real time (changed estimates); supply shocks dominate at times; the curve remains the core of the Bank’s forecasting framework (slack → wages → prices). Evaluation (up to 3): still useful as a framework but unstable parameters and uncertain uₙ mean policymakers should watch expectations and wages directly; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
