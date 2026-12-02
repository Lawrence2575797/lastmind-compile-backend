/* Lesson: Pressure and volume of a gas (AQA GCSE Physics 8463, 4.3.3.2, 4.3.3.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'pressure-volume',
    subject: 'physics',
    title: 'Pressure and volume of a gas',
    spec: ['4.3.3.2', '4.3.3.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Pressure = force ÷ area, in pascals (Pa); 1 kPa = 1000 Pa',
        'Gas pressure comes from particles hitting the walls',
        'Work done = force × distance: pushing on something transfers energy'] },

      { id: 'b-h', type: 'h', text: 'Squeezing a gas at constant temperature' },
      { id: 'b-1', type: 'p', lines: ['Same gas, same temperature, smaller volume',
        '>particles have the same speed, but a shorter distance to the walls',
        '>so they hit each part of the walls <b>more often</b>',
        '>→ pressure <b>increases</b>',
        'Bigger volume: fewer collisions, lower pressure'] },
      { id: 'b-fig', type: 'fig', geo: { w: 500, h: 213, view: [0, 11, 0, 4.2], items: [{ t: 'rect', x0: 0.5, y0: 0.7, x1: 5, y1: 3.3, fill: 'white', color: 'ink', w: 2.2 }, { t: 'rect', x0: 6.8, y0: 0.7, x1: 9, y1: 3.3, fill: 'white', color: 'ink', w: 2.2 }, { t: 'circle', c: [1.2, 1.2], r: 0.16, fill: 'greenSoft', color: 'green', w: 1.4 }, { t: 'circle', c: [2.2, 2.5], r: 0.16, fill: 'greenSoft', color: 'green', w: 1.4 }, { t: 'circle', c: [3.5, 1.6], r: 0.16, fill: 'greenSoft', color: 'green', w: 1.4 }, { t: 'circle', c: [4.4, 2.8], r: 0.16, fill: 'greenSoft', color: 'green', w: 1.4 }, { t: 'circle', c: [1.5, 2.9], r: 0.16, fill: 'greenSoft', color: 'green', w: 1.4 }, { t: 'circle', c: [3, 2.9], r: 0.16, fill: 'greenSoft', color: 'green', w: 1.4 }, { t: 'circle', c: [4.5, 1.2], r: 0.16, fill: 'greenSoft', color: 'green', w: 1.4 }, { t: 'circle', c: [2.6, 1.4], r: 0.16, fill: 'greenSoft', color: 'green', w: 1.4 }, { t: 'circle', c: [7.1, 1.1], r: 0.16, fill: 'redSoft', color: 'red', w: 1.4 }, { t: 'circle', c: [7.6, 1.8], r: 0.16, fill: 'redSoft', color: 'red', w: 1.4 }, { t: 'circle', c: [8.2, 1.2], r: 0.16, fill: 'redSoft', color: 'red', w: 1.4 }, { t: 'circle', c: [8.7, 2], r: 0.16, fill: 'redSoft', color: 'red', w: 1.4 }, { t: 'circle', c: [7.2, 2.6], r: 0.16, fill: 'redSoft', color: 'red', w: 1.4 }, { t: 'circle', c: [7.9, 2.9], r: 0.16, fill: 'redSoft', color: 'red', w: 1.4 }, { t: 'circle', c: [8.5, 2.8], r: 0.16, fill: 'redSoft', color: 'red', w: 1.4 }, { t: 'circle', c: [8.6, 1.2], r: 0.16, fill: 'redSoft', color: 'red', w: 1.4 }, { t: 'text', at: [2.7, 3.75], text: 'large volume: low pressure', color: 'green' }, { t: 'text', at: [7.9, 3.75], text: 'small volume: high pressure', color: 'red' }, { t: 'seg', a: [10.4, 2], b: [9.1, 2], color: 'ink', arrow: true, w: 2.4 }] }, alt: 'Two syringes of the same gas. In the large volume the particles are spread out; in the small volume they are closer and hit the walls more often, so the pressure is larger.' },
      { id: 'b-eq', type: 'eq', tex: 'p V = \\text{constant}' },
      { id: 'b-2', type: 'p', lines: ['For a <b>fixed mass</b> of gas at <b>constant temperature</b>: $p_1 V_1 = p_2 V_2$',
        '$p$ in pascals, $V$ in m³ (or cm³, if both the same)',
        'Halve the volume: the pressure <b>doubles</b>'] },
      { id: 'b-fig2', type: 'fig', plot: { w: 460, h: 280, x: [0, 10], y: [0, 16], stepX: 2, stepY: 4, gridX: 1, gridY: 2, xLabel: 'volume', yLabel: 'pressure', polylines: [{ pts: [[1.55, 15.484], [1.715, 13.994], [1.88, 12.766], [2.045, 11.736], [2.21, 10.86], [2.375, 10.105], [2.54, 9.449], [2.705, 8.872], [2.87, 8.362], [3.035, 7.908], [3.2, 7.5], [3.365, 7.132], [3.53, 6.799], [3.695, 6.495], [3.86, 6.218], [4.025, 5.963], [4.19, 5.728], [4.355, 5.511], [4.52, 5.31], [4.685, 5.123], [4.85, 4.948], [5.015, 4.786], [5.18, 4.633], [5.345, 4.49], [5.51, 4.356], [5.675, 4.229], [5.84, 4.11], [6.005, 3.997], [6.17, 3.89], [6.335, 3.788], [6.5, 3.692], [6.665, 3.601], [6.83, 3.514], [6.995, 3.431], [7.16, 3.352], [7.325, 3.276], [7.49, 3.204], [7.655, 3.135], [7.82, 3.069], [7.985, 3.006], [8.15, 2.945], [8.315, 2.886], [8.48, 2.83], [8.645, 2.776], [8.81, 2.724], [8.975, 2.674], [9.14, 2.626], [9.305, 2.579], [9.47, 2.534], [9.635, 2.491], [9.8, 2.449]], color: 'green' }], dots: [{ at: [2, 12], color: 'red', label: '2 × 12 = 24', pos: 'e' }, { at: [4, 6], color: 'red', label: '4 × 6 = 24', pos: 'e' }, { at: [6, 4], color: 'red', label: '6 × 4 = 24', pos: 'e' }] }, alt: 'Graph of pressure against volume at constant temperature: a curve that falls as volume increases. At 2 units of volume pressure is 12; at 4 units it is 6; at 6 units it is 4.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A gas at 100 kPa has volume 60 cm³. It is compressed to 20 cm³ at constant temperature.',
        '>$p_1 V_1 = 100 \\times 60 = 6000$',
        '>$p_2 = 6000 \\div 20 =$ <b>300 kPa</b>'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: volume', lines: ['A bubble is 0.40 cm³ at a pressure of 300 kPa deep in a lake. At the surface the pressure is 100 kPa.',
        '>$V_2 = 300 \\times 0.40 \\div 100 =$ <b>1.2 cm³</b>'] },

      { id: 'c-h', type: 'h', text: 'Work done on a gas (Higher)' },
      { id: 'c-1', type: 'p', lines: ['Pushing the gas into a smaller volume means a force moves its wall: <b>work is done on the gas</b>',
        '>this increases the <b>internal energy</b> of the gas',
        '>so its temperature can rise',
        'Example: pumping a bike tyre warms the pump',
        '>the moving piston hits the particles and speeds them up',
        '>average kinetic energy rises → temperature rises',
        'In slow compression with the energy escaping, temperature can stay constant and $pV$ = constant applies'] },

      { id: 'd-h', type: 'h', text: 'Investigating pV' },
      { id: 'd-pr', type: 'box', kind: 'practical', ordered: true, title: 'Method', lines: ['Trap a fixed mass of air in a syringe connected to a pressure gauge',
        'Read the volume and the pressure',
        'Push the plunger in slowly; wait a few seconds after each change so that the air returns to room temperature; read again',
        'Take at least six readings and repeat; plot pressure against volume, or check that $p \\times V$ is the same for each reading'] },
      { id: 'd-safe', type: 'box', kind: 'practical', title: 'Hazards and safety', lines: ['High pressure can make the syringe slip or the tube come off → wear eye protection, do not push too far, do not point at faces'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['For a fixed mass of gas at constant temperature: $pV$ = constant',
        '(Higher) Work done on a gas increases its internal energy, so its temperature can rise'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['State both conditions: <b>fixed mass</b> and <b>constant temperature</b>',
        'Explain with particles: “hit the walls more frequently”, not “harder”, because the temperature is constant'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A gas’s volume is halved at constant temperature. What happens to its pressure?', scheme: 'B1 it doubles.' },
      { id: 'q2', marks: 2, tex: 'Explain, in terms of particles, why decreasing the volume of a gas at constant temperature increases its pressure.', scheme: 'B1 particles are closer to the walls / travel less far between collisions. B1 so they collide with the walls more often, giving a larger force on each area.' },
      { id: 'q3', marks: 2, tex: 'A gas has a volume of 0.20 m³ at 150 kPa. Its volume becomes 0.60 m³ at the same temperature. Calculate the new pressure.', scheme: 'M1 150 × 0.20 ÷ 0.60. A1 50 kPa.' },
      { id: 'q4', marks: 3, tex: 'Air at 100 kPa in a 250 cm³ bottle is compressed until its pressure is 400 kPa, at constant temperature. Calculate its volume.', scheme: 'M1 p₁V₁ = 25 000. M1 25 000 ÷ 400. A1 62.5 cm³.' },
      { id: 'q5', marks: 2, tex: 'Why must the plunger be pushed in slowly in the pV practical?', scheme: 'B1 so that energy can transfer to the surroundings. B1 and the temperature of the gas stays constant.' },
      { id: 'q6', marks: 3, tex: '(Higher) Explain why a bicycle pump gets warm when used quickly.', scheme: 'B1 work is done on the air. B1 its internal energy increases. B1 so its temperature rises.' },
      { id: 'q7', marks: 2, tex: 'Results: 100 kPa, 30 cm³; 120 kPa, 25 cm³; 150 kPa, 20 cm³. Show that pV is constant.', scheme: 'M1 100 × 30 = 3000, 120 × 25 = 3000. A1 150 × 20 = 3000, so all are equal.' },
      { id: 'q8', marks: 4, tex: '(Higher) A diver’s air bubble of volume 2.0 cm³ rises from a depth where the pressure is 500 kPa to the surface at 100 kPa, at constant temperature. Calculate its volume at the surface, and explain in terms of particles why it grows.', scheme: 'M1 V = 500 × 2.0 ÷ 100. A1 10 cm³. B1 the pressure of the water outside falls, so the gas pushes out until its pressure equals the outside pressure. B1 the particles hit the walls less often as the volume increases, so the gas pressure falls.' },
      { id: 'q9', marks: 6, tex: 'Plan an investigation into how the pressure of a fixed mass of gas depends on its volume at constant temperature.', scheme: 'Levels marking. Indicative content: syringe of air connected to a pressure gauge; read volume and pressure; change the volume with the plunger, at least six values; wait after each change so the gas returns to room temperature; repeat and take means; fixed mass of gas: no leaks; plot pressure against volume, or pressure against 1 ÷ volume (straight line through origin); pV constant; control: temperature, mass; safety: eye protection, do not over-pressurise. Level 3 (5–6): a workable method with measurements, controls and analysis. Level 2 (3–4): a method giving some readings with some controls. Level 1 (1–2): simple relevant steps.' },
      { id: 'q10', marks: 3, tex: 'A gas at 100 kPa has a volume of 60 cm³. It is compressed to 24 cm³ at constant temperature. Calculate the new pressure.', scheme: 'M1 100 × 60 = p × 24. M1 p = 6000 ÷ 24. A1 250 kPa.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
