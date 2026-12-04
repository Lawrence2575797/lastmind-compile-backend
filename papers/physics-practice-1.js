// LastMind's own practice paper: GCSE Physics Paper 1 (AQA 8463 style), Higher Tier, 100 marks.
// One source for both sides: run `node papers/physics-practice-1.js` to write the question pages (frontend) and the mark scheme (backend only).
const { seen, stem, part, lines, labelled, calc, ticks, fig, table, qend, turn, page, L, T, build } = require('./aqa-kit')('physics-practice-1');

// ---------- circuit symbols
const W = (d) => L(d, 1.8);
const cell = (x, y) => `${L(`M${x - 5} ${y - 14}V${y + 14}`, 2)}${L(`M${x + 5} ${y - 8}V${y + 8}`, 4)}`;
const meter = (x, y, s) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="#111" stroke-width="1.8"/>${T(x, y + 6, s, 'middle', 'style="font-size:15px"')}`;
const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="#111" stroke-width="1.8"/>${L(`M${x - 10} ${y - 10}l20 20m0 -20l-20 20`, 1.6)}`;
const box = (x, y) => `<rect x="${x - 20}" y="${y - 8}" width="40" height="16" fill="#fff" stroke="#111" stroke-width="1.8"/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#111"/>`;
const varRes = (x, y) => `${box(x, y)}${L(`M${x - 24} ${y + 14}L${x + 22} ${y - 14}`, 1.5)}${L(`M${x + 22} ${y - 14}l-9 1m9 -1l-3 8`, 1.5)}`;
const thermistor = (x, y) => `${box(x, y)}${L(`M${x - 30} ${y + 16}h8L${x + 24} ${y - 14}`, 1.5)}`;

// Figure 1: the specific heat capacity practical
const fig1 = `<svg width="560" height="250" viewBox="0 0 560 250">
<rect x="150" y="70" width="190" height="160" fill="#fff" stroke="#111" stroke-width="1.5"/>
${Array.from({ length: 22 }, (_, i) => L(`M${154 + i * 8.6} 74l-6 8`, 0.7)).join('')}
<rect x="168" y="90" width="154" height="124" fill="#d4d4d4" stroke="#111" stroke-width="1.8"/>
<rect x="200" y="40" width="16" height="120" fill="#fff" stroke="#111" stroke-width="1.5"/>${L('M204 40V20H150M212 40V28H150', 1.5)}
<rect x="270" y="18" width="10" height="150" rx="5" fill="#fff" stroke="#111" stroke-width="1.3"/><circle cx="275" cy="168" r="7" fill="#555"/><path d="M275 168V90" stroke="#555" stroke-width="3"/>
<rect x="30" y="6" width="120" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/>${T(90, 30, 'Joulemeter', 'middle')}
${L('M30 24H14V72H30', 1.5)}<rect x="30" y="58" width="120" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>${T(90, 78, 'Power supply', 'middle')}
${L('M280 40L400 30', 1.1)}${T(406, 35, 'Thermometer')}${L('M216 120L400 104', 1.1)}${T(406, 109, 'Heater')}${L('M310 190L400 176', 1.1)}${T(406, 172, 'Aluminium block')}${T(406, 191, '(mass 1.0 kg)')}${L('M336 214L400 226', 1.1)}${T(406, 231, 'Insulation')}</svg>`;

// Figure 2: the circuit for the lamp
const fig2 = `<svg width="440" height="248" viewBox="0 0 440 248">
${W('M60 40H205M215 40H380V91M380 119V170H284M256 170H160M120 170H60V40')}${cell(210, 40)}${meter(380, 105, 'A')}${lamp(270, 170)}${varRes(140, 170)}
${W('M245 170V215H256M284 215H295V170')}${meter(270, 215, 'V')}${dot(245, 170)}${dot(295, 170)}${T(140, 205, 'X', 'middle', 'style="font-weight:700"')}</svg>`;

// Figure 3: a grid for the I-V graph. x 0 to 6 V, y 0 to 0.35 A
function grid3() {
  let o = '';
  for (let i = 0; i <= 30; i++) { const x = 74 + i * 16; o += `<path d="M${x} 20V370" stroke="${i % 5 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 5 ? 0.7 : 1}"/>`; }
  for (let i = 0; i <= 35; i++) { const y = 20 + i * 10; o += `<path d="M74 ${y}H554" stroke="${i % 5 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 5 ? 0.7 : 1}"/>`; }
  o += L('M74 20V370', 1.8) + L('M74 370H554', 1.8);
  for (let i = 0; i <= 7; i++) o += T(66, 370 - i * 50 + 5, (i * 0.05).toFixed(2), 'end');
  for (let i = 0; i <= 6; i++) o += T(74 + i * 80, 390, i, 'middle');
  o += T(314, 416, 'Potential difference in volts', 'middle') + '<text transform="translate(20 195) rotate(-90)" text-anchor="middle">Current in amps</text>';
  return `<svg class="pp-plot" data-part="2.3" data-px="74,554,0,6,0.1" data-py="370,20,0,0.35,0.005" width="580" height="424" viewBox="0 0 580 424">${o}<g class="pp-pts"></g></svg>`;
}

