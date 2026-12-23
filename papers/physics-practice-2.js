// LastMind's own practice paper: GCSE Physics Paper 2 (AQA 8463 style), Higher Tier, 100 marks.
// Paper 2 covers topics 5 to 8: forces, waves, magnetism and electromagnetism, space physics.
// One source for both sides: run `node papers/physics-practice-2.js` to write the question pages (frontend) and the mark scheme (backend only).
const { seen, stem, part, lines, labelled, calc, ticks, fig, table, qend, turn, page, L, T, build } = require('./aqa-kit')('physics-practice-2');

// check the arithmetic the scheme relies on
const near = (a, b, why) => { if (Math.abs(a - b) > 1e-9 * Math.max(1, Math.abs(b))) throw new Error(why + ': ' + a + ' not ' + b); };
near(9 / 6, 1.5, 'acceleration'); near(0.5 * 6 * 9, 27, 'distance'); near(1200 * 1.5, 1800, 'resultant force');
near(20 * 0.6, 12, 'thinking distance'); near(0.5 * 1200 * 20 * 20 / 40, 6000, 'braking force'); near(20 * 20 / (2 * 40), 5, 'deceleration');
near(4.0 / 0.16, 25, 'spring constant'); near(0.5 * 25 * 0.16 * 0.16, 0.32, 'elastic energy');
near(2.0 * 3.0 / (2.0 + 1.0), 2, 'momentum');
near(400 * 1.5 / 2.0, 300, 'moments'); near(3.0 * 1000 * 9.8, 29400, 'liquid pressure');
near(5 * 0.4, 2, 'wave speed'); near(1 / 5, 0.2, 'period'); near(6 / 2, 3, 'magnification');
near(0.2 * 3.0 * 0.05, 0.03, 'F = BIl'); near(230 * 50 / 1000, 11.5, 'transformer');

const B = 'style="font-weight:700"', S = 'style="font-size:13px"';
const AH = '<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#111"/></marker></defs>';
const arrow = (d, w = 1.5) => L(d, w, 'marker-end="url(#ah)"');

// Figure 1: a grid for the velocity-time graph. x 0 to 12 s, y 0 to 14 m/s
function grid1() {
  let o = '';
  for (let i = 0; i <= 24; i++) { const x = 74 + i * 20; o += `<path d="M${x} 20V370" stroke="${i % 2 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 2 ? 0.7 : 1}"/>`; }
  for (let i = 0; i <= 28; i++) { const y = 20 + i * 12.5; o += `<path d="M74 ${y}H554" stroke="${i % 2 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 2 ? 0.7 : 1}"/>`; }
  o += L('M74 20V370', 1.8) + L('M74 370H554', 1.8);
  for (let v = 0; v <= 14; v += 2) o += T(66, 370 - v * 25 + 5, v, 'end');
  for (let t = 0; t <= 12; t += 2) o += T(74 + t * 40, 390, t, 'middle');
  o += T(314, 416, 'Time in seconds', 'middle') + '<text transform="translate(24 195) rotate(-90)" text-anchor="middle">Velocity in m/s</text>';
  return `<svg class="pp-plot" data-part="1.2" data-px="74,554,0,12,0.1" data-py="370,20,0,14,0.1" width="580" height="424" viewBox="0 0 580 424">${o}<g class="pp-pts"></g></svg>`;
}

// Figure 2: a spring hanging from a clamp stand, with masses, a ruler and a pointer
const fig2 = `<svg width="460" height="340" viewBox="0 0 460 340">
<rect x="60" y="310" width="300" height="16" fill="#ddd" stroke="#111"/>${L('M90 310V20H250', 3)}<rect x="240" y="14" width="22" height="16" fill="#777" stroke="#111"/>
${L('M250 30' + [...Array(12)].map((_, i) => `L${i % 2 ? 238 : 262} ${40 + i * 10}`).join('') + 'L250 160', 1.6)}
${L('M250 160V172', 1.6)}<rect x="232" y="172" width="36" height="20" fill="#999" stroke="#111"/><rect x="232" y="192" width="36" height="20" fill="#999" stroke="#111"/>
${L('M232 180H300', 1.4)}${T(250, 236, 'Masses', 'middle', S)}
<rect x="300" y="30" width="26" height="270" fill="#fff" stroke="#111"/>${[...Array(27)].map((_, i) => L(`M300 ${40 + i * 10}H${i % 5 ? 307 : 314}`, 0.8)).join('')}
${T(340, 110, 'Ruler', 'start', S)}${T(340, 186, 'Pointer', 'start', S)}${T(186, 96, 'Spring', 'end', S)}${T(100, 300, 'Clamp stand', 'start', S)}</svg>`;

