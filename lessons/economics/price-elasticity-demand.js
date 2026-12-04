/* Lesson: Price elasticity of demand (AQA A-level Economics 7136, 3.1.3.2). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; a line is [[x, y], [x, y]]
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }); return o; }
  function guide(p, lx, ly) { var o = [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }]; if (ly) o.push({ t: 'text', at: [1, p[1]], text: ly, pos: 'w', small: true }); if (lx) o.push({ t: 'text', at: [p[0], 1], text: lx, pos: 's', small: true }); return o; }
  function dot(p, lab, pos, c) { return { t: 'dot', at: p, color: c || K, label: lab, pos: pos || 'ne' }; }
  function box(p, fill, c) { return { t: 'rect', x0: 1, y0: 1, x1: p[0], y1: p[1], fill: fill, color: c || 'none', w: 0 }; }
  function at(l, x) { var a = l[0], b = l[1]; return [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])]; }
  function panel(ox, title) { return [{ t: 'seg', a: [ox, 1], b: [ox, 7.6], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [ox, 1], b: [ox + 8.2, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [ox, 7.6], text: 'Price', pos: 'e', small: true }, { t: 'text', at: [ox + 8.2, 1], text: 'Quantity', pos: 'sw', small: true }, { t: 'text', at: [ox + 4.2, 8.2], text: title, pos: 'c' }]; }
  function pg(ox, p, lx, ly) { return [{ t: 'seg', a: [ox, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [ox, p[1]], text: ly, pos: 'w', small: true }, { t: 'text', at: [p[0], 1], text: lx, pos: 's', small: true }, { t: 'dot', at: p, color: K }]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var DL = [[1, 7], [9, 1]], top = at(DL, 2.5), mid = at(DL, 5), low = at(DL, 7.5);

  var LESSON = {
    id: 'price-elasticity-demand',
    subject: 'economics',
    title: 'Price elasticity of demand',
    spec: ['3.1.3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Percentage change = (new − old) ÷ old × 100',
        '>e.g. price £4 → £5: $(5 - 4) \\div 4 \\times 100 = 25\\%$',
        'The law of demand: price and quantity demanded move in opposite directions',
        'Total revenue (TR) = price × quantity sold'] },

      { id: 'b-h', type: 'h', text: 'What PED measures' },
      { id: 'b-1', type: 'p', lines: ['The law of demand says quantity falls when price rises; it does not say <b>by how much</b>',
        '>a 10% rise in the price of one brand of crisps: many buyers switch brands, quantity collapses',
        '>a 10% rise in the price of petrol: people still need to get to work, quantity barely changes',
        '<b>Price elasticity of demand (PED)</b> measures the <b>responsiveness</b> of quantity demanded to a change in the good’s own price'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{PED} = \\frac{\\%\\ \\text{change in quantity demanded}}{\\%\\ \\text{change in price}}' },
      { id: 'b-2', type: 'p', lines: ['Because price and quantity move in opposite directions, PED is <b>negative</b> (economists often discuss its size and drop the sign)',
        'Using percentages makes it independent of units: comparing pence and pounds, litres and tonnes'] },

      { id: 'c-h', type: 'h', text: 'Interpreting the number' },
      { id: 'c-1', type: 'p', lines: ['Look at the size (ignoring the minus sign)',
        '><b>greater than 1</b> (e.g. −2.5): <b>price elastic</b>; quantity changes by a bigger % than price',
        '><b>less than 1</b> (e.g. −0.3): <b>price inelastic</b>; quantity changes by a smaller % than price',
        '><b>exactly 1</b>: <b>unitary elastic</b>; same % change',
        '><b>0</b>: <b>perfectly inelastic</b>; quantity does not change at all (vertical demand curve)',
        '><b>infinity</b>: <b>perfectly elastic</b>; any price rise loses all demand (horizontal demand curve)',
        'Reading a value: PED = −0.4 means a 1% price rise reduces quantity demanded by 0.4%',
        '>so a 10% rise → a 4% fall'] },
      { id: 'c-fig', type: 'fig', geo: { w: 720, h: 330, view: [0, 20, 0, 8.6], items: [].concat.apply([], [panel(1.2, 'Inelastic demand'), panel(11.2, 'Elastic demand'),
        ln([[3.2, 7.4], [5.2, 1.6]], B, 'D', 'e'), pg(1.2, [3.68, 6], 'Q1', 'P1'), pg(1.2, [4.72, 3], 'Q2', 'P2'),
        ln([[11.6, 5.6], [19.2, 3.2]], G, 'D', 'n'), pg(11.2, [13.5, 5], 'Q1', 'P1'), pg(11.2, [16.67, 4], 'Q2', 'P2')]) }, alt: 'Left: a steep, inelastic demand curve where a large fall in price from P1 to P2 brings a small rise in quantity. Right: a flat, elastic demand curve where a small fall in price brings a large rise in quantity.' },
      { id: 'c-2', type: 'p', lines: ['On the same scale, a <b>steep</b> curve tends to be inelastic and a <b>flat</b> curve elastic',
        '>but slope and elasticity are <b>not</b> the same thing: see the straight-line curve below'] },

      { id: 'd-h', type: 'h', text: 'Calculating PED' },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example 1', lines: ['The price of a cinema ticket rises from £10 to £12. Weekly tickets sold fall from 5000 to 4500',
        '>% change in price $= \\dfrac{12 - 10}{10} \\times 100 = +20\\%$',
        '>% change in quantity $= \\dfrac{4500 - 5000}{5000} \\times 100 = -10\\%$',
        '>$\\text{PED} = \\dfrac{-10}{+20} = -0.5$',
        '>inelastic: quantity is less responsive than price'] },
      { id: 'd-ex2', type: 'box', kind: 'example', title: 'Worked example 2: using a PED to predict', lines: ['PED for a brand of trainers is −2.5. The firm cuts the price by 8%. Sales were 20 000 a month',
        '>% change in quantity $= \\text{PED} \\times \\%\\ \\text{change in price} = -2.5 \\times (-8) = +20\\%$',
        '>new sales $= 20\\,000 \\times 1.2 = 24\\,000$'] },
      { id: 'd-ex3', type: 'box', kind: 'example', title: 'Worked example 3: finding a missing price', lines: ['PED = −0.25. The firm wants sales to fall by no more than 5%. What is the biggest price rise?',
        '>$-0.25 = \\dfrac{-5}{\\%\\Delta P}$',
        '>$\\%\\Delta P = \\dfrac{-5}{-0.25} = +20\\%$'] },
      { id: 'd-1', type: 'p', lines: ['Going further: the <b>midpoint (arc) method</b>',
        '>the simple method gives different answers for a rise and a fall between the same two prices',
        '>>£10 → £12 is +20%, but £12 → £10 is −16.7%',
        '>the midpoint method uses the average as the base: $\\%\\Delta P = \\dfrac{12 - 10}{11} \\times 100 = 18.2\\%$',
        '>AQA questions use the simple method unless they say otherwise'] },

      { id: 'e-h', type: 'h', text: 'PED and total revenue' },
      { id: 'e-1', type: 'p', lines: ['Total revenue = price × quantity, the rectangle under the demand curve at that point',
        'When a firm raises its price, two forces pull TR in opposite directions',
        '>each unit sold earns more (TR up)',
        '>fewer units are sold (TR down)',
        '>which wins depends on PED',
        '<b>Inelastic</b> demand: quantity falls by a smaller % than price rises, so the price effect wins',
        '>raise price → TR <b>rises</b>; cut price → TR falls',
        '<b>Elastic</b> demand: quantity falls by a bigger % than price rises, so the quantity effect wins',
        '>raise price → TR <b>falls</b>; cut price → TR rises',
        '<b>Unitary</b>: the two cancel; TR does not change'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Checking with the cinema example', lines: ['Before: $£10 \\times 5000 = £50\\,000$',
        'After: $£12 \\times 4500 = £54\\,000$',
        '>TR rose by £4000, as predicted for inelastic demand (PED = −0.5)'] },

      { id: 'f-h', type: 'h', text: 'PED along a straight-line demand curve' },
      { id: 'f-fig', type: 'fig', geo: fig([axes('Price', 'Quantity'), box(top, 'greenSoft'), ln(DL, B, 'D', 'n'), dot(top, 'PED > 1', 'e'), dot(mid, 'PED = 1', 'e'), dot(low, 'PED < 1', 'e'), guide(top, '', '')]), alt: 'A straight-line demand curve: elastic near the top, unitary at the midpoint, inelastic near the bottom. The shaded rectangle under a point is total revenue.' },
      { id: 'f-1', type: 'p', lines: ['A straight line has the <b>same slope</b> everywhere but <b>different elasticities</b>',
        '>near the top: price is high and quantity is low',
        '>>a £1 change is a small % of a high price; the matching quantity change is a big % of a small quantity',
        '>>so PED is large: <b>elastic</b>',
        '>near the bottom: the reverse, so PED is small: <b>inelastic</b>',
        '>at the <b>midpoint</b>: PED = −1, and total revenue is at its maximum',
        'So a firm maximising revenue sets a price where PED = −1'] },

      { id: 'g-h', type: 'h', text: 'What makes demand elastic or inelastic' },
      { id: 'g-1', type: 'p', lines: ['<b>Number and closeness of substitutes</b> (the most important)',
        '>many close substitutes → consumers can easily switch when price rises → elastic (one brand of petrol, one supermarket’s bread)',
        '>few substitutes → inelastic (petrol in general, tap water, a patented medicine)',
        '<b>Necessity or luxury</b>',
        '>necessities are bought whatever the price → inelastic; luxuries can be given up → more elastic',
        '<b>Proportion of income spent</b>',
        '>a 10% rise in the price of salt is unnoticed → inelastic; a 10% rise in the price of a car is £3000 → more elastic',
        '<b>Time</b>',
        '>in the short run people cannot change habits or equipment; given time they find alternatives → demand becomes more elastic over time',
        '>>e.g. after petrol price rises, people eventually buy more efficient cars or move closer to work',
        '<b>Habit and addiction</b>: cigarettes, alcohol, gambling → inelastic',
        '<b>Breadth of definition</b>: “food” is very inelastic; “Heinz beans” is elastic',
        '<b>Who pays</b>: business travellers on company expenses have inelastic demand'] },
      { id: 'g-ex', type: 'box', kind: 'key', title: 'Real estimates', lines: ['Cigarettes: about −0.4 (inelastic)',
        'Petrol (short run): about −0.2; (long run): about −0.6',
        'Restaurant meals: about −1.6 (elastic)',
        'A single brand of a product in a supermarket: often −3 or more'] },

      { id: 'h-h', type: 'h', text: 'Why PED matters' },
      { id: 'h-1', type: 'p', lines: ['<b>Firms’ pricing</b>: raise prices where demand is inelastic, cut where it is elastic, to increase revenue',
        '>price discrimination charges more to the group with more inelastic demand (business vs leisure travellers)',
        '<b>Government taxation</b>: indirect taxes on goods with inelastic demand (fuel, tobacco, alcohol) raise lots of revenue because quantity falls little',
        '>but such taxes do little to reduce consumption, and their burden falls mainly on consumers',
        '<b>Policy to change behaviour</b>: a tax to reduce smoking works better the more elastic demand is',
        '<b>Exchange rates and trade</b>: whether a depreciation improves the trade balance depends on the PED of exports and imports',
        '<b>Farm incomes</b>: food demand is inelastic, so a bumper harvest lowers prices so much that farmers’ revenue falls'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Price elasticity of demand</b>: the responsiveness of quantity demanded to a change in the good’s own price; % change in quantity demanded ÷ % change in price',
        '<b>Price elastic</b>: PED greater than 1 (ignoring the sign)',
        '<b>Price inelastic</b>: PED less than 1 (ignoring the sign)',
        '<b>Unitary elasticity</b>: PED = 1; total revenue is unchanged when price changes',
        '<b>Total revenue</b>: price × quantity sold'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Write the formula, then the two % changes, then the answer to 2 decimal places, then <b>interpret</b> it',
        'Keep the minus sign in a calculation answer; interpretation uses the size',
        'In a 25-mark answer, PED is a key evaluation tool: “the effect depends on how price elastic demand is, which depends on…”',
        'Don’t say a steep curve <b>is</b> inelastic: say it is more inelastic than a flatter one at the same price'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'The price of a good rises by 5% and quantity demanded falls by 15%. The price elasticity of demand is<br>A: −0.33<br>B: −3<br>C: +3<br>D: −10', scheme: 'B. −15 ÷ 5 = −3.' },
      { id: 'q2', marks: 2, tex: 'A train company raises the price of a peak ticket from £40 to £46. Daily journeys fall from 8000 to 7600. Calculate the price elasticity of demand.', scheme: 'M1 %ΔP = +15%, %ΔQ = −5%. A1 −5 ÷ 15 = −0.33 (accept −0.3, −1/3).' },
      { id: 'q3', marks: 2, tex: 'Using your answer to question 2, calculate the change in the train company’s daily revenue from peak tickets.', scheme: 'M1 before £40 × 8000 = £320 000; after £46 × 7600 = £349 600. A1 rise of £29 600.' },
      { id: 'q4', marks: 4, tex: 'The PED for a chocolate bar is −1.8. A shop sells 600 bars a week at 80p and cuts the price to 72p. Calculate the new weekly sales and the change in total revenue, and explain the result.', scheme: 'M1 price change −10%, so quantity +18%. A1 new sales 600 × 1.18 = 708. B1 TR before £480, after 708 × £0.72 = £509.76, a rise of £29.76. B1 demand is price elastic, so the % rise in quantity exceeds the % fall in price, so TR rises.' },
      { id: 'q5', marks: 4, tex: 'Explain two factors that cause the demand for petrol to be price inelastic in the short run.', scheme: 'Two of, B1 + B1 each: few close substitutes (cars need petrol, public transport not available to all); necessity for commuting/work; time: cannot change car or habits quickly in the short run; habit; part of costs paid by firms / small proportion for some. Must apply to petrol.' },
      { id: 'q6', marks: 9, tex: 'Explain why the price elasticity of demand varies along a straight-line demand curve, and the implications for a firm that wants to maximise its total revenue.', scheme: '9-mark levels. Indicative content: slope constant but PED is a ratio of % changes; at high prices and low quantities a given change in price is a small % of price while the matching change in quantity is a large % of quantity, so elastic; at low prices the opposite, inelastic; midpoint PED = −1; TR rectangles: TR rises as price falls in the elastic section, falls in the inelastic section, max at unitary point; so a revenue-maximising firm sets price at the midpoint where PED = −1 (where MR = 0 — may be credited); diagram. Level 3: clear reasoning with a diagram and the TR link.' },
      { id: 'q7', marks: 15, tex: 'Explain how knowledge of price elasticity of demand is useful to firms and to the government.', scheme: '15-mark levels. Indicative content: firms: pricing decisions and TR (raise prices where inelastic, cut where elastic), forecasting sales and production, price discrimination between groups with different PED, effects of passing on cost increases or a tax, branding and advertising to make demand less elastic; government: choosing goods to tax for revenue (inelastic: fuel, tobacco, alcohol), predicting revenue, using taxes to change behaviour (works better with elastic demand), incidence of taxes on consumers vs producers, subsidies, effect of depreciation on trade balance (Marshall–Lerner may be credited), public transport pricing. Level 5: developed reasoning for both firms and government with calculations or examples.' },
      { id: 'q8', marks: 25, tex: 'The UK government has raised the tax on cigarettes many times. Evaluate the view that, because the demand for cigarettes is price inelastic, tobacco taxes are an ineffective policy.', scheme: '25-mark levels. Analysis supporting: PED about −0.4, so a 10% price rise cuts consumption only about 4%; addiction, habit, bounded self-control; so large tax rises are needed for small falls in smoking; illicit market and cross-border shopping grow; regressive: falls most heavily on low-income smokers, who spend a larger share of income; smokers’ welfare falls. Analysis against: effectiveness depends on the objective: inelastic demand means a tax is very effective at raising revenue (about £10bn a year) that can fund the NHS; it does reduce consumption over time (UK adult smoking fell from about 20% in 2010 to about 12% recently); demand is more elastic among the young and the poor, which are key groups; long-run PED is higher; tax internalises negative externalities; works with other policies (plain packaging, advertising bans, public smoking ban, vaping). Evaluation: inelastic demand does not make the tax ineffective but limits it as a sole tool; objectives matter (revenue vs consumption); the size of the effect over time; combination with nudges and regulation; equity trade-off (value judgement); supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