// Figure 4: a thermistor and a fixed resistor in series
const fig4 = `<svg width="440" height="250" viewBox="0 0 440 250">
${W('M60 40H205M215 40H380V170H290M250 170H160M120 170H60V40')}${cell(210, 40)}${T(210, 22, '12 V', 'middle')}${thermistor(140, 170)}${box(270, 170)}
${W('M240 170V215H256M284 215H300V170')}${meter(270, 215, 'V')}${dot(240, 170)}${dot(300, 170)}${T(140, 205, 'Thermistor', 'middle')}${T(270, 150, '2.0 kΩ', 'middle')}</svg>`;

// Figure 5: heating ice. time 0 to 20 min, temperature -20 to 120 °C
function fig5() {
  const X = (t) => 80 + t * 22, Y = (c) => 280 - (c + 20) * 1.8; let o = '';
  for (let c = -20; c <= 120; c += 20) o += `<path d="M80 ${Y(c)}H520" stroke="#d5d5d5" stroke-width="0.8"/>` + T(72, Y(c) + 5, c < 0 ? '−' + -c : c, 'end');
  for (let t = 0; t <= 20; t += 2) o += `<path d="M${X(t)} 28V280" stroke="#d5d5d5" stroke-width="0.8"/>` + T(X(t), 300, t, 'middle');
  o += L(`M80 28V280H520`, 1.8) + L(`M${X(0)} ${Y(-20)}L${X(2)} ${Y(0)}L${X(7)} ${Y(0)}L${X(12)} ${Y(100)}L${X(18)} ${Y(100)}L${X(20)} ${Y(115)}`, 2.2);
  o += T(X(4.5), Y(0) - 10, 'P', 'middle', 'style="font-weight:700"') + T(X(15), Y(100) - 10, 'Q', 'middle', 'style="font-weight:700"');
  o += T(300, 326, 'Time in minutes', 'middle') + '<text transform="translate(26 154) rotate(-90)" text-anchor="middle">Temperature in °C</text>';
  return `<svg width="540" height="334" viewBox="0 0 540 334">${o}</svg>`;
}

// Figure 6: the activity of a radioactive sample. 0 to 16 days, 0 to 900 Bq; half-life 4 days
function fig6() {
  const X = (d) => 80 + d * 27, Y = (a) => 300 - a * 0.3; let o = '';
  for (let a = 0; a <= 900; a += 50) o += `<path d="M80 ${Y(a)}H512" stroke="${a % 100 ? '#e4e4e4' : '#bdbdbd'}" stroke-width="${a % 100 ? 0.6 : 0.9}"/>` + (a % 100 ? '' : T(72, Y(a) + 5, a, 'end'));
  for (let d = 0; d <= 16; d++) o += `<path d="M${X(d)} 30V300" stroke="${d % 2 ? '#e4e4e4' : '#bdbdbd'}" stroke-width="${d % 2 ? 0.6 : 0.9}"/>` + (d % 2 ? '' : T(X(d), 320, d, 'middle'));
  const p = []; for (let i = 0; i <= 64; i++) { const d = i / 4; p.push(`${X(d).toFixed(1)} ${Y(800 * Math.pow(0.5, d / 4)).toFixed(1)}`); }
  o += L('M80 30V300H512', 1.8) + L('M' + p.join('L'), 2.2);
  o += T(296, 346, 'Time in days', 'middle') + '<text transform="translate(24 165) rotate(-90)" text-anchor="middle">Activity in becquerels</text>';
  return `<svg width="530" height="354" viewBox="0 0 530 354">${o}</svg>`;
}

// ---------- the paper
page(
  '<p class="allq">Answer <b>all</b> questions in the spaces provided.</p>',
  stem(1, '<p>An electric kettle is used to heat water.</p>'),
  part('1.1', 1, '<p>Which energy store of the water increases when the kettle heats it?</p>', ticks('1.1', ['Chemical', 'Elastic potential', 'Gravitational potential', 'Thermal']), 34),
  part('1.2', 1, '<p>Write down the equation that links efficiency, total input energy transfer and useful output energy transfer.</p>', lines('1.2', 1), 54),
  part('1.3', 2, '<p>The kettle heats 1.2 kg of water from 20 °C to 100 °C.</p><p>The specific heat capacity of water is 4200 J/kg °C.</p><p>Calculate the energy transferred to the water.</p><p>Use the Physics Equations Sheet.</p>', calc('1.3', 90, 'Energy', 'J'), 54));
seen('1.1', 1, 'energy-stores', 'Which energy store of the water increases when the kettle heats it? Tick one box: Chemical / Elastic potential / Gravitational potential / Thermal.', 'Thermal [1].');
seen('1.2', 1, 'efficiency', 'Write down the equation that links efficiency, total input energy transfer and useful output energy transfer.', 'efficiency = useful output energy transfer ÷ total input energy transfer [1]. Allow the equation in symbols or rearranged correctly. Allow power instead of energy transfer. Do not accept the inverse.');
seen('1.3', 2, 'specific-heat-capacity', 'The kettle heats 1.2 kg of water from 20 °C to 100 °C. The specific heat capacity of water is 4200 J/kg °C. Calculate the energy transferred to the water (ΔE = m c Δθ, from the equations sheet).', 'Answer 403 200 (J). 1.2 × 4200 × 80 [1]. 403 200 [1]. Allow 403 000 or 4.03 × 10^5. Using 100 instead of 80 (504 000) scores 1. Correct answer with no working scores 2.');