// Figure 3: a see-saw
const fig3 = `<svg width="560" height="230" viewBox="0 0 560 230">${AH}
${L('M60 120H500', 6)}<path d="M280 124L254 176H306Z" fill="#ddd" stroke="#111" stroke-width="1.6"/>${T(248, 166, 'Pivot', 'end', S)}
${arrow('M160 40V114', 2)}${T(160, 32, '400 N', 'middle', B)}${arrow('M440 40V114', 2)}${T(440, 32, 'W', 'middle', B)}
${L('M160 192V202M280 186V208M440 192V202', 1)}${L('M160 197H440', 1)}${T(220, 218, '1.5 m', 'middle', S)}${T(360, 218, '2.0 m', 'middle', S)}</svg>`;

// Figure 4: a transverse wave. distance 0 to 1.2 m, displacement −3 to 3 cm
function fig4() {
  const X = (d) => 80 + d * 380, Y = (c) => 150 - c * 30;
  let o = '';
  for (let d = 0; d <= 1.2001; d += 0.1) o += `<path d="M${X(d)} ${Y(4)}V${Y(-4)}" stroke="#e0e0e0"/>`;
  for (let c = -4; c <= 4; c++) o += `<path d="M${X(0)} ${Y(c)}H${X(1.2)}" stroke="#e0e0e0"/>` + (c % 1 === 0 ? T(70, Y(c) + 5, c, 'end') : '');
  o += L(`M${X(0)} ${Y(4)}V${Y(-4)}`, 1.6) + L(`M${X(0)} ${Y(0)}H${X(1.2) + 10}`, 1.6);
  for (let d = 0; d <= 1.2001; d += 0.2) o += T(X(d), Y(0) + 20 + 120, d.toFixed(1), 'middle');
  let p = '';
  for (let i = 0; i <= 240; i++) { const d = i * 1.2 / 240; p += (i ? 'L' : 'M') + X(d).toFixed(1) + ' ' + Y(3 * Math.sin(2 * Math.PI * d / 0.4)).toFixed(1); }
  o += L(p, 2.2);
  o += T(X(0.6), 310, 'Distance in metres', 'middle') + `<text transform="translate(24 ${Y(0)}) rotate(-90)" text-anchor="middle">Displacement in cm</text>`;
  return `<svg width="580" height="320" viewBox="0 0 580 320">${o}</svg>`;
}

// Figure 5: a ray of light entering a glass block
const fig5 = `<svg width="460" height="300" viewBox="0 0 460 300">${AH}
<rect x="60" y="140" width="340" height="140" fill="#e8eef2" stroke="#111" stroke-width="1.6"/>${T(380, 270, 'Glass', 'end', S)}${T(380, 130, 'Air', 'end', S)}
${L('M230 20V280', 1, 'stroke-dasharray="6 4"')}${T(236, 34, 'Normal', 'start', S)}
${arrow('M110 30L226 136', 2)}${L('M110 30L230 140', 2)}${L('M230 140L290 280', 2)}${arrow('M230 140L268 229', 2)}</svg>`;

// Figure 6: a simple alternating current generator
const fig6 = `<svg width="560" height="292" viewBox="0 0 560 292">${AH}
<path d="M40 60H120V200H40Z" fill="#c8c8c8" stroke="#111" stroke-width="1.6"/>${T(80, 136, 'N', 'middle', 'style="font-weight:700;font-size:22px"')}
<path d="M360 60H440V200H360Z" fill="#c8c8c8" stroke="#111" stroke-width="1.6"/>${T(400, 136, 'S', 'middle', 'style="font-weight:700;font-size:22px"')}
<path d="M170 80L310 100V170L170 150Z" fill="none" stroke="#111" stroke-width="2.4"/>${T(240, 70, 'Coil', 'middle', S)}
${L('M240 165V220', 1.6)}${L('M232 220V236M248 220V246', 1.6)}<ellipse cx="240" cy="236" rx="22" ry="6" fill="none" stroke="#111"/><ellipse cx="240" cy="248" rx="22" ry="6" fill="none" stroke="#111"/>
${T(206, 246, 'Slip rings', 'end', S)}${L('M262 236H484', 1.4)}${L('M262 248H484', 1.4)}
<circle cx="504" cy="242" r="20" fill="#fff" stroke="#111" stroke-width="1.6"/>${T(504, 248, 'V', 'middle', B)}${T(504, 282, 'Voltmeter', 'middle', S)}
${L('M210 30C250 10 290 20 300 40', 1.4, 'marker-end="url(#ah)"')}${T(312, 30, 'rotation', 'start', S)}</svg>`;

// ---------- the paper
page(
  '<p class="allq">Answer <b>all</b> questions in the spaces provided.</p>',
  stem(1, '<p>This question is about the motion of a car.</p>'),
  part('1.1', 1, '<p>Which quantity is a vector?</p>', ticks('1.1', ['Distance', 'Mass', 'Speed', 'Velocity']), 34),
  stem(1, `<p>The car starts from rest. <b>Table 1</b> shows how its velocity changes.</p>${table(1, ['Time in s', '0', '2', '4', '6', '8', '10', '12'], [['Velocity in m/s', '0', '3', '6', '9', '11', '12', '12']])}`),
  turn);
