// LastMind's own topic test: GCSE Physics, Waves (AQA 8463 style, section 4.6), Higher Tier, 45 marks.
// One source for both sides: run `node papers/physics-waves.js` to write the question pages (frontend) and the mark scheme (backend only).
const { seen, stem, part, lines, labelled, calc, ticks, fig, table, qend, turn, page, L, T, build } = require('./aqa-kit')('physics-waves');

// Figure 1: a wave on a rope, displacement against distance. 0 to 1.2 m, −5 to +5 cm; wavelength 0.40 m, amplitude 3.0 cm
function fig1() {
  const X = (m) => 70 + m * 400, Y = (cm) => 150 - cm * 22; let o = '';
  for (let i = 0; i <= 24; i++) { const x = X(i * 0.05); o += `<path d="M${x} ${Y(5)}V${Y(-5)}" stroke="${i % 2 ? '#e2e2e2' : '#bdbdbd'}" stroke-width="${i % 2 ? 0.6 : 0.9}"/>`; }
  for (let c = -5; c <= 5; c++) o += `<path d="M${X(0)} ${Y(c)}H${X(1.2)}" stroke="${c % 5 ? '#e2e2e2' : '#bdbdbd'}" stroke-width="${c % 5 ? 0.6 : 0.9}"/>` + T(62, Y(c) + 5, c < 0 ? '−' + -c : c, 'end', 'style="font-size:13px"');
  for (let i = 0; i <= 12; i += 2) o += T(X(i / 10), Y(-5) + 20, (i / 10).toFixed(1), 'middle', 'style="font-size:13px"');
  const pts = []; for (let i = 0; i <= 240; i++) { const m = i * 0.005; pts.push(`${X(m).toFixed(1)} ${Y(3 * Math.sin(2 * Math.PI * m / 0.4)).toFixed(1)}`); }
  o += L(`M${X(0)} ${Y(5)}V${Y(-5)}`, 1.6) + L(`M${X(0)} ${Y(0)}H${X(1.2)}`, 1.6) + L('M' + pts.join('L'), 2.2);
  o += T(X(0.6), Y(-5) + 44, 'Distance along the rope in metres', 'middle') + `<text transform="translate(22 ${Y(0)}) rotate(-90)" text-anchor="middle">Displacement in cm</text>`;
  return `<svg width="580" height="300" viewBox="0 0 580 300">${o}</svg>`;
}

// Figure 2: the electromagnetic spectrum, one group missing
const fig2 = (() => {
  const names = ['Radio waves', 'Microwaves', 'A', 'Visible light', 'Ultraviolet', 'X-rays', 'Gamma rays'];
  let o = '';
  names.forEach((n, i) => { const x = 10 + i * 80; o += `<rect x="${x}" y="20" width="80" height="58" fill="${n === 'A' ? '#fff' : '#f2f2f2'}" stroke="#111" stroke-width="1.5"/>` + (n.includes(' ') ? T(x + 40, 45, n.split(' ')[0], 'middle', 'style="font-size:13px"') + T(x + 40, 62, n.split(' ')[1], 'middle', 'style="font-size:13px"') : T(x + 40, 54, n, 'middle', n === 'A' ? 'style="font-weight:700;font-size:16px"' : 'style="font-size:13px"')); });
  o += L('M30 100H560', 1.4) + L('M552 95l8 5-8 5', 1.4) + T(295, 120, 'Increasing frequency', 'middle', 'style="font-size:13px"');
  return `<svg width="580" height="130" viewBox="0 0 580 130">${o}</svg>`;
})();

// ---------- the paper
page(
  '<p class="allq">Answer <b>all</b> questions in the spaces provided.</p>',
  stem(1, '<p>Waves transfer energy from one place to another.</p>'),
  part('1.1', 1, '<p>Which of these is a longitudinal wave?</p>', ticks('1.1', ['Light', 'Microwaves', 'Sound', 'Water ripples']), 34),
  part('1.2', 2, '<p>Describe the difference between a transverse wave and a longitudinal wave.</p>', lines('1.2', 4), 54),
  stem(1, `<p>A student moves one end of a long rope up and down.</p><p><b>Figure 1</b> shows the wave on the rope at one instant.</p>${fig(1, fig1())}`));