page(
  part('1.4', 2, '<p>The power of the kettle is 2.2 kW.</p><p>The kettle was switched on for 240 seconds.</p><p>Calculate the energy supplied to the kettle.</p>', calc('1.4', 100, 'Energy', 'J'), 54),
  part('1.5', 2, '<p>Calculate the efficiency of the kettle.</p><p>Use your answers to Questions <b>01.3</b> and <b>01.4</b>.</p>', calc('1.5', 100, 'Efficiency', ''), 54),
  stem(1, `<p>A student investigated the specific heat capacity of aluminium.</p><p><b>Figure 1</b> shows the equipment used.</p>${fig(1, fig1)}`),
  part('1.6', 1, '<p>Why did the student put insulation around the aluminium block?</p>', lines('1.6', 2), 54));
seen('1.4', 2, 'power', 'The power of the kettle is 2.2 kW. The kettle was switched on for 240 seconds. Calculate the energy supplied to the kettle.', 'Answer 528 000 (J). 2200 × 240, allow E = P t with P in watts [1]. 528 000 [1]. Allow 5.28 × 10^5. 528 (kW not converted) scores 1. Correct answer with no working scores 2.');
seen('1.5', 2, 'efficiency', 'Calculate the efficiency of the kettle, using the answers to 1.3 (energy to the water) and 1.4 (energy supplied). Expected values 403 200 J and 528 000 J.', 'Answer 0.76, allow 76% (0.7636…). 403 200 ÷ 528 000 [1]. 0.76 or 76% [1]. Allow follow through from their 1.3 and 1.4 for both marks. An efficiency greater than 1 (100%) scores 1 at most for correct substitution. A % sign on a decimal value (0.76%) does not score the second mark.');
seen('1.6', 1, 'specific-heat-capacity', 'Figure 1: a 1.0 kg aluminium block with a heater and thermometer in holes, a joulemeter and power supply, and insulation wrapped round the block. Why did the student put insulation around the aluminium block?', 'To reduce (energy) transfer / dissipation to the surroundings, allow to reduce heat loss [1]. Allow “so less thermal energy is lost (to the surroundings)”. Ignore “to make it a fair test”.');

page(
  part('1.7', 3, '<p>The joulemeter showed that 18 000 J of energy was transferred to the block.</p><p>The temperature of the block increased from 21 °C to 39 °C.</p><p>The mass of the block was 1.0 kg.</p><p>Calculate the specific heat capacity of aluminium.</p>', calc('1.7', 120, 'Specific heat capacity', 'J/kg °C'), 54),
  part('1.8', 2, '<p>The accepted value for the specific heat capacity of aluminium is 900 J/kg °C.</p><p>Explain why the student’s value was higher than the accepted value.</p>', lines('1.8', 4), 54),
  qend(1, 14),
  turn);
seen('1.7', 3, 'specific-heat-capacity', '18 000 J of energy was transferred to a 1.0 kg aluminium block. Its temperature rose from 21 °C to 39 °C. Calculate the specific heat capacity of aluminium.', 'Answer 1000 (J/kg °C). Temperature change of 18 (°C) [1]. 18 000 = 1.0 × c × 18, or c = 18 000 ÷ (1.0 × 18) [1]. 1000 [1]. Using 39 (c = 461.5…) scores 1 for the rearrangement. Correct answer with no working scores 3.');
seen('1.8', 2, 'specific-heat-capacity', 'The accepted value for aluminium is 900 J/kg °C. The student’s value was 1000 J/kg °C. Explain why the student’s value was higher than the accepted value.', 'Some energy was transferred to the surroundings / to the thermometer, heater or insulation (not to the block), allow energy lost or wasted [1]; so the temperature rise was smaller than expected for the energy measured / the energy used in the calculation was more than the energy that heated the block [1]. Also allow: poor thermal contact between heater or thermometer and the block, so the thermometer read lower than the block temperature [1], for the first mark only. Ignore human / reading error.');

page(
  stem(2, `<p>A student investigated how the current in a filament lamp changes with the potential difference across it.</p><p><b>Figure 2</b> shows the circuit used.</p>${fig(2, fig2)}`),
  part('2.1', 1, '<p>Name component <b>X</b>.</p>', lines('2.1', 1), 54),
  part('2.2', 1, '<p>Write down the equation that links current (<i>I</i>), potential difference (<i>V</i>) and resistance (<i>R</i>).</p>', lines('2.2', 1), 54),
  stem(2, `<p><b>Table 1</b> shows the results.</p>${table(1, ['Potential difference in volts', 'Current in amps'], [['0.0', '0.00'], ['1.0', '0.10'], ['2.0', '0.17'], ['3.0', '0.22'], ['4.0', '0.26'], ['5.0', '0.29'], ['6.0', '0.31']])}`));
seen('2.1', 1, 'iv-characteristics', 'Figure 2 is a circuit with a cell, an ammeter, a filament lamp with a voltmeter across it, and component X: a rectangle with a diagonal arrow through it. Name component X.', 'Variable resistor [1]. Allow rheostat. Do not accept resistor alone.');
seen('2.2', 1, 'resistance', 'Write down the equation that links current (I), potential difference (V) and resistance (R).', 'V = I R [1]. Allow any correct rearrangement, in words or symbols.');

