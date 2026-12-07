/* Lesson: Profit maximisation and the competitive firm's supply curve (Warwick EC109 Microeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var mc = function (q) { return 60 - 24 * q + 3 * q * q; };
  var avc = function (q) { return 60 - 12 * q + q * q; };
  var atc = function (q) { return q < 2.3 ? NaN : avc(q) + 256 / q; };
  var LESSON = {
    id: 'wmi-firm-supply',
    subject: 'warwick-micro',
    title: 'Profit maximisation and the competitive firm’s supply curve',
    spec: ['EC109'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Short-run cost curves: MC, AVC, ATC and where they cross (last lesson)',
        'Economic profit counts opportunity costs; sunk costs do not affect decisions',
        'Maximising a function: first derivative zero, second derivative negative'] },

      { id: 'b-h', type: 'h', text: 'Perfect competition: the assumptions' },
      { id: 'b-1', type: 'p', lines: ['Many buyers and sellers, each too small to affect the price',
        'An identical (homogeneous) product',
        'Full information about prices and quality',
        'Free entry and exit in the long run',
        'Consequence: each firm is a <b>price taker</b>; it faces a horizontal demand curve at the market price $P$',
        '>a wheat farmer in Lincolnshire sells at the world price, whatever they do; if they asked £1 more per tonne, buyers would go next door',
        'Close real examples: wheat, milk at the farm gate, foreign exchange, shares of big companies; most markets are less competitive than this, which the market-power lessons cover'] },

      { id: 'c-h', type: 'h', text: 'Choosing output: price equals marginal cost' },
      { id: 'c-1', type: 'p', lines: ['Profit $\\pi(Q) = PQ - TC(Q)$',
        '>first-order condition: $\\pi^{\\prime}(Q) = P - MC(Q) = 0$, so $P = MC$',
        '>second-order condition: $\\pi^{\\prime\\prime}(Q) = -MC^{\\prime}(Q) < 0$: MC must be <b>rising</b>',
        'The logic: if one more unit sells for more than it costs to make ($P > MC$), make it; if $P < MC$, make one fewer',
        'For a price taker, marginal revenue equals price: each extra unit sells at $P$',
        'Where MC is falling, $P = MC$ is a profit <b>minimum</b>: on the bakery’s curves, $P = 39$ also equals MC at $Q = 1$, the wrong crossing'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'The bakery at £120', lines: ['$TC = 256 + 60Q - 12Q^2 + Q^3$, so $MC = 60 - 24Q + 3Q^2$',
        '>$MC = 120$: $3Q^2 - 24Q - 60 = 0$, $Q^2 - 8Q - 20 = 0$, $(Q - 10)(Q + 2) = 0$, $Q = 10$',
        '>revenue $1200$; $TC(10) = 256 + 600 - 1200 + 1000 = 656$; profit $= 544$',
        '>$ATC(10) = 65.6$, so profit = $(120 - 65.6) \\times 10$: the rectangle between price and ATC'] },
      { id: 'c-fig', type: 'fig', plot: { w: 460, h: 320, x: [0, 12], y: [0, 140], stepX: 2, stepY: 20, xLabel: 'Q', yLabel: '£', rects: [{ x0: 0, x1: 10, y0: 65.6, y1: 120, fill: 'greenSoft', color: 'green' }], curves: [{ fn: mc, color: 'red' }, { fn: avc, color: 'green' }, { fn: atc, color: 'navy' }], polylines: [{ pts: [[0, 120], [12, 120]], color: 'ink', dash: true }], dots: [{ at: [10, 120], color: 'red' }, { at: [6, 24], color: 'green', label: 'shut-down point', pos: 's' }, { at: [8, 60], color: 'navy', label: 'break-even', pos: 'se' }], labels: [{ at: [5, 92], text: 'profit 544', color: 'green', pos: 'c' }, { at: [0.2, 120], text: 'P = MR = 120', pos: 'ne' }, { at: [11.2, 133], text: 'MC', color: 'red', pos: 'w' }] }, alt: 'At a price of 120 the firm produces where MC = 120, at Q = 10. ATC there is 65.6, so profit is the rectangle (120 − 65.6) × 10 = 544. The break-even point is minimum ATC (60 at Q = 8); the shut-down point is minimum AVC (24 at Q = 6).' },

      { id: 'd-h', type: 'h', text: 'Losses and the shut-down rule' },
      { id: 'd-1', type: 'p', lines: ['In the short run fixed costs must be paid whether or not the firm produces',
        '>shutting down: profit $= -FC$',
        '>producing $Q$: profit $= PQ - VC(Q) - FC$',
        'So produce (at $P = MC$) as long as revenue covers <b>variable</b> cost: $P \\ge AVC$',
        '<b>Shut-down price</b> = minimum AVC (£24 for the bakery)',
        '<b>Break-even price</b> = minimum ATC (£60); between the two, the firm makes a loss but loses less by staying open',
        'At $P = 39$: $Q = 7$, $ATC(7) \\approx 61.57$, loss $\\approx (39 - 61.57) \\times 7 \\approx -158$; shutting would lose 256, so stay open',
        'Real cases',
        '>in April 2020 US oil prices briefly went negative and producers capped thousands of wells: price fell below the cost of pumping and storing',
        '>in winter 2022 to 2023 many UK pubs and bakeries closed temporarily because energy bills (a variable cost) exceeded what they could charge'] },

      { id: 'e-h', type: 'h', text: 'The firm’s short-run supply curve' },
      { id: 'e-1', type: 'p', lines: ['For each price, the firm supplies the output where $P = MC$ on the rising part of MC, provided $P \\ge \\min AVC$',
        '>so the short-run supply curve <b>is</b> the MC curve above minimum AVC, and zero below',
        'For the bakery, $MC = 3(Q - 4)^2 + 12$, so for $P \\ge 24$'] },
      { id: 'e-eq', type: 'eq', tex: 'Q^s(P) = 4 + \\sqrt{\\frac{P - 12}{3}} \\quad (P \\ge 24), \\qquad Q^s = 0 \\quad (P < 24)' },
      { id: 'e-2', type: 'p', lines: ['Check: $P = 24$ gives $Q = 6$; $P = 120$ gives $Q = 10$',
        'There is a jump at the shut-down price: from 0 straight to 6'] },

      { id: 'f-h', type: 'h', text: 'Producer surplus versus profit' },
      { id: 'f-1', type: 'p', lines: ['Producer surplus = revenue − variable cost = area above the supply curve and below the price',
        'Profit = producer surplus − fixed cost',
        '>so maximising PS and maximising profit give the same output in the short run'] },

      { id: 'g-h', type: 'h', text: 'The long run for one firm' },
      { id: 'g-1', type: 'p', lines: ['In the long run there are no fixed costs: the firm can sell its plant or not renew the lease',
        '>it stays only if $P \\ge$ minimum long-run average cost; otherwise it exits',
        '>and it chooses its plant size too, so it moves along LRMC rather than a short-run MC',
        'The next lesson adds entry by other firms, which pushes price to that minimum'] },

      { id: 'h-h', type: 'h', text: 'The same problem from the input side' },
      { id: 'h-1', type: 'p', lines: ['Instead of choosing $Q$, the firm can choose labour: $\\pi = P\\,f(L, \\bar{K}) - wL - r\\bar{K}$',
        '>FOC: $P \\cdot MP_L = w$: hire until the <b>value of the marginal product</b> equals the wage',
        '>this is the same condition: $P = w/MP_L = MC$',
        'It gives the competitive firm’s demand for labour: the downward-sloping part of $P \\cdot MP_L$',
        '>a rise in the price of the output (strawberries in a hot summer) raises the demand for pickers'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Price taker: $MR = P$; maximise profit at $P = MC$ with MC rising',
        'Profit = $(P - ATC) \\times Q$; break-even at min ATC',
        'Short run: produce if $P \\ge$ min AVC (shut-down price); fixed costs are irrelevant to the decision',
        'Short-run supply = MC above min AVC; PS = profit + FC',
        'Input side: $P \\cdot MP_L = w$'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Show both the first- and second-order conditions',
        'For a loss, compare the loss from producing with $-FC$ before deciding to shut'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A competitive firm has $TC = 50 + 4Q + Q^2$ and the market price is £24. Find its output and profit, and its shut-down price.', scheme: 'M1 MC = 4 + 2Q = 24. A1 Q = 10. A1 profit = 240 − (50 + 40 + 100) = 50. B1 AVC = 4 + Q has minimum 4 (as Q → 0): shut-down price £4.' },
      { id: 'q2', marks: 6, tex: 'A bakery has $TC = 256 + 60Q - 12Q^2 + Q^3$. Derive its short-run supply curve, including the shut-down price, and find output and profit when $P = 120$.', scheme: 'M1 MC = 3Q² − 24Q + 60 = 3(Q − 4)² + 12. M1 min AVC: AVC = Q² − 12Q + 60, minimum 24 at Q = 6. A1 supply Q = 4 + √((P − 12)/3) for P ≥ 24, zero below. A1 P = 120: Q = 10. M1 TC(10) = 656. A1 profit 1200 − 656 = 544.' },
      { id: 'q3', marks: 8, tex: 'The bakery’s price falls to £39. (a) Find its output and its profit or loss. (b) Should it shut down in the short run? (c) What happens in the long run if the price stays at £39? (d) At what price would it just break even?', scheme: 'M1 (a) 3Q² − 24Q + 60 = 39 → Q² − 8Q + 7 = 0. A1 Q = 7 (Q = 1 is on the falling part of MC: a minimum of profit). M1 TC(7) = 256 + 420 − 588 + 343 = 431. A1 profit 273 − 431 = −158. B1 (b) shutting loses FC = 256 > 158: keep producing; P = 39 > min AVC = 24. B1 (c) in the long run fixed costs are avoidable; with P below min ATC the firm exits. B1 (d) break-even at min ATC. B1 P = 60 (at Q = 8).' },
      { id: 'q4', marks: 10, tex: 'Evaluate how well the model of the perfectly competitive firm explains the behaviour of UK farms.', scheme: 'Up to 10, levels. Knowledge (up to 3): price taking, P = MC, shut-down at min AVC, supply = MC curve, long-run exit. Analysis (up to 4): farms sell homogeneous products at world or processor prices (wheat, milk) so are close to price takers; output responds to price with lags (planting decisions, herd sizes), so short-run supply is very inelastic; weather shocks; high fixed and sunk costs (land, machinery) keep loss-making farms producing for years, matching the shut-down rule; subsidies (formerly the Basic Payment Scheme, now Environmental Land Management) change the calculation; milk processors and supermarkets have buying power, so farmers face monopsony, not competitive buyers; exit happens slowly through retirement. Evaluation (up to 3): the model captures price taking and the role of variable costs well, but misses buyer power, policy, and the dynamics of investment; a supported judgement.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