seen('1.1', 1, 'wave-types', 'Which of these is a longitudinal wave? Tick one box: Light / Microwaves / Sound / Water ripples.', 'Sound [1].');
seen('1.2', 2, 'wave-types', 'Describe the difference between a transverse wave and a longitudinal wave.', 'In a transverse wave the oscillations / vibrations are perpendicular (at right angles) to the direction of energy transfer [1]. In a longitudinal wave the oscillations are parallel to the direction of energy transfer, allow it has compressions and rarefactions [1]. Allow "direction of travel / of the wave" for direction of energy transfer. One mark only if the two are not clearly linked to the direction of energy transfer or of the wave.');

page(
  part('1.3', 1, '<p>Determine the amplitude of the wave.</p><p>Use <b>Figure 1</b>.</p>', calc('1.3', 30, 'Amplitude', 'cm'), 54),
  part('1.4', 1, '<p>Determine the wavelength of the wave.</p><p>Use <b>Figure 1</b>.</p>', calc('1.4', 30, 'Wavelength', 'm'), 54),
  part('1.5', 2, '<p>The frequency of the wave is 25 Hz.</p><p>Calculate the speed of the wave.</p>', calc('1.5', 100, 'Wave speed', 'm/s'), 54),
  turn);
seen('1.3', 1, 'wave-types', 'Figure 1 is a graph of displacement (−5 to +5 cm) against distance along a rope (0 to 1.2 m): a sine wave with peaks at +3 cm and troughs at −3 cm, crossing zero every 0.20 m, three full wavelengths in 1.2 m. Determine the amplitude of the wave.', '3 (cm) [1]. Allow 3.0. Do not accept 6 (peak to trough).');
seen('1.4', 1, 'wave-types', 'Figure 1: the sine wave on the rope repeats every 0.40 m (three full waves in 1.2 m). Determine the wavelength of the wave.', '0.4 (m) [1]. Allow 0.40 or 40 cm if the unit is changed. Do not accept 0.2.');
seen('1.5', 2, 'wave-speed', 'The frequency of the wave on the rope is 25 Hz and its wavelength is 0.40 m. Calculate the speed of the wave (wave speed = frequency × wavelength, which students must recall).', 'Answer 10 (m/s). 25 × 0.4, allow follow through from their wavelength in 1.4 [1]. 10 [1]. 1000 (wavelength in cm) scores 1. Correct answer with no working scores 2.');
seen('1.6', 1, 'wave-speed', 'The frequency of the wave is 25 Hz. Calculate the period of the wave (T = 1/f, on the equations sheet).', '0.04 (s) [1]. Allow 4 × 10^-2 or 1/25.');

page(
  part('1.6', 1, '<p>Calculate the period of the wave.</p><p>Use the Physics Equations Sheet.</p>', calc('1.6', 70, 'Period', 's'), 54),
  qend(1, 8),
  stem(2, '<p>A student used a ripple tank to measure the speed of water waves.</p>'),
  part('2.1', 4, '<p>Describe a method the student could use to measure the frequency and the wavelength of the water waves.</p>', lines('2.1', 8), 54));

page(
  part('2.2', 3, '<p>The student counted 12 waves passing a point in 4.0 seconds.</p><p>The wavelength of the waves was 2.5 cm.</p><p>Calculate the speed of the water waves in metres per second.</p>', calc('2.2', 120, 'Wave speed', 'm/s'), 54),
  part('2.3', 1, '<p>The student measured the distance across 10 waves and divided it by 10.</p><p>Give <b>one</b> reason why this gives a better value for the wavelength than measuring one wave.</p>', lines('2.3', 2), 54),
  qend(2, 8),
  turn);