page(
  part('2.3', 3, '<p>Complete <b>Figure 3</b>.</p><p>You should:</p><ul class="meth"><li>plot the data from <b>Table 1</b></li><li>draw a line of best fit.</li></ul>', fig(3, grid3()), 50));
seen('2.3', 3, 'iv-characteristics', 'Complete Figure 3: a grid with potential difference (0 to 6 V) on the x-axis and current (0 to 0.35 A) on the y-axis. Plot the data from Table 1: (0, 0), (1.0, 0.10), (2.0, 0.17), (3.0, 0.22), (4.0, 0.26), (5.0, 0.29), (6.0, 0.31), and draw a line of best fit.', 'All seven points correct, each within half a small square (0.1 V, 0.005 A) [2]; five or six points correct [1]. A smooth curve through the origin passing close to the points, getting less steep as the potential difference increases [1]. Do not accept a straight line of best fit, or points joined dot to dot with straight segments.');

page(
  part('2.4', 2, '<p>Calculate the resistance of the lamp when the potential difference across it is 6.0 V.</p>', calc('2.4', 100, 'Resistance', 'Ω'), 54),
  part('2.5', 3, '<p>Explain why the resistance of the lamp increases as the potential difference across it increases.</p>', lines('2.5', 6), 54),
  part('2.6', 2, '<p>Calculate the charge that flows through the lamp in 2 minutes when the potential difference across it is 6.0 V.</p>', calc('2.6', 100, 'Charge', 'C'), 54),
  qend(2, 12));
seen('2.4', 2, 'resistance', 'From Table 1, the current in the lamp is 0.31 A when the potential difference is 6.0 V. Calculate the resistance of the lamp at 6.0 V.', 'Answer 19 (Ω), allow 19.4 or 19.35. 6.0 ÷ 0.31 [1]. 19 [1]. Correct answer with no working scores 2. 0.052 (I ÷ V) scores 0.');
seen('2.5', 3, 'iv-characteristics', 'Explain why the resistance of the filament lamp increases as the potential difference across it increases.', 'The current increases so the temperature of the filament increases [1]; the ions / atoms (in the metal) vibrate more [1]; so electrons collide with them more often / their flow is opposed more [1]. Do not accept electrons colliding with each other, or with protons. Allow particles for the second mark only if it is clear they are in the filament.');
seen('2.6', 2, 'circuits-charge', 'The current in the lamp at 6.0 V is 0.31 A. Calculate the charge that flows through the lamp in 2 minutes.', 'Answer 37 (C), allow 37.2. 0.31 × 120, allow Q = I t with t = 120 s [1]. 37 [1]. 0.62 (minutes not converted) scores 1. Correct answer with no working scores 2.');

page(
  stem(3, `<p><b>Figure 4</b> shows a circuit used to switch on a heater when a room gets cold.</p>${fig(4, fig4)}`),
  part('3.1', 1, '<p>How does the resistance of the thermistor change when its temperature increases?</p>', lines('3.1', 1), 54),
  part('3.2', 1, '<p>At 20 °C the resistance of the thermistor is 4.0 kΩ.</p><p>Calculate the total resistance of the circuit at 20 °C.</p>', calc('3.2', 50, 'Total resistance', 'kΩ'), 54),
  part('3.3', 2, '<p>Calculate the current in the circuit at 20 °C.</p>', calc('3.3', 90, 'Current', 'A'), 54));
seen('3.1', 1, 'thermistors-ldrs', 'How does the resistance of a thermistor change when its temperature increases?', 'It decreases [1].');
seen('3.2', 1, 'series-parallel', 'Figure 4: a 12 V cell in series with a thermistor and a 2.0 kΩ fixed resistor, with a voltmeter across the fixed resistor. At 20 °C the thermistor’s resistance is 4.0 kΩ. Calculate the total resistance of the circuit at 20 °C.', '6.0 kΩ, allow 6000 Ω [1].');
seen('3.3', 2, 'series-parallel', 'A 12 V supply drives current through a total resistance of 6.0 kΩ (thermistor 4.0 kΩ and fixed resistor 2.0 kΩ in series). Calculate the current in the circuit.', 'Answer 0.002 (A), allow 2 mA or 2.0 × 10^-3 A. 12 ÷ 6000, allow follow through from their total resistance [1]. 0.002 [1]. 2 (kΩ not converted, with the unit A) scores 1. Correct answer with no working scores 2.');

page(
  part('3.4', 2, '<p>Calculate the potential difference across the 2.0 kΩ resistor at 20 °C.</p>', calc('3.4', 90, 'Potential difference', 'V'), 54),
  part('3.5', 3, '<p>The temperature of the room increases.</p><p>Explain what happens to the reading on the voltmeter.</p>', lines('3.5', 6), 54),
  part('3.6', 2, '<p>Calculate the power transferred by the 2.0 kΩ resistor at 20 °C.</p>', calc('3.6', 90, 'Power', 'W'), 54),
  qend(3, 11),
  turn);
