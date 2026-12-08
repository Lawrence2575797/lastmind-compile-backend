/* Lesson: Counting: permutations and combinations (Warwick EC124 Statistical Techniques B). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wst-counting',
    subject: 'warwick-stats',
    title: 'Counting: permutations and combinations',
    spec: ['EC124'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Why count' },
      { id: 'a-1', type: 'p', lines: ['With equally likely outcomes, $P(A) = \\dfrac{\\text{outcomes in } A}{\\text{outcomes in } S}$, and both are often far too many to list',
        'Counting rules also give the binomial distribution (next topic): the number of ways to get $k$ successes in $n$ trials'] },

      { id: 'b-h', type: 'h', text: 'The multiplication principle' },
      { id: 'b-1', type: 'p', lines: ['If a choice is made in stages, with $n_1$ options at stage 1, then $n_2$ at stage 2 whatever happened at stage 1, and so on, the number of outcomes is $n_1 \\times n_2 \\times \\dots$',
        '>a menu of 4 starters, 6 mains and 3 desserts: $4 \\times 6 \\times 3 = 72$ meals',
        '>a UK postcode-style code of 2 letters then 3 digits: $26^2 \\times 10^3 = 676{,}000$',
        'With replacement and order mattering, choosing $r$ from $n$: $n^r$'] },

      { id: 'c-h', type: 'h', text: 'Arranging: factorials and permutations' },
      { id: 'c-1', type: 'p', lines: ['Ordering $n$ different items: $n$ choices for first, $n - 1$ for second, …: $n! = n(n-1)\\cdots 1$, with $0! = 1$',
        '>8 interview candidates can be ranked in $8! = 40{,}320$ ways',
        'Ordering only $r$ of the $n$ (a <b>permutation</b>):'] },
      { id: 'c-eq', type: 'eq', tex: '{}^nP_r = n(n-1)\\cdots(n - r + 1) = \\dfrac{n!}{(n - r)!}' },
      { id: 'c-2', type: 'p', lines: ['Gold, silver and bronze among 10 firms bidding for 3 ranked contracts: $10 \\times 9 \\times 8 = 720$'] },

      { id: 'd-h', type: 'h', text: 'Choosing: combinations' },
      { id: 'd-1', type: 'p', lines: ['If order does not matter, each group of $r$ was counted $r!$ times among the permutations, so divide:'] },
      { id: 'd-eq', type: 'eq', tex: '\\binom{n}{r} = {}^nC_r = \\dfrac{n!}{r!\\,(n - r)!}' },
      { id: 'd-2', type: 'p', lines: ['3 shares for a portfolio from 10: $720/3! = 120$',
        'Symmetry: $\\binom{n}{r} = \\binom{n}{n - r}$ (choosing 3 to include is choosing 7 to leave out)',
        '<b>Pascal’s rule</b>: $\\binom{n}{r} = \\binom{n-1}{r-1} + \\binom{n-1}{r}$',
        '>split on one particular item: groups that include it, and groups that do not',
        'Binomial theorem: $(a + b)^n = \\sum_r \\binom{n}{r} a^r b^{n-r}$, because each term picks $a$ from $r$ of the $n$ brackets'] },

      { id: 'e-h', type: 'h', text: 'Identical items' },
      { id: 'e-1', type: 'p', lines: ['Arranging $n$ items where $n_1$ are alike, $n_2$ alike, …: $\\dfrac{n!}{n_1!\\,n_2!\\cdots}$',
        '>sequences of 5 years with 3 booms (B) and 2 slumps (S): $\\dfrac{5!}{3!\\,2!} = 10$, the same as $\\binom{5}{3}$: choose which years are booms'] },

      { id: 'f-h', type: 'h', text: 'Probabilities by counting' },
      { id: 'f-1', type: 'p', lines: ['UK Lotto, 6 numbers from 59: $\\binom{59}{6} = 45{,}057{,}474$ tickets, so a jackpot chance of about 1 in 45 million per ticket',
        '>exactly 3 matching numbers: choose 3 of your 6 winning ones and 3 of the 53 losing ones: $\\binom{6}{3}\\binom{53}{3} = 20 \\times 23{,}426 = 468{,}520$; probability $\\approx 0.0104$, about 1 in 96',
        '>with tickets at £2 and roughly half of sales paid out in prizes, the expected value of a ticket is about £1: a tax on hope',
        'Quality control: 4 of 20 items in a batch are faulty; an inspector tests 3 at random',
        '>$P(\\text{none faulty}) = \\dfrac{\\binom{16}{3}}{\\binom{20}{3}} = \\dfrac{560}{1140} \\approx 0.491$: a sample of 3 misses a 20% fault rate half the time'] },

      { id: 'g-h', type: 'h', text: 'The birthday problem' },
      { id: 'g-1', type: 'p', lines: ['How many people before two probably share a birthday? (365 equally likely days)',
        '$P(\\text{all different}) = \\dfrac{365 \\times 364 \\times \\dots \\times (365 - n + 1)}{365^n}$',
        '>$n = 23$: about 0.493, so a shared birthday is more likely than not',
        '>$n = 50$: about 0.03',
        'Intuition fails because there are $\\binom{23}{2} = 253$ pairs, each a chance of a match',
        'The same logic explains why “remarkable coincidences” in large data sets are expected: test enough pairs and some will match by chance (a theme again in hypothesis testing)'] },

      { id: 'h-h', type: 'h', text: 'Which formula?' },
      { id: 'h-1', type: 'p', lines: ['Ask two questions: does order matter? is repetition allowed?',
        '>order matters, repetition allowed: $n^r$',
        '>order matters, no repetition: ${}^nP_r$',
        '>order does not matter, no repetition: $\\binom{n}{r}$',
        'Then check the answer with a tiny case you can list by hand'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Multiplication principle for staged choices',
        '$n!$ arrangements; ${}^nP_r = n!/(n-r)!$ ordered selections',
        '$\\binom{n}{r} = n!/(r!(n-r)!)$ unordered selections',
        'Counting probability = favourable ÷ total when outcomes are equally likely'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['State whether order matters before choosing a formula',
        'For “at least one”, count the complement'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'From 10 shares, find (a) the number of ways to choose 3 for a portfolio and (b) the number of ways to rank the top 3 performers. Explain why the answers differ by a factor of 6.', scheme: 'A1 (a) 120. A1 (b) 720. B1 each set of 3 can be ordered in 3! = 6 ways. B1 order matters only in (b).' },
      { id: 'q2', marks: 6, tex: 'In a lottery, 6 numbers are drawn from 59. Find the probability that a ticket (a) matches all 6, (b) matches exactly 3.', scheme: 'M1 total C(59,6). A1 45,057,474. A1 (a) ≈ 2.2 × 10⁻⁸. M1 C(6,3)C(53,3). A1 468,520. A1 (b) ≈ 0.0104.' },
      { id: 'q3', marks: 8, tex: 'A batch of 20 items contains 4 faulty ones. An inspector tests 3 chosen at random without replacement. Find the probability that (a) none is faulty, (b) exactly one is faulty, (c) at least one is faulty. (d) Comment on whether testing 3 items is a good way to detect a batch with this many faults.', scheme: 'M1 C(16,3)/C(20,3). A1 (a) 560/1140 ≈ 0.491. M1 C(4,1)C(16,2)/C(20,3). A1 (b) 480/1140 ≈ 0.421. A1 (c) 1 − 0.491 = 0.509. B1 half of bad batches pass. B1 larger sample needed. B1 trade-off with cost of testing.' },
      { id: 'q4', marks: 10, tex: '(a) Show that the probability that $n$ people all have different birthdays (365 equally likely days) is $\\dfrac{365!}{(365 - n)!\\,365^n}$. (b) Evaluate it for $n = 5$. (c) Explain why it falls below one half by $n = 23$ although 23 is far fewer than 365, using the number of pairs. (d) A researcher tests 20 unrelated policy variables against GDP growth and finds one with a striking relationship. Relate this to (c).', scheme: 'B1 total outcomes 365ⁿ (multiplication principle). B1 favourable: 365 × 364 × … × (365 − n + 1). A1 equals 365!/(365 − n)!. M1 (b) 365×364×363×362×361/365⁵. A1 ≈ 0.973. B1 C(23,2) = 253 pairs. B1 each pair matches with probability 1/365, many chances. B1 (d) many comparisons make some striking match likely by chance. B1 multiple testing: the finding may be spurious. B1 needs testing on new data or correction for many tests.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
