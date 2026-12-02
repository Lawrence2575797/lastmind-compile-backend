/* Lesson: Speed, velocity and distance–time graphs (AQA GCSE Physics 8463, 4.5.6.1.1, 4.5.6.1.2, 4.5.6.1.3, 4.5.6.1.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'speed-velocity',
    subject: 'physics',
    title: 'Speed, velocity and distance–time graphs',
    spec: ['4.5.6.1.1', '4.5.6.1.2', '4.5.6.1.3', '4.5.6.1.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Scalar: size only; vector: size and direction',
        'Gradient of a line = change in y ÷ change in x',
        'Unit changes: 1 km = 1000 m, 1 hour = 3600 s'] },

      { id: 'b-h', type: 'h', text: 'Distance, displacement, speed, velocity' },
      { id: 'b-1', type: 'p', lines: ['<b>Distance</b>: how far an object moves, in any direction (scalar)',
        '<b>Displacement</b>: distance and direction in a straight line from start to finish (vector)',
        '<b>Speed</b>: how fast, no direction (scalar)',
        '<b>Velocity</b>: speed in a given direction (vector)',
        'Typical speeds: walking 1.5 m/s, running 3 m/s, cycling 6 m/s, car in town 13 m/s, sound in air 330 m/s',
        'Speed is seldom constant: it changes as age, fitness, terrain and distance change'] },
      { id: 'b-eq', type: 'eq', tex: 's = v t' },
      { id: 'b-2', type: 'p', lines: ['$s$ in m, $v$ in m/s, $t$ in s. Average speed = total distance ÷ total time'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A cyclist covers 900 m in 2.5 minutes',
        '>$t = 150$ s',
        '>$v = 900 \\div 150 =$ <b>6.0 m/s</b>'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: conversion', lines: ['90 km/h = $90\\,000 \\div 3600 =$ <b>25 m/s</b>'] },

      { id: 'c-h', type: 'h', text: 'Moving in a circle (Higher)' },
      { id: 'c-1', type: 'p', lines: ['An object in a circle at constant speed has a <b>changing velocity</b>, because its direction changes',
        '>so it is <b>accelerating</b>, even though its speed is constant'] },
      { id: 'c-fig', type: 'fig', geo: { w: 420, h: 228, view: [0, 10, 0, 5], items: [{ t: 'circle', c: [5, 2.5], r: 1.9, fill: 'white', color: 'muted' }, { t: 'dot', at: [5, 4.4], color: 'ink' }, { t: 'dot', at: [6.9, 2.5], color: 'ink' }, { t: 'seg', a: [5, 4.4], b: [6.6, 4.4], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [6.9, 2.5], b: [6.9, 0.9], color: 'green', arrow: true, w: 2.4 }, { t: 'text', at: [6.7, 4.7], text: 'velocity', color: 'green', pos: 'e', dx: -2 }, { t: 'text', at: [7.1, 1.2], text: 'velocity', color: 'green', pos: 'e' }, { t: 'seg', a: [6.9, 2.5], b: [5.6, 2.5], color: 'red', arrow: true, w: 1.8 }, { t: 'text', at: [5.3, 2.1], text: 'force to the centre', color: 'red', pos: 'c' }] }, alt: 'A circle with the velocity drawn as a tangent arrow at two points, showing the direction changing.' },

      { id: 'd-h', type: 'h', text: 'Distance–time graphs' },
      { id: 'd-1', type: 'p', lines: ['<b>Gradient = speed</b>',
        '><b>horizontal</b>: stationary',
        '><b>straight slope</b>: constant speed',
        '><b>curve getting steeper</b>: speeding up (accelerating)'] },
      { id: 'd-fig', type: 'fig', plot: { w: 480, h: 280, x: [0, 60], y: [0, 120], stepX: 10, stepY: 20, gridX: 5, gridY: 10, xLabel: 'time (s)', yLabel: 'distance (m)', polylines: [{ pts: [[0, 0], [20, 60], [40, 60], [55, 120]], color: 'green' }], labels: [{ at: [12, 26], text: 'steady speed', color: 'green', pos: 'e' }, { at: [30, 68], text: 'stopped', color: 'navy', pos: 'c' }, { at: [46, 80], text: 'faster', color: 'green', pos: 'e' }] }, alt: 'Distance against time: 0 to 60 metres over 20 seconds at constant speed, flat for 20 seconds, then 30 to 90 metres in the last 20 seconds at a steeper slope.' },
      { id: 'd-2', type: 'p', lines: ['Straight sections: speed = change in distance ÷ change in time',
        'Curved section: draw a <b>tangent</b> at the point and find its gradient (Higher): instantaneous speed'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Reading the graph above', lines: ['Steady speed from 0 to 20 s: $60 \\div 20 =$ <b>3 m/s</b>',
        'Last part, 40 s to 55 s: $(120 - 60) \\div 15 =$ <b>4 m/s</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Speed</b> = distance ÷ time; <b>velocity</b> has direction',
        'Distance–time gradient = speed'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Use total distance and total time for the average',
        'On a graph use a large gradient triangle, and read from the line, not from data points',
        '“Constant speed in a circle” still has a changing velocity'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'What is the difference between distance and displacement?', scheme: 'B1 distance is how far, with no direction (scalar). B1 displacement is distance in a straight line in a given direction (vector).' },
      { id: 'q2', marks: 2, tex: 'A sprinter runs 100 m in 12.5 s. Calculate the average speed.', scheme: 'M1 100 ÷ 12.5. A1 8.0 m/s.' },
      { id: 'q3', marks: 2, tex: 'Calculate the distance travelled in 4.0 minutes at 6.0 m/s.', scheme: 'M1 6.0 × 240. A1 1440 m.' },
      { id: 'q4', marks: 1, tex: 'What does a horizontal line on a distance–time graph show?', scheme: 'B1 the object is stationary.' },
      { id: 'q5', marks: 2, tex: 'Convert 72 km/h into m/s.', scheme: 'M1 72 000 ÷ 3600. A1 20 m/s.' },
      { id: 'q6', marks: 3, tex: 'On a distance–time graph, an object moves from 10 m at 5.0 s to 45 m at 12.0 s in a straight line. Calculate its speed.', scheme: 'M1 change in distance = 35 m. M1 ÷ 7.0 s. A1 5.0 m/s.' },
      { id: 'q7', marks: 2, tex: '(Higher) Explain why a car moving round a bend at a constant 15 m/s is accelerating.', scheme: 'B1 its direction of motion changes. B1 so its velocity changes.' },
      { id: 'q8', marks: 4, tex: 'A boy walks 600 m to school at 1.5 m/s, waits 2 minutes for a friend, then runs the remaining 600 m at 3.0 m/s. Calculate the total time and his average speed for the journey.', scheme: 'M1 600 ÷ 1.5 = 400 s. M1 600 ÷ 3.0 = 200 s. A1 400 + 120 + 200 = 720 s. A1 1200 ÷ 720 = 1.7 m/s.' },
      { id: 'q9', marks: 3, tex: 'A distance–time graph is curved and gets steeper with time. Describe the motion and explain how the speed at a point can be found.', scheme: 'B1 the speed is increasing (accelerating). B1 draw a tangent to the curve at the point. B1 gradient of the tangent = speed.' },
      { id: 'q10', marks: 3, tex: 'A cyclist travels 600 m in 50 s and then rests for 25 s. Calculate the average speed for the whole journey.', scheme: 'M1 total time 75 s. M1 600 ÷ 75. A1 8.0 m/s.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
