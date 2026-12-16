/* Lesson: Counting: the product rule (Edexcel GCSE Higher, N5). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'counting',
    subject: 'maths',
    title: 'Counting: the product rule',
    spec: ['N5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Listing systematically' },
      { id: 'a-1', type: 'p', lines: ['A café sells $3$ mains (fish, pasta, curry) and $2$ desserts (cake, fruit)',
        '>how many different two-course meals are there?',
        '>>list them in order, so none are missed or repeated'] },
      { id: 'a-fig', type: 'fig', geo: { w: 440, h: 270, view: [0, 10, 0, 7], items: [{ t: 'dot', at: [0.6, 3.5], color: 'muted' }, { t: 'seg', a: [0.6, 3.5], b: [3.6, 6], color: 'green' }, { t: 'seg', a: [0.6, 3.5], b: [3.6, 3.5], color: 'green' }, { t: 'seg', a: [0.6, 3.5], b: [3.6, 1], color: 'green' }, { t: 'text', at: [4.3, 6], text: 'fish', color: 'green' }, { t: 'text', at: [4.3, 3.5], text: 'pasta', color: 'green' }, { t: 'text', at: [4.3, 1], text: 'curry', color: 'green' }, { t: 'seg', a: [5.1, 6], b: [7.6, 6.6], color: 'navy' }, { t: 'seg', a: [5.1, 6], b: [7.6, 5.4], color: 'navy' }, { t: 'seg', a: [5.3, 3.5], b: [7.6, 4.1], color: 'navy' }, { t: 'seg', a: [5.3, 3.5], b: [7.6, 2.9], color: 'navy' }, { t: 'seg', a: [5.1, 1], b: [7.6, 1.6], color: 'navy' }, { t: 'seg', a: [5.1, 1], b: [7.6, 0.4], color: 'navy' }, { t: 'text', at: [8.5, 6.6], text: 'cake', color: 'navy', small: true }, { t: 'text', at: [8.5, 5.4], text: 'fruit', color: 'navy', small: true }, { t: 'text', at: [8.5, 4.1], text: 'cake', color: 'navy', small: true }, { t: 'text', at: [8.5, 2.9], text: 'fruit', color: 'navy', small: true }, { t: 'text', at: [8.5, 1.6], text: 'cake', color: 'navy', small: true }, { t: 'text', at: [8.5, 0.4], text: 'fruit', color: 'navy', small: true }] }, callouts: [{ at: [4.95, 3.5], lines: ['$3$ choices of main'] }, { at: [9.05, 2.9], lines: ['each main branches into $2$ desserts', '>$3$ groups of $2$: $3 \\times 2 = 6$ meals'] }], alt: 'A tree: 3 branches for fish, pasta and curry, each splitting into 2 branches for cake and fruit, giving 6 ends.' },

      { id: 'b-h', type: 'h', text: 'The product rule' },
      { id: 'b-1', type: 'p', lines: ['If there are $3$ ways to make one choice and, for each of them, $2$ ways to make the next',
        '>there are $3 \\times 2$ ways to make both',
        '>>the second number of choices must be the same whichever first choice was made',
        'This is the <b>product rule for counting</b>, and it works for any number of choices',
        '>$4$ starters, $5$ mains and $3$ desserts: $4 \\times 5 \\times 3 = 60$ three-course meals'] },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'Codes', lines: ['A code is $2$ letters followed by $3$ digits. How many codes are possible?',
        '>$$26 \\times 26 \\times 10 \\times 10 \\times 10 = 676\\,000$$',
        'If the digits must all be different:',
        '>$$26 \\times 26 \\times 10 \\times 9 \\times 8 = 486\\,720$$',
        '>>each digit used leaves one fewer for the next place'] },

      { id: 'c-h', type: 'h', text: 'Arrangements' },
      { id: 'c-1', type: 'p', lines: ['How many ways can $5$ people sit in a row of $5$ chairs?',
        '>$5$ choices for the first chair, then $4$, then $3$, then $2$, then $1$',
        '>>$$5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$$'] },
      { id: 'c-2', type: 'p', lines: ['Choosing a <b>pair</b> where order does not matter',
        '>from $6$ people, pick a captain and a vice-captain: $6 \\times 5 = 30$ (order matters)',
        '>pick $2$ people to share a room: each pair has been counted twice',
        '>>$30 \\div 2 = 15$ pairs'] },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'With a condition', lines: ['How many $3$-digit numbers have all digits odd?',
        '>each digit has $5$ choices: $1, 3, 5, 7, 9$',
        '>>$5 \\times 5 \\times 5 = 125$',
        'How many $3$-digit numbers are there in total?',
        '>first digit $1$–$9$ ($9$ choices; it cannot be $0$), others $10$ each',
        '>>$9 \\times 10 \\times 10 = 900$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Count the choices for each position in turn',
        'Multiply them together',
        'Take away used options if items cannot repeat',
        'If order does not matter in a pair, halve the count'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'A menu has $4$ starters, $6$ mains and $3$ desserts. How many three-course meals are possible?', scheme: 'Answer 72. M1 for 4 × 6 × 3. A1 for 72.' },
      { id: 'q2', marks: 2, tex: 'A password is $4$ digits, each from $0$ to $9$. How many passwords are possible if no digit can be repeated?', scheme: 'Answer 5040. M1 for 10 × 9 × 8 × 7. A1 for 5040.' },
      { id: 'q3', marks: 2, tex: 'How many $4$-digit even numbers can be made using the digits $1$ to $9$, if digits can be repeated?', scheme: 'Answer 2916. M1 for 9 × 9 × 9 × 4 (last digit 2, 4, 6 or 8). A1 for 2916.' },
      { id: 'q4', marks: 2, tex: 'There are $10$ players in a club. Two are chosen to play a doubles match together. How many different pairs are possible?', scheme: 'Answer 45. M1 for 10 × 9 = 90 or listing systematically. A1 for 45 (90 ÷ 2).' },
      { id: 'q5', marks: 3, tex: 'Ella has $5$ different books. In how many ways can she arrange them on a shelf? In how many of these is her favourite book at the left-hand end?', scheme: 'Answers 120 and 24. M1 for 5 × 4 × 3 × 2 × 1. A1 for 120. B1 for 24 (4 × 3 × 2 × 1).' },
      { id: 'q6', marks: 3, tex: 'A number plate uses $2$ letters followed by $2$ digits. Letters can repeat, but the two digits must be different. How many number plates are possible?', scheme: 'Answer 60 840. M1 for 26 × 26 = 676. M1 for 10 × 9 = 90. A1 for 60 840.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
