/* Lesson: Conditional probability, independence and Bayes' theorem (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-conditional',
    subject: 'warwick-stats',
    title: 'Conditional probability, independence and Bayes’ theorem',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Joint and marginal probabilities, the addition rule (previous lesson)'] },

      { id: 'b-h', type: 'h', text: 'Probability given information' },
      { id: 'b-1', type: 'p', lines: ['Knowing $B$ happened shrinks the sample space to $B$; the chance of $A$ is now the share of $B$ that is also $A$'] },
      { id: 'b-eq', type: 'eq', tex: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}, \\qquad P(B) > 0' },
      { id: 'b-2', type: 'p', lines: ['From the survey table (1,000 adults): 360 with a degree, 320 of them employed; 640 without, 430 employed',
        '>$P(\\text{employed} \\mid \\text{degree}) = 0.32/0.36 = 320/360 \\approx 0.889$',
        '>$P(\\text{employed} \\mid \\text{no degree}) = 430/640 \\approx 0.672$',
        '>$P(\\text{degree} \\mid \\text{employed}) = 320/750 \\approx 0.427$: a different question with a different answer',
        '$P(A \\mid B)$ and $P(B \\mid A)$ are easy to mix up; confusing them is the <b>prosecutor’s fallacy</b>'] },

      { id: 'c-h', type: 'h', text: 'The multiplication rule and trees' },
      { id: 'c-1', type: 'p', lines: ['Rearranging: $P(A \\cap B) = P(B)\\,P(A \\mid B) = P(A)\\,P(B \\mid A)$',
        'A <b>tree diagram</b> puts this in stages: multiply along branches for “and”, add across branches for “or”',
        'Example: 15% of years start a recession ($R$); the yield curve inverts beforehand in 90% of recession years and in 20% of other years'] },
      { id: 'c-fig', type: 'fig', geo: { w: 460, h: 260, view: [0, 12, 0, 7], items: [{ t: 'seg', a: [0.6, 3.5], b: [4.4, 5.5], color: 'navy', label: '0.15', pos: 'nw' }, { t: 'seg', a: [0.6, 3.5], b: [4.4, 1.5], color: 'green', label: '0.85', pos: 'sw' }, { t: 'text', at: [4.9, 5.5], text: 'R', color: 'navy' }, { t: 'text', at: [4.9, 1.5], text: 'no R', color: 'green', pos: 'e', dx: -14 }, { t: 'seg', a: [5.4, 5.5], b: [8.4, 6.5], color: 'ink', label: '0.9', pos: 'n' }, { t: 'seg', a: [5.4, 5.5], b: [8.4, 4.5], color: 'ink', label: '0.1', pos: 's' }, { t: 'seg', a: [6.2, 1.5], b: [8.4, 2.5], color: 'ink', label: '0.2', pos: 'n' }, { t: 'seg', a: [6.2, 1.5], b: [8.4, 0.5], color: 'ink', label: '0.8', pos: 's' }, { t: 'text', at: [8.6, 6.5], text: 'inverts: 0.135', color: 'navy', pos: 'e' }, { t: 'text', at: [8.6, 4.5], text: 'no: 0.015', color: 'muted', pos: 'e' }, { t: 'text', at: [8.6, 2.5], text: 'inverts: 0.17', color: 'green', pos: 'e' }, { t: 'text', at: [8.6, 0.5], text: 'no: 0.68', color: 'muted', pos: 'e' }] }, alt: 'Tree diagram. First branch: recession with probability 0.15, no recession 0.85. From recession: inversion 0.9 giving 0.135, no inversion 0.1 giving 0.015. From no recession: inversion 0.2 giving 0.17, no inversion 0.8 giving 0.68.' },

      { id: 'd-h', type: 'h', text: 'The law of total probability' },
      { id: 'd-1', type: 'p', lines: ['If $B_1, \\dots, B_k$ are exclusive and exhaustive, $P(A) = \\sum_j P(A \\mid B_j)\\,P(B_j)$',
        '>$P(\\text{inversion}) = 0.9(0.15) + 0.2(0.85) = 0.135 + 0.17 = 0.305$',
        'An average of the conditional probabilities, weighted by how likely each case is'] },

      { id: 'e-h', type: 'h', text: 'Bayes’ theorem: turning a conditional round' },
      { id: 'e-eq', type: 'eq', tex: 'P(B \\mid A) = \\dfrac{P(A \\mid B)\\,P(B)}{P(A)} = \\dfrac{P(A \\mid B)\\,P(B)}{\\sum_j P(A \\mid B_j)\\,P(B_j)}' },
      { id: 'e-1', type: 'p', lines: ['Follows straight from writing $P(A \\cap B)$ both ways',
        '$P(B)$ is the <b>prior</b>, $P(B \\mid A)$ the <b>posterior</b>: belief updated by evidence',
        'Yield curve has inverted: $P(R \\mid \\text{inv}) = 0.135/0.305 \\approx 0.44$',
        '>the signal raises the chance of recession from 15% to 44%, but a recession is still less likely than not, because inversions also happen in many normal years'] },
      { id: 'e-box', type: 'box', kind: 'example', title: 'Base rates: a fraud filter', lines: ['1% of card payments are fraudulent; the filter flags 95% of frauds and 5% of honest payments',
        '$P(\\text{flag}) = 0.95(0.01) + 0.05(0.99) = 0.0095 + 0.0495 = 0.059$',
        '$P(\\text{fraud} \\mid \\text{flag}) = 0.0095/0.059 \\approx 0.16$',
        'Five in six flagged payments are honest: when the event is rare, false positives from the huge honest group swamp the true ones',
        'This is why banks text you to confirm rather than block the card outright'] },

      { id: 'f-h', type: 'h', text: 'Independence' },
      { id: 'f-1', type: 'p', lines: ['$A$ and $B$ are <b>independent</b> if knowing one tells you nothing about the other: $P(A \\mid B) = P(A)$',
        'Equivalent: $P(A \\cap B) = P(A)P(B)$ (the form to use as a test)',
        'Survey: $P(\\text{employed}) = 0.75$ but $P(\\text{employed} \\mid \\text{degree}) = 0.889$: not independent',
        '>check: $0.36 \\times 0.75 = 0.27 \\neq 0.32$',
        'Independence is a property of the probabilities, not of the causes: dependence says nothing yet about why (a degree may raise employability, or able people may both get degrees and get jobs)',
        'For several events, independence needs every subset to multiply, not just pairs'] },

      { id: 'g-h', type: 'h', text: 'When independence fails: correlated risk' },
      { id: 'g-1', type: 'p', lines: ['Pricing mortgage-backed securities before 2008 treated defaults as nearly independent',
        '>with 10 loans each defaulting with probability 0.05, independence gives $P(\\text{all default}) = 0.05^{10} \\approx 10^{-13}$',
        '>but defaults share a cause (house prices falling nationally), so the true probability of many defaulting together was far higher',
        'Assuming independence when there is a common factor is one of the costliest errors in finance'] },

      { id: 'h-h', type: 'h', text: 'Simpson’s paradox' },
      { id: 'h-1', type: 'p', lines: ['A rate can be higher in every subgroup yet lower overall, when the groups are mixed in different proportions',
        'UC Berkeley admissions, 1973: men were admitted at a higher overall rate, but in most departments women did as well or better; women had applied more to the departments that rejected most applicants',
        'Conditioning on the right variable can reverse a comparison: always ask what the groups differ in'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['$P(A \\mid B) = P(A \\cap B)/P(B)$; multiply along tree branches',
        'Total probability: $P(A) = \\sum P(A \\mid B_j)P(B_j)$',
        'Bayes: posterior = likelihood × prior ÷ total; rare events give many false positives',
        'Independent: $P(A \\cap B) = P(A)P(B)$'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Define the events in words and write which probabilities you are given, including the conditionals',
        'Draw the tree before using Bayes'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Of 1,000 adults, 360 have a degree and 320 of those are employed; 750 in total are employed. Find $P(\\text{employed} \\mid \\text{degree})$ and $P(\\text{degree} \\mid \\text{employed})$, and say whether employment and having a degree are independent.', scheme: 'A1 320/360 ≈ 0.889. A1 320/750 ≈ 0.427. M1 compare 0.889 with 0.75, or 0.36 × 0.75 = 0.27 with 0.32. A1 not independent.' },
      { id: 'q2', marks: 6, tex: 'The probability of a recession starting next year is 0.15. The yield curve inverts beforehand with probability 0.9 if a recession is coming and 0.2 otherwise. Find the probability of an inversion, and the probability of a recession given an inversion.', scheme: 'B1 tree or definitions. M1 total probability. A1 0.305. M1 Bayes. A1 0.135/0.305. A1 ≈ 0.443.' },
      { id: 'q3', marks: 8, tex: 'One per cent of payments are fraudulent. A filter flags 95% of fraudulent payments and 5% of honest ones. (a) Find the probability that a flagged payment is fraudulent. (b) Find the probability that an unflagged payment is fraudulent. (c) Explain why the answer to (a) is so low, and what this implies for how the bank should respond to a flag.', scheme: 'M1 P(flag) = 0.0095 + 0.0495. A1 0.059. A1 (a) ≈ 0.161. M1 P(fraud ∩ no flag) = 0.0005, P(no flag) = 0.941. A1 (b) ≈ 0.00053. B1 fraud is rare: honest payments are 99% of the total. B1 so even 5% of them outnumber the true frauds flagged. B1 confirm rather than block / use a second check.' },
      { id: 'q4', marks: 10, tex: 'A bank holds 10 loans, each with probability 0.05 of default. (a) Assuming defaults are independent, find the probability that none default and that all default. (b) Now suppose that with probability 0.1 there is a housing crash, in which case each loan defaults independently with probability 0.4, and otherwise each defaults independently with probability $p$. Find $p$ so that each loan still defaults with probability 0.05 overall. (c) Find the probability that all 10 default under this model and compare it with (a). (d) Explain what this shows about pricing risk.', scheme: 'M1 independence: multiply. A1 none: 0.95¹⁰ ≈ 0.599. A1 all: 0.05¹⁰ ≈ 9.8 × 10⁻¹⁴. M1 0.1(0.4) + 0.9p = 0.05. A1 p = 0.0111. M1 total probability: 0.1(0.4¹⁰) + 0.9p¹⁰. A1 ≈ 1.05 × 10⁻⁵. B1 about 10⁸ times larger than (a). B1 defaults are not independent: a common shock links them. B1 ignoring correlation badly underprices the risk of large joint losses (e.g. 2008 securities).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
