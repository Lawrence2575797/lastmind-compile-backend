/* Lesson: Demand and its determinants (AQA A-level Economics 7136, 3.1.3.1). Built by scripts/build-lessons.js. */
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
  var D1 = [[1.8, 7], [8, 1.8]], D2 = [[3.3, 7], [9.5, 1.8]];
  var pA = at(D1, 3.4), pB = at(D1, 6);

  var LESSON = {
    id: 'demand',
    subject: 'economics',
    title: 'Demand and its determinants',
    spec: ['3.1.3.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A <b>market</b> is any arrangement that brings buyers and sellers together to exchange (a shop, a website, the foreign exchange market)',
        'Diminishing marginal utility: each extra unit gives less satisfaction, so consumers pay less for extra units',
        'Ceteris paribus: hold all other influences fixed while one changes'] },

      { id: 'b-h', type: 'h', text: 'What demand is' },
      { id: 'b-1', type: 'p', lines: ['<b>Demand</b>: the quantity of a good or service that consumers are <b>willing and able</b> to buy at each price, in a given time period',
        '>“willing”: they want it; “able”: they can afford it',
        '>>a want without money behind it is not demand (economists call demand backed by money <b>effective demand</b>)',
        '>“at each price”: demand is a whole schedule, not a single number',
        '>“in a period”: 500 cups a day is different from 500 a year',
        '<b>Quantity demanded</b> is the amount at <b>one</b> particular price'] },
      { id: 'b-tab', type: 'box', kind: 'example', title: 'A demand schedule: coffee in a town each day', lines: ['£4.00 → 200 cups',
        '£3.50 → 300 cups',
        '£3.00 → 400 cups',
        '£2.50 → 500 cups',
        '£2.00 → 600 cups',
        'Each row is a quantity demanded; the whole table is the demand'] },

      { id: 'c-h', type: 'h', text: 'The demand curve and why it slopes down' },
      { id: 'c-fig', type: 'fig', geo: fig([axes('Price', 'Quantity'), ln(D1, B, 'D', 'e'), guide(pA, 'Q1', 'P1'), guide(pB, 'Q2', 'P2'), dot(pA, 'A'), dot(pB, 'B'), arrow([pA[0] + 0.3, pA[1] - 0.05], [pB[0] - 0.3, pB[1] + 0.15], G)]), alt: 'A downward-sloping demand curve D. A fall in price from P1 to P2 moves along the curve from A to B, raising quantity demanded from Q1 to Q2.' },
      { id: 'c-1', type: 'p', lines: ['Price on the vertical axis, quantity on the horizontal; the curve is drawn as a straight line for simplicity',
        'It slopes downward: a lower price → a greater quantity demanded (the <b>law of demand</b>)',
        'Why:',
        '>1. <b>diminishing marginal utility</b>: each extra unit is worth less to consumers, so they buy more only if the price falls',
        '>2. the <b>substitution effect</b>: when the price falls, the good becomes cheaper relative to substitutes, so consumers switch towards it',
        '>3. the <b>income effect</b>: a lower price raises consumers’ <b>real income</b> (what their money can buy), so they can afford more',
        '>4. new buyers enter: at a lower price, people who could not afford it before now can',
        'A change in the good’s <b>own price</b> causes a <b>movement along</b> the curve',
        '>price falls: an <b>extension</b> of demand (A → B)',
        '>price rises: a <b>contraction</b> of demand'] },

      { id: 'd-h', type: 'h', text: 'Shifts of the demand curve' },
      { id: 'd-1', type: 'p', lines: ['A change in any factor <b>other than the good’s own price</b> shifts the whole curve',
        '>more is demanded at <b>every</b> price: the curve shifts <b>right</b> (an increase in demand)',
        '>less is demanded at every price: the curve shifts <b>left</b> (a decrease in demand)'] },
      { id: 'd-fig', type: 'fig', geo: fig([axes('Price', 'Quantity'), ln(D1, B, 'D1', 'e'), ln(D2, G, 'D2', 'e'), arrow([4.1, 5.2], [5.3, 5.2], G), arrow([6.72, 3.0], [7.92, 3.0], G)]), alt: 'Demand shifts right from D1 to D2: more is demanded at every price.' },
      { id: 'd-2', type: 'p', lines: ['The determinants (the conditions of demand), and how each works',
        '><b>Income</b>: for a <b>normal good</b>, higher income → more demand (shift right); for an <b>inferior good</b> (value brands, bus travel), higher income → less demand, as people switch to better alternatives',
        '><b>Prices of substitutes</b>: a substitute is used <b>instead</b> (Coke and Pepsi); if Pepsi rises in price, people switch to Coke: demand for Coke shifts right',
        '><b>Prices of complements</b>: a complement is used <b>with</b> the good (printers and ink, cars and petrol); if petrol rises in price, fewer people drive, so demand for cars shifts left',
        '><b>Tastes and preferences</b>: fashion, advertising, health information; a report linking a food to illness shifts its demand left',
        '><b>Population</b>: size and age structure; an ageing UK population raises demand for care homes',
        '><b>Expectations</b>: if prices are expected to rise, people buy now (demand shifts right today)',
        '><b>Credit</b>: cheaper or easier borrowing raises demand for big items (houses, cars)',
        '><b>Seasons and weather</b>: ice cream in summer',
        '><b>Government policy</b>: e.g. a law requiring cycle helmets'] },
      { id: 'd-ex', type: 'box', kind: 'key', title: 'Movement or shift? The test', lines: ['Ask: “did the price of <b>this</b> good change?”',
        '>yes → movement along the curve; say “quantity demanded” rose or fell',
        '>no, something else changed → shift of the curve; say “demand” rose or fell',
        'Example: the price of coffee rises',
        '>in the coffee market: movement along (contraction of demand)',
        '>in the tea market: a shift right of the demand for tea (a substitute)'] },

      { id: 'e-h', type: 'h', text: 'Individual and market demand' },
      { id: 'e-1', type: 'p', lines: ['<b>Market demand</b> = the sum of all individual consumers’ demands at each price',
        '>add the quantities horizontally at each price',
        '>e.g. at £3: Ann 2, Bob 1, Cat 0 → market quantity 3'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: a demand equation (going further)', lines: ['Demand is often written as $Q_d = a - bP$',
        '>$Q_d = 1000 - 200P$ ($P$ in £)',
        '>at $P = 3$: $Q_d = 1000 - 600 = 400$',
        '>at $P = 2$: $Q_d = 1000 - 400 = 600$',
        'Income rises and 150 more are demanded at every price: $Q_d = 1150 - 200P$',
        '>the curve shifts right by 150 units'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Demand</b>: the quantity of a good or service that consumers are willing and able to buy at a given price in a given time period',
        '<b>Normal good</b>: a good whose demand rises when income rises',
        '<b>Inferior good</b>: a good whose demand falls when income rises',
        '<b>Substitute</b>: a good that can be used in place of another',
        '<b>Complement</b>: a good used together with another',
        '<b>Extension / contraction of demand</b>: a movement along the demand curve caused by a change in the good’s own price'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Never write “demand rises” when the price fell: write “quantity demanded extends”',
        'On a diagram: label P, Q, D1, D2, the old and new equilibrium, and draw an arrow for the shift',
        'Explain the <b>mechanism</b> of a shift, not just the direction: “a rise in incomes means households can afford more, so more is demanded at every price”'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which one of the following would shift the demand curve for electric cars to the right?<br>A: a fall in the price of electric cars<br>B: a rise in the price of electricity<br>C: a rise in the price of petrol<br>D: a rise in the cost of car batteries', scheme: 'C. Petrol cars are a substitute; petrol is a complement of petrol cars, so they become less attractive. (A is a movement along; B is a complement price rise; D is a supply factor.)' },
      { id: 'q2', marks: 2, tex: 'Explain the difference between a change in demand and a change in quantity demanded.', scheme: 'B1 change in quantity demanded: a movement along the demand curve caused by a change in the good’s own price. B1 change in demand: a shift of the curve caused by a change in another determinant (income, tastes, price of related goods).' },
      { id: 'q3', marks: 2, tex: 'Demand for bus tickets is $Q_d = 5000 - 1000P$. Calculate the quantity demanded at £2.20, and the change in quantity demanded if the price rises to £2.70.', scheme: 'B1 at £2.20: 5000 − 2200 = 2800. B1 at £2.70: 5000 − 2700 = 2300, a fall of 500.' },
      { id: 'q4', marks: 4, tex: 'Explain two reasons why the demand curve for a good normally slopes downwards from left to right.', scheme: 'Two of, each B1 + B1 development: diminishing marginal utility (extra units worth less, so buy more only at lower price); substitution effect (relatively cheaper than substitutes, so consumers switch towards it); income effect (lower price raises real income/purchasing power, so more can be afforded); new consumers able to afford it.' },
      { id: 'q5', marks: 4, tex: 'Using a diagram, explain the effect on the market for bus travel of a large rise in average incomes, if bus travel is an inferior good.', scheme: 'B1 diagram: labelled axes, D1, shift left to D2. B1 inferior good: demand falls as income rises. B1 mechanism: with higher income, people switch to better alternatives (cars, taxis, trains). B1 less is demanded at every price (with given supply, price and quantity fall; may be credited).' },
      { id: 'q6', marks: 9, tex: 'Explain how changes in the prices of related goods, and in consumers’ expectations, can affect the demand for houses.', scheme: '9-mark levels. Indicative content: substitutes: higher rents make buying relatively cheaper, demand for houses to buy shifts right; complements: higher mortgage interest rates (the price of the credit needed) or higher stamp duty reduce demand, shift left; furniture and removals as minor complements; expectations: expected house-price rises lead people to buy now before prices rise and investors buy for capital gains, shifting demand right, which can be self-fulfilling (bubble); expected falls or job insecurity delay purchases; diagram with shifts, movement vs shift distinguished. Level 3: developed chains for both related goods and expectations, with a diagram.' },
      { id: 'q7', marks: 15, tex: 'Explain the factors that may cause the demand for a product such as smartphones to change over time.', scheme: '15-mark levels. Indicative content: rising incomes (normal/luxury good), credit and contract deals, price of complements (data, apps, mobile tariffs falling raises demand), price of substitutes (tablets, laptops), tastes, fashion, advertising, network effects (more users increases value), technological change and new features, product life cycle and saturation (most people already own one, so replacement demand), population and age structure, expectations of new models (consumers delay buying), government policy; distinction between own-price movements and shifts; diagrams. Level 5: several determinants with developed mechanisms applied to smartphones.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that the price of a product is the most important influence on the quantity of it that consumers buy.', scheme: '25-mark levels. Analysis for price: law of demand, diminishing MU, income and substitution effects; for many goods with close substitutes, small price changes cause large changes in quantity (elastic demand); supermarkets’ price wars; tax on cigarettes and sugar levy show price matters. Analysis for other influences: income (normal/inferior goods), prices of substitutes and complements, tastes and advertising (brand loyalty), population, expectations, credit availability; for goods with inelastic demand (addictive, necessities) price changes have small effects; behavioural factors (habits, social norms) may matter more; over time, non-price factors shift demand much more than price moves along it (e.g. smartphone adoption, decline of DVDs as tastes and technology changed despite falling prices). Evaluation: depends on the good (necessity vs luxury, number of substitutes), the time period, the size of price change relative to other changes, and the consumer group; in the short run price may dominate for competitive goods; in the long run shifts dominate; a supported conclusion is needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