seen('3.4', 2, 'series-parallel', 'The current is 0.002 A. Calculate the potential difference across the 2.0 kΩ resistor at 20 °C.', 'Answer 4.0 (V). 0.002 × 2000, allow follow through from their current, or the ratio method 12 × 2.0/6.0 [1]. 4.0 [1]. Correct answer with no working scores 2.');
seen('3.5', 3, 'thermistors-ldrs', 'In the series circuit (12 V, thermistor, 2.0 kΩ fixed resistor, voltmeter across the fixed resistor) the temperature of the room increases. Explain what happens to the reading on the voltmeter.', 'The resistance of the thermistor decreases [1]; so the total resistance decreases and the current increases, or the thermistor takes a smaller share of the (12 V) potential difference [1]; so the reading on the voltmeter increases [1]. The third mark needs a correct reason. Ignore the heater.');
seen('3.6', 2, 'electrical-power', 'The current in the 2.0 kΩ resistor is 0.002 A (potential difference across it 4.0 V). Calculate the power transferred by the resistor.', 'Answer 0.008 (W), allow 8 mW or 8 × 10^-3 W. 0.002² × 2000, or 4.0 × 0.002, or 4.0²/2000 [1]. 0.008 [1]. Allow follow through from their current or potential difference. Correct answer with no working scores 2.');

page(
  stem(4, '<p>Homes in the UK are supplied with electricity from the mains.</p>'),
  part('4.1', 1, '<p>Which row gives the frequency and the potential difference of the UK mains supply?</p>', ticks('4.1', ['50 Hz and 230 V', '50 Hz and 400 kV', '230 Hz and 50 V', '60 Hz and 120 V']), 34),
  part('4.2', 2, '<p>A man touches a live wire while standing on the ground.</p><p>Explain why he gets an electric shock.</p>', lines('4.2', 4), 54),
  stem(4, '<p>Electricity is transmitted around the country by the National Grid.</p>'),
  part('4.3', 3, '<p>Explain why the National Grid uses step-up transformers between power stations and the transmission cables.</p>', lines('4.3', 6), 54));
seen('4.1', 1, 'mains-electricity', 'Which gives the frequency and the potential difference of the UK mains supply? Tick one box: 50 Hz and 230 V / 50 Hz and 400 kV / 230 Hz and 50 V / 60 Hz and 120 V.', '50 Hz and 230 V [1].');
seen('4.2', 2, 'mains-electricity', 'A man touches a live wire while standing on the ground. Explain why he gets an electric shock.', 'The live wire is at a high potential (230 V) and his body / the ground is at 0 V, so there is a (large) potential difference across his body [1]; so a current flows through him (to earth) [1]. Ignore electricity flows through him for the second mark; allow charge flows.');
seen('4.3', 3, 'national-grid', 'Explain why the National Grid uses step-up transformers between power stations and the transmission cables.', 'Step-up transformers increase the potential difference [1]; which decreases the current (for the same power) [1]; so less energy is transferred / lost (by heating) in the cables, so the system is more efficient [1]. Do not accept that no energy is lost. Ignore references to resistance of the cables changing.');

page(
  part('4.4', 1, '<p>Write down the equation that links current (<i>I</i>), potential difference (<i>V</i>) and power (<i>P</i>).</p>', lines('4.4', 1), 54),
  part('4.5', 2, '<p>A power station transmits 400 MW of power at a potential difference of 400 kV.</p><p>Calculate the current in the transmission cables.</p>', calc('4.5', 100, 'Current', 'A'), 54),
  part('4.6', 3, '<p>A 2.8 kW heater is used for 30 minutes.</p><p>Electricity costs 28p per kilowatt-hour (kWh).</p><p>Calculate the cost of using the heater.</p>', calc('4.6', 120, 'Cost', 'p'), 54),
  qend(4, 12));
seen('4.4', 1, 'electrical-power', 'Write down the equation that links current (I), potential difference (V) and power (P).', 'P = V I [1]. Allow any correct rearrangement, in words or symbols. Do not accept P = I²R for this mark.');
seen('4.5', 2, 'national-grid', 'A power station transmits 400 MW of power at a potential difference of 400 kV. Calculate the current in the transmission cables.', 'Answer 1000 (A). 400 000 000 ÷ 400 000, allow 400 × 10^6 / 400 × 10^3 [1]. 1000 [1]. Allow 1 × 10^3 A or 1 kA. Correct answer with no working scores 2.');
seen('4.6', 3, 'electrical-power', 'A 2.8 kW heater is used for 30 minutes. Electricity costs 28p per kWh. Calculate the cost of using the heater.', 'Answer 39 (p), allow 39.2 or £0.39. 2.8 × 0.5 [1]. = 1.4 (kWh) [1]. 1.4 × 28 = 39 (p) [1]. Using 30 hours (84 kWh, 2352 p) scores 1 for the multiplication by 28 used correctly. Correct answer with no working scores 3.');

page(
  stem(5, '<p>A student found the density of a small stone with an irregular shape.</p>'),
  part('5.1', 4, '<p>Describe a method the student could use to find the density of the stone.</p>', lines('5.1', 9), 54),
  part('5.2', 3, '<p>The mass of the stone was 156 g.</p><p>The volume of the stone was 60 cm<sup>3</sup>.</p><p>Calculate the density of the stone in kg/m<sup>3</sup>.</p>', calc('5.2', 120, 'Density', 'kg/m<sup>3</sup>'), 54));
