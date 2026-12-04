/* Lesson: Equilibrium market prices (AQA A-level Economics 7136, 3.1.3.5). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; a line is [[x, y], [x, y]]
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }); return o; }
  function guide(p, lx, ly) { var o = [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }]; if (ly) o.push({ t: 'text', at: [1, p[1]], text: ly, pos: 'w', small: true }); if (lx) o.push({ t: 'text', at: [p[0], 1], text: lx, pos: 's', small: true }); return o; }
  function dot(p, lab, pos, c) { return { t: 'dot', at: p, color: c || K, label: lab, pos: pos || 'ne' }; }
  function arrow(a, b, c) { return { t: 'seg', a: a, b: b, arrow: true, color: c || K, w: 1.8 }; }
  function xAt(l, y) { var a = l[0], b = l[1]; return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); }
  function meet(l, m) { var a = l[0], b = l[1], c = m[0], d = m[1], den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var D1 = [[1.8, 7], [8.5, 1.8]], S1 = [[1.8, 1.8], [8.5, 7]], D2 = [[3.4, 7], [9.6, 2.19]], S2 = [[3.4, 1.8], [9.6, 6.61]];
  var E1 = meet(D1, S1), Eh = 5.6, El = 3.2, ED = meet(D2, S1), ES = meet(D1, S2);

  var LESSON = {
    id: 'market-equilibrium',
    subject: 'economics',
    title: 'Equilibrium market prices',
    spec: ['3.1.3.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Demand slopes down (consumers buy more at lower prices); supply slopes up (firms sell more at higher prices)',
        'A price change moves along a curve; any other change shifts it'] },

      { id: 'b-h', type: 'h', text: 'Equilibrium' },
      { id: 'b-fig', type: 'fig', geo: fig([axes('Price', 'Quantity'), ln(D1, B, 'D', 'e'), ln(S1, G, 'S', 'e'),
        { t: 'seg', a: [xAt(S1, Eh), Eh], b: [xAt(D1, Eh), Eh], color: R, w: 2 }, { t: 'text', at: [(xAt(S1, Eh) + xAt(D1, Eh)) / 2, Eh], text: 'excess supply', color: R, pos: 'n', small: true },
        { t: 'seg', a: [xAt(D1, El), El], b: [xAt(S1, El), El], color: R, w: 2 }, { t: 'text', at: [(xAt(D1, El) + xAt(S1, El)) / 2, El], text: 'excess demand', color: R, pos: 's', small: true },
        { t: 'text', at: [1, Eh], text: 'P2', pos: 'w', small: true }, { t: 'text', at: [1, El], text: 'P3', pos: 'w', small: true },
        guide(E1, 'Qe', 'Pe'), dot(E1, 'E', 'e')]), alt: 'Demand and supply cross at E, giving equilibrium price Pe and quantity Qe. At a higher price P2 quantity supplied exceeds quantity demanded (excess supply); at a lower price P3 quantity demanded exceeds quantity supplied (excess demand).' },
      { id: 'b-1', type: 'p', lines: ['<b>Equilibrium</b>: the price at which quantity demanded = quantity supplied',
        '>every buyer who wants to buy at that price can, and every seller who wants to sell can',
        '>so there is no pressure for the price to change: it is a state of rest',
        'Any other price is <b>disequilibrium</b>: the plans of buyers and sellers do not match'] },
      { id: 'b-2', type: 'p', lines: ['Price above equilibrium (P2): <b>excess supply</b> (a surplus)',
        '>firms are left with unsold stock',
        '>to clear it, they cut prices',
        '>as price falls, quantity demanded extends and quantity supplied contracts',
        '>the surplus shrinks until it disappears at Pe',
        'Price below equilibrium (P3): <b>excess demand</b> (a shortage)',
        '>queues, empty shelves, waiting lists; some buyers go without',
        '>buyers bid prices up and sellers realise they can charge more',
        '>as price rises, quantity supplied extends and quantity demanded contracts',
        '>until the shortage disappears at Pe',
        'So in a free market, price moves automatically towards equilibrium: the “invisible hand” (Adam Smith)'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: equilibrium from equations', lines: ['$Q_d = 1000 - 200P$ and $Q_s = -200 + 300P$',
        '>in equilibrium $Q_d = Q_s$: $1000 - 200P = -200 + 300P$',
        '>$1200 = 500P$',
        '>$P = £2.40$',
        '>$Q = 1000 - 200 \\times 2.4 = 520$',
        'At £3: $Q_d = 400$, $Q_s = 700$: excess supply of 300, so price will fall',
        'At £2: $Q_d = 600$, $Q_s = 400$: excess demand of 200, so price will rise'] },

      { id: 'c-h', type: 'h', text: 'Changes in equilibrium' },
      { id: 'c-fig', type: 'fig', geo: fig([axes('Price', 'Quantity'), ln(D1, B, 'D1', 'e'), ln(D2, B, 'D2', 'e', true), ln(S1, G, 'S', 'e'), guide(E1, 'Q1', 'P1'), guide(ED, 'Q2', 'P2'), dot(E1), dot(ED), arrow([3.25, 6], [4.5, 6], G)]), alt: 'An increase in demand from D1 to D2 raises equilibrium price from P1 to P2 and quantity from Q1 to Q2.' },
      { id: 'c-1', type: 'p', lines: ['A rise in demand (D1 → D2), e.g. a heatwave for ice cream',
        '>at the old price P1 there is now excess demand',
        '>so price is bid up',
        '>the higher price makes supply extend (a movement along S) and moderates the rise in demand',
        '>new equilibrium: <b>price up, quantity up</b>',
        'A fall in demand: price down, quantity down'] },
      { id: 'c-fig2', type: 'fig', geo: fig([axes('Price', 'Quantity'), ln(D1, B, 'D', 'e'), ln(S1, G, 'S1', 'e'), ln(S2, G, 'S2', 'e', true), guide(E1, 'Q1', 'P1'), guide(ES, 'Q2', 'P2'), dot(E1), dot(ES), arrow([7.75, 6.3], [9.05, 6.3], G)]), alt: 'An increase in supply from S1 to S2 lowers equilibrium price from P1 to P2 and raises quantity from Q1 to Q2.' },
      { id: 'c-2', type: 'p', lines: ['A rise in supply (S1 → S2), e.g. new technology lowers costs',
        '>at the old price there is now excess supply',
        '>so price falls; demand extends',
        '>new equilibrium: <b>price down, quantity up</b>',
        'A fall in supply (e.g. a poor harvest): price up, quantity down'] },
      { id: 'c-3', type: 'p', lines: ['How <b>big</b> the price and quantity changes are depends on elasticities',
        '>a demand shift with <b>inelastic supply</b>: mostly a price change',
        '>a supply shift with <b>inelastic demand</b>: mostly a price change (e.g. oil price spikes after supply cuts)',
        'When <b>both</b> curves shift, one of the effects is uncertain',
        '>demand up and supply up: quantity certainly rises; price could rise or fall, depending on which shift is bigger',
        '>demand up and supply down: price certainly rises; quantity uncertain'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Real example: the price of eggs', lines: ['2022–23: bird flu killed millions of hens (supply shifts left) and feed and energy costs rose (supply shifts further left)',
        '>with inelastic demand (eggs are a staple), price rose sharply while quantity fell modestly',
        '>some supermarkets rationed eggs: a sign that price had not yet risen to equilibrium (excess demand)'] },

      { id: 'd-h', type: 'h', text: 'The assumptions of the model' },
      { id: 'd-1', type: 'p', lines: ['The demand and supply model assumes',
        '>many buyers and sellers, none big enough to set the price',
        '>a homogeneous product (one market price)',
        '>prices are free to move (no government controls, no stickiness)',
        '>buyers and sellers have good information',
        '>ceteris paribus when analysing each change',
        'Where these do not hold, the model is a starting point',
        '>monopolies set prices; firms avoid changing prices often (menu costs, fairness concerns); governments set maximum or minimum prices; markets can take time to adjust (housing, labour)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Equilibrium price</b>: the price at which quantity demanded equals quantity supplied; the market clears',
        '<b>Disequilibrium</b>: a price at which quantity demanded and quantity supplied are not equal',
        '<b>Excess demand</b>: quantity demanded exceeds quantity supplied at the current price (shortage)',
        '<b>Excess supply</b>: quantity supplied exceeds quantity demanded at the current price (surplus)'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Tell the full story: shift → disequilibrium at the old price → how the price adjusts → movements along the other curve → new equilibrium',
        'Label P1, Q1, P2, Q2 and both curves; show the shift with an arrow',
        'Evaluate with elasticity (size of the change) and time (how quickly the market adjusts)'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'In a market, the supply curve shifts to the left and the demand curve shifts to the right. Which one of the following must happen?<br>A: price rises and quantity rises<br>B: price rises<br>C: quantity falls<br>D: price falls and quantity rises', scheme: 'B. Both shifts raise price; the quantity effect depends on which shift is larger.' },
      { id: 'q2', marks: 2, tex: 'Demand is $Q_d = 600 - 40P$ and supply is $Q_s = 60 + 20P$. Calculate the equilibrium price and quantity.', scheme: 'M1 600 − 40P = 60 + 20P, so 540 = 60P. A1 P = 9, Q = 240.' },
      { id: 'q3', marks: 2, tex: 'Using the equations in question 2, calculate the excess demand or excess supply at a price of 6, stating which it is.', scheme: 'M1 Qd = 600 − 240 = 360; Qs = 60 + 120 = 180. A1 excess demand of 180.' },
      { id: 'q4', marks: 4, tex: 'Explain how market forces remove excess supply.', scheme: 'B1 at a price above equilibrium, quantity supplied exceeds quantity demanded; firms have unsold stock. B1 firms cut prices to sell stock. B1 as price falls, quantity demanded extends and quantity supplied contracts (movements along curves). B1 until quantity demanded = quantity supplied at the equilibrium price; no further pressure to change.' },
      { id: 'q5', marks: 4, tex: 'Using a diagram, explain the effect on the market for coffee of a severe frost that destroys part of the Brazilian coffee harvest.', scheme: 'B1 diagram: supply shifts left S1 to S2, with labelled P1, Q1, P2, Q2. B1 lower supply at every price. B1 excess demand at the original price, so price is bid up; demand contracts. B1 new equilibrium at higher price and lower quantity; price rise large if demand is inelastic.' },
      { id: 'q6', marks: 9, tex: 'Explain why the equilibrium price of a product may change, and how the size of the price change depends on price elasticities of demand and supply.', scheme: '9-mark levels. Indicative content: shifts in demand (income, tastes, related goods) and supply (costs, technology, taxes); mechanism through excess demand/supply; demand shift: inelastic supply gives large price change, small quantity change; elastic supply the opposite; supply shift: inelastic demand gives large price change (oil, food), elastic demand small price change; diagrams contrasting elasticities; time period effects. Level 3: developed chains with diagrams and both elasticities.' },
      { id: 'q7', marks: 15, tex: 'Explain, using demand and supply diagrams, why the prices of agricultural products such as wheat tend to be more volatile than the prices of manufactured goods.', scheme: '15-mark levels. Indicative content: agricultural supply affected by weather, disease, natural shocks, so supply curves shift frequently and unpredictably; supply is inelastic in the short run (production lags, a growing season); demand for food is price inelastic (necessity, few substitutes); so supply shifts cause large price changes; demand shifts (biofuels, population, speculation) also produce large price changes with inelastic supply; manufactured goods: more elastic supply (spare capacity, stocks), more stable costs, firms set prices, so shifts lead to quantity adjustments; cobweb ideas may be credited; real examples (wheat after Russia’s invasion of Ukraine 2022). Level 5: developed chains with accurate diagrams.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that the price mechanism will always move a market quickly to equilibrium.', scheme: '25-mark levels. Analysis for: excess demand and excess supply create incentives for buyers and sellers to change prices; competition removes surpluses and shortages; in competitive markets with good information (financial markets, commodity exchanges, online platforms with dynamic pricing) prices adjust within seconds or days. Analysis against: prices can be sticky (menu costs, contracts, fairness concerns, firms avoid angering customers, e.g. egg rationing 2023), wages especially sticky downwards; information is imperfect and costly; supply responds slowly where PES is low (housing, agriculture), so shortages persist for years; speculation and herding can push prices away from equilibrium (bubbles); government price controls prevent adjustment; monopoly/oligopoly firms set prices; markets may cycle around equilibrium (cobweb); equilibrium itself keeps moving as curves shift. Evaluation: depends on market structure, information, elasticities, time horizon and regulation; financial/commodity markets adjust fast, labour and housing markets slowly; “always” is too strong; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