seen('2.1', 4, 'wave-speed', 'A student used a ripple tank to measure the speed of water waves. Describe a method the student could use to measure the frequency and the wavelength of the water waves.', 'Any four from: switch on the vibrating bar / motor to make waves, with a lamp above the tank so the waves show as a pattern on paper or a screen below [1]; frequency: count the number of waves passing a point in a measured time (e.g. 10 s, with a stopwatch) [1]; divide the number of waves by the time to get the frequency, allow use a stroboscope / the motor setting [1]; wavelength: place a metre ruler next to the pattern (or take a photo with a ruler in it) [1]; measure across several waves and divide by the number of waves [1]; repeat and take a mean [1]. Max 4. Allow taking a video and slowing it down.');
seen('2.2', 3, 'wave-speed', 'The student counted 12 waves passing a point in 4.0 seconds. The wavelength was 2.5 cm. Calculate the speed of the water waves in metres per second.', 'Answer 0.075 (m/s). Frequency = 12 ÷ 4.0 = 3 (Hz) [1]. 2.5 cm = 0.025 m [1]. 3 × 0.025 = 0.075 [1]. 7.5 (cm not converted) scores 2. 48 × 0.025 = 1.2 (frequency as 12 × 4) scores 1 for the conversion. Correct answer with no working scores 3.');
seen('2.3', 1, 'wave-speed', 'The student measured the distance across 10 waves and divided it by 10. Give one reason why this gives a better value for the wavelength than measuring one wave.', 'Any one from: the uncertainty / error in reading the ruler is shared between 10 waves, allow it reduces the effect of measurement error [1]; one wavelength is too small to measure accurately [1]; it gives a mean / average of the wavelengths [1]. Do not accept "more accurate" or "fair test" alone.');

page(
  stem(3, '<p>Light can be reflected and refracted.</p>'),
  part('3.1', 2, '<p>Describe the difference between specular reflection and diffuse reflection.</p>', lines('3.1', 4), 54),
  part('3.2', 3, '<p>A ray of light travels from air into a glass block at an angle to the normal.</p><p>Explain, in terms of wave fronts, why the ray changes direction as it enters the glass.</p>', lines('3.2', 6), 54),
  part('3.3', 2, '<p>A red book is looked at in a room lit only by blue light.</p><p>Explain why the book looks black.</p>', lines('3.3', 4), 54),
  qend(3, 7));
seen('3.1', 2, 'reflection-refraction', 'Describe the difference between specular reflection and diffuse reflection.', 'Specular reflection is from a smooth surface, in a single direction / the reflected rays stay parallel [1]. Diffuse reflection is from a rough surface, and the light is scattered in many directions [1]. One mark if only the surfaces or only the directions are compared correctly.');
seen('3.2', 3, 'reflection-refraction', 'A ray of light travels from air into a glass block at an angle to the normal. Explain, in terms of wave fronts, why the ray changes direction as it enters the glass.', 'Light travels more slowly in glass than in air [1]; one end / side of each wave front enters the glass first and slows down first [1]; while the rest of the wave front is still moving faster in the air, so the wave front turns and the ray bends (towards the normal) [1]. Allow the wavelength decreases for the second mark if linked to the slowing. Do not accept "light speeds up in glass".');
seen('3.3', 2, 'visible-light', 'A red book is looked at in a room lit only by blue light. Explain why the book looks black.', 'The red book only reflects red light / absorbs all other colours [1]. So the blue light is absorbed and no light is reflected (to the eye) [1]. Do not accept "the book absorbs red light".');

page(
  stem(4, `<p><b>Figure 2</b> shows the groups of waves in the electromagnetic spectrum. One group is labelled <b>A</b>.</p>${fig(2, fig2)}`),
  part('4.1', 1, '<p>Name group <b>A</b>.</p>', lines('4.1', 1), 54),
  part('4.2', 1, '<p>Give <b>one</b> property that all electromagnetic waves have.</p>', lines('4.2', 1), 54),
  part('4.3', 2, '<p>A radio station broadcasts at a frequency of 9.0 × 10<sup>7</sup> Hz.</p><p>The speed of radio waves is 3.0 × 10<sup>8</sup> m/s.</p><p>Calculate the wavelength of the radio waves.</p>', calc('4.3', 100, 'Wavelength', 'm'), 54),
  turn);