seen('5.1', 4, 'density', 'Describe a method the student could use to find the density of a small stone with an irregular shape.', 'Measure the mass of the stone using a (top pan) balance [1]; part fill a measuring cylinder with water and record the volume, or fill a eureka / displacement can to the spout [1]; put the stone in (gently) and record the new volume, or collect the displaced water in a measuring cylinder [1]; the volume of the stone is the increase in volume / the volume of water displaced [1]; density = mass ÷ volume [1]. Max 4. Measuring the dimensions of the stone with a ruler scores 0 for the volume marks.');
seen('5.2', 3, 'density', 'The mass of a stone was 156 g and its volume was 60 cm³. Calculate the density of the stone in kg/m³.', 'Answer 2600 (kg/m³). 156 ÷ 60 [1]. = 2.6 (g/cm³) [1]. 2600 (kg/m³) [1]. Or: 0.156 kg and 6.0 × 10^-5 m³ [1]; 0.156 ÷ 0.00006 [1]; 2600 [1]. 2.6 given as the final answer scores 2. Correct answer with no working scores 3.');

page(
  stem(5, `<p>A block of ice was heated at a constant rate.</p><p><b>Figure 5</b> shows how the temperature changed.</p>${fig(5, fig5())}`),
  part('5.3', 2, '<p>Explain why the temperature did not change during section <b>P</b>.</p>', lines('5.3', 4), 54),
  part('5.4', 2, '<p>The mass of the ice was 0.50 kg.</p><p>The specific latent heat of fusion of ice is 334 000 J/kg.</p><p>Calculate the energy needed to melt the ice.</p><p>Use the Physics Equations Sheet.</p>', calc('5.4', 90, 'Energy', 'J'), 54));
seen('5.3', 2, 'latent-heat', 'Figure 5 is a graph of temperature against time as a block of ice is heated at a constant rate. It rises from −20 °C to 0 °C, stays level at 0 °C (section P), rises to 100 °C, then stays level at 100 °C (section Q). Explain why the temperature did not change during section P.', 'The ice was melting / changing state [1]; the energy was used to break bonds / overcome forces between the particles, or increases the (potential) energy of the particles, not their kinetic energy [1]. Allow internal energy increases without the temperature changing for the second mark if linked to bonds or potential energy.');
seen('5.4', 2, 'latent-heat', 'The mass of the ice was 0.50 kg. The specific latent heat of fusion of ice is 334 000 J/kg. Calculate the energy needed to melt the ice (E = m L).', 'Answer 167 000 (J). 0.50 × 334 000 [1]. 167 000 [1]. Allow 1.67 × 10^5 J or 167 kJ. Correct answer with no working scores 2.');

page(
  part('5.5', 2, '<p>Compare the arrangement and the movement of the particles in ice with the particles in water.</p>', lines('5.5', 4), 54),
  qend(5, 13),
  stem(6, '<p>A gas is sealed inside a container.</p>'),
  part('6.1', 3, '<p>Explain how the particles of the gas exert a pressure on the walls of the container.</p>', lines('6.1', 6), 54));
seen('5.5', 2, 'changes-of-state', 'Compare the arrangement and the movement of the particles in ice with the particles in water.', 'Arrangement: in ice the particles are in a regular pattern / fixed positions, in water they are random / irregular (but still close together) [1]. Movement: in ice the particles vibrate (about fixed positions), in water they move around / slide past each other [1]. Each mark needs both states. Do not accept that the particles in water are far apart.');
seen('6.1', 3, 'gas-pressure', 'A gas is sealed inside a container. Explain how the particles of the gas exert a pressure on the walls of the container.', 'The particles are moving (randomly / at high speed) [1]; they collide with the walls (of the container) [1]; exerting a force (on the walls); pressure is the force per unit area / the total force acts at right angles over the area of the walls [1]. Do not accept particles colliding with each other as the cause of pressure.');

page(
  part('6.2', 3, '<p>The gas has a volume of 0.024 m<sup>3</sup> and a pressure of 100 kPa.</p><p>The gas is compressed slowly to a volume of 0.015 m<sup>3</sup>.</p><p>The temperature of the gas stays the same.</p><p>Calculate the new pressure of the gas.</p>', calc('6.2', 120, 'Pressure', 'kPa'), 54),
  part('6.3', 2, '<p>When a bicycle pump is used quickly, the air inside it gets warmer.</p><p>Explain why.</p>', lines('6.3', 4), 54),
  qend(6, 8),
  turn);
seen('6.2', 3, 'pressure-volume', 'A gas has a volume of 0.024 m³ and a pressure of 100 kPa. It is compressed slowly to 0.015 m³ at constant temperature. Calculate the new pressure.', 'Answer 160 (kPa). p V = constant, or p1 V1 = p2 V2 [1]. 100 × 0.024 = p × 0.015 [1]. 160 [1]. Allow 160 000 Pa. Answers of 62.5 (inverted) score 1. Correct answer with no working scores 3.');
seen('6.3', 2, 'pressure-volume', 'When a bicycle pump is used quickly, the air inside it gets warmer. Explain why.', 'Work is done on the gas (by pushing the piston) [1]; which increases the internal energy / the (kinetic) energy of the particles, so the temperature increases [1]. Ignore friction.');

