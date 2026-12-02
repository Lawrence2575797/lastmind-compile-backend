/* Lesson: Changes in momentum (AQA GCSE Physics 8463, 4.5.7.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'changes-in-momentum',
    subject: 'physics',
    title: 'Changes in momentum',
    spec: ['4.5.7.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Momentum = mass × velocity, a vector (kg m/s)',
        'Newton’s second law: $F = m a$ and $a = (v - u) \\div t$',
        'Safety: seat belts, air bags'] },

      { id: 'b-h', type: 'h', text: 'Force and change in momentum (Higher)' },
      { id: 'b-1', type: 'p', lines: ['Put $a = (v - u) \\div t$ into $F = m a$'] },
      { id: 'b-eq', type: 'eq', tex: 'F = \\frac{m \\Delta v}{\\Delta t}' },
      { id: 'b-2', type: 'p', lines: ['$F$ in newtons, $m\\Delta v$ = change in momentum in kg m/s, $\\Delta t$ = time taken in seconds',
        '><b>Force = rate of change of momentum</b>',
        'Same change in momentum over a <b>longer time</b> → <b>smaller force</b>'] },
      { id: 'b-fig', type: 'fig', plot: { w: 460, h: 260, x: [0, 10], y: [0, 12], stepX: 20, stepY: 20, gridX: 1, gridY: 2, noTicks: true, xLabel: 'time', yLabel: 'force', rects: [{ x0: 1, x1: 2, y0: 0, y1: 10, label: 'short: big force', fill: 'redSoft', color: 'red' }, { x0: 4, x1: 9, y0: 0, y1: 2, label: 'long: small force', fill: 'greenSoft', color: 'green' }] }, alt: 'Two rectangles with the same area on a force against time graph: a tall narrow one for a short stop and a short wide one for a long stop. The area is the change in momentum.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A 0.40 kg ball moving at 20 m/s is stopped in 0.10 s',
        '>change in momentum = $0.40 \\times 20 = 8.0$ kg m/s',
        '>$F = 8.0 \\div 0.10 =$ <b>80 N</b>'] },
      { id: 'b-3', type: 'p', lines: ['Rebounding: change of velocity is larger, because the direction changes'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: rebound', lines: ['A 0.060 kg tennis ball at 25 m/s to the left leaves the racket at 35 m/s to the right',
        '>change in velocity = 35 − (−25) = 60 m/s; change in momentum = $0.060 \\times 60 = 3.6$ kg m/s',
        '>contact time 0.0050 s: $F =$ <b>720 N</b>'] },

      { id: 'c-h', type: 'h', text: 'Safety features (Higher)' },
      { id: 'c-1', type: 'p', lines: ['All increase the <b>time</b> taken for the momentum to change to zero, so the force is smaller',
        '><b>crumple zones</b>: front of car folds up, stopping takes longer',
        '><b>seat belts</b>: stretch slightly, so the stop takes longer',
        '><b>air bags</b>: cushion and take longer',
        '><b>cycle helmets</b>: foam crushes',
        '><b>crash mats</b>, playground surfaces and gym mats: squash'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Comparing', lines: ['A 60 kg person stops from 12 m/s: change in momentum = 720 kg m/s',
        '>in 0.10 s: 7200 N; in 0.50 s: <b>1440 N</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['$F = m\\Delta v \\div \\Delta t$: force = rate of change of momentum',
        'Longer time → smaller force'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Use “change in momentum stays the same, time increases, so force decreases”',
        'Include units of time',
        'A rebound has more momentum change than a stop'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: '(Higher) Write the equation linking force, change in momentum and time, and state the units.', scheme: 'B1 F = change in momentum ÷ time. B1 newtons; kg m/s; seconds.' },
      { id: 'q2', marks: 2, tex: '(Higher) A force of 50 N acts on an object for 0.20 s. Calculate the change in momentum.', scheme: 'M1 50 × 0.20. A1 10 kg m/s.' },
      { id: 'q3', marks: 3, tex: '(Higher) A 0.50 kg ball moving at 18 m/s is stopped in 0.060 s. Calculate the force.', scheme: 'M1 0.50 × 18 = 9.0. M1 9.0 ÷ 0.060. A1 150 N.' },
      { id: 'q4', marks: 3, tex: '(Higher) Explain how an air bag reduces injury, using momentum.', scheme: 'B1 the person’s momentum change is the same. B1 the air bag increases the time for which the force acts. B1 so the force is smaller (force = rate of change of momentum).' },
      { id: 'q5', marks: 3, tex: '(Higher) A 1000 kg car travelling at 14 m/s hits a wall and stops in 0.35 s. Calculate the average force.', scheme: 'M1 1000 × 14 = 14 000. M1 14 000 ÷ 0.35. A1 40 000 N.' },
      { id: 'q6', marks: 4, tex: '(Higher) A 0.045 kg golf ball at rest is hit and moves off at 60 m/s. The club is in contact for 0.50 ms. Calculate the change in momentum and the average force.', scheme: 'M1 0.045 × 60 = 2.7 kg m/s. B1 2.7 kg m/s. M1 0.50 ms = 0.00050 s. A1 5400 N.' },
      { id: 'q7', marks: 2, tex: '(Higher) Explain why gymnasts land on a thick mat.', scheme: 'B1 the mat increases the time taken to stop. B1 so the force on the gymnast is smaller.' },
      { id: 'q8', marks: 2, tex: '(Higher) A cricketer pulls their hands back while catching a fast ball. Explain why.', scheme: 'B1 it increases the time for the ball to stop. B1 so the force on the hands is smaller for the same change in momentum.' },
      { id: 'q9', marks: 6, tex: '(Higher) Describe and explain how the features of a car protect passengers in a collision.', scheme: 'Levels marking. Indicative content: seat belts stop passengers continuing forward (first law), stretch so longer time; crumple zones deform, longer time; air bags inflate and cushion, longer time and spread force over a larger area; change in momentum is the same, force = change in momentum ÷ time, so force smaller; energy transferred in work done on deforming parts; head restraints, side impact bars; link to injuries to the head and chest. Level 3 (5–6): several features linked to momentum change, time and force with correct reasoning. Level 2 (3–4): some features linked to time or force. Level 1 (1–2): simple statements.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
