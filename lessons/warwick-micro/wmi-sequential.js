/* Lesson: Sequential games, backward induction and commitment (Warwick EC109 Microeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var edge = function (a, b) { return { pts: [a, b], color: 'ink' }; };
  var LESSON = {
    id: 'wmi-sequential',
    subject: 'warwick-micro',
    title: 'Sequential games, backward induction and commitment',
    spec: ['EC109'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Nash equilibrium and best responses (Nash lesson)',
        'Stackelberg leadership (oligopoly lesson): the first mover chose output knowing how the follower would react',
        'Discounting and the prisoners’ dilemma (collusion lesson)'] },

      { id: 'b-h', type: 'h', text: 'Games in turns: the game tree' },
      { id: 'b-1', type: 'p', lines: ['Many games are played in order: an entrant decides whether to enter, then the incumbent reacts; a union demands a wage, then the firm picks employment; a buyer offers, the seller accepts or not',
        'Written as a <b>game tree</b> (extensive form)',
        '>each <b>node</b> is a decision by one player; each branch a choice',
        '>payoffs at the end of each path, listed in the order players move',
        'Example: Ryanair-style entrant considers a route held by an incumbent airline (profits in £m)'] },
      { id: 'b-fig', type: 'fig', plot: { w: 460, h: 300, x: [0, 10], y: [0, 10], bare: true, noTicks: true, polylines: [edge([1, 5], [4.5, 7.5]), edge([1, 5], [4.5, 2.5]), edge([4.5, 7.5], [8, 9.3]), edge([4.5, 7.5], [8, 5.7])], dots: [{ at: [1, 5], color: 'navy', label: 'Entrant', pos: 'w' }, { at: [4.5, 7.5], color: 'red', label: 'Incumbent', pos: 'nw' }, { at: [4.5, 2.5], color: 'ink', label: '(0, 100)', pos: 'e' }, { at: [8, 9.3], color: 'ink', label: '(−10, 20)', pos: 'e' }, { at: [8, 5.7], color: 'ink', label: '(30, 50)', pos: 'e' }], labels: [{ at: [8, 1], text: 'payoffs: (entrant, incumbent)', color: 'muted', pos: 'c' }, { at: [2.6, 6.6], text: 'In', color: 'navy', pos: 'n' }, { at: [2.6, 3.4], text: 'Out', color: 'navy', pos: 's' }, { at: [6.2, 8.8], text: 'Fight', color: 'red', pos: 'n' }, { at: [6.2, 6.3], text: 'Accommodate', color: 'red', pos: 's' }] }, alt: 'Game tree. The entrant chooses In or Out. Out ends the game with payoffs (0, 100). After In, the incumbent chooses Fight, giving (−10, 20), or Accommodate, giving (30, 50). Payoffs are (entrant, incumbent).' },

      { id: 'c-h', type: 'h', text: 'Backward induction' },
      { id: 'c-1', type: 'p', lines: ['Solve from the <b>end</b>: at each last decision, the mover picks their best branch; replace that node by its payoff; repeat',
        'Incumbent, after entry: Fight 20 vs Accommodate 50: <b>Accommodate</b>',
        'Entrant, knowing this: In gives 30, Out gives 0: <b>In</b>',
        'Outcome: entry and accommodation, payoffs (30, 50)'] },

      { id: 'd-h', type: 'h', text: 'Empty threats and subgame perfection' },
      { id: 'd-1', type: 'p', lines: ['Write the same game as a matrix; the incumbent’s strategy is a plan for what it <b>would</b> do after entry'] },
      { id: 'd-eq', type: 'eq', tex: '\\begin{array}{c|cc} & \\text{Fight if In} & \\text{Accommodate if In} \\\\ \\hline \\text{In} & -10,\\ 20 & 30,\\ 50 \\\\ \\text{Out} & 0,\\ 100 & 0,\\ 100 \\end{array}' },
      { id: 'd-2', type: 'p', lines: ['Two Nash equilibria',
        '>(In, Accommodate): the backward-induction answer',
        '>(Out, Fight): the incumbent threatens a price war; believing it, the entrant stays out; the threat costs nothing because it is never tested',
        'But the threat is <b>not credible</b>: if entry happened, fighting would earn 20 instead of 50',
        'A <b>subgame</b>: the part of the tree starting at any decision node',
        '<b>Subgame perfect equilibrium</b> (Selten, 1965): strategies that form a Nash equilibrium in <b>every</b> subgame, including ones not reached',
        '>it rules out empty threats and promises; in finite games of perfect information, it is exactly what backward induction finds',
        'Selten’s <b>chain-store paradox</b>: even a chain facing entrants in 20 towns cannot build a "fighter" reputation by backward induction, since in the last town fighting is pointless, and so on back; in reality firms do fight to deter later entry, which models of reputation with a little uncertainty explain (Kreps–Wilson, Milgrom–Roberts, 1982)'] },

      { id: 'e-h', type: 'h', text: 'Commitment: making a threat credible' },
      { id: 'e-1', type: 'p', lines: ['A player can gain by <b>removing</b> their own options or changing their own payoffs, so that a threat becomes their best response',
        'Entry deterrence with capacity (Dixit, 1980): the incumbent can first sink 20 into extra capacity',
        '>with the capacity built, fighting is cheap and accommodating wastes it: after entry, Fight gives the incumbent 50 and Accommodate 30, and the entrant −10 or 30',
        '>without entry: incumbent 100 − 20 = 80',
        'Backward induction',
        '>with capacity: after entry the incumbent fights (50 > 30), so the entrant stays out (0 > −10): incumbent 80',
        '>without capacity: entry and accommodation: incumbent 50',
        '>so the incumbent invests, and entry is deterred <b>without</b> a price war ever happening'] },
      { id: 'e-2', type: 'p', lines: ['More commitment devices',
        '>Cortés reportedly scuttled his ships in 1519 so his soldiers could not retreat',
        '>"most-favoured customer" and price-matching promises: a shop that guarantees to match any rival’s price removes the rival’s gain from undercutting, so they can soften competition',
        '>central bank independence: the UK handed interest-rate decisions to the Bank of England in 1997 so that politicians could not be tempted to inflate before elections (macro module)',
        '>contracts, reputations at stake, public announcements',
        'The Stackelberg leader’s advantage is commitment too: once its output is fixed, the follower must adjust'] },

      { id: 'f-h', type: 'h', text: 'Ultimatums and bargaining' },
      { id: 'f-1', type: 'p', lines: ['<b>Ultimatum game</b>: Proposer splits £10; Responder accepts (split happens) or rejects (both get nothing)',
        '>backward induction: any positive offer beats 0, so the Responder accepts; the Proposer offers 1p and keeps £9.99',
        '>experiments (from Güth and coauthors, 1982, repeated worldwide): most offers are 40–50%, and offers below 20% are rejected about half the time',
        '>people pay to punish unfairness; Proposers anticipate it: <b>fairness</b> preferences (behavioural lesson)',
        '<b>Alternating offers with impatience</b>: a £100 pie; A offers first; if B rejects, B makes the offer next round, but by then the pie is worth only $\\delta$ times as much to each',
        '>two rounds: in round 2 B can keep everything ($100\\delta$); so in round 1 A must offer B $100\\delta$ and keeps $100(1 - \\delta)$',
        '>with endless rounds (Rubinstein, 1982) the first proposer gets $\\dfrac{1}{1 + \\delta}$ of the pie: 52.6% when $\\delta = 0.9$',
        '>agreement is immediate; more patient players get more; delay costs (strikes, lawsuits) are what give bargaining power'] },

      { id: 'g-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Sequential games: trees with nodes, branches and payoffs',
        'Backward induction: solve from the last move',
        'Some Nash equilibria rest on non-credible threats; subgame perfection removes them',
        'Commitment (sunk capacity, price-matching, independent central banks) makes threats credible and can deter without action',
        'Ultimatum: theory predicts tiny offers; people offer and demand fairness; bargaining power comes from patience'] },
      { id: 'g-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Mark the chosen branch at each node from the bottom up; state full strategies, including choices at nodes that are not reached',
        'To show a Nash equilibrium is not subgame perfect, point to the subgame where the threatened action is not a best response'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'An entrant chooses In or Out. Out gives (entrant, incumbent) = (0, 100). After In, the incumbent chooses Fight (−10, 20) or Accommodate (30, 50). Solve by backward induction.', scheme: 'M1 start at the incumbent’s node. A1 Accommodate (50 > 20). M1 entrant compares 30 with 0. A1 In; outcome (In, Accommodate) with (30, 50).' },
      { id: 'q2', marks: 6, tex: 'For the game in question 1, write the normal form, find all pure-strategy Nash equilibria, and explain why only one is subgame perfect.', scheme: 'B1 2 × 2 matrix with incumbent strategies "Fight if In" and "Accommodate if In". A1 (In, Accommodate) is a Nash equilibrium. A1 (Out, Fight) is a Nash equilibrium: given Out, the incumbent’s plan does not affect its payoff; given Fight, Out (0) beats In (−10). B1 subgame starting after entry: Fight gives 20 < 50. B1 so Fight is not a best response there; the threat is not credible. B1 only (In, Accommodate) is subgame perfect.' },
      { id: 'q3', marks: 8, tex: 'Before the entrant moves, the incumbent can sink £20m into extra capacity. With the capacity, after entry Fight gives (entrant, incumbent) = (−10, 50) and Accommodate gives (30, 30); if the entrant stays out the incumbent gets 80. Without the capacity, the game is as in question 1. Find the subgame perfect equilibrium and explain the economics.', scheme: 'M1 with capacity: incumbent fights after entry (50 > 30). A1 entrant stays out (0 > −10), incumbent 80. M1 without capacity: In and Accommodate. A1 incumbent 50. A1 incumbent invests (80 > 50); outcome: invest, Out. B1 full strategy statement including off-path choices. B1 investment is a commitment that changes the incumbent’s own payoffs and makes fighting credible. B1 entry is deterred without any price war; the cost is the sunk 20, and the capacity is "excess" in equilibrium.' },
      { id: 'q4', marks: 10, tex: 'Evaluate subgame perfect equilibrium as a prediction of behaviour, using evidence from ultimatum and bargaining games.', scheme: 'Up to 10, levels. Knowledge (up to 3): backward induction; SPE in the ultimatum game (minimal offer accepted); Rubinstein 1/(1 + δ). Analysis (up to 4): experiments: modal offers 40–50%, low offers rejected; responders sacrifice money to punish, so payoffs are not just money; proposers’ generous offers may be strategic fear of rejection (dictator game offers are lower); cultural variation (Henrich and coauthors); stakes and experience matter somewhat; in markets and repeated settings behaviour moves towards predictions; the logic of credibility and commitment is borne out in business (capacity, price matching) and policy (central bank independence). Evaluation (up to 3): SPE is a strong guide to which threats are credible but needs richer payoffs (fairness, reputation) and limited reasoning depth to predict actual offers; a supported judgement.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