page(
  stem(7, '<p>Atoms contain protons, neutrons and electrons.</p>'),
  part('7.1', 2, '<p>Give the relative charge of each particle.</p>', labelled('7.1', [['proton', 'Proton'], ['neutron', 'Neutron'], ['electron', 'Electron']])),
  stem(7, '<p>Scientists’ model of the atom has changed over time. The plum pudding model was replaced after the results of the alpha particle scattering experiment.</p><p>In the experiment, alpha particles were fired at a very thin sheet of gold foil.</p>'),
  part('7.2', 6, '<p>Describe the plum pudding model and the nuclear model of the atom.</p><p>Explain how the results of the alpha particle scattering experiment led scientists to replace the plum pudding model with the nuclear model.</p>', lines('7.2', 18), 70));
seen('7.1', 2, 'nuclear-atom', 'Give the relative charge of a proton, a neutron and an electron.', 'Proton +1, neutron 0, electron −1. All three correct [2]; two correct [1]. Allow positive, no charge / neutral, negative.');
seen('7.2', 6, 'atom-models', 'Describe the plum pudding model and the nuclear model of the atom. Explain how the results of the alpha particle scattering experiment (alpha particles fired at a very thin sheet of gold foil) led scientists to replace the plum pudding model with the nuclear model.',
  'LEVEL OF RESPONSE. Level 3 (5-6): both models described accurately, and the results clearly and logically linked to the features of the nuclear model they show. Level 2 (3-4): both models described, with some results linked to a conclusion; or one model and the results well linked. Level 1 (1-2): simple statements about the models or the results, not linked. Level 0: no relevant content. Indicative content. Plum pudding: a ball of positive charge with (negative) electrons embedded / spread through it; mass spread evenly through the atom. Nuclear model: a small, dense, positively charged nucleus at the centre, containing most of the mass; electrons orbit the nucleus (at a distance); the atom is mostly empty space. Results and conclusions: most alpha particles passed straight through, so the atom is mostly empty space; some were deflected (through small angles), so the centre is positively charged and repels the (positive) alpha particles; a very few bounced back / were deflected through large angles, so the mass and charge are concentrated in a very small nucleus; the plum pudding model predicted that all the alpha particles would pass through with little or no deflection. Later work showed the electrons are in shells at fixed distances, which may be credited but is not needed.');

page(
  stem(7, '<p>Radon-222 is a radioactive isotope. It decays by emitting an alpha particle.</p>'),
  part('7.3', 2, '<p>Complete the nuclear equation for the decay of radon-222.</p>', '<div class="nuc"><span class="nuc-l"><sup>222</sup><sub>86</sub>Rn → <sup>218</sup><sub>84</sub>Po +</span><span class="nuc-b"><span class="pp-ans pp-ans-cell" data-part="7.3" data-sub="mass number"></span><span class="pp-ans pp-ans-cell" data-part="7.3" data-sub="atomic number"></span></span><span class="nuc-l">He</span><span class="nuc-k"><span>← mass number</span><span>← atomic number</span></span></div>', 50),
  stem(7, `<p><b>Figure 6</b> shows how the activity of a sample of a different radioactive isotope changes with time.</p>${fig(6, fig6())}`),
  part('7.4', 1, '<p>Determine the half-life of the isotope.</p><p>Use <b>Figure 6</b>.</p>', calc('7.4', 16, 'Half-life', 'days'), 54));
seen('7.3', 2, 'radioactive-decay', 'Complete the nuclear equation for the decay of radon-222 by alpha emission: 222/86 Rn → 218/84 Po + ?/? He. Give the mass number and the atomic number of the helium nucleus.', 'Mass number 4 [1]. Atomic number 2 [1].');
seen('7.4', 1, 'half-life', 'Figure 6 is a curve of activity (becquerels) against time (days), starting at 800 Bq at 0 days and halving every 4 days (400 at 4, 200 at 8, 100 at 12, 50 at 16). Determine the half-life of the isotope.', '4 (days) [1]. Allow 3.8 to 4.2.');

page(
  part('7.5', 2, '<p>Calculate the activity of the sample after 20 days.</p>', calc('7.5', 100, 'Activity', 'Bq'), 54),
  part('7.6', 4, '<p>Radon is a gas found in the air in some homes. It emits alpha radiation.</p><p>Explain why radon gas inside a home is a greater hazard to the people living there than a source of alpha radiation outside their bodies.</p>', lines('7.6', 8), 54),
  qend(7, 17),
  turn);
seen('7.5', 2, 'half-life', 'The sample starts at 800 Bq and its half-life is 4 days. Calculate the activity of the sample after 20 days.', 'Answer 25 (Bq). 20 days is 5 half-lives, or 800 ÷ 2^5, or 800 → 400 → 200 → 100 → 50 → 25 shown [1]. 25 [1]. Allow follow through from their half-life in 7.4. Correct answer with no working scores 2.');
seen('7.6', 4, 'radiation-hazards', 'Radon is a gas found in the air in some homes and emits alpha radiation. Explain why radon gas inside a home is a greater hazard to the people living there than a source of alpha radiation outside their bodies.', 'Any four from: radon is breathed in, so the source is inside the body / this is contamination (not just irradiation) [1]; alpha radiation outside the body is stopped by the skin / clothing / a few cm of air, so it cannot reach living cells [1]; alpha is (very) strongly ionising [1]; inside the body it is absorbed by / ionises cells close to it, e.g. in the lungs [1]; this can damage DNA / cause mutations / cancer [1]; the exposure continues for as long as the gas is in the body / home [1]. Do not accept that alpha is the most penetrating.');

