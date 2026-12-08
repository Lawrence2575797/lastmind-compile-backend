/* Lesson: Probability: events and rules (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-probability',
    subject: 'warwick-stats',
    title: 'Probability: events and rules',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Why probability comes before inference' },
      { id: 'a-1', type: 'p', lines: ['A sample is one draw out of many possible samples; to say how far a sample mean might be from the truth we need a model of chance',
        'Economics is full of uncertainty anyway: insurance, investment, default, unemployment spells, the Bank of England’s fan charts for inflation'] },

      { id: 'b-h', type: 'h', text: 'Experiments, outcomes, events' },
      { id: 'b-1', type: 'p', lines: ['<b>Experiment</b>: anything with an uncertain result (a firm’s next quarter, a coin toss, picking a household at random)',
        '<b>Sample space</b> $S$: the set of all possible outcomes',
        '>two coin tosses: $S = \\{HH, HT, TH, TT\\}$',
        '<b>Event</b>: a set of outcomes, e.g. $A$ = “at least one head” $= \\{HH, HT, TH\\}$',
        'Combining events',
        '><b>complement</b> $A^c$ (not $A$): $\\{TT\\}$',
        '><b>union</b> $A \\cup B$: $A$ or $B$ or both',
        '><b>intersection</b> $A \\cap B$: both $A$ and $B$',
        '<b>Mutually exclusive</b>: $A \\cap B = \\varnothing$, they cannot both happen (a firm makes a loss; the same firm makes a profit)',
        '<b>Exhaustive</b>: between them they cover $S$'] },

      { id: 'c-h', type: 'h', text: 'What a probability means' },
      { id: 'c-1', type: 'p', lines: ['<b>Classical</b>: equally likely outcomes; $P(A) = \\dfrac{\\text{outcomes in } A}{\\text{outcomes in } S}$ ($P(\\text{at least one head}) = 3/4$)',
        '<b>Relative frequency</b>: the long-run share of times $A$ happens in repeated trials',
        '>the share of UK quarters since 1955 with negative growth is about 10%',
        '<b>Subjective</b>: a degree of belief; how markets price “will the Bank cut rates next month?”',
        'All three obey the same rules, so the maths below applies whichever meaning you use'] },

      { id: 'd-h', type: 'h', text: 'The axioms and what follows' },
      { id: 'd-1', type: 'p', lines: ['(1) $P(A) \\geq 0$; (2) $P(S) = 1$; (3) if $A$ and $B$ are mutually exclusive, $P(A \\cup B) = P(A) + P(B)$',
        'Everything else is derived from these three',
        '<b>Complement rule</b>: $A$ and $A^c$ are exclusive and cover $S$, so $P(A^c) = 1 - P(A)$',
        '>often easiest: P(at least one default among 10 bonds) = 1 − P(none default)',
        '$P(\\varnothing) = 0$, and $P(A) \\leq 1$'] },

      { id: 'e-h', type: 'h', text: 'The addition rule' },
      { id: 'e-1', type: 'p', lines: ['Adding $P(A) + P(B)$ counts the overlap twice, so take it off once:'] },
      { id: 'e-eq', type: 'eq', tex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)' },
      { id: 'e-2', type: 'p', lines: ['Proof from the axioms: $A \\cup B$ splits into the exclusive pieces $A$ and $B \\cap A^c$; and $B$ splits into $B \\cap A$ and $B \\cap A^c$',
        '>so $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
        'For exclusive events the overlap is 0 and the rule reduces to axiom 3'] },
      { id: 'e-box', type: 'box', kind: 'example', title: 'Worked example', lines: ['A forecaster gives: recession next year $P(R) = 0.2$; a Bank Rate cut $P(C) = 0.3$; both $P(R \\cap C) = 0.15$',
        '$P(R \\cup C) = 0.2 + 0.3 - 0.15 = 0.35$',
        'Neither: $1 - 0.35 = 0.65$',
        'Recession but no cut: $P(R) - P(R \\cap C) = 0.05$',
        'Cut but no recession: $0.3 - 0.15 = 0.15$'] },
      { id: 'e-fig', type: 'fig', geo: { w: 440, h: 260, view: [0, 11, 0, 6.5], items: [{ t: 'rect', x0: 0.3, y0: 0.3, x1: 10.7, y1: 6.2, color: 'ink', w: 1.4 }, { t: 'circle', c: [4.2, 3.2], r: 2.2, color: 'navy', fill: 'navySoft' }, { t: 'circle', c: [6.6, 3.2], r: 2.2, color: 'green', fill: 'none' }, { t: 'text', at: [3.0, 3.2], text: '0.05', color: 'navy' }, { t: 'text', at: [5.4, 3.2], text: '0.15', color: 'ink' }, { t: 'text', at: [7.8, 3.2], text: '0.15', color: 'green' }, { t: 'text', at: [9.7, 1.0], text: '0.65', color: 'muted' }, { t: 'text', at: [2.3, 5.4], text: 'R', color: 'navy', big: true }, { t: 'text', at: [8.6, 5.4], text: 'C', color: 'green', big: true }, { t: 'text', at: [0.8, 5.8], text: 'S', color: 'ink', pos: 'c' }] }, alt: 'Venn diagram. Circle R (recession) and circle C (rate cut) overlap inside the rectangle S. R only is 0.05, the overlap is 0.15, C only is 0.15, and outside both is 0.65.' },

      { id: 'f-h', type: 'h', text: 'Joint and marginal probabilities in a table' },
      { id: 'f-1', type: 'p', lines: ['Survey of 1,000 adults: employment status by degree'] },
      { id: 'f-tab', type: 'eq', tex: '\\begin{array}{l|cc|c} & \\text{employed} & \\text{not employed} & \\text{total} \\\\ \\hline \\text{degree} & 320 & 40 & 360 \\\\ \\text{no degree} & 430 & 210 & 640 \\\\ \\hline \\text{total} & 750 & 250 & 1000 \\end{array}' },
      { id: 'f-2', type: 'p', lines: ['Picking one person at random:',
        '><b>joint</b>: $P(\\text{degree} \\cap \\text{employed}) = 320/1000 = 0.32$',
        '><b>marginal</b>: $P(\\text{employed}) = 750/1000 = 0.75$, the row or column total',
        '>$P(\\text{degree} \\cup \\text{employed}) = 0.36 + 0.75 - 0.32 = 0.79$ (or $1 - 210/1000$)',
        'A marginal is the sum of the joints across the other variable: $0.32 + 0.43 = 0.75$',
        'Comparing employment rates <i>within</i> each row (320/360 vs 430/640) is conditional probability, the next lesson'] },

      { id: 'g-h', type: 'h', text: 'Common slips' },
      { id: 'g-1', type: 'p', lines: ['Adding probabilities of events that can both happen (double counting the overlap)',
        '“Mutually exclusive” is not “independent”: exclusive events with positive probabilities are strongly dependent (if one happens the other cannot)',
        'The gambler’s fallacy: after five reds, black is not “due” on a fair wheel'] },

      { id: 'h-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Sample space, events, complement, union, intersection',
        'Axioms: $P \\geq 0$, $P(S) = 1$, additivity for exclusive events',
        '$P(A^c) = 1 - P(A)$; $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
        'Marginals are sums of joints'] },
      { id: 'h-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Draw a Venn diagram or a two-way table and fill in the overlap first',
        'Check that all the pieces add to 1'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Two fair coins are tossed. List the sample space and find (a) $P(\\text{at least one head})$ and (b) $P(\\text{exactly one head})$, explaining your use of the complement rule in (a).', scheme: 'B1 {HH, HT, TH, TT}. M1 1 − P(TT). A1 3/4. A1 (b) 2/4 = 1/2.' },
      { id: 'q2', marks: 6, tex: '$P(R) = 0.2$, $P(C) = 0.3$ and $P(R \\cap C) = 0.15$. Find $P(R \\cup C)$, the probability of neither, the probability of $R$ but not $C$, and say whether $R$ and $C$ are mutually exclusive.', scheme: 'M1 addition rule. A1 0.35. A1 neither 0.65. M1 P(R) − P(R∩C). A1 0.05. B1 not exclusive since P(R∩C) ≠ 0.' },
      { id: 'q3', marks: 8, tex: 'In a survey of 1,000 adults, 360 have a degree; 320 of those are employed; 750 adults in total are employed. (a) Complete a two-way table. (b) Find the probability that a randomly chosen adult is employed or has a degree. (c) Find the probability that they have no degree and are not employed. (d) Explain the difference between a joint and a marginal probability using your table.', scheme: 'M1 table structure. A1 degree not employed 40, no degree employed 430, no degree not employed 210. M1 0.36 + 0.75 − 0.32. A1 0.79. A1 (c) 0.21. B1 consistent with 1 − 0.79. B1 joint: both characteristics, a cell ÷ 1000. B1 marginal: one characteristic, a row/column total ÷ 1000, sum of joints.' },
      { id: 'q4', marks: 10, tex: 'Starting from the three axioms of probability, (a) prove that $P(A^c) = 1 - P(A)$; (b) prove that $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$; (c) deduce that $P(A \\cup B) \\leq P(A) + P(B)$. (d) A bank holds 10 loans, each with a 2% chance of default. Use (c) to give an upper bound on the probability that at least one defaults, and explain why the bound is not exact.', scheme: 'B1 A and Aᶜ exclusive with union S. M1 P(A) + P(Aᶜ) = P(S) = 1. A1 result. B1 A ∪ B = A ∪ (B ∩ Aᶜ), exclusive. B1 B = (B ∩ A) ∪ (B ∩ Aᶜ), exclusive. A1 substitute to get result. B1 (c) P(A ∩ B) ≥ 0. M1 extend: P(at least one) ≤ 10 × 0.02. A1 0.2. B1 bound ignores overlaps (two or more defaults together counted twice); exact value depends on dependence.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
