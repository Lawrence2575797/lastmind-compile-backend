/* Lesson: Falling objects and terminal velocity (AQA GCSE Physics 8463, 4.5.6.1.5). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'terminal-velocity',
    subject: 'physics',
    title: 'Falling objects and terminal velocity',
    spec: ['4.5.6.1.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Resultant force = zero → constant velocity',
        'Resultant force down → accelerates down',
        'Weight = $m g$, constant for an object',
        'Air resistance: friction between an object and the air, opposite to its motion'] },

      { id: 'b-h', type: 'h', text: 'Free fall' },
      { id: 'b-1', type: 'p', lines: ['Without air resistance all objects accelerate at about 9.8 m/s², whatever their mass',
        '>a hammer and a feather on the Moon land together'] },

      { id: 'c-h', type: 'h', text: 'Falling through air' },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'A skydiver falls', lines: ['At first: only weight acts, so a large resultant force down and a large acceleration (9.8 m/s²)',
        'As speed increases, air resistance <b>increases</b>',
        'So the resultant force = weight − air resistance gets <b>smaller</b>, and the acceleration gets <b>smaller</b>',
        'In the end, air resistance = weight: resultant force is <b>zero</b>, so no acceleration',
        'The object falls at a constant velocity: <b>terminal velocity</b>'] },
      { id: 'c-fig', type: 'fig', geo: { w: 520, h: 254, view: [0, 12, 0, 5.4], items: [{ t: 'rect', x0: 1.55, y0: 2.4, x1: 2.45, y1: 3.1, fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [2, 2.4], b: [2, 0.9], color: 'ink', arrow: true, w: 2.4 }, { t: 'text', at: [2, 3.6], text: '', color: 'ink' }, { t: 'text', at: [2, 0.35], text: 'just jumped', color: 'ink' }, { t: 'rect', x0: 5.55, y0: 2.4, x1: 6.45, y1: 3.1, fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [6, 2.4], b: [6, 0.9], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [6, 3.1], b: [6, 3.85], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [6, 0.35], text: 'faster', color: 'ink' }, { t: 'rect', x0: 9.55, y0: 2.4, x1: 10.45, y1: 3.1, fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [10, 2.4], b: [10, 0.9], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [10, 3.1], b: [10, 4.6], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [10, 0.35], text: 'terminal velocity', color: 'ink' }, { t: 'text', at: [6.2, 1.6], text: 'weight', color: 'ink', pos: 'e' }, { t: 'text', at: [6.2, 3.9], text: 'air resistance', color: 'red', pos: 'e' }] }, alt: 'Three skydivers drawn as blocks. First: only a large weight arrow. Second: weight and a smaller air resistance arrow. Third: equal weight and air resistance arrows.' },
      { id: 'c-1', type: 'p', lines: ['Parachute opens: air resistance jumps up above weight',
        '>resultant force <b>upwards</b>, so it <b>decelerates</b>',
        '>air resistance falls as it slows, until it equals weight again: a new, <b>lower</b> terminal velocity'] },

      { id: 'd-h', type: 'h', text: 'Velocity–time graph of a skydiver' },
      { id: 'd-fig', type: 'fig', plot: { w: 500, h: 290, x: [0, 50], y: [0, 70], stepX: 10, stepY: 10, gridX: 5, gridY: 5, xLabel: 'time (s)', yLabel: 'velocity (m/s)', polylines: [{ pts: [[0, 0], [0.625, 4.698], [1.25, 8.994], [1.875, 12.924], [2.5, 16.518], [3.125, 19.805], [3.75, 22.811], [4.375, 25.561], [5, 28.075], [5.625, 30.375], [6.25, 32.478], [6.875, 34.402], [7.5, 36.161], [8.125, 37.771], [8.75, 39.242], [9.375, 40.588], [10, 41.819], [10.625, 42.945], [11.25, 43.975], [11.875, 44.916], [12.5, 45.778], [13.125, 46.565], [13.75, 47.286], [14.375, 47.945], [15, 48.547], [15.625, 49.099], [16.25, 49.603], [16.875, 50.064], [17.5, 50.485], [18.125, 50.871], [18.75, 51.224], [19.375, 51.546], [20, 51.841], [20.625, 52.111], [21.25, 52.358], [21.875, 52.583], [22.5, 52.79], [23.125, 52.979], [23.75, 53.151], [24.375, 53.309], [25, 53.454], [27, 25], [29, 10], [32, 6], [45, 5], [48, 5]], color: 'green' }], labels: [{ at: [20, 60], text: 'terminal velocity 1', color: 'navy', pos: 'c' }, { at: [38, 12], text: 'terminal velocity 2', color: 'navy', pos: 'c' }, { at: [27, 40], text: 'parachute opens', color: 'red', pos: 'e' }] }, alt: 'Velocity against time for a skydiver: rises steeply then levels off at the first terminal velocity, then falls sharply when the parachute opens to a lower terminal velocity, then stays flat until landing.' },
      { id: 'd-1', type: 'p', lines: ['Gradient: steep at first (large acceleration), getting less; zero at terminal velocity'] },

      { id: 'e-h', type: 'h', text: 'What changes terminal velocity' },
      { id: 'e-1', type: 'p', lines: ['<b>Larger area</b>: more air resistance at each speed, so lower terminal velocity (parachute)',
        '<b>Larger mass</b>: greater weight, needs greater air resistance to balance, so a higher terminal velocity',
        '<b>Streamlined</b>: less air resistance, higher terminal velocity',
        'In a liquid: drag is larger, so terminal velocity is reached sooner'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: estimating', lines: ['A 70 kg skydiver at terminal velocity: air resistance = weight = $70 \\times 9.8 =$ <b>686 N</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Terminal velocity</b>: constant maximum velocity, when the resistive force equals the weight'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Answer in stages: forces, resultant, acceleration, speed',
        'The acceleration is <b>decreasing</b> while speed is still increasing',
        'At terminal velocity the resultant force is zero, but the object is still moving'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is meant by terminal velocity?', scheme: 'B1 the constant velocity reached when air resistance equals weight (resultant force zero).' },
      { id: 'q2', marks: 2, tex: 'Explain why a falling object does not keep accelerating at 9.8 m/s² through the air.', scheme: 'B1 air resistance acts upwards. B1 it increases with speed, so the resultant force decreases.' },
      { id: 'q3', marks: 4, tex: 'A skydiver jumps from a plane. Describe and explain how the forces and speed change until terminal velocity is reached.', scheme: 'B1 at first weight only, so accelerates at about 9.8 m/s². B1 as speed increases, air resistance increases. B1 resultant force / acceleration decreases. B1 when air resistance = weight, resultant is zero and velocity is constant.' },
      { id: 'q4', marks: 3, tex: 'Explain why a skydiver slows down when the parachute opens.', scheme: 'B1 the area is larger so air resistance increases and is greater than weight. B1 the resultant force is upwards. B1 so the skydiver decelerates.' },
      { id: 'q5', marks: 2, tex: 'A 90 kg skydiver falls at terminal velocity. Calculate the air resistance. (g = 9.8 N/kg)', scheme: 'M1 90 × 9.8. A1 882 N.' },
      { id: 'q6', marks: 2, tex: 'Two objects of the same size and shape have different masses. Which has the larger terminal velocity? Explain.', scheme: 'B1 the heavier one. B1 a larger air resistance is needed to balance its weight, so it must fall faster.' },
      { id: 'q7', marks: 3, tex: 'Explain the shape of the velocity–time graph of a skydiver before the parachute opens.', scheme: 'B1 gradient large at first, as acceleration is large. B1 gradient gets smaller because the acceleration decreases. B1 graph becomes horizontal, at terminal velocity.' },
      { id: 'q8', marks: 6, tex: 'Describe and explain the motion of a skydiver from leaving the plane until landing, after the parachute has opened. Include the forces.', scheme: 'Levels marking. Indicative content: weight only, acceleration about 9.8 m/s²; speed increases, air resistance increases, resultant force decreases, acceleration decreases; terminal velocity 1 when air resistance equals weight, resultant zero; parachute opens, larger area, air resistance greater than weight, resultant upward, decelerates; air resistance falls as speed falls; new lower terminal velocity when forces balance again; lands at that velocity. Level 3 (5–6): both stages described with forces, resultant and acceleration in order. Level 2 (3–4): one stage explained, or both described without all the reasons. Level 1 (1–2): simple statements.' },
      { id: 'q9', marks: 4, tex: 'Explain why a falling skydiver reaches a terminal velocity.', scheme: 'B1 at first weight is greater than air resistance, so there is a resultant force down and the skydiver accelerates. B1 as speed increases, air resistance increases. B1 so the resultant force and the acceleration decrease. B1 when air resistance equals weight the resultant is zero and the speed is constant.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