seen('1.1', 1, 'scalars-vectors', 'Which quantity is a vector? Tick one: Distance / Mass / Speed / Velocity.', 'Velocity [1].');

page(
  part('1.2', 3, '<p>Complete <b>Figure 1</b>.</p><p>You should:</p><ul class="meth"><li>plot the data from <b>Table 1</b></li><li>draw a line of best fit.</li></ul>', fig(1, grid1()), 50),
  part('1.3', 2, '<p>Calculate the acceleration of the car in the first 6 seconds.</p>', calc('1.3', 70, 'Acceleration', 'm/s<sup>2</sup>'), 54));
seen('1.2', 3, 'acceleration', 'Complete Figure 1: a grid with time (0 to 12 s) on the x-axis and velocity (0 to 14 m/s) on the y-axis. Plot Table 1: (0, 0), (2, 3), (4, 6), (6, 9), (8, 11), (10, 12), (12, 12), and draw a line of best fit.', 'All seven points correct, each within half a small square (0.25 s, 0.25 m/s) [2]; five or six points correct [1]. A line of best fit: straight through (0, 0) to (6, 9), then curving to level off at 12 m/s [1]. Do not accept a single straight line through all the points.');
seen('1.3', 2, 'acceleration', 'The car’s velocity increases from 0 to 9 m/s in the first 6 seconds. Calculate the acceleration.', 'Answer 1.5 (m/s²). a = Δv ÷ t = 9 ÷ 6 [1]; 1.5 [1].');

page(
  part('1.4', 2, '<p>Use <b>Table 1</b> to calculate the distance travelled by the car in the first 6 seconds.</p>', calc('1.4', 100, 'Distance', 'm'), 54),
  part('1.5', 2, '<p>Between 10 s and 12 s the car moves at a constant velocity, although the engine is still providing a driving force.</p><p>Explain why the velocity is constant.</p>', lines('1.5', 4), 54),
  part('1.6', 2, '<p>The mass of the car is 1200 kg.</p><p>Calculate the resultant force on the car in the first 6 seconds.</p>', calc('1.6', 90, 'Resultant force', 'N'), 54),
  qend(1, 12),
  turn);
seen('1.4', 2, 'acceleration', 'Velocity-time data: 0 m/s at 0 s rising uniformly to 9 m/s at 6 s. Calculate the distance travelled in the first 6 seconds.', 'Answer 27 (m). Distance = area under the graph = ½ × 6 × 9 [1]; 27 [1]. 54 (6 × 9) scores 0.');
seen('1.5', 2, 'newton-first-third', 'Between 10 s and 12 s the car moves at constant velocity although the engine still provides a driving force. Explain why the velocity is constant.', 'The resistive forces / friction / air resistance are equal to the driving force [1]; so the resultant force is zero (so the velocity does not change, Newton’s first law) [1].');
seen('1.6', 2, 'newton-second', 'The car (mass 1200 kg) has an acceleration of 1.5 m/s² in the first 6 seconds. Calculate the resultant force.', 'Answer 1800 (N). F = m a = 1200 × 1.5 [1]; 1800 [1]. Allow follow through from the answer to 1.3.');

page(
  stem(2, '<p>This question is about stopping distances.</p>'),
  part('2.1', 1, '<p>What is meant by the thinking distance of a car?</p>', lines('2.1', 2), 54),
  part('2.2', 2, '<p>Give <b>two</b> factors that increase the braking distance of a car.</p>', labelled('2.2', [['a', '1', 1], ['b', '2', 1]]), 54),
  part('2.3', 2, '<p>A driver has a reaction time of 0.6 s. The car is travelling at 20 m/s.</p><p>Calculate the thinking distance.</p>', calc('2.3', 80, 'Thinking distance', 'm'), 54));
seen('2.1', 1, 'stopping-distance', 'What is meant by the thinking distance of a car?', 'The distance the car travels during the driver’s reaction time [1]. Allow between the driver seeing the hazard and applying the brakes.');
seen('2.2', 2, 'stopping-distance', 'Give two factors that increase the braking distance of a car.', 'Any two [1 each]: greater speed; wet / icy road; worn / poor brakes; worn tyres; greater mass. Do not accept tiredness, alcohol, drugs or distractions (they affect thinking distance).');
seen('2.3', 2, 'stopping-distance', 'Reaction time 0.6 s, speed 20 m/s. Calculate the thinking distance.', 'Answer 12 (m). s = v t = 20 × 0.6 [1]; 12 [1].');
seen('2.4', 3, 'work-done', 'A 1200 kg car travelling at 20 m/s stops in 40 m when the brakes are applied. Calculate the mean braking force, using the kinetic energy of the car.', 'Answer 6000 (N). KE = ½ × 1200 × 20² = 240 000 (J) [1]; work done = force × distance, so F = 240 000 ÷ 40 [1]; 6000 [1]. Allow F = m a with a = 5 m/s² from v² = 2as for full marks.');