page(
  stem(8, '<p>Nuclear power stations use the fission of uranium-235 to generate electricity.</p>'),
  part('8.1', 3, '<p>Describe what happens during the fission of a uranium-235 nucleus.</p>', lines('8.1', 6), 54),
  stem(8, `<p>A government is choosing between building one nuclear power station or several wind farms.</p><p><b>Table 2</b> shows information about the two choices.</p>${table(2, ['', 'Nuclear power station', 'Wind farms'], [['Maximum power output in MW', '3200', '3200 in total'], ['Average percentage of the maximum power produced over a year', '90', '35'], ['Time to build in years', '10 to 15', '2 to 4'], ['Cost to build in £ billion', '25', '11'], ['Working life in years', '60', '25'], ['Land area needed in km²', '2', '450 (some at sea)'], ['Carbon dioxide released while generating', 'None', 'None']])}`));
seen('8.1', 3, 'fission-fusion', 'Describe what happens during the fission of a uranium-235 nucleus.', 'The nucleus absorbs a neutron, allow a neutron hits the nucleus [1]; it (becomes unstable and) splits into two smaller nuclei, allow daughter nuclei [1]; two or three neutrons are released (as well as gamma rays) [1]; energy is released / the products have kinetic energy [1]. Max 3. Do not accept the atom splitting into protons and neutrons. Ignore chain reaction unless it contradicts.');

page(
  part('8.2', 6, '<p>Evaluate the use of a nuclear power station and the use of wind farms to generate the electricity.</p><p>Use <b>Table 2</b> and your own knowledge.</p>', lines('8.2', 20), 70),
  qend(8, 9));
seen('8.2', 6, 'energy-resources', 'A government is choosing between one nuclear power station and several wind farms. Table 2 (nuclear / wind farms): maximum power output 3200 MW / 3200 MW in total; average percentage of the maximum produced over a year 90 / 35; time to build 10 to 15 years / 2 to 4 years; cost to build £25 billion / £11 billion; working life 60 / 25 years; land area 2 km² / 450 km² (some at sea); carbon dioxide released while generating: none / none. Evaluate the use of a nuclear power station and the use of wind farms, using Table 2 and own knowledge.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a detailed and coherent evaluation, with advantages and disadvantages of both choices, using the table and own knowledge, logically linked to a justified judgement. Level 2 (3-4): some advantages and / or disadvantages of both choices, with some linking; a judgement may be missing or weakly supported. Level 1 (1-2): simple statements about one or both choices, not linked; uses the table without comment. Level 0: no relevant content. Indicative content. Nuclear for: produces 90% of its maximum on average, about 2900 MW against about 1100 MW for the wind farms (2.6 times as much energy); reliable, generates whatever the weather and can meet the base demand; works for 60 years; small land area; no carbon dioxide while generating. Nuclear against: costs more to build and takes much longer, so its electricity comes later; produces radioactive waste that must be stored safely for a very long time; risk of a major accident; decommissioning is expensive; uranium is non-renewable. Wind for: renewable; quicker and cheaper to build; no fuel cost; no waste; no carbon dioxide while generating. Wind against: unreliable, depends on the wind speed, so output is low and cannot be increased on demand; backup or storage needed; a shorter life, so would need to be replaced more than twice over 60 years; a very large land area; visual impact / noise / effect on birds. Judgement: any justified conclusion, e.g. nuclear for a reliable supply or wind for a faster, cheaper, renewable supply, or a combination.');

page(
  stem(9, '<p>A student rubbed a polythene rod with a cloth. The rod became negatively charged.</p>'),
  part('9.1', 2, '<p>Explain how the rod became negatively charged.</p>', lines('9.1', 4), 54),
  part('9.2', 2, '<p>The student held the rod near a small polystyrene ball hanging from a thread. The ball also had a negative charge.</p><p>Describe and explain what happened to the ball.</p>', lines('9.2', 4), 54),
  qend(9, 4),
  '<div class="over">END OF QUESTIONS</div>');
seen('9.1', 2, 'static-electricity', 'A polythene rod was rubbed with a cloth and became negatively charged. Explain how the rod became negatively charged.', 'Electrons were transferred (by friction) [1]; from the cloth to the rod [1]. Any mention of positive charges / protons moving scores 0 for the second mark.');
seen('9.2', 2, 'static-electricity', 'The negatively charged rod was held near a small negatively charged polystyrene ball hanging from a thread. Describe and explain what happened to the ball.', 'The ball moved away from the rod / was repelled [1]; because like (negative) charges repel, allow it is in the electric field of the rod and experiences a (non-contact) force away from it [1].');

// the equations a student is given in the exam (they must recall the rest)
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
  title: 'Practice Paper 1', subject: 'physics', heading: 'Physics', ref: 'LM-P1H', tier: 'Higher Tier &nbsp; Paper 1', time: '1 hour 45 minutes', total: 100,
  markerTitle: 'Practice Paper 1: Physics, Paper 1, Higher Tier (AQA GCSE 8463)',
  materials: '<li>a ruler</li><li>a scientific calculator</li><li>the Physics Equations Sheet (the last page of this paper).</li>',
  longAnswers: '<b>07.2</b> and <b>08.2</b>', covers: 'Energy, Electricity, Particle model of matter, and Atomic structure',
  backName: 'physicsPractice1', backConst: 'PHYSICS_PRACTICE_1',
});
