/* Lesson: Price elasticity of supply (AQA A-level Economics 7136, 3.1.3.4). Built by scripts/build-lessons.js. */
(function (root) {
  // diagram helpers: axes with the origin at (1, 1) in a 10 × 8 view; a line is [[x, y], [x, y]]
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }); return o; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }

  var LESSON = {
    id: 'price-elasticity-supply',
    subject: 'economics',
    title: 'Price elasticity of supply',
    spec: ['3.1.3.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Supply slopes upward: higher price → more profit → more supplied',
        'Elasticity: % change in one variable ÷ % change in the variable causing it',
        'Short run: at least one factor (usually capital) is fixed; long run: all factors can change'] },

      { id: 'b-h', type: 'h', text: 'What PES measures' },
      { id: 'b-1', type: 'p', lines: ['When price rises, firms want to supply more; PES measures <b>how much more</b>, and how easily they can do it',
        '<b>Price elasticity of supply (PES)</b>: the responsiveness of quantity supplied to a change in price'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{PES} = \\frac{\\%\\ \\text{change in quantity supplied}}{\\%\\ \\text{change in price}}' },
      { id: 'b-2', type: 'p', lines: ['PES is normally <b>positive</b>: price and quantity supplied move in the same direction',
        '><b>greater than 1</b>: price elastic; supply responds more than proportionately',
        '><b>less than 1</b>: price inelastic',
        '><b>= 1</b>: unitary elastic (any straight-line supply curve through the origin)',
        '><b>0</b>: perfectly inelastic (vertical): quantity cannot change: seats at a sold-out concert, land in central London',
        '><b>infinity</b>: perfectly elastic (horizontal): any quantity at the going price'] },
      { id: 'b-fig', type: 'fig', geo: fig([axes('Price', 'Quantity'),
        ln([[4.2, 1], [4.2, 7.2]], R, 'PES = 0', 'e'), ln([[1, 2.4], [9.2, 2.4]], B, 'PES = ∞', 'n'),
        ln([[1, 1], [7.4, 7.2]], G, 'PES = 1', 'e'), ln([[3.2, 1], [5.3, 7.2]], M, 'inelastic', 'e'), ln([[1, 3.4], [9.2, 5.6]], K, 'elastic', 'e')]), alt: 'Supply curves: vertical (PES = 0), horizontal (infinite PES), through the origin (PES = 1), a steep one cutting the quantity axis (inelastic) and a flat one cutting the price axis (elastic).' },
      { id: 'b-3', type: 'p', lines: ['A neat rule for straight-line supply curves',
        '>through the <b>origin</b>: PES = 1 everywhere',
        '>cutting the <b>price</b> axis: elastic (PES > 1)',
        '>cutting the <b>quantity</b> axis: inelastic (PES < 1)'] },

      { id: 'c-h', type: 'h', text: 'Calculating PES' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example 1', lines: ['The price of strawberries rises from £3.00 to £3.60 a punnet. Weekly supply rises from 40 000 to 42 000 punnets',
        '>% change in price $= \\dfrac{0.60}{3.00} \\times 100 = 20\\%$',
        '>% change in quantity supplied $= \\dfrac{2000}{40\\,000} \\times 100 = 5\\%$',
        '>$\\text{PES} = \\dfrac{5}{20} = 0.25$: inelastic; in the short run growers cannot quickly plant more'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Worked example 2: predicting supply', lines: ['PES for a manufactured toy is 1.6. Price rises by 5%. Output was 12 000 a week',
        '>% change in quantity supplied $= 1.6 \\times 5 = 8\\%$',
        '>new output $= 12\\,000 \\times 1.08 = 12\\,960$'] },

      { id: 'd-h', type: 'h', text: 'What makes supply elastic or inelastic' },
      { id: 'd-1', type: 'p', lines: ['The question is always: <b>how easily and quickly can firms raise output</b> when price rises?',
        '<b>Spare capacity</b>: idle machines and workers → output can rise quickly → elastic',
        '>near full capacity → inelastic (needs new factories)',
        '<b>Stocks (inventories)</b>: goods in warehouses can be released at once → elastic',
        '>perishable goods (fresh fish, flowers) cannot be stored → inelastic',
        '<b>Time period</b> (the most important)',
        '>very short run (momentary): output fixed → perfectly inelastic',
        '>short run: more labour and materials, but fixed capital → inelastic',
        '>long run: new factories, new firms enter → elastic',
        '<b>Production lag</b>: crops take a season, aircraft take years, new housing takes years (planning, building) → inelastic',
        '<b>Mobility of factors</b>: if resources can easily switch from other uses (a bakery switching from cakes to bread) → elastic',
        '>specialised equipment and skilled labour that takes years to train (doctors, pilots) → inelastic',
        '<b>Ease of entry</b>: low barriers let new firms join quickly → more elastic'] },
      { id: 'd-ex', type: 'box', kind: 'key', title: 'Why PES matters: two real cases', lines: ['<b>UK housing</b>: supply is very inelastic (planning restrictions, land shortage, long build times)',
        '>so rising demand mainly raises <b>prices</b> rather than the number of homes',
        '>>UK house prices roughly tripled relative to incomes from the 1990s to the 2020s',
        '<b>Face masks in 2020</b>: demand surged; supply was inelastic at first (factories at capacity), so prices soared',
        '>within months, firms converted production lines; supply became elastic and prices fell back'] },
      { id: 'd-2', type: 'p', lines: ['Consequences of PES',
        '>with inelastic supply, a rise in demand causes a large <b>price</b> rise and a small quantity rise; with elastic supply, the reverse',
        '>agricultural markets: inelastic supply in the short run plus shifting supply from the weather → volatile prices and farm incomes',
        '>tax incidence: the more inelastic supply is, the more of an indirect tax producers bear'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Price elasticity of supply</b>: the responsiveness of quantity supplied to a change in price; % change in quantity supplied ÷ % change in price',
        '<b>Price elastic supply</b>: PES greater than 1',
        '<b>Price inelastic supply</b>: PES less than 1',
        '<b>Spare capacity</b>: the ability to produce more with existing resources, because some are idle'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Always link PES to <b>time</b>: say whether you mean the short run or the long run',
        'In data questions, check the industry: agriculture, housing and highly skilled labour are classic inelastic cases',
        'Use PES to evaluate: “the price rise will be large if supply is inelastic, e.g. because firms are at full capacity”'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'The price elasticity of supply of a good is 0.4. If its price rises by 10%, the quantity supplied will<br>A: fall by 4%<br>B: rise by 4%<br>C: rise by 25%<br>D: rise by 40%', scheme: 'B.' },
      { id: 'q2', marks: 2, tex: 'The price of new houses in a town rose by 15%, and the number of houses supplied rose by 3%. Calculate the price elasticity of supply.', scheme: 'M1 3 ÷ 15. A1 0.2.' },
      { id: 'q3', marks: 2, tex: 'Explain why the supply of fresh fish is price inelastic in the very short run.', scheme: 'B1 fish are perishable, so cannot be stored / no stocks to release. B1 the catch for the day is fixed; boats cannot go out and catch more immediately (production lag).' },
      { id: 'q4', marks: 4, tex: 'A firm making garden furniture has a PES of 1.5. It currently supplies 2000 sets a month at £250. The price rises to £270. Calculate the new quantity supplied and explain what the PES value suggests about the firm.', scheme: 'M1 % change in price = 8%. M1 % change in quantity = 1.5 × 8 = 12%. A1 2000 × 1.12 = 2240 sets. B1 elastic supply: the firm can raise output easily, e.g. it has spare capacity, stocks, or can hire labour/obtain materials quickly.' },
      { id: 'q5', marks: 4, tex: 'Explain two reasons why the supply of housing in the UK is price inelastic.', scheme: 'Two of, B1 + B1: shortage of land / planning restrictions (green belt) slow new building; long production time (planning permission, construction take years); shortage of skilled construction labour and materials; few large builders who control the pace of building / land banking; difficulty switching resources into housebuilding quickly.' },
      { id: 'q6', marks: 9, tex: 'Explain why the price elasticity of supply of most products is greater in the long run than in the short run.', scheme: '9-mark levels. Indicative content: short run: at least one factor fixed (capital); firms can only raise output by using variable factors more intensively, so marginal costs rise steeply (diminishing returns), supply inelastic; capacity limits; long run: all factors variable, firms build new factories, buy machinery, train workers; new firms enter attracted by profit; resources move from other industries; so a price rise can bring a large quantity increase; very short run perfectly inelastic; examples (agriculture next season, oil fields taking years, face masks 2020); diagram of short-run and long-run supply. Level 3: developed reasoning with time periods distinguished.' },
      { id: 'q7', marks: 15, tex: 'Explain how the price elasticity of supply affects the impact of an increase in demand on the price and quantity traded in a market.', scheme: '15-mark levels. Indicative content: increase in demand creates excess demand at the original price, price rises; with inelastic supply, quantity can rise little, so most of the adjustment is in price (housing, concert tickets, oil in the short run); with elastic supply, firms expand easily, quantity rises a lot and price little (manufactured goods with spare capacity); extremes: perfectly inelastic supply (only price changes), perfectly elastic (only quantity changes); diagrams comparing two supply curves; time: the short-run price spike falls back as supply becomes more elastic in the long run (masks 2020). Level 5: developed chains with diagrams for both cases.' },
      { id: 'q8', marks: 25, tex: 'The UK has experienced rapidly rising house prices over several decades. Evaluate the view that increasing the price elasticity of supply of housing is the best way to make housing more affordable.', scheme: '25-mark levels. Analysis for: inelastic supply means rising demand (population, incomes, low interest rates) leads mainly to rising prices; more elastic supply would mean demand increases bring more houses and smaller price rises; ways: planning reform, releasing land, modern methods of construction, training construction workers, public housebuilding; evidence: countries with more flexible planning (e.g. some US cities, Japan/Tokyo) have flatter prices. Analysis against / alternatives: demand-side causes (low interest rates, credit availability, foreign and buy-to-let investment, Help to Buy) could be addressed directly (macroprudential limits, taxes on second homes); building takes time, so elasticity rises only slowly; environmental and social costs of building on green belt; builders may not build fast enough to lower their own prices (land banking); local infrastructure constraints; affordability also depends on wages and interest rates; social housing and rent controls target affordability directly (with their own problems). Evaluation: increasing PES addresses the root cause in the long run, but the effect is slow and depends on regulation and market structure; a combination of supply and demand policies is likely needed; a supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