page(
  part('2.4', 3, '<p>The car has a mass of 1200 kg. When the brakes are applied, the car stops in a distance of 40 m.</p><p>Calculate the mean braking force.</p><p>Use the kinetic energy of the car at 20 m/s.</p>', calc('2.4', 150, 'Braking force', 'N'), 54),
  part('2.5', 2, '<p>Calculate the deceleration of the car while it brakes.</p>', calc('2.5', 120, 'Deceleration', 'm/s<sup>2</sup>'), 54),
  part('2.6', 2, '<p>Explain why large decelerations can be dangerous.</p>', lines('2.6', 4), 54),
  qend(2, 12),
  turn);
seen('2.5', 2, 'stopping-distance', 'A car travelling at 20 m/s stops in a braking distance of 40 m. Calculate the deceleration.', 'Answer 5 (m/s²). Uses v² − u² = 2 a s: 0 − 20² = 2 × a × 40, allow a = 400 ÷ 80 [1]; 5 [1]. Allow −5. Allow F ÷ m using the answer to 2.4.');
seen('2.6', 2, 'stopping-distance', 'Explain why large decelerations can be dangerous.', 'Large decelerations need large forces [1]; which can injure the people in the car, allow brakes may overheat / the car may skid / lose control [1].');

page(
  stem(3, '<p>A student investigated how the extension of a spring depends on the force applied.</p><p><b>Figure 2</b> shows the apparatus.</p>' + fig(2, fig2)),
  part('3.1', 1, '<p>Give the independent variable in this investigation.</p>', lines('3.1', 1), 54),
  part('3.2', 2, '<p>A force of 4.0 N gave an extension of 0.16 m.</p><p>Calculate the spring constant of the spring.</p>', calc('3.2', 80, 'Spring constant', 'N/m'), 54));
seen('3.1', 1, 'elasticity', 'A student investigated how the extension of a spring depends on the force applied (masses hung on the spring). Give the independent variable.', 'The force / weight / mass added [1]. Do not accept extension.');
seen('3.2', 2, 'elasticity', 'A force of 4.0 N gave an extension of 0.16 m. Calculate the spring constant.', 'Answer 25 (N/m). k = F ÷ e = 4.0 ÷ 0.16 [1]; 25 [1]. 0.04 (0.16 ÷ 4.0) scores 0. Using 16 (cm) giving 0.25 scores 1.');

page(
  part('3.3', 2, '<p>Calculate the elastic potential energy stored in the spring when the extension is 0.16 m.</p>', calc('3.3', 100, 'Energy', 'J'), 54),
  part('3.4', 2, '<p>Describe how the student could tell from a graph of the results that the limit of proportionality had been exceeded.</p>', lines('3.4', 4), 54),
  part('3.5', 2, '<p>Describe <b>two</b> ways the student could make the extension measurements more accurate.</p>', labelled('3.5', [['a', '1', 2], ['b', '2', 2]]), 54),
  qend(3, 9),
  turn);
seen('3.3', 2, 'elasticity', 'Spring constant 25 N/m, extension 0.16 m. Calculate the elastic potential energy stored.', 'Answer 0.32 (J). E = ½ × 25 × 0.16² [1]; 0.32 [1]. Allow follow through from the answer to 3.2.');
seen('3.4', 2, 'elasticity', 'Describe how a graph of force against extension shows that the limit of proportionality has been exceeded.', 'The line is no longer straight / starts to curve [1]; so extension is no longer (directly) proportional to force [1].');
seen('3.5', 2, 'elasticity', 'Describe two ways to make the extension measurements of a spring more accurate.', 'Any two [1 each]: read the ruler at eye level / at right angles to avoid parallax; use a pointer fixed to the bottom of the spring; make sure the ruler is vertical (use a set square); wait for the spring to stop moving before reading; measure the original length carefully and subtract.');

page(
  stem(4, '<p>This question is about momentum.</p>'),
  part('4.1', 1, '<p>State the principle of conservation of momentum.</p>', lines('4.1', 2), 54),
  part('4.2', 3, '<p>Trolley <b>A</b> has a mass of 2.0 kg and moves at 3.0 m/s. It collides with trolley <b>B</b>, which has a mass of 1.0 kg and is stationary.</p><p>The trolleys stick together.</p><p>Calculate their velocity just after the collision.</p>', calc('4.2', 130, 'Velocity', 'm/s'), 54));
page(
  part('4.3', 4, '<p>Cars have airbags.</p><p>Explain how an airbag reduces the force on a passenger in a crash.</p>', lines('4.3', 8), 54),
  part('4.4', 1, '<p>Give the unit of momentum.</p>', lines('4.4', 1), 54),
  qend(4, 9),
  turn);
