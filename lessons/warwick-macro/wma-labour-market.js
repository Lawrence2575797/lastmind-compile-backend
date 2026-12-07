/* Lesson: Wage setting, price setting and the natural rate of unemployment (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-labour-market',
    subject: 'warwick-macro',
    title: 'Wage setting, price setting and the natural rate of unemployment',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Unemployment definitions, flows and types (labour market data lesson)',
        'Monopoly mark-up pricing: $P = (1 + m)\\,MC$ (monopoly lesson in micro)',
        'Real wage $W/P$ (prices lesson)'] },

      { id: 'b-h', type: 'h', text: 'Why wages are not set in a simple auction' },
      { id: 'b-1', type: 'p', lines: ['In a textbook competitive labour market the wage clears the market and there is no involuntary unemployment',
        'Real labour markets differ',
        '>wages are set in <b>bargaining</b>: by unions (about 22% of UK employees are members, down from over half in 1979) or individually; workers with scarce skills or good outside options bargain higher wages',
        '>employers may pay above the going rate to motivate and keep staff: <b>efficiency wages</b>',
        '>>in 1914 Ford doubled pay to 5 dollars a day; quit rates and absenteeism fell sharply',
        '>>Shapiro and Stiglitz (1984): if jobs are plentiful, being fired for shirking costs little, so firms must pay more to make the job worth keeping',
        'Either way, the wage workers can get depends on the state of the labour market: <b>when unemployment is low, wages are higher</b>'] },

      { id: 'c-h', type: 'h', text: 'Wage setting and price setting' },
      { id: 'c-1', type: 'p', lines: ['<b>Wage setting</b>: $W = P^e F(u, z)$',
        '>workers care about the real wage, so nominal wages rise with the <b>expected</b> price level $P^e$',
        '>$F$ falls as unemployment $u$ rises (weaker bargaining position, easier to replace workers)',
        '>$z$: everything else that raises wages at a given $u$: unemployment benefits, employment protection, union power, minimum wages',
        '<b>Price setting</b>: firms set prices as a mark-up on labour cost; with one worker producing one unit, $P = (1 + m)W$',
        '>$m$ reflects product-market competition: less competition, higher mark-up',
        '>so the real wage <b>firms</b> are willing to pay: $\\dfrac{W}{P} = \\dfrac{1}{1 + m}$'] },

      { id: 'd-h', type: 'h', text: 'The natural rate' },
      { id: 'd-1', type: 'p', lines: ['In the medium run, expectations are correct: $P^e = P$',
        '>wage setting implies the real wage $\\dfrac{W}{P} = F(u, z)$: a downward-sloping <b>WS</b> curve',
        '>price setting implies $\\dfrac{W}{P} = \\dfrac{1}{1 + m}$: a horizontal <b>PS</b> line',
        'Both hold only at one unemployment rate: the <b>natural rate</b> $u_n$, where $F(u_n, z) = \\dfrac{1}{1 + m}$',
        '>unemployment is what reconciles workers’ claims with what firms will pay: if unemployment fell below $u_n$, workers would push for real wages above what firms grant, and prices and wages would chase each other upward'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'A worked natural rate', lines: ['$F(u, z) = 1 - 4u + z$ with $z = 0$; mark-up $m = 25\\%$',
        'PS: $\\dfrac{W}{P} = \\dfrac{1}{1.25} = 0.8$',
        'WS = PS: $1 - 4u = 0.8$: $u_n = 5\\%$',
        'Mark-up rises to 30% (less competition): $\\dfrac{1}{1.3} \\approx 0.769$: $1 - 4u = 0.769$, $u_n \\approx 5.8\\%$; real wage lower <b>and</b> unemployment higher',
        'More generous benefits raise $z$ to 0.04: $1.04 - 4u = 0.8$, $u_n = 6\\%$; real wage unchanged at 0.8'] },
      { id: 'd-fig', type: 'fig', plot: { w: 440, h: 330, x: [0, 0.1], y: [0.6, 1.05], stepX: 0.02, stepY: 0.1, xLabel: 'u', yLabel: 'W/P', polylines: [{ pts: [[0, 1], [0.1, 0.6]], color: 'navy' }, { pts: [[0, 1.04], [0.1, 0.64]], color: 'navy', dash: true }, { pts: [[0, 0.8], [0.1, 0.8]], color: 'red' }, { pts: [[0, 0.769], [0.1, 0.769]], color: 'red', dash: true }], dots: [{ at: [0.05, 0.8], color: 'ink', label: 'uₙ = 5%', pos: 'nw' }, { at: [0.0578, 0.769], color: 'red', label: '5.8%', pos: 'sw' }, { at: [0.06, 0.8], color: 'navy', label: '6%', pos: 'ne' }], labels: [{ at: [0.012, 0.95], text: 'WS', color: 'navy', pos: 'sw' }, { at: [0.012, 1.0], text: 'WS (z up)', color: 'navy', pos: 'ne' }, { at: [0.092, 0.8], text: 'PS (m = 25%)', color: 'red', pos: 'n' }, { at: [0.092, 0.769], text: 'PS (m = 30%)', color: 'red', pos: 's' }] }, alt: 'Wage-setting curve W/P = 1 − 4u falls with unemployment; price-setting line W/P = 0.8 is horizontal. They cross at u = 5%. A higher mark-up lowers PS to 0.769, raising the natural rate to about 5.8%. Higher z shifts WS up, raising it to 6%.' },

      { id: 'e-h', type: 'h', text: 'From natural unemployment to natural output' },
      { id: 'e-1', type: 'p', lines: ['Labour force $L$; employment $N = (1 - u)L$; with one unit of output per worker, $Y = N$',
        'The <b>natural level of output</b> $Y_n = (1 - u_n)L$: output when unemployment is at its natural rate',
        'In the short run, demand (IS–LM) can push output above or below $Y_n$; the next lessons show how inflation responds and pulls the economy back'] },

      { id: 'f-h', type: 'h', text: 'What moves the natural rate' },
      { id: 'f-1', type: 'p', lines: ['"Natural" means determined by institutions, not ideal or fixed',
        '<b>Labour-market institutions</b> ($z$): benefits, employment protection, union power',
        '>UK reforms in the 1980s (union law, lower benefit replacement rates) are often credited with lowering UK structural unemployment from the 1990s',
        '<b>Product-market competition</b> ($m$): higher mark-ups lower real wages and raise unemployment',
        '>evidence that average mark-ups in the US rose from about 21% above cost in 1980 to about 61% by 2016 (De Loecker, Eeckhout and Unger, 2020); much debated',
        '<b>Matching efficiency</b>: how quickly unemployed workers and vacancies meet (Beveridge curve)',
        '<b>Hysteresis</b>: long spells of unemployment erode skills and attachment, raising the natural rate after deep recessions (Europe in the 1980s)',
        'UK estimates: the Bank of England put equilibrium unemployment at about 4.5% in 2024, up from about 4% before Covid',
        'Europe vs US: many continental countries had much higher natural rates in the 1980s–2000s; policies such as Germany’s Hartz reforms (2003–05) are credited with lowering it'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['WS: $W = P^e F(u, z)$; bargaining and efficiency wages make wages fall with unemployment',
        'PS: $P = (1 + m)W$, so $W/P = 1/(1 + m)$',
        'Natural rate where WS = PS; natural output $Y_n = (1 - u_n)L$',
        'Higher $z$ or higher $m$ raise $u_n$; competition and matching lower it',
        '"Natural" = structural, policy-dependent'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Draw WS and PS with $W/P$ on the vertical axis and $u$ on the horizontal; show shifts and their effect on $u_n$ and $W/P$',
        'Name real institutional changes behind each shift'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'With wage setting $\\dfrac{W}{P} = 1.2 - 5u$ and a mark-up of 20%, find the real wage and the natural rate of unemployment.', scheme: 'M1 PS: W/P = 1/1.2. A1 ≈ 0.833. M1 1.2 − 5u = 0.833. A1 u ≈ 7.3%.' },
      { id: 'q2', marks: 6, tex: 'For the economy in question 1, find the natural rate if (a) the mark-up falls to 10%, (b) more generous benefits change wage setting to $\\dfrac{W}{P} = 1.25 - 5u$ with the original mark-up. Explain each result.', scheme: 'M1 (a) PS 1/1.1 ≈ 0.909. A1 1.2 − 5u = 0.909, u ≈ 5.8%. B1 more competition raises the real wage firms pay and lowers unemployment needed to restrain wage claims. M1 (b) 1.25 − 5u = 0.833. A1 u ≈ 8.3%. B1 workers’ stronger fallback raises wage claims; unemployment must be higher to hold them to what firms pay; real wage unchanged.' },
      { id: 'q3', marks: 8, tex: 'Explain why unemployment would have to rise if workers bargain for higher real wages but firms’ mark-ups are unchanged. Use the WS–PS diagram and refer to the UK in the 1970s.', scheme: 'B1 WS shifts up (higher z, e.g. union power, wage militancy). B1 PS unchanged, real wage firms pay fixed by mark-up. B1 new intersection at higher u. B1 real wage the same in equilibrium: the extra claims cannot be met. B1 process: wage rises → prices rise by mark-up → wage claims chase prices (inflation) until higher unemployment weakens bargaining. B1 UK 1970s: strong unions, wage–price spirals, high inflation. B1 followed by sharply higher unemployment in the 1980s. B1 diagram correctly labelled.' },
      { id: 'q4', marks: 10, tex: 'Evaluate policies to reduce the natural rate of unemployment in the UK.', scheme: 'Up to 10, levels. Knowledge (up to 3): WS–PS; z and m; matching. Analysis (up to 4): lower benefits or tighter conditions reduce z but raise hardship and may worsen matching; weaker employment protection may raise hiring but job security falls; competition policy lowers m, raising real wages and employment (win–win); active labour market policies and training improve matching and reduce hysteresis; childcare support raises participation; minimum wage: UK evidence of little employment loss so far (Low Pay Commission); health policies given rising long-term sickness. Evaluation (up to 3): trade-off between efficiency and equity for z-based policies; competition and matching policies more attractive; effects slow and uncertain; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