seen('4.1', 1, 'em-spectrum', 'Figure 2 shows the electromagnetic spectrum in order of increasing frequency: radio waves, microwaves, A, visible light, ultraviolet, X-rays, gamma rays. Name group A.', 'Infrared [1]. Allow IR.');
seen('4.2', 1, 'em-spectrum', 'Give one property that all electromagnetic waves have.', 'Any one from: they travel at the same speed in a vacuum / in air, allow 3 × 10^8 m/s [1]; they are transverse [1]; they can travel through a vacuum [1]; they transfer energy from the source to an absorber [1]. Do not accept "they are all harmful" or "they travel at the speed of sound".');
seen('4.3', 2, 'em-spectrum', 'A radio station broadcasts at a frequency of 9.0 × 10^7 Hz. The speed of radio waves is 3.0 × 10^8 m/s. Calculate the wavelength of the radio waves.', 'Answer 3.3 (m), allow 3.33 or 10/3. 3.0 × 10^8 ÷ 9.0 × 10^7, allow λ = v ÷ f [1]. 3.3 [1]. 0.3 (f ÷ v) scores 0. Correct answer with no working scores 2.');

page(
  part('4.4', 2, '<p>Radio waves can produce an alternating current in the aerial of a radio.</p><p>Explain how.</p>', lines('4.4', 4), 54),
  part('4.5', 2, '<p>Ultraviolet radiation is more hazardous to the body than visible light.</p><p>Explain why.</p>', lines('4.5', 4), 54),
  part('4.6', 2, '<p>Microwaves are used to communicate with satellites.</p><p>Explain why microwaves are used rather than visible light.</p>', lines('4.6', 4), 54),
  qend(4, 10));
seen('4.4', 2, 'em-uses', 'Radio waves can produce an alternating current in the aerial of a radio. Explain how.', 'The radio waves are absorbed by the aerial / the electrons in the aerial [1]; they make the electrons oscillate (at the same frequency as the wave), which is an alternating current [1]. Allow "the oscillating electric field of the wave makes the electrons move back and forth" for both marks.');
seen('4.5', 2, 'em-uses', 'Ultraviolet radiation is more hazardous to the body than visible light. Explain why.', 'Ultraviolet has a higher frequency (shorter wavelength) so it transfers more energy, allow it is ionising [1]; it can damage skin cells / cause skin cancer / premature ageing of the skin, allow damage to the eyes [1]. Do not accept "it is radioactive".');
seen('4.6', 2, 'em-uses', 'Microwaves are used to communicate with satellites. Explain why microwaves are used rather than visible light.', 'Microwaves pass through the atmosphere (and clouds) without being absorbed or scattered much, allow they can travel through the atmosphere in all weathers [1]; visible light is absorbed / scattered / blocked by clouds, rain or dust in the atmosphere [1]. Ignore "microwaves travel faster".');

page(
  stem(5, '<p>A student uses a convex lens as a magnifying glass to look at an insect.</p>'),
  part('5.1', 2, '<p>The insect is 2.0 mm long. Its image is 7.0 mm long.</p><p>Calculate the magnification of the lens.</p><p>Use the Physics Equations Sheet.</p>', calc('5.1', 90, 'Magnification', ''), 54),
  part('5.2', 2, '<p>Describe the image formed by the magnifying glass.</p><p>Give <b>two</b> features.</p>', labelled('5.2', [['a', '1', 1], ['b', '2', 1]]), 54),
  qend(5, 4));
seen('5.1', 2, 'lenses', 'The insect is 2.0 mm long and its image is 7.0 mm long. Calculate the magnification of the lens (magnification = image height ÷ object height, on the equations sheet).', 'Answer 3.5. 7.0 ÷ 2.0 [1]. 3.5 [1]. A unit with the answer (e.g. 3.5 mm) loses the second mark. 0.29 (inverted) scores 0. Correct answer with no working scores 2.');
seen('5.2', 2, 'lenses', 'A convex lens is used as a magnifying glass to look at an insect (the insect is closer to the lens than its principal focus). Describe the image formed: give two features (answers in parts a and b).', 'Any two from: virtual [1]; upright / the right way up [1]; magnified / larger than the object [1]; on the same side of the lens as the object [1]. Do not accept "real" or "inverted"; a contradiction (e.g. "virtual and real") cancels the mark.');

