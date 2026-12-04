/* Lesson: Proof by contradiction (Edexcel A level 9MA0, P1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-proof-contradiction',
    subject: 'maths-a',
    title: 'Proof by contradiction',
    spec: ['P1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The idea' },
      { id: 'a-1', type: 'p', lines: ['A statement is either true or false: there is no third option',
        '>so if assuming it is <b>false</b> leads to something impossible, it must be <b>true</b>',
        'Method',
        '>assume the <b>negation</b> (the opposite) of the statement',
        '>reason correctly from that assumption',
        '>reach a <b>contradiction</b>: something that cannot be true, or that clashes with the assumption',
        '>conclude the assumption was wrong, so the statement is true'] },
      { id: 'a-2', type: 'p', lines: ['Writing the negation correctly matters',
        '>“there is no greatest even number” → assume there <b>is</b> a greatest even number',
        '>“$\\sqrt{2}$ is irrational” → assume $\\sqrt{2}$ is <b>rational</b>',
        '>“if $n^2$ is even then $n$ is even” → assume $n^2$ is even <b>and</b> $n$ is odd'] },

      { id: 'b-h', type: 'h', text: 'A first example' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'There is no greatest even number', lines: ['Assume there is a greatest even number, $N$',
        '>then $N + 2$ is also even, and $N + 2 > N$',
        '>this contradicts $N$ being the greatest',
        'So there is no greatest even number'] },

      { id: 'c-h', type: 'h', text: 'A result used inside other proofs' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'If n² is even, then n is even', lines: ['Assume $n^2$ is even and $n$ is odd, so $n = 2k + 1$ for an integer $k$',
        '>$n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, which is odd',
        '>this contradicts $n^2$ being even',
        'So if $n^2$ is even, $n$ is even'] },

      { id: 'd-h', type: 'h', text: '√2 is irrational' },
      { id: 'd-1', type: 'p', lines: ['A <b>rational</b> number can be written $\\dfrac{a}{b}$ with $a, b$ integers, $b \\neq 0$',
        '>and any fraction can be cancelled to its <b>simplest form</b>: $a$ and $b$ with no common factor other than $1$'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'The proof (learn its structure)', lines: ['Assume $\\sqrt{2}$ is rational: $\\sqrt{2} = \\dfrac{a}{b}$ with $a, b$ integers having no common factor',
        '>square: $2 = \\dfrac{a^2}{b^2}$, so $a^2 = 2b^2$',
        '>so $a^2$ is even, so $a$ is even (result above): $a = 2c$',
        '>then $4c^2 = 2b^2$, so $b^2 = 2c^2$: $b^2$ is even, so $b$ is even',
        '>$a$ and $b$ are both even: they share the factor $2$',
        '>this contradicts $\\dfrac{a}{b}$ being in its simplest form',
        'So $\\sqrt{2}$ is irrational'] },

      { id: 'e-h', type: 'h', text: 'There are infinitely many primes' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'The proof', lines: ['Assume there are finitely many primes: $p_1, p_2, \\dots, p_n$, every prime there is',
        '>let $N = p_1 p_2 \\cdots p_n + 1$',
        '>dividing $N$ by any $p_i$ leaves remainder $1$, so no prime on the list divides $N$',
        '>but every integer greater than $1$ is prime or has a prime factor',
        '>so either $N$ is a prime not on the list, or it has a prime factor not on the list',
        '>this contradicts the list containing every prime',
        'So there are infinitely many primes'] },
      { id: 'e-2', type: 'p', lines: ['$N$ itself need not be prime: $2 \\times 3 \\times 5 \\times 7 \\times 11 \\times 13 + 1 = 30\\,031 = 59 \\times 509$',
        '>the proof only needs <b>a</b> prime outside the list'] },

      { id: 'k-box', type: 'box', kind: 'key', title: 'Marks come from', ordered: true, lines: ['Stating the assumption (the negation) clearly',
        'Correct algebra from it',
        'Saying exactly what is contradicted',
        'A conclusion: “so the statement is true”'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Prove by contradiction that if $n^2$ is odd, then $n$ is odd.', scheme: 'B1 assume n² is odd and n is even. M1 n = 2k, n² = 4k² = 2(2k²). A1 so n² is even. A1 contradiction with n² odd, so n is odd.' },
      { id: 'q2', marks: 5, tex: 'Prove by contradiction that $\\sqrt{3}$ is irrational. You may assume that if $n^2$ is a multiple of $3$ then $n$ is a multiple of $3$.', scheme: 'B1 assume √3 = a/b with a, b integers with no common factor. M1 a² = 3b², so a² is a multiple of 3, so a is: a = 3c. M1 9c² = 3b², b² = 3c², so b is a multiple of 3. A1 a and b share the factor 3. A1 contradiction with simplest form, so √3 is irrational.' },
      { id: 'q3', marks: 4, tex: 'Prove by contradiction that there are no positive integers $x$ and $y$ such that $x^2 - y^2 = 1$.', scheme: 'B1 assume positive integers x, y exist with x² − y² = 1. M1 (x − y)(x + y) = 1. M1 integer factors of 1 with x + y positive: x − y = 1 and x + y = 1. A1 gives y = 0, not positive: contradiction, so no such integers.' },
      { id: 'q4', marks: 3, tex: 'Prove by contradiction that there is no smallest positive rational number.', scheme: 'B1 assume there is a smallest positive rational number q. M1 q/2 is rational (q = a/b gives a/(2b)) and positive. A1 q/2 < q, contradicting q being the smallest; so no smallest positive rational.' },
      { id: 'q5', marks: 4, tex: 'Given that $a$ is rational and $b$ is irrational, prove by contradiction that $a + b$ is irrational.', scheme: 'B1 assume a + b is rational, = p/q. M1 a = m/n, so b = p/q − m/n. A1 = (pn − mq)/(qn), a ratio of integers, so b is rational. A1 contradicts b irrational, so a + b is irrational.' },
      { id: 'q6', marks: 2, tex: 'In the proof that there are infinitely many primes, explain why $N = p_1 p_2 \\cdots p_n + 1$ need not itself be prime, and why the proof still works.', scheme: 'B1 N may be composite (e.g. 2×3×5×7×11×13 + 1 = 59 × 509). B1 its prime factors cannot be any of p1…pn (each leaves remainder 1), so there is still a prime not on the list.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