seen('4.1', 1, 'momentum', 'State the principle of conservation of momentum.', 'In a closed system, the total momentum before an event is equal to the total momentum after the event [1].');
seen('4.2', 3, 'momentum', 'Trolley A (2.0 kg, 3.0 m/s) collides with stationary trolley B (1.0 kg). They stick together. Calculate their velocity just after the collision.', 'Answer 2.0 (m/s). Momentum before = 2.0 × 3.0 = 6.0 (kg m/s) [1]; 6.0 = (2.0 + 1.0) × v [1]; v = 2.0 [1].');
seen('4.3', 4, 'changes-in-momentum', 'Explain how an airbag reduces the force on a passenger in a crash. (Higher)', 'The passenger’s change in momentum is the same [1]; the airbag increases the time taken for the passenger to stop [1]; force = change in momentum ÷ time, allow rate of change of momentum [1]; so the rate of change of momentum is lower and the force is smaller [1]. Allow equivalent argument with deceleration: longer time, smaller deceleration, smaller force (F = m a) for max 3.');
seen('4.4', 1, 'momentum', 'Give the unit of momentum.', 'kg m/s [1]. Allow N s.');

page(
  stem(5, '<p>Two children sit on a see-saw. <b>Figure 3</b> shows the see-saw when it is balanced.</p>' + fig(3, fig3)),
  part('5.1', 3, '<p>Calculate the weight <b>W</b>.</p>', calc('5.1', 130, 'W', 'N'), 54),
  part('5.2', 2, '<p>A swimmer dives to a depth of 3.0 m in a pool.</p><p>The density of water is 1000 kg/m<sup>3</sup>. Gravitational field strength = 9.8 N/kg.</p><p>Calculate the pressure due to the water at this depth.</p>', calc('5.2', 90, 'Pressure', 'Pa'), 54));
seen('5.1', 3, 'moments', 'Figure 3: a balanced see-saw. A 400 N child sits 1.5 m from the pivot on one side; weight W is 2.0 m from the pivot on the other side. Calculate W.', 'Answer 300 (N). Moment = 400 × 1.5 = 600 (N m) [1]; clockwise moment = anticlockwise moment, so W × 2.0 = 600 [1]; W = 300 [1].');
seen('5.2', 2, 'fluid-pressure', 'A swimmer dives to 3.0 m. Density of water 1000 kg/m³, g = 9.8 N/kg. Calculate the pressure due to the water at this depth. (Higher)', 'Answer 29 400 (Pa). p = h ρ g = 3.0 × 1000 × 9.8 [1]; 29 400 [1]. Allow 29 000 / 2.94 × 10⁴.');

page(
  part('5.3', 3, '<p>A block of wood floats in water.</p><p>Explain, in terms of pressure, why there is an upwards force (upthrust) on the block.</p>', lines('5.3', 6), 54),
  qend(5, 8),
  stem(6, '<p>This question is about waves.</p><p><b>Figure 4</b> shows a transverse wave on a rope at one instant.</p>' + fig(4, fig4())),
  part('6.1', 1, '<p>Give the amplitude of the wave.</p>', calc('6.1', 20, 'Amplitude', 'cm'), 54));
seen('5.3', 3, 'fluid-pressure', 'A block of wood floats in water. Explain, in terms of pressure, why there is an upthrust on the block. (Higher)', 'Pressure in a liquid increases with depth [1]; so the pressure on the bottom surface of the block is greater than on the top [1]; so there is a resultant (upward) force on the block [1].');
seen('6.1', 1, 'wave-types', 'Figure 4: a transverse wave, displacement from +3 cm to −3 cm, three complete waves over 1.2 m. Give the amplitude.', '3 (cm) [1]. 6 scores 0.');

page(
  part('6.2', 1, '<p>Give the wavelength of the wave.</p>', calc('6.2', 20, 'Wavelength', 'm'), 54),
  part('6.3', 2, '<p>The frequency of the wave is 5.0 Hz.</p><p>Calculate the speed of the wave.</p>', calc('6.3', 60, 'Wave speed', 'm/s'), 54),
  part('6.4', 2, '<p>Describe the difference between transverse waves and longitudinal waves.</p>', lines('6.4', 3), 54),
  part('6.5', 4, '<p>Describe how a ripple tank can be used to measure the speed of water waves.</p>', lines('6.5', 8), 54));
seen('6.2', 1, 'wave-types', 'Figure 4: three complete waves over 1.2 m. Give the wavelength.', '0.4 (m) [1]. Allow 0.40 or 40 cm with unit changed.');
seen('6.3', 2, 'wave-speed', 'Wavelength 0.4 m, frequency 5.0 Hz. Calculate the speed of the wave.', 'Answer 2.0 (m/s). v = f λ = 5.0 × 0.4 [1]; 2.0 [1]. Allow follow through from the answer to 6.2.');
seen('6.4', 2, 'wave-types', 'Describe the difference between transverse and longitudinal waves.', 'In transverse waves the oscillations / vibrations are perpendicular to the direction of energy transfer [1]; in longitudinal waves they are parallel to the direction of energy transfer [1]. Allow “direction of wave travel”.');
seen('6.5', 4, 'wave-speed', 'Describe how a ripple tank can be used to measure the speed of water waves.', 'Any four [1 each]: use a lamp above the tank to project the wave pattern onto paper / a screen below; measure the distance across a number of waves (e.g. 10) with a ruler and divide to find the wavelength; count the number of waves passing a point in a measured time (e.g. 10 s) to find the frequency, allow use the signal generator setting; calculate speed = frequency × wavelength; alternatively time one wave over a measured distance and use speed = distance ÷ time; use a stroboscope / take a photo to freeze the pattern.');

