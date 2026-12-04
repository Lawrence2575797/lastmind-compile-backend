/* Lesson: Supply and its determinants (AQA A-level Economics 7136, 3.1.3.3). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; a line is [[x, y], [x, y]]
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }); return o; }
  function guide(p, lx, ly) { var o = [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }]; if (ly) o.push({ t: 'text', at: [1, p[1]], text: ly, pos: 'w', small: true }); if (lx) o.push({ t: 'text', at: [p[0], 1], text: lx, pos: 's', small: true }); return o; }
  function dot(p, lab, pos, c) { return { t: 'dot', at: p, color: c || K, label: lab, pos: pos || 'ne' }; }
  function arrow(a, b, c) { return { t: 'seg', a: a, b: b, arrow: true, color: c || K, w: 1.8 }; }
  function at(l, x) { var a = l[0], b = l[1]; return [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])]; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  var S1 = [[1.8, 1.8], [8, 7]], S2 = [[3.3, 1.8], [9.5, 7]];
  var pA = at(S1, 3.4), pB = at(S1, 6);

  var LESSON = {
    id: 'supply',
    subject: 'economics',
    title: 'Supply and its determinants',
    spec: ['3.1.3.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Profit = total revenue − total cost',
        'Firms are assumed to aim to maximise profit',
        'Marginal cost: the extra cost of producing one more unit'] },

      { id: 'b-h', type: 'h', text: 'What supply is' },
      { id: 'b-1', type: 'p', lines: ['<b>Supply</b>: the quantity of a good or service that producers are <b>willing and able</b> to sell at each price, in a given time period',
        '>willing: it is profitable for them; able: they have the capacity to produce it',
        '<b>Quantity supplied</b>: the amount at one particular price',
        '<b>Market supply</b> = the sum of the supply of every firm in the market at each price'] },

      { id: 'c-h', type: 'h', text: 'Why the supply curve slopes upward' },
      { id: 'c-fig', type: 'fig', geo: fig([axes('Price', 'Quantity'), ln(S1, B, 'S', 'e'), guide(pA, 'Q1', 'P1'), guide(pB, 'Q2', 'P2'), dot(pA, 'A', 'nw'), dot(pB, 'B', 'nw'), arrow([pA[0] + 0.35, pA[1] + 0.05], [pB[0] - 0.35, pB[1] - 0.15], G)]), alt: 'An upward-sloping supply curve S. A rise in price from P1 to P2 moves along the curve from A to B, raising quantity supplied from Q1 to Q2.' },
      { id: 'c-1', type: 'p', lines: ['A higher price → a greater quantity supplied, for three reasons',
        '>1. <b>Profit incentive</b>: a higher price, with costs unchanged, means more profit per unit',
        '>>so existing firms want to produce more of this good, and switch resources from less profitable goods',
        '>2. <b>Rising marginal cost</b>: in the short run, producing more means working machines harder, paying overtime, using less suitable resources',
        '>>each extra unit costs more to make (diminishing returns), so firms will supply extra units only if the price covers that higher cost',
        '>3. <b>New firms enter</b>: a higher price makes production profitable for firms whose costs were too high before',
        'A change in the good’s own price → a <b>movement along</b> the supply curve',
        '>price rises: <b>extension</b> of supply (A → B); price falls: <b>contraction</b>'] },
      { id: 'c-2', type: 'p', lines: ['Under <b>perfect competition</b> a firm’s supply curve is its <b>marginal cost curve</b>',
        '>a price-taking firm produces each unit whose marginal cost is at most the price',
        '>so at each price it supplies the quantity where price = MC',
        '>>the MC curve shows the quantity supplied at every price (above minimum average variable cost: see the market-structures topic)'] },

      { id: 'd-h', type: 'h', text: 'Shifts of the supply curve' },
      { id: 'd-fig', type: 'fig', geo: fig([axes('Price', 'Quantity'), ln(S1, B, 'S1', 'e'), ln(S2, G, 'S2', 'e'), arrow([4.57, 4.0], [5.77, 4.0], G), arrow([6.48, 5.6], [7.68, 5.6], G)]), alt: 'Supply shifts right from S1 to S2: more is supplied at every price.' },
      { id: 'd-1', type: 'p', lines: ['A change in anything other than the good’s own price shifts the supply curve',
        '>right (an increase): more supplied at every price, or the same quantity supplied at a lower price',
        '>left (a decrease): less supplied at every price',
        'The determinants (the conditions of supply), and how each works',
        '><b>Costs of production</b>: wages, raw materials, energy, rent',
        '>>higher costs cut profit at every price → less supplied → shift left',
        '>>e.g. the 2022 gas price surge raised costs for fertiliser and glasshouse growers, cutting supply of tomatoes and cucumbers',
        '><b>Productivity</b>: more output per worker lowers the cost per unit → shift right',
        '><b>Technology</b>: better methods (robots, automation, better seeds) lower costs → shift right',
        '><b>Indirect taxes</b>: a tax per unit is an extra cost → shift left (by the amount of a specific tax)',
        '><b>Subsidies</b>: a payment per unit reduces costs → shift right',
        '><b>Number of firms</b>: entry shifts market supply right; exit shifts it left',
        '><b>Prices of other goods the firm could make</b> (competitive supply): if wheat prices rise, farmers switch fields from barley → barley supply shifts left',
        '><b>Joint supply</b>: if more beef is produced, more leather is produced as a by-product → leather supply shifts right',
        '><b>Weather and natural shocks</b>: droughts, floods, disease (bird flu cutting egg supply)',
        '><b>Expectations</b>: if firms expect higher prices later, they may hold back stock now (shift left today)',
        '><b>Government regulation</b>: stricter safety or environmental rules raise costs → shift left'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example: a supply equation (going further)', lines: ['Supply is $Q_s = -200 + 300P$',
        '>at $P = 2$: $Q_s = -200 + 600 = 400$',
        '>at $P = 3$: $Q_s = -200 + 900 = 700$',
        'A tax of £0.50 per unit: producers receive $P - 0.5$, so $Q_s = -200 + 300(P - 0.5) = -350 + 300P$',
        '>at every price, 150 fewer units are supplied: the curve shifts left (up by £0.50)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Supply</b>: the quantity of a good or service that producers are willing and able to sell at a given price in a given time period',
        '<b>Extension / contraction of supply</b>: a movement along the supply curve caused by a change in the good’s own price',
        '<b>Increase / decrease in supply</b>: a shift of the supply curve caused by a change in a non-price determinant',
        '<b>Joint supply</b>: when producing one good automatically produces another (beef and leather)'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['An increase in supply is a shift <b>right</b>, which looks like a shift <b>down</b>; never say supply “shifts up” when it increases',
        'Explain shifts through <b>costs and profit</b>: “higher wages raise costs per unit, so at each price firms earn less profit and supply less”',
        'Tax shifts supply left (up) by the tax per unit; a subsidy shifts it right (down)'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which one of the following would cause the supply curve of wheat to shift to the left?<br>A: a fall in the price of wheat<br>B: a rise in the price of barley, which farmers can grow instead<br>C: a new higher-yielding variety of wheat<br>D: a government subsidy for wheat farmers', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'Explain why a rise in the price of a good leads to an extension of its supply.', scheme: 'B1 higher price raises profitability / profit per unit (with costs unchanged), so firms want to produce more. B1 and it covers the rising marginal cost of extra output / new firms enter. (Movement along the curve.)' },
      { id: 'q3', marks: 2, tex: 'Supply of a product is $Q_s = -100 + 50P$. Calculate the quantity supplied at a price of £8, and at £8 if a tax of £1 per unit is introduced.', scheme: 'B1 at £8: −100 + 400 = 300. B1 with tax producers receive £7: −100 + 350 = 250.' },
      { id: 'q4', marks: 4, tex: 'Using a diagram, explain the effect of a large rise in energy prices on the supply of glass bottles.', scheme: 'B1 diagram: S1 shifts left to S2, labelled. B1 energy is a major cost in glass-making. B1 higher costs reduce profit at every price. B1 so less is supplied at each price / firms need a higher price to supply each quantity (and some firms exit).' },
      { id: 'q5', marks: 4, tex: 'Explain the difference between competitive supply and joint supply, using an example of each.', scheme: 'B1 competitive supply: resources can produce one good or another, so producing more of one means less of the other. B1 example: wheat/barley on farmland, cars/vans in a factory. B1 joint supply: producing one good also produces another (by-product). B1 example: beef and leather, petrol and diesel from crude oil.' },
      { id: 'q6', marks: 9, tex: 'Explain why the supply curve of a product normally slopes upwards and why, under perfect competition, a firm’s supply curve is the same as its marginal cost curve.', scheme: '9-mark levels. Indicative content: higher prices raise profits, incentive to expand output, resources switched from other uses; rising marginal cost in the short run from diminishing returns, so higher output requires higher price; new firms enter; movement along vs shift; under perfect competition firms are price takers, profit is maximised where MC = MR = P, so at each price the firm produces where P = MC; the MC curve therefore shows quantity supplied at each price (above AVC). Level 3: developed reasoning linking marginal cost to the supply curve.' },
      { id: 'q7', marks: 15, tex: 'Explain the factors that could cause the supply of fresh vegetables in the UK to change over time.', scheme: '15-mark levels. Indicative content: weather and climate (droughts, floods), energy costs for glasshouses (2022 shortages), labour costs and availability (seasonal migrant workers after Brexit, minimum wage), fertiliser prices, technology (vertical farming, LED lighting), productivity, subsidies (Environmental Land Management payments), regulation (pesticide rules), prices of alternative crops (competitive supply), number of farms, expectations, disease and pests; each with mechanism through costs and profitability; shifts drawn. Level 5: developed chains for several factors applied to vegetables.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that the costs of production are the most important factor determining the supply of a product.', scheme: '25-mark levels. Analysis for: supply decisions depend on profitability; costs of labour, materials and energy determine profit at each price; most shifts in supply come from cost changes (energy crisis 2022, wage rises, technology lowering costs); taxes and subsidies work through costs; technology and productivity are cost changes too. Analysis for other factors: own price causes movements along supply; number of firms and barriers to entry; prices of alternative products (competitive supply) and joint supply; natural factors (weather, disease) for agriculture; expectations and speculation (holding back stock); regulation and quotas can restrict supply directly; capacity constraints in the short run (PES) limit response; firms’ objectives other than profit. Evaluation: in the long run, costs are central and many other factors operate through costs; in the short run or in agriculture, natural shocks may dominate; depends on industry; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
