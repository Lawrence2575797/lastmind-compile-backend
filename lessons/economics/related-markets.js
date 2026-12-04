/* Lesson: Interrelationships between markets (AQA A-level Economics 7136, 3.1.3.6). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: two side-by-side markets in a 20 × 8 view; each has its origin at (ox, 1)
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(ox, y, x, title) { return [{ t: 'seg', a: [ox, 1], b: [ox, 7.6], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [ox, 1], b: [ox + 8.2, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [ox, 7.6], text: y, pos: 'e', small: true }, { t: 'text', at: [ox + 8.2, 1], text: x, pos: 'sw', small: true }, { t: 'text', at: [ox + 4.2, 8.2], text: title, pos: 'c' }]; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }); return o; }
  function mv(l, dx) { return [[l[0][0] + dx, l[0][1]], [l[1][0] + dx, l[1][1]]]; }
  function meet(l, m) { var a = l[0], b = l[1], c = m[0], d = m[1], den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; }
  function guide(ox, p, lx, ly) { return [{ t: 'seg', a: [ox, p[1]], b: p, color: M, w: 1.2, dash: true }, { t: 'seg', a: p, b: [p[0], 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [ox, p[1]], text: ly, pos: 'w', small: true }, { t: 'text', at: [p[0], 1], text: lx, pos: 's', small: true }]; }
  function dot(p) { return { t: 'dot', at: p, color: K }; }
  function fig(items) { return { w: 720, h: 330, view: [0, 20, 0, 8.6], items: [].concat.apply([], items) }; }
  // market A (left, origin x = 1.2) and market B (right, origin x = 11.2)
  var dA = [[1.8, 6.8], [7.8, 1.8]], sA = [[1.8, 1.8], [7.8, 6.8]], dB = mv(dA, 10), sB = mv(sA, 10);
  var sA2 = mv(sA, -1.4), dB2 = mv(dB, -1.4), dB3 = mv(dB, 1.4), sB2 = mv(sB, 1.4);
  var eA = meet(dA, sA), eA2 = meet(dA, sA2), eB = meet(dB, sB), eB2 = meet(dB2, sB), eB3 = meet(dB3, sB), eBs = meet(dB, sB2);

  var LESSON = {
    id: 'related-markets',
    subject: 'economics',
    title: 'Interrelationships between markets',
    spec: ['3.1.3.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A shift in demand or supply changes the equilibrium price and quantity',
        'Substitutes (positive XED) and complements (negative XED)',
        'Price changes move along a curve in their own market but <b>shift</b> curves in related markets'] },

      { id: 'b-h', type: 'h', text: 'Markets are connected' },
      { id: 'b-1', type: 'p', lines: ['A change in one market <b>spills over</b> into others, because goods are used together, used instead of each other, made from the same inputs, or made together',
        '>so economists trace the knock-on effects, market by market',
        'Five relationships to know: joint demand, competitive demand, composite demand, derived demand, joint supply'] },

      { id: 'c-h', type: 'h', text: 'Joint demand (complements)' },
      { id: 'c-1', type: 'p', lines: ['<b>Joint demand</b>: two goods are demanded <b>together</b> (cars and petrol, phones and cases, printers and ink)',
        'Chain: supply of petrol falls (an oil supply cut)',
        '>petrol market: price rises, quantity falls',
        '>running a car becomes dearer, so fewer people want cars',
        '>car market: <b>demand shifts left</b>, so car prices and sales fall',
        'The stronger the complementarity (the more negative the XED), the bigger the knock-on effect'] },
      { id: 'c-fig', type: 'fig', geo: fig([axes(1.2, 'Price', 'Quantity', 'Petrol'), axes(11.2, 'Price', 'Quantity', 'Cars'),
        ln(dA, B, 'D', 'e'), ln(sA, G, 'S1', 'e'), ln(sA2, G, 'S2', 'n', true), guide(1.2, eA, 'Q1', 'P1'), guide(1.2, eA2, 'Q2', 'P2'), dot(eA), dot(eA2),
        ln(dB, B, 'D1', 'e'), ln(dB2, B, 'D2', 'e', true), ln(sB, G, 'S', 'e'), guide(11.2, eB, 'Q1', 'P1'), guide(11.2, eB2, 'Q2', 'P2'), dot(eB), dot(eB2)]), alt: 'Left: the supply of petrol falls, raising its price. Right: demand for cars, a complement, shifts left, lowering car prices and sales.' },

      { id: 'd-h', type: 'h', text: 'Competitive demand (substitutes)' },
      { id: 'd-1', type: 'p', lines: ['<b>Competitive demand</b>: goods compete for the same buyers because they are substitutes (train and coach travel, butter and margarine, beef and chicken)',
        'Chain: a rise in the cost of producing beef (supply shifts left)',
        '>beef market: price rises, quantity falls',
        '>some consumers switch to chicken',
        '>chicken market: <b>demand shifts right</b>, so the price and quantity of chicken rise'] },
      { id: 'd-fig', type: 'fig', geo: fig([axes(1.2, 'Price', 'Quantity', 'Beef'), axes(11.2, 'Price', 'Quantity', 'Chicken'),
        ln(dA, B, 'D', 'e'), ln(sA, G, 'S1', 'e'), ln(sA2, G, 'S2', 'n', true), guide(1.2, eA, 'Q1', 'P1'), guide(1.2, eA2, 'Q2', 'P2'), dot(eA), dot(eA2),
        ln(dB, B, 'D1', 'e'), ln(dB3, B, 'D2', 'e', true), ln(sB, G, 'S', 'n'), guide(11.2, eB, 'Q1', 'P1'), guide(11.2, eB3, 'Q2', 'P2'), dot(eB), dot(eB3)]), alt: 'Left: supply of beef falls, raising its price. Right: demand for chicken, a substitute, shifts right, raising its price and quantity.' },

      { id: 'e-h', type: 'h', text: 'Composite demand' },
      { id: 'e-1', type: 'p', lines: ['<b>Composite demand</b>: one good is demanded for <b>several different uses</b>',
        '>milk: for drinking, cheese, butter, yoghurt, chocolate',
        '>steel: for cars, buildings, ships',
        '>land: for housing, farming, offices',
        'Total demand = the sum of the demands from each use',
        'Chain: demand for cheese rises',
        '>more milk is demanded for cheese-making, so the total demand for milk rises: milk price rises',
        '>other users of milk (butter makers) face higher costs: <b>supply of butter shifts left</b>, so butter becomes dearer',
        'Note the difference: composite demand is about <b>one good, many uses</b>; competitive demand is about <b>different goods</b> competing for one use'] },

      { id: 'f-h', type: 'h', text: 'Derived demand' },
      { id: 'f-1', type: 'p', lines: ['<b>Derived demand</b>: a good or factor is wanted not for itself but for what it helps to produce',
        '>labour: firms hire workers because consumers want the products they make',
        '>steel: wanted for cars and buildings, not for its own sake',
        '>flour for bread; aviation fuel for flights',
        'Chain: demand for new homes rises',
        '>builders need more bricks, timber and construction workers',
        '>demand for bricks and for construction labour <b>shifts right</b>: their prices (and wages) rise',
        'Every <b>factor of production</b> has derived demand; this is the basis of the labour market topic'] },

      { id: 'g-h', type: 'h', text: 'Joint supply' },
      { id: 'g-1', type: 'p', lines: ['<b>Joint supply</b>: producing one good automatically produces another (a by-product)',
        '>beef and leather (and other parts of the animal)',
        '>petrol, diesel, jet fuel and bitumen from refining crude oil',
        '>wool and lamb',
        'Chain: a rise in demand for beef (e.g. more burgers eaten)',
        '>beef price and output rise, so more cattle are slaughtered',
        '>more hides are produced: <b>supply of leather shifts right</b>, so leather prices fall'] },
      { id: 'g-fig', type: 'fig', geo: fig([axes(1.2, 'Price', 'Quantity', 'Beef'), axes(11.2, 'Price', 'Quantity', 'Leather'),
        ln(dA, B, 'D1', 'e'), ln(mv(dA, 1.4), B, 'D2', 'e', true), ln(sA, G, 'S', 'n'), guide(1.2, eA, 'Q1', 'P1'), guide(1.2, meet(mv(dA, 1.4), sA), 'Q2', 'P2'), dot(eA), dot(meet(mv(dA, 1.4), sA)),
        ln(dB, B, 'D', 'e'), ln(sB, G, 'S1', 'e'), ln(sB2, G, 'S2', 'e', true), guide(11.2, eB, 'Q1', 'P1'), guide(11.2, eBs, 'Q2', 'P2'), dot(eB), dot(eBs)]), alt: 'Left: demand for beef rises, raising its price and output. Right: the supply of leather, produced jointly, shifts right, lowering its price.' },
      { id: 'g-ex', type: 'box', kind: 'example', title: 'Real example: the 2022 energy shock spreading through markets', lines: ['Gas supply fell (Russia’s invasion of Ukraine) → gas price rose',
        '>gas makes fertiliser → fertiliser costs rose (derived demand / input) → supply of crops fell → food prices rose',
        '>a by-product of fertiliser plants is CO₂ used to stun animals and fizz drinks; plants shut, so CO₂ supply fell (joint supply)',
        '>demand for electric heat pumps and solar panels (substitutes for gas heating) rose (competitive demand)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Joint demand</b>: goods demanded together, as complements',
        '<b>Competitive demand</b>: goods that are substitutes, competing for consumers',
        '<b>Composite demand</b>: demand for a good that has more than one use',
        '<b>Derived demand</b>: demand for a good or factor that arises from the demand for another good it helps to produce',
        '<b>Joint supply</b>: when the production of one good leads to the production of another, by-product'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw <b>two diagrams side by side</b>: the first market (cause) and the related market (knock-on)',
        'In the first market the curve that shifts depends on the cause; in the related market say whether demand or supply shifts, and why',
        'Composite vs competitive demand is a frequent multiple-choice trap'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Oil is used to make petrol, plastics and fertiliser. This is an example of<br>A: joint supply<br>B: composite demand<br>C: derived demand<br>D: competitive demand', scheme: 'B. One good with several uses. (The products of refining are in joint supply, but the question is about the uses of oil.)' },
      { id: 'q2', marks: 2, tex: 'Explain what is meant by derived demand, using an example.', scheme: 'B1 demand for a good or factor that comes from the demand for another good or service it helps to produce (not wanted for its own sake). B1 example: labour for a product, steel for cars, flour for bread.' },
      { id: 'q3', marks: 2, tex: 'The XED between e-books and printed books is +0.5. The price of printed books rises by 12%. Calculate the change in demand for e-books, and name the relationship between the two markets.', scheme: 'B1 0.5 × 12 = a 6% rise. B1 competitive demand (substitutes).' },
      { id: 'q4', marks: 4, tex: 'Explain, using an example, how a change in the market for one good can affect the market for a good in joint supply with it.', scheme: 'B1 joint supply: producing one good also produces the other. B1 example (beef/leather, petrol/diesel, lamb/wool). B1 e.g. demand for beef rises, so more cattle slaughtered. B1 so supply of leather shifts right; its price falls (and quantity rises).' },
      { id: 'q5', marks: 4, tex: 'Using diagrams, explain how a fall in the price of games consoles is likely to affect the market for video games.', scheme: 'B1 console market: price falls (e.g. supply increase), quantity of consoles bought extends. B1 consoles and games are in joint demand / complements. B1 more console owners need games, so demand for games shifts right. B1 diagram of the games market with D1 to D2, higher price and quantity of games.' },
      { id: 'q6', marks: 9, tex: 'Explain how a large rise in the demand for new houses may affect the markets for bricks, construction workers and rented accommodation.', scheme: '9-mark levels. Indicative content: housing market: demand shifts right, price and output rise (inelastic supply limits output); bricks: derived demand, demand shifts right, price rises, brick-makers expand; construction workers: derived demand for labour, wage rises, possible shortages, migration into construction; rented accommodation: buying and renting are substitutes; if the rise in demand to buy is caused by e.g. cheap mortgages, demand to rent may fall (competitive demand); but if house prices rise, some cannot buy and demand to rent rises; diagrams. Level 3: developed chains for all three with correct relationship named.' },
      { id: 'q7', marks: 15, tex: 'Explain how the interrelationships between markets mean that a rise in the world price of crude oil affects many other markets.', scheme: '15-mark levels. Indicative content: petrol, diesel, jet fuel (oil is an input: supply of each shifts left, prices rise); composite demand for oil across uses; joint supply of refined products; complements: demand for petrol cars and flights falls (joint demand); substitutes: demand for electric cars, public transport, renewable energy rises (competitive demand); derived effects on costs of plastics, fertiliser and food, transport costs of all goods; labour: derived demand for workers in oil and in renewables; diagrams for several markets. Level 5: well-developed chains across several named relationships.' },
      { id: 'q8', marks: 25, tex: 'The government introduces a large tax on sugary drinks. Evaluate the extent to which the effects of the tax will extend beyond the market for sugary drinks.', scheme: '25-mark levels. Analysis of spillovers: sugary drinks: supply shifts left, price rises, quantity falls depending on PED; substitutes (diet drinks, water, juice) see demand rise (competitive demand), or substitution into sugary snacks not taxed (unintended consequence); complements (e.g. some snacks bought together, fast-food meal deals) see demand fall; derived demand: demand for sugar falls (composite demand for sugar from drinks, food, baking), so sugar price falls, which may make sugary foods cheaper and raise their consumption; demand for labour in drinks manufacturing; reformulation by firms (UK levy led to large cuts in sugar content, so the tax mostly changed the product); health care market: lower demand for diabetes treatment over time; tax revenue funds sport in schools. Evaluation: size of spillovers depends on XED values, PED, and how firms respond (reformulation means small price changes); some effects small (sugar is a world market); time period; unintended consequences may offset health aims; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