page(
  part('6.6', 2, '<p>Calculate the period of the wave.</p>', calc('6.6', 80, 'Period', 's'), 54),
  qend(6, 12),
  stem(7, '<p>This question is about electromagnetic waves.</p>'),
  part('7.1', 1, '<p>Which electromagnetic wave has the longest wavelength?</p>', ticks('7.1', ['Gamma rays', 'Microwaves', 'Radio waves', 'Visible light']), 34),
  part('7.2', 2, '<p>Give <b>one</b> use of microwaves and <b>one</b> use of X-rays.</p>', labelled('7.2', [['m', 'Microwaves', 1], ['x', 'X-rays', 1]]), 54),
  part('7.3', 2, '<p>Ultraviolet radiation can be harmful.</p><p>Give <b>two</b> harmful effects of ultraviolet radiation on the human body.</p>', labelled('7.3', [['a', '1', 1], ['b', '2', 1]]), 54));
seen('6.6', 2, 'wave-speed', 'The frequency of a wave is 5.0 Hz. Calculate the period.', 'Answer 0.2 (s). T = 1 ÷ f = 1 ÷ 5.0 [1]; 0.2 [1].');
seen('7.1', 1, 'em-spectrum', 'Which electromagnetic wave has the longest wavelength? Tick one: Gamma rays / Microwaves / Radio waves / Visible light.', 'Radio waves [1].');
seen('7.2', 2, 'em-uses', 'Give one use of microwaves and one use of X-rays.', 'Microwaves, any one [1]: satellite communications; cooking food. X-rays, any one [1]: medical imaging; treatment (of cancer); airport security scanners.');
seen('7.3', 2, 'em-spectrum', 'Give two harmful effects of ultraviolet radiation on the human body.', 'Any two [1 each]: skin ages prematurely; increased risk of skin cancer; sunburn; damage to the eyes. Allow “cancer” for skin cancer.');

page(
  stem(7, '<p><b>Figure 5</b> shows a ray of light passing from air into a glass block.</p>' + fig(5, fig5)),
  part('7.4', 2, '<p>Explain why the ray changes direction at the boundary.</p>', lines('7.4', 4), 54),
  part('7.5', 2, '<p>A convex lens forms an image of an object. The object is 2.0 cm tall and the image is 6.0 cm tall.</p><p>Calculate the magnification.</p>', calc('7.5', 70, 'Magnification', ''), 54));
page(
  part('7.6', 2, '<p>The temperature of the Earth stays roughly constant.</p><p>Explain why, in terms of radiation.</p>', lines('7.6', 4), 54),
  qend(7, 11),
  turn);
seen('7.4', 2, 'reflection-refraction', 'Figure 5: a ray of light passes from air into glass at an angle to the normal and bends towards the normal. Explain why the ray changes direction at the boundary.', 'The light slows down / its speed decreases when it enters the glass [1]; because it meets the boundary at an angle, one side of the wavefront slows first, allow the wavelength changes and the ray bends towards the normal [1].');
seen('7.5', 2, 'lenses', 'Object 2.0 cm tall, image 6.0 cm tall. Calculate the magnification.', 'Answer 3. Magnification = image height ÷ object height = 6.0 ÷ 2.0 [1]; 3 [1]. An answer with units (e.g. 3 cm) scores 1.');
seen('7.6', 2, 'black-body', 'The temperature of the Earth stays roughly constant. Explain why, in terms of radiation.', 'The Earth absorbs radiation (from the Sun) and emits radiation [1]; at the same rate, so there is a balance / equilibrium [1].');

page(
  stem(8, '<p>This question is about magnetism and electromagnetism.</p>'),
  part('8.1', 2, '<p>Describe how a plotting compass can be used to show the shape of the magnetic field around a bar magnet.</p>', lines('8.1', 4), 54),
  part('8.2', 2, '<p>A wire of length 0.050 m carries a current of 3.0 A. It is at right angles to a magnetic field of flux density 0.20 T.</p><p>Calculate the force on the wire.</p>', calc('8.2', 80, 'Force', 'N'), 54),
  part('8.3', 1, '<p>The magnetic field points from left to right across the page. The current in the wire flows into the page.</p><p>In which direction is the force on the wire?</p>', ticks('8.3', ['Up the page', 'Down the page', 'To the left', 'To the right']), 34));