page(
  stem(6, '<p>All objects emit infrared radiation.</p>'),
  part('6.1', 6, '<p>A student has a metal cube filled with hot water. Each side of the cube has a different surface: matt black, shiny black, matt white and shiny silver.</p><p>Plan an investigation to find out how the type of surface affects the amount of infrared radiation emitted.</p><p>Your plan should include how to make it a valid investigation.</p>', lines('6.1', 18), 70));
seen('6.1', 6, 'infrared-radiation', 'A metal cube (Leslie cube) filled with hot water has four different surfaces: matt black, shiny black, matt white and shiny silver. Plan an investigation to find out how the type of surface affects the amount of infrared radiation emitted, including how to make it a valid investigation.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a clear, logically sequenced plan that would give valid results: the measurement of infrared from each surface with a detector, the control variables named and how they are kept the same, and how the results are compared. Level 2 (3-4): a plan that would work, with the measurement described and at least one control variable, but with some steps missing or not in order. Level 1 (1-2): simple, unlinked statements, e.g. "measure each side"; the plan would not give valid results. Level 0: no relevant content. Indicative content: fill the cube with hot water (e.g. from a kettle) and put it on a heatproof mat; use an infrared detector / thermopile, allow a thermometer with a blackened bulb; place the detector the same distance from each surface (e.g. 10 cm, measured with a ruler); point it straight at the centre of the surface; take the reading for each surface in turn, quickly, so the water temperature is (almost) the same for each, allow check the water temperature with a thermometer / top it up; keep the room conditions the same / away from draughts and other heat sources; repeat and calculate a mean for each surface; compare the readings: the highest reading shows the best emitter (matt black expected, shiny silver the worst). Allow a method that measures how fast the water cools in separate identical cans painted with each surface, if the same volume and starting temperature of water are used.');

page(
  part('6.2', 2, '<p>The temperature of a cup of tea on a table stops changing after some time.</p><p>Explain why, in terms of the infrared radiation it absorbs and emits.</p>', lines('6.2', 4), 54),
  qend(6, 8),
  '<div class="over">END OF QUESTIONS</div>');
seen('6.2', 2, 'black-body', 'The temperature of a cup of tea on a table stops changing after some time. Explain why, in terms of the infrared radiation it absorbs and emits.', 'It absorbs radiation at the same rate as it emits radiation [1]; so there is no overall / net energy transfer and its temperature stays constant (it has reached the temperature of the room) [1]. Allow "the power absorbed equals the power emitted". Do not accept "it stops emitting radiation".');

// the equations a student is given in the exam (they must recall the rest, including wave speed = frequency × wavelength)
const EQ = [
  ['period = <span class="fr"><span>1</span><span>frequency</span></span>', '<i>T</i> = <span class="fr"><span>1</span><span><i>f</i></span></span>'],
  ['magnification = <span class="fr"><span>image height</span><span>object height</span></span>', ''],
  ['change in thermal energy = mass × specific heat capacity × temperature change', 'Δ<i>E</i> = <i>m</i> <i>c</i> Δθ'],
  ['thermal energy for a change of state = mass × specific latent heat', '<i>E</i> = <i>m</i> <i>L</i>'],
];
page(`<h3 class="eqsheet-h">Physics Equations Sheet</h3><p>The equations you need for this test. You are expected to recall wave speed = frequency × wavelength.</p><table class="tb aqt eqsheet">${EQ.map(([w, s], i) => `<tr><td>${i + 1}</td><td style="text-align:left">${w}</td><td>${s}</td></tr>`).join('')}</table>`);

build({
  title: 'Waves topic test', subject: 'physics', heading: 'Physics', ref: 'LM-PW', tier: 'Higher Tier &nbsp; Waves', set: 'Topic Test', time: '50 minutes', total: 45,
  markerTitle: 'Waves topic test: Physics, Higher Tier (AQA GCSE 8463, section 4.6 Waves)',
  materials: '<li>a ruler</li><li>a scientific calculator</li><li>the Physics Equations Sheet (the last page of this test).</li>',
  longAnswers: '<b>06.1</b>', covers: 'Waves: transverse and longitudinal waves, wave speed, reflection and refraction, the electromagnetic spectrum, lenses, visible light, and infrared and black body radiation',
  backName: 'physicsWaves', backConst: 'PHYSICS_WAVES', file: 'waves',
});