seen('8.1', 2, 'magnets-fields', 'Describe how a plotting compass can be used to show the shape of the magnetic field around a bar magnet.', 'Place the compass near the magnet and mark the direction the needle points (with a dot at its end) [1]; move the compass to the dot and repeat, then join the dots to make a field line, and repeat from other starting points [1].');
seen('8.2', 2, 'motor-effect', 'A wire of length 0.050 m carries 3.0 A at right angles to a field of 0.20 T. Calculate the force. (Higher)', 'Answer 0.03 (N). F = B I l = 0.20 × 3.0 × 0.050 [1]; 0.03 [1]. Using 5 (cm) giving 3 scores 1.');
seen('8.3', 1, 'motor-effect', 'The magnetic field points left to right across the page and the current flows into the page. In which direction is the force on the wire? Tick one: up the page / down the page / to the left / to the right.', 'Down the page [1]. (Fleming’s left-hand rule.)');
seen('8.4', 2, 'transformers', 'Transformer: 1000 turns on the primary, 50 on the secondary, input 230 V. Calculate the output potential difference.', 'Answer 11.5 (V). Vs = 230 × 50 ÷ 1000 [1]; 11.5 [1]. 4600 (inverted ratio) scores 0.');

page(
  part('8.4', 2, '<p>A transformer has 1000 turns on the primary coil and 50 turns on the secondary coil. The input potential difference is 230 V.</p><p>Calculate the output potential difference.</p>', calc('8.4', 80, 'Output potential difference', 'V'), 54),
  stem(8, '<p><b>Figure 6</b> shows a simple generator. The coil is turned in the magnetic field.</p>' + fig(6, fig6)));
page(
  part('8.5', 6, '<p>Explain how the generator in <b>Figure 6</b> produces an alternating potential difference, and how the output could be increased.</p>', lines('8.5', 14), 70),
  part('8.6', 1, '<p>Name the material used for the core of a transformer.</p>', lines('8.6', 1), 54),
  qend(8, 14),
  turn);
seen('8.5', 6, 'generator-effect', 'Figure 6: a simple generator: a coil turned between the N and S poles of magnets, connected through slip rings to a voltmeter. Explain how it produces an alternating potential difference, and how the output could be increased.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a clear, logically linked explanation of induction, why the p.d. alternates, and at least two ways to increase the output. Level 2 (3-4): an explanation of induction with either why it alternates or ways to increase it. Level 1 (1-2): simple statements, e.g. the coil turns in a magnetic field, it makes electricity. Level 0: no relevant content. Indicative content: as the coil turns, its wires cut the magnetic field lines / the magnetic field through the coil changes; this induces a potential difference across the ends of the coil (generator effect); (if the circuit is complete a current flows); each half turn the sides of the coil move in the opposite direction through the field, so the induced p.d. reverses direction, giving alternating p.d.; the p.d. is greatest when the coil sides cut the field lines at right angles and zero when moving parallel to them; slip rings and brushes keep the connection so the output alternates (no split ring). Increase the output: turn the coil faster; use more turns on the coil; use stronger magnets; use an iron core / larger area coil. Do not credit “the magnets produce electricity” or “current is made by the magnet”.');
seen('8.6', 1, 'transformers', 'Name the material used for the core of a transformer.', 'Iron [1]. Allow soft iron. Do not accept steel.');

page(
  stem(9, '<p>This question is about space physics.</p>'),
  part('9.1', 6, '<p>Describe the life cycle of a star much more massive than the Sun, from its formation to the end of its life.</p><p>Include how elements are formed during the life cycle.</p>', lines('9.1', 16), 70),
  part('9.2', 2, '<p>A satellite moves in a circular orbit around the Earth at a constant speed.</p><p>Explain why the satellite is accelerating.</p>', lines('9.2', 4), 54));
seen('9.1', 6, 'star-life-cycle', 'Describe the life cycle of a star much more massive than the Sun, from formation to the end of its life. Include how elements are formed.',
  'LEVEL OF RESPONSE. Level 3 (5-6): the stages in the correct order with some detail of what happens at each, and how elements are formed, including heavier elements in a supernova. Level 2 (3-4): most stages in order with some detail, or a correct sequence with some reference to element formation. Level 1 (1-2): some stages named, may be out of order. Level 0: no relevant content. Indicative content: a cloud of dust and gas (nebula) is pulled together by gravity; it forms a protostar; the temperature rises until nuclear fusion of hydrogen nuclei to helium starts; main sequence star, stable because the inward force of gravity is balanced by the outward pressure from fusion; when hydrogen runs out it expands to a red super giant; it fuses helium and heavier elements, up to iron; it explodes as a supernova; elements heavier than iron are produced in the supernova and distributed through the universe; leaves a neutron star or, for the most massive stars, a black hole. Do not credit a white dwarf / black dwarf as the end of a massive star (sequence for a Sun-sized star scores max Level 1).');
seen('9.2', 2, 'orbital-motion', 'A satellite moves in a circular orbit around the Earth at constant speed. Explain why it is accelerating. (Higher)', 'Its direction is constantly changing, so its velocity is changing [1]; acceleration is change in velocity / there is a resultant force (gravity) towards the centre of the Earth [1].');

page(
  part('9.3', 2, '<p>The satellite is moved to a smaller stable orbit.</p><p>Explain why its speed must change.</p>', lines('9.3', 4), 54),
  part('9.4', 2, '<p>Light from most distant galaxies shows red-shift.</p><p>Explain what this tells scientists about the universe.</p>', lines('9.4', 4), 54),
  part('9.5', 1, '<p>Give <b>one</b> other piece of evidence for the Big Bang theory.</p>', lines('9.5', 1), 54),
  qend(9, 13),
  '<div class="over">END OF QUESTIONS</div>');
seen('9.3', 2, 'orbital-motion', 'A satellite is moved to a smaller stable orbit. Explain why its speed must change. (Higher)', 'In a smaller orbit the gravitational force on it is greater [1]; so it must move faster to stay in a stable orbit (otherwise it would fall towards the Earth) [1]. “It must speed up” with no reason scores 1 only if linked to the radius.');
seen('9.4', 2, 'red-shift', 'Light from most distant galaxies shows red-shift. Explain what this tells scientists about the universe.', 'The galaxies are moving away from us [1]; and more distant galaxies have a greater red-shift / move away faster, so the universe is expanding [1].');
seen('9.5', 1, 'red-shift', 'Give one other piece of evidence (besides red-shift) for the Big Bang theory.', 'Cosmic microwave background radiation (CMBR) [1].');

// the equations a student is given in the exam (they must recall the rest): the same sheet as Paper 1
const EQ = [
  ['(final velocity)<sup>2</sup> − (initial velocity)<sup>2</sup> = 2 × acceleration × distance', '<i>v</i><sup>2</sup> − <i>u</i><sup>2</sup> = 2<i>as</i>'],
  ['force = <span class="fr"><span>change in momentum</span><span>time taken</span></span> &nbsp;(HT)', '<i>F</i> = <span class="fr"><span><i>m</i>Δ<i>v</i></span><span>Δ<i>t</i></span></span>'],
  ['elastic potential energy = 0.5 × spring constant × (extension)<sup>2</sup>', '<i>E</i><sub>e</sub> = ½ <i>k</i> <i>e</i><sup>2</sup>'],
  ['change in thermal energy = mass × specific heat capacity × temperature change', 'Δ<i>E</i> = <i>m</i> <i>c</i> Δθ'],
  ['period = <span class="fr"><span>1</span><span>frequency</span></span>', '<i>T</i> = <span class="fr"><span>1</span><span><i>f</i></span></span>'],
  ['magnification = <span class="fr"><span>image height</span><span>object height</span></span>', ''],
  ['force on a conductor (at right angles to a magnetic field) carrying a current = magnetic flux density × current × length &nbsp;(HT)', '<i>F</i> = <i>B</i> <i>I</i> <i>l</i>'],
  ['thermal energy for a change of state = mass × specific latent heat', '<i>E</i> = <i>m</i> <i>L</i>'],
  ['<span class="fr"><span>potential difference across primary coil</span><span>potential difference across secondary coil</span></span> = <span class="fr"><span>number of turns in primary coil</span><span>number of turns in secondary coil</span></span>', '<span class="fr"><span><i>V</i><sub>p</sub></span><span><i>V</i><sub>s</sub></span></span> = <span class="fr"><span><i>n</i><sub>p</sub></span><span><i>n</i><sub>s</sub></span></span>'],
  ['potential difference across primary coil × current in primary coil = potential difference across secondary coil × current in secondary coil', '<i>V</i><sub>p</sub> <i>I</i><sub>p</sub> = <i>V</i><sub>s</sub> <i>I</i><sub>s</sub>'],
  ['for gases: pressure × volume = constant', '<i>p</i> <i>V</i> = constant'],
  ['pressure due to a column of liquid = height of column × density of liquid × gravitational field strength &nbsp;(HT)', '<i>p</i> = <i>h</i> ρ <i>g</i>'],
];
page(`<h3 class="eqsheet-h">Physics Equations Sheet</h3><table class="tb aqt eqsheet">${EQ.map(([w, s], i) => `<tr><td>${i + 1}</td><td style="text-align:left">${w}</td><td>${s}</td></tr>`).join('')}</table>`);

build({
  title: 'Practice Paper 2', subject: 'physics', file: 'practice-2', heading: 'Physics', ref: 'LM-P2H', tier: 'Higher Tier &nbsp; Paper 2', time: '1 hour 45 minutes', total: 100,
  markerTitle: 'Practice Paper 2: Physics, Paper 2, Higher Tier (AQA GCSE 8463)',
  materials: '<li>a ruler</li><li>a scientific calculator</li><li>the Physics Equations Sheet (the last page of this paper).</li>',
  longAnswers: '<b>08.5</b> and <b>09.1</b>', covers: 'Forces, Waves, Magnetism and electromagnetism, and Space physics',
  backName: 'physicsPractice2', backConst: 'PHYSICS_PRACTICE_2',
});
