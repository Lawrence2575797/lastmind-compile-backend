// LastMind's own practice paper: GCSE Biology Paper 1 (AQA 8461 style), Higher Tier, 100 marks.
// One source for both sides: run `node papers/biology-practice-1.js` to write the question pages (frontend) and the mark scheme (backend only).
const { seen, stem, part, lines, labelled, calc, ticks, fig, table, qend, turn, page, L, T, build } = require('./aqa-kit')('biology-practice-1');

// ---------- figures
const fig1 = `<svg width="560" height="226" viewBox="0 0 560 226">
<g fill="#fff" stroke="#111" stroke-width="3">
<path d="M70 28L250 22L276 62L250 100L72 104L46 66Z"/><path d="M250 22L440 26L470 64L446 102L250 100L276 62Z"/>
<path d="M72 104L250 100L262 140L244 178L80 182L50 142Z"/><path d="M250 100L446 102L466 142L440 180L244 178L262 140Z"/></g>
<g fill="none" stroke="#111" stroke-width="1"><path d="M76 34L246 28L268 62L246 94L76 98L54 66Z"/><path d="M256 28L436 32L462 64L442 96L256 94L283 62Z"/><path d="M78 110L246 106L255 140L240 172L84 176L58 142Z"/><path d="M256 106L442 108L458 142L436 174L251 172L269 140Z"/></g>
<g fill="#c9c9c9" stroke="#111" stroke-width="1.2"><ellipse cx="105" cy="82" rx="15" ry="10"/><ellipse cx="402" cy="46" rx="15" ry="10"/><ellipse cx="120" cy="124" rx="15" ry="10"/><ellipse cx="410" cy="158" rx="15" ry="10"/></g>
${L('M402 46L512 34', 1.1)}${T(518, 39, 'A')}${L('M464.5 148L512 160', 1.1)}${T(518, 165, 'B')}
${T(170, 146, 'Cell X', 'middle')}
${L('M50 186L50 206M262 186L262 206M50 198L262 198', 1.1)}${L('M56 194L50 198L56 202M256 194L262 198L256 202', 1.1)}${T(156, 218, '84 mm', 'middle')}</svg>`;

// Figure 2: a grid to plot on. x 0 to 0.8, y -20 to 20
function grid2() {
  let o = '';
  for (let i = 0; i <= 40; i++) { const x = 74 + i * 12; o += `<path d="M${x} 20V420" stroke="${i % 5 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 5 ? 0.7 : 1}"/>`; }
  for (let i = 0; i <= 40; i++) { const y = 20 + i * 10; o += `<path d="M74 ${y}H554" stroke="${i % 5 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 5 ? 0.7 : 1}"/>`; }
  o += L('M74 20V420', 1.8) + L('M74 220H554', 1.8);
  for (let v = -20; v <= 20; v += 5) o += T(66, 220 - v * 10 + 5, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v), 'end');
  for (let i = 0; i <= 8; i++) o += T(74 + i * 60, 438, (i / 10).toFixed(1), 'middle');
  o += T(314, 464, 'Concentration of sugar solution in mol/dm³', 'middle') + '<text transform="translate(22 220) rotate(-90)" text-anchor="middle">Percentage change in mass</text>';
  return `<svg class="pp-plot" data-part="2.4" data-px="74,554,0,0.8,0.02" data-py="420,20,-20,20,0.5" width="580" height="472" viewBox="0 0 580 472">${o}<g class="pp-pts"></g></svg>`;
}
const tube = (x, f) => `<path d="M${x} 46V150a14 14 0 0 0 28 0V46" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M${x + 1.5} 92V150a12.5 12.5 0 0 0 25 0V92Z" fill="${f}"/>${L(`M${x - 4} 46H${x + 32}`, 1.5)}`;
const fig3 = `<svg width="560" height="194" viewBox="0 0 560 194"><path d="M150 66V182H400V66" fill="none" stroke="#111" stroke-width="2"/><path d="M151 82H399V181H151Z" fill="#eef3f6"/>${L('M151 82H399', 1)}
${tube(180, '#e4e4e4')}${tube(236, '#d2d2d2')}${tube(292, '#f2f2f2')}
<rect x="352" y="18" width="10" height="130" rx="5" fill="#fff" stroke="#111" stroke-width="1.3"/><circle cx="357" cy="148" r="8" fill="#555"/><path d="M357 148V70" stroke="#555" stroke-width="3"/>
${L('M362 40H424', 1.1)}${T(430, 45, 'Thermometer')}${L('M385 120H424', 1.1)}${T(430, 118, 'Water bath')}${T(430, 137, 'at 35 °C')}
${L('M194 104L128 84', 1.1)}${T(122, 88, 'Starch solution', 'end')}${L('M250 132L128 124', 1.1)}${T(122, 128, 'Amylase solution', 'end')}${L('M306 152L306 172L128 164', 1.1).replace('M306 152L306 172L128 164', 'M304 154L128 166')}${T(122, 170, 'Buffer solution', 'end')}</svg>`;

const fig4 = `<svg width="540" height="316" viewBox="0 14 540 316">
<path d="M150 128C120 150 112 205 138 250C165 296 225 322 262 326C306 316 356 262 366 206C372 168 360 138 336 124Z" fill="#cfcfcf" stroke="#111" stroke-width="1.8"/>
<path d="M206 130V70C206 40 228 22 258 22C292 22 314 42 314 66V74H290V68C290 54 276 46 258 46C240 46 230 56 230 72V130Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
<path d="M150 134V66H178V134Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
<path d="M240 196V112C240 98 250 92 264 92H378V116H270C266 116 264 118 264 122V196Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
<path d="M390 138H340V160H390" fill="#fff" stroke="#111" stroke-width="1.6"/>
<path d="M146 150C150 130 172 124 196 128C216 132 226 142 226 156C226 176 206 190 182 190C156 190 140 176 146 150Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
<path d="M282 152C284 136 300 130 318 132C338 134 350 146 350 160C350 178 334 190 314 190C294 190 280 174 282 152Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
<path d="M145 202C168 196 206 196 240 188C252 186 258 190 260 198C262 236 254 272 244 298C206 290 170 268 154 238C148 226 145 214 145 202Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
<path d="M288 200C302 196 322 196 334 200C334 226 318 256 290 280C284 258 284 224 288 200Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
<path d="M341 139V159" stroke="#fff" stroke-width="5"/><path d="M152 133H176" stroke="#fff" stroke-width="4"/><path d="M242 194H262" stroke="#fff" stroke-width="5"/>
${L('M350 104L430 84', 1.1)}${T(436, 89, 'P')}${L('M306 232L430 250', 1.1)}${T(436, 255, 'Q')}${L('M164 90L96 84', 1.1)}${T(90, 89, 'Vena cava', 'end')}${L('M222 60L150 30', 1.1)}${T(144, 32, 'Aorta', 'end')}${L('M382 149L430 149', 1.1)}${T(436, 154, 'Pulmonary')}${T(436, 173, 'vein')}${L('M200 236L96 250', 1.1)}${T(90, 247, 'Right', 'end')}${T(90, 266, 'ventricle', 'end')}</svg>`;

function fig5() {
  const X0 = 80, X1 = 500, Y0 = 320, Y1 = 20, yr = [2014, 2016, 2018, 2020, 2022, 2024], cases = [80, 120, 200, 270, 360, 450], vac = [94, 93, 91, 89, 87, 85];
  let o = '';
  for (let v = 0; v <= 500; v += 10) { const y = Y0 - v * 0.6; o += `<path d="M${X0} ${y}H${X1}" stroke="${v % 50 ? '#e4e4e4' : '#b5b5b5'}" stroke-width="${v % 50 ? 0.6 : 0.9}"/>`; }
  for (let v = 0; v <= 500; v += 50) o += T(X0 - 8, Y0 - v * 0.6 + 5, v, 'end');
  // the right-hand scale runs from 80 to 100
  for (let v = 80; v <= 100; v += 2) o += T(X1 + 10, Y0 - (v - 80) * 15 + 5, v) + L(`M${X1} ${Y0 - (v - 80) * 15}h5`, 1);
  yr.forEach((y, i) => { const x = X0 + 35 + i * 70; o += `<rect x="${x - 17}" y="${Y0 - cases[i] * 0.6}" width="34" height="${cases[i] * 0.6}" fill="#c8c8c8" stroke="#111"/>` + T(x, Y0 + 20, y, 'middle'); });
  const pt = yr.map((y, i) => [X0 + 35 + i * 70, Y0 - (vac[i] - 80) * 15]);
  o += L('M' + pt.map((p) => p.join(' ')).join('L'), 1.8) + pt.map((p) => L(`M${p[0] - 5} ${p[1] - 5}l10 10m0 -10l-10 10`, 2)).join('');
  o += L(`M${X0} ${Y1}V${Y0}H${X1}V${Y1}`, 1.6) + T(290, 364, 'Year', 'middle') + '<text transform="translate(26 170) rotate(-90)" text-anchor="middle">Number of cases of measles</text><text transform="translate(566 170) rotate(-90)" text-anchor="middle">Percentage of children vaccinated</text>';
  o += '<rect x="150" y="380" width="22" height="13" fill="#c8c8c8" stroke="#111"/>' + T(180, 391, 'Cases') + L('M290 386H326', 1.8) + L('M303 381l10 10m0 -10l-10 10', 2) + T(334, 391, 'Children vaccinated');
  return `<svg width="590" height="398" viewBox="0 0 590 398">${o}</svg>`;
}
const fig6 = `<svg width="490" height="252" viewBox="0 0 490 252"><circle cx="200" cy="126" r="120" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="200" cy="126" r="114" fill="#cfcfcf" stroke="#111" stroke-width="1"/>
${[[150, 70, 24, 'A'], [250, 82, 46, 'B'], [142, 172, 33, 'C'], [260, 182, 18, 'D'], [200, 132, 0, 'E']].map(([x, y, r, n]) => `${r ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#777" stroke-width="0.8"/>` : ''}<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#111" stroke-width="1.4"/>${T(x, y + 5, n, 'middle', 'style="font-size:13px"')}`).join('')}
${L('M284 96L350 84', 1.1)}${T(356, 82, 'Clear area: no')}${T(356, 101, 'bacteria growing')}${L('M294 150L350 168', 1.1)}${T(356, 166, 'Bacteria growing')}${T(356, 185, 'on the agar')}</svg>`;
const sat = (m) => (x) => m * Math.tanh((x * 420) / m);
const curve = (f) => { const p = []; for (let i = 0; i <= 60; i++) { const x = i / 60; p.push(`${(80 + x * 380).toFixed(1)} ${(260 - f(x)).toFixed(1)}`); } return 'M' + p.join('L'); };
const fig7 = `<svg width="600" height="308" viewBox="0 0 600 308">${L('M80 20V260H470', 1.8)}${L(curve(sat(110)), 1.8)}${L(curve(sat(190)), 1.8)}
<circle cx="118" cy="${(260 - sat(110)(0.1)).toFixed(1)}" r="4" fill="#111"/>${T(126, 238, 'X')}
<circle cx="365" cy="${(260 - sat(110)(0.75)).toFixed(1)}" r="4" fill="#111"/>${T(365, 174, 'Y', 'middle')}
${T(468, 68, '0.10% CO₂')}${T(468, 88, 'at 20 °C')}${T(468, 148, '0.04% CO₂')}${T(468, 168, 'at 20 °C')}
${T(275, 292, 'Light intensity in arbitrary units', 'middle')}<text transform="translate(40 140) rotate(-90)" text-anchor="middle"><tspan x="0" dy="-8">Rate of photosynthesis</tspan><tspan x="0" dy="19">in arbitrary units</tspan></text></svg>`;
function fig8() {
  const X = (m) => 80 + m * 9, Y = (v) => 270 - v * 25; let o = '';
  for (let v = 0; v <= 10; v += 0.5) o += `<path d="M80 ${Y(v)}H530" stroke="${v % 1 ? '#e2e2e2' : '#b5b5b5'}" stroke-width="${v % 1 ? 0.6 : 0.9}"/>`;
  for (let m = 0; m <= 50; m += 2.5) o += `<path d="M${X(m)} 20V270" stroke="${m % 5 ? '#e2e2e2' : '#b5b5b5'}" stroke-width="${m % 5 ? 0.6 : 0.9}"/>`;
  for (let v = 0; v <= 10; v += 1) o += T(72, Y(v) + 5, v, 'end');
  for (let m = 0; m <= 50; m += 5) o += T(X(m), 288, m, 'middle');
  o += L('M80 20V270H530', 1.8) + L(`M${X(0)} ${Y(1)}L${X(5)} ${Y(1)}L${X(15)} ${Y(9)}C${X(19)} ${Y(5.4)} ${X(25)} ${Y(1.4)} ${X(45)} ${Y(1)}L${X(50)} ${Y(1)}`, 2);
  o += L(`M${X(5)} 20V270M${X(15)} 20V270`, 1.2, 'stroke-dasharray="5 4"') + T(X(10), 14, 'Exercise', 'middle') + T(305, 312, 'Time in minutes', 'middle') + '<text transform="translate(26 145) rotate(-90)" text-anchor="middle"><tspan x="0" dy="-4">Concentration of lactic acid</tspan><tspan x="0" dy="19">in the blood in mmol/dm³</tspan></text>';
  return `<svg width="560" height="318" viewBox="0 0 560 318">${o}</svg>`;
}

// ---------- the pages: what is printed on each, then what the marker needs for the parts on it
page(
  '<p class="allq">Answer <b>all</b> questions in the spaces provided.</p>',
  stem(1, `<p>A student used a light microscope to look at cells from the inside layer of an onion.</p><p><b>Figure 1</b> shows the student’s drawing of some of the cells.</p>${fig(1, fig1)}`),
  part('1.1', 2, '<p>Name parts <b>A</b> and <b>B</b> in <b>Figure 1</b>.</p>', labelled('1.1', [['A', '<b>A</b>'], ['B', '<b>B</b>']])),
  part('1.2', 4, '<p>Describe how the student should have prepared a slide of the onion cells to look at with the microscope.</p>', lines('1.2', 9), 54));
seen('1.1', 2, 'cell-structure', 'Figure 1 is a drawing of onion cells seen with a light microscope. The label line from A ends on the small shaded oval inside a cell. The label line from B ends on the thick outer boundary of a cell. Name parts A and B.', 'A: nucleus [1]. B: cell wall [1]. Do not accept cell membrane for B.');
seen('1.2', 4, 'microscopy', 'Describe how the student should have prepared a slide of the onion cells to look at with the microscope.', 'Any four from: peel off / use a thin layer of onion (epidermis), allow one cell thick [1]; put it on a (glass) slide, allow in a drop of water [1]; keep it flat, or lay it without folds [1]; add a drop of iodine solution, allow other suitable stain or dye [1]; place a coverslip on top [1]; lower the coverslip at an angle or with a mounted needle / avoid air bubbles [1]; remove excess stain / liquid with paper [1]. Ignore how to use the microscope.');

page(
  part('1.3', 3, '<p>The length of cell <b>X</b> in <b>Figure 1</b> is 84 mm.</p><p>The real length of cell <b>X</b> is 280 µm.</p><p>Calculate the magnification of the drawing.</p><p>Use the equation:</p><p class="eq">magnification = <span class="fr"><span>size of image</span><span>size of real object</span></span></p>', calc('1.3', 92, 'Magnification = ×', '', true), 54),
  stem(1, '<p>The student then looked at cells from the tip of an onion root.</p><p>Some of the cells were dividing by mitosis.</p>'),
  part('1.4', 1, '<p>Name the plant tissue in a root tip where cells divide by mitosis.</p>', lines('1.4', 1), 54),
  part('1.5', 2, '<p>The student counted 320 cells from the root tip.</p><p>24 of the cells were dividing by mitosis.</p><p>One complete cell cycle in these cells takes 20 hours.</p><p>Calculate the time a cell spends in mitosis.</p><p>Give your answer in minutes.</p>', calc('1.5', 76, 'Time', 'minutes'), 54),
  qend(1, 12));
seen('1.3', 3, 'microscopy', 'The length of cell X in Figure 1 is 84 mm. The real length of cell X is 280 µm. Calculate the magnification of the drawing (magnification = size of image ÷ size of real object).', 'Answer 300. Conversion: 84 mm = 84 000 µm, or 280 µm = 0.28 mm [1]. Substitution: 84 000/280 or 84/0.28 [1]. 300 [1]. Correct answer with no working scores 3. No conversion or a wrong power of ten (0.3, 30, 3000) correctly evaluated scores 2.');
seen('1.4', 1, 'cell-division', 'Name the plant tissue in a root tip where cells divide by mitosis.', 'Meristem (tissue) [1]. Allow phonetic spelling.');
seen('1.5', 2, 'cell-division', 'The student counted 320 cells from the root tip. 24 of the cells were dividing by mitosis. One complete cell cycle in these cells takes 20 hours. Calculate the time a cell spends in mitosis. Give your answer in minutes.', 'Answer 90 (minutes). (24/320) × 20 × 60, or 0.075 × 1200 [1]. 90 [1]. An answer of 1.5 (hours not converted) scores 1. Correct answer with no working scores 2.');

page(
  stem(2, `<p>A student investigated the effect of sugar solutions on the mass of potato cylinders.</p><p>This is the method used.</p><ol class="meth"><li>Cut five cylinders from one potato.</li><li>Measure the mass of each cylinder.</li><li>Put each cylinder into a different concentration of sugar solution.</li><li>After 60 minutes remove the cylinders and dry each one with a paper towel.</li><li>Measure the mass of each cylinder again.</li></ol><p><b>Table 1</b> shows the results.</p>${table(1, ['Concentration of sugar solution in mol/dm³', 'Mass at start in grams', 'Mass after 60 minutes in grams', 'Percentage change in mass'], [['0.0', '2.40', '2.76', '+15.0'], ['0.2', '2.50', '2.65', '+6.0'], ['0.4', '2.45', '2.38', '−2.9'], ['0.6', '2.60', '2.34', '−10.0'], ['0.8', '2.50', '2.10', '<b>X</b>']])}`),
  part('2.1', 2, '<p>Give <b>two</b> variables the student should have kept the same in this investigation.</p>', labelled('2.1', [['1', '1'], ['2', '2']])),
  part('2.2', 1, '<p>Explain why the student dried each cylinder before measuring its mass in step 5.</p>', lines('2.2', 2)));
seen('2.1', 2, 'osmosis', 'A student put five potato cylinders, cut from one potato, into sugar solutions of 0.0, 0.2, 0.4, 0.6 and 0.8 mol/dm³ for 60 minutes, drying each one with a paper towel before measuring its mass again. Give two variables the student should have kept the same.', 'Any two from, 1 mark each: volume of solution; temperature (of solution); length / diameter / surface area / size of the cylinders; time in the solution; same (variety / part of) potato; no skin on the cylinders. Ignore amount of solution, mass of the cylinders and concentration.');
seen('2.2', 1, 'osmosis', 'Explain why the student dried each cylinder before measuring its mass in step 5.', 'To remove (excess) solution / water from the surface, which would add to the mass (make the mass too high / inaccurate) [1]. Must link to mass or to accuracy of the mass. Do not accept removing water from inside the potato.');

page(
  part('2.3', 2, '<p>Calculate value <b>X</b> in <b>Table 1</b>.</p>', calc('2.3', 100, '<b>X</b>', '%'), 54),
  part('2.4', 3, '<p>Complete <b>Figure 2</b>.</p><p>You should:</p><ul class="meth"><li>plot the data from <b>Table 1</b>, including your value for <b>X</b></li><li>draw a line of best fit.</li></ul>', fig(2, grid2()), 50));
seen('2.3', 2, 'osmosis', 'In the 0.8 mol/dm³ solution the mass was 2.50 g at the start and 2.10 g after 60 minutes. Calculate X, the percentage change in mass.', 'Answer −16 (%), allow −16.0. (2.10 − 2.50)/2.50 × 100 or 0.4/2.5 × 100 [1]. −16 [1]. 16 without the minus sign scores 1 unless a decrease is stated. Correct answer with no working scores 2.');
seen('2.4', 3, 'osmosis', 'Complete Figure 2: a grid with concentration of sugar solution (0 to 0.8 mol/dm³) on the x-axis and percentage change in mass (−20 to +20) on the y-axis. Plot the data from Table 1 (including X) and draw a line of best fit.', 'All five points correct (0, +15), (0.2, +6), (0.4, −2.9), (0.6, −10), (0.8, −16), each within 0.5 vertically and 0.02 horizontally [2]; three or four points correct [1]. Follow through the student’s own X. A suitable line of best fit: a smooth curve or straight line passing close to the points, with points balanced on either side [1]. Do not accept separate straight segments joined dot to dot, or a line forced through the origin. The answer lists the points they plotted and co-ordinates along any line they drew on the grid, which are drawn by hand, so allow small wobbles. If no line is listed, the line mark is 0.');

page(
  part('2.5', 1, '<p>Use <b>Figure 2</b> to estimate the concentration of the solution inside the potato cells.</p>', calc('2.5', 16, 'Concentration', 'mol/dm³'), 54),
  part('2.6', 3, '<p>Explain the change in mass of the potato cylinder in the 0.8 mol/dm³ sugar solution.</p>', lines('2.6', 6), 54),
  qend(2, 12),
  turn);
seen('2.5', 1, 'osmosis', 'Use Figure 2 to estimate the concentration of the solution inside the potato cells.', 'The concentration where their line crosses 0% change. Expected about 0.33; allow 0.30 to 0.38 mol/dm³, or the correct reading from their own line to within 0.02 [1].');
seen('2.6', 3, 'osmosis', 'Explain the change in mass of the potato cylinder in the 0.8 mol/dm³ sugar solution.', 'The (sugar) solution is more concentrated than (the solution in) the cells, allow lower water concentration / potential outside, or the converse [1]; so water moved out of the cells by osmosis [1]; through a partially permeable membrane [1]. Do not award the second point if sugar is said to move by osmosis. Ignore only restating that mass decreased.');

page(
  stem(3, `<p>Amylase is an enzyme that breaks down starch.</p><p>A student investigated the effect of pH on the time taken for amylase to break down starch.</p><p><b>Figure 3</b> shows some of the apparatus used.</p>${fig(3, fig3)}<p>This is the method used.</p><ol class="meth"><li>Put tubes of starch solution, amylase solution and buffer solution at pH 5 into a water bath at 35 °C.</li><li>After 5 minutes mix the three solutions together in one tube in the water bath.</li><li>Every 30 seconds remove one drop of the mixture and add it to iodine solution on a spotting tile.</li><li>Record the time when the iodine solution no longer shows that starch is present.</li><li>Repeat steps 1 to 4 with buffer solutions at different pH values.</li></ol><p><b>Table 2</b> shows the results.</p>${table(2, ['pH', 'Time taken until no starch was present in seconds'], [['5', '240'], ['6', '120'], ['7', '60'], ['8', '150'], ['9', 'Starch still present after 600']])}`));

page(
  part('3.1', 1, '<p>What colour is iodine solution when starch is present?</p>', ticks('3.1', ['Blue-black', 'Brick red', 'Lilac', 'Orange-brown']), 34),
  part('3.2', 1, '<p>Why did the student leave the solutions in the water bath for 5 minutes before mixing them?</p>', lines('3.2', 2)),
  part('3.3', 1, '<p>The student concluded that the optimum pH for amylase is pH 7</p><p>Suggest how the student could find the optimum pH more accurately.</p>', lines('3.3', 2)));
page(
  part('3.4', 3, '<p>The rate of reaction can be calculated using the equation:</p><p class="eq">rate of reaction in s<sup>−1</sup> = <span class="fr"><span>1</span><span>time in seconds</span></span></p><p>Calculate the rate of reaction at pH 7</p><p>Give your answer in standard form and to 2 significant figures.</p>', calc('3.4', 130, 'Rate of reaction', 's<sup>−1</sup>'), 54),
  part('3.5', 3, '<p>Explain why starch was still present at pH 9 after 600 seconds.</p>', lines('3.5', 6), 54));
seen('3.1', 1, 'food-tests', 'What colour is iodine solution when starch is present? Tick one box: Blue-black / Brick red / Lilac / Orange-brown.', 'Blue-black [1].');
seen('3.2', 1, 'enzymes', 'Amylase solution, starch solution and buffer solution were put in separate tubes in a water bath at 35 °C for 5 minutes before being mixed. Why?', 'So that all the solutions reach 35 °C / the same temperature / the temperature of the water bath (before the reaction starts) [1]. Ignore “to warm up” alone.');
seen('3.3', 1, 'enzymes', 'Results (pH: time in seconds until no starch): 5: 240; 6: 120; 7: 60; 8: 150; 9: starch still present after 600. The student concluded the optimum pH is 7. Suggest how the student could find the optimum pH more accurately.', 'Test more pH values at smaller intervals between pH 6 and pH 8 [1]. Allow “use smaller pH intervals”, or pH values such as 6.5 and 7.5, or take samples more often (than every 30 seconds) so the time is more accurate. Ignore repeats alone and a wider range of pH.');
seen('3.4', 3, 'enzymes', 'Calculate the rate of reaction at pH 7 (time 60 seconds) using rate = 1/time. Give your answer in standard form and to 2 significant figures.', 'Answer 1.7 × 10^-2 (s^-1). 1/60 or 0.0166… [1]. 0.017, or 1.67 × 10^-2 (one of rounding and standard form correct) [1]. 1.7 × 10^-2 [1]. Correct answer with no working scores 3. Allow follow through from a wrong time read from the table for a maximum of 2.');

page(
  part('3.6', 3, '<p>At pH 7 the starch had been broken down into sugars.</p><p>Describe how the student could test the mixture to show that sugars are present.</p><p>Give the result of a positive test.</p>', lines('3.6', 7), 54),
  qend(3, 12),
  turn);
seen('3.5', 3, 'enzymes', 'Explain why starch was still present at pH 9 after 600 seconds.', 'Amylase / the enzyme is denatured (at pH 9) [1]; the shape of the active site has changed [1]; so starch / the substrate no longer fits or binds (so is not broken down) [1]. Do not accept that the enzyme is killed or dies (this loses the first mark only). Do not accept that the substrate’s shape changes.');
seen('3.6', 3, 'food-tests', 'At pH 7 the starch had been broken down into sugars. Describe how the student could test the mixture to show that sugars are present. Give the result of a positive test.', 'Add Benedict’s (solution / reagent) [1]; heat / warm it in a water bath, allow any temperature of 60 °C or above, or boil [1]; changes (from blue) to green / yellow / orange / brick red [1]. The colour mark depends on Benedict’s being named. Iodine or Biuret scores 0.');

page(
  stem(4, `<p><b>Figure 4</b> shows a section through the human heart, seen from the front.</p>${fig(4, fig4)}`),
  part('4.1', 2, '<p>Name blood vessel <b>P</b> and chamber <b>Q</b> in <b>Figure 4</b>.</p>', labelled('4.1', [['P', '<b>P</b>'], ['Q', '<b>Q</b>']]), 54),
  part('4.2', 2, '<p>Explain why the wall of chamber <b>Q</b> is thicker than the wall of the right ventricle.</p>', lines('4.2', 4)),
  part('4.3', 1, '<p>The natural resting heart rate is controlled by a group of cells that act as a pacemaker.</p><p>Where in the heart are these cells?</p>', lines('4.3', 1), 54));
seen('4.1', 2, 'heart', 'Figure 4 is a section through the heart seen from the front, with the vena cava, aorta, pulmonary vein and right ventricle already labelled. P is the vessel leaving the right ventricle. Q is the lower chamber with the thick wall, on the right-hand side of the figure. Name blood vessel P and chamber Q.', 'P: pulmonary artery [1]. Q: left ventricle [1]. Do not accept “ventricle” alone for Q.');
seen('4.2', 2, 'heart', 'Explain why the wall of chamber Q (the left ventricle) is thicker than the wall of the right ventricle.', 'Left ventricle / Q pumps blood to the (whole) body, while the right ventricle pumps it (only) to the lungs [1]; so needs to pump with more force / at a higher pressure, allow more muscle to contract harder [1]. Allow “has to pump blood further” for the first point only if body is stated.');
seen('4.3', 1, 'heart', 'Where in the heart are the cells that act as the natural pacemaker?', 'Right atrium [1]. Do not accept “atrium” alone.');

page(
  part('4.4', 3, '<p>Explain how coronary heart disease can stop part of the heart muscle from contracting.</p>', lines('4.4', 6), 54),
  stem(4, `<p>A 52-year-old patient has chest pain when walking upstairs.</p><p>A scan shows that one of the patient’s coronary arteries is 80% blocked. A blood test shows that the patient also has a high concentration of cholesterol in the blood.</p><p>A doctor could treat the patient with a stent or with statins.</p><p><b>Table 3</b> shows information about patients with coronary heart disease who were given each treatment.</p>${table(3, ['', 'Stent', 'Statins'], [['Number of patients', '1200', '1200'], ['Percentage of patients who had a heart attack in the next 5 years', '8.1', '9.4'], ['Time until chest pain was reduced', 'Within 1 day', 'Several months'], ['Percentage of patients with serious complications or side effects', '3.2', '0.4'], ['How the treatment is given', 'One operation, then medicine to prevent blood clots', 'One tablet every day for the rest of the patient’s life'], ['Total cost per patient for 5 years in £', '6200', '150']])}`));
seen('4.4', 3, 'coronary-heart-disease', 'Explain how coronary heart disease can stop part of the heart muscle from contracting.', 'Layers of fatty material build up in the coronary arteries and narrow them / reduce blood flow (to the heart muscle) [1]; so less oxygen (and glucose) reaches the heart muscle (cells) [1]; so less (aerobic) respiration / less energy is released for contraction [1]. Do not accept energy being made or produced, on the first occasion only. Must be clear that it is the coronary arteries, or arteries supplying the heart muscle.');

page(
  part('4.5', 6, '<p>Evaluate the use of a stent and the use of statins to treat this patient.</p><p>Use <b>Table 3</b> and your own knowledge.</p>', lines('4.5', 20), 70),
  qend(4, 14),
  turn);
seen('4.5', 6, 'coronary-heart-disease', 'A 52-year-old patient has chest pain when walking upstairs. One coronary artery is 80% blocked, and the patient has a high concentration of cholesterol in the blood. Table 3 (stent / statins; 1200 patients each): heart attack in the next 5 years 8.1% / 9.4%; chest pain reduced within 1 day / several months; serious complications or side effects 3.2% / 0.4%; given as one operation then medicine to prevent blood clots / one tablet every day for life; cost for 5 years £6200 / £150. Evaluate the use of a stent and the use of statins to treat this patient, using Table 3 and own knowledge.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a judgement, strongly linked and logically supported by a sufficient range of correct reasons, covering advantages and disadvantages of both treatments and using both the table and own knowledge. Level 2 (3-4): some logically linked reasons, covering both treatments; a judgement may be missing or only weakly supported. Level 1 (1-2): relevant points made but not logically linked, or only one treatment considered. Level 0: no relevant content. Indicative content. Stent for: keeps the (blocked) coronary artery open so blood flows; more oxygen reaches the heart muscle; works at once, which matters as the artery is 80% blocked and the patient has pain; fewer heart attacks (8.1% against 9.4%); one operation, long lasting. Stent against: risk from surgery (infection, bleeding, heart attack during the operation); risk of blood clot so medicine is needed; more serious complications (3.2% against 0.4%); far more expensive (£6200 against £150); does not lower cholesterol, so other arteries can still narrow. Statins for: lower blood cholesterol, slowing the build-up of fatty material in all arteries; no surgery; fewer serious problems; cheap. Statins against: take months to work, and do not remove the blockage; must be taken every day, and the patient may forget; side effects; slightly more heart attacks. Judgement: a justified choice of either, or both together (the stent for the blockage now, statins for the cholesterol). A judgement is needed for 5 or 6 marks. Copying the table without comment is Level 1 at most.');

page(
  stem(5, '<p>Measles is a communicable disease.</p>'),
  part('5.1', 1, '<p>Which type of pathogen causes measles?</p>', ticks('5.1', ['Bacterium', 'Fungus', 'Protist', 'Virus']), 28),
  part('5.2', 1, '<p>How is the measles pathogen spread from one person to another?</p>', lines('5.2', 2), 54),
  stem(5, `<p>Children can be vaccinated against measles.</p><p><b>Figure 5</b> shows the number of cases of measles and the percentage of children vaccinated against measles in one country.</p>${fig(5, fig5())}`));
seen('5.1', 1, 'communicable-disease', 'Which type of pathogen causes measles? Tick one box: Bacterium / Fungus / Protist / Virus.', 'Virus [1].');
seen('5.2', 1, 'communicable-disease', 'How is the measles pathogen spread from one person to another?', 'By (inhaling) droplets from sneezes / coughs [1]. Allow “droplet infection” or “in droplets in the air”. Ignore “through the air” or “airborne” alone, and contact.');

page(
  part('5.3', 2, '<p>Describe the relationship between the percentage of children vaccinated and the number of cases of measles.</p><p>Use data from <b>Figure 5</b> in your answer.</p>', lines('5.3', 4)),
  part('5.4', 2, '<p>Calculate the percentage increase in the number of cases of measles from 2016 to 2024</p>', calc('5.4', 110, 'Percentage increase', '%'), 54),
  part('5.5', 4, '<p>Explain how a vaccination can prevent a child from becoming ill with measles.</p>', lines('5.5', 9), 54));
seen('5.3', 2, 'vaccination', 'Figure 5 is a chart for 2014 to 2024. Bars, cases of measles: 2014 80, 2016 120, 2018 200, 2020 270, 2022 360, 2024 450. Line, percentage of children vaccinated: 94, 93, 91, 89, 87, 85. Describe the relationship between the percentage of children vaccinated and the number of cases. Use data from Figure 5.', 'As the percentage vaccinated decreases the number of cases increases, or the converse / negative correlation [1]; correct use of data, at least one pair of values for both variables, e.g. from 94% to 85% cases rise from 80 to 450 [1]. Allow readings within half a small square.');
seen('5.4', 2, 'vaccination', 'Calculate the percentage increase in the number of cases of measles from 2016 (120 cases) to 2024 (450 cases), read from Figure 5.', 'Answer 275 (%). (450 − 120)/120 × 100 or 330/120 × 100 [1]. 275 [1]. Allow follow through from misreading one value by up to 10. 375 scores 1. Correct answer with no working scores 2.');
seen('5.5', 4, 'vaccination', 'Explain how a vaccination can prevent a child from becoming ill with measles.', 'Any four from: a small amount of dead / inactive / weakened (measles) virus / pathogen is put into the body, allow antigens of it [1]; white blood cells / lymphocytes are stimulated to produce antibodies [1]; the antibodies are specific to the (measles) virus / antigen [1]; memory cells form or the white blood cells remember the antigen [1]; if the (live) virus enters the body again antibodies are produced rapidly / in larger amounts [1]; so the virus is destroyed before it makes the child ill [1]. Do not accept that the vaccine contains antibodies. Do not credit “immune” or “fights the disease” alone.');

page(
  part('5.6', 2, '<p>Some children cannot be vaccinated because they are too ill.</p><p>Explain why these children are less likely to catch measles when most other children have been vaccinated.</p>', lines('5.6', 4), 54),
  stem(5, '<p>Doctors can use monoclonal antibodies to test a blood sample for the measles virus.</p>'),
  part('5.7', 3, '<p>Describe how monoclonal antibodies that bind to the measles virus are produced.</p>', lines('5.7', 7), 54),
  qend(5, 15),
  turn);
seen('5.6', 2, 'vaccination', 'Some children cannot be vaccinated because they are too ill. Explain why these children are less likely to catch measles when most other children have been vaccinated.', 'Fewer people have / can carry the virus, as vaccinated children are immune [1]; so the virus is less likely to be passed on to the unvaccinated / fewer infected people for them to meet [1]. “Herd immunity” alone scores 1.');
seen('5.7', 3, 'monoclonal-antibodies', 'Describe how monoclonal antibodies that bind to the measles virus are produced.', 'Any three from: inject a mouse with the measles virus / antigen so that lymphocytes make the antibody [1]; collect the (mouse) lymphocytes and combine / fuse them with a tumour cell [1]; to make a hybridoma [1]; the (single) hybridoma is cloned / divides to make many identical cells (all producing the same antibody) [1]; the antibody is collected and purified [1]. Ignore how the test works.');

page(
  stem(6, `<p>A scientist investigated the effect of four antibiotics on the growth of one type of bacterium.</p><p>The scientist spread the bacteria evenly over agar in a Petri dish and then put five paper discs on the agar.</p><p>Discs <b>A</b>, <b>B</b>, <b>C</b> and <b>D</b> were each soaked in a different antibiotic. Disc <b>E</b> was soaked in sterile water.</p><p><b>Figure 6</b> shows the Petri dish after 48 hours.</p>${fig(6, fig6)}<p><b>Table 4</b> shows the diameter of the clear area around each disc.</p>${table(4, ['Disc', 'A', 'B', 'C', 'D', 'E'], [['Diameter of clear area in mm', '12', '24', '17', '9', '0']])}`),
  part('6.1', 3, '<p>Describe how the scientist should have put the bacteria onto the agar without contamination by other microorganisms.</p>', lines('6.1', 6), 54));
seen('6.1', 3, 'culturing-microorganisms', 'Describe how the scientist should have put the bacteria onto the agar without contamination by other microorganisms.', 'Any three from: sterilise the Petri dish / agar before use [1]; sterilise the inoculating loop by passing it through a flame, allow use a sterile spreader / swab [1]; lift the lid of the dish only at an angle / slightly / for a short time [1]; work near a Bunsen burner flame, so rising air carries microorganisms away [1]; secure the lid with (adhesive) tape [1]; disinfect the work surface / wash hands before starting [1]. Ignore storing upside down and incubation temperature.');

page(
  part('6.2', 1, '<p>Explain why disc <b>E</b> was included in the investigation.</p>', lines('6.2', 2), 54),
  part('6.3', 2, '<p>Calculate the area of the clear area around disc <b>B</b>.</p><p>Use the equation:</p><p class="eq">area = πr<sup>2</sup></p><p>π = 3.14</p><p>Give your answer to 3 significant figures.</p>', calc('6.3', 130, 'Area', 'mm<sup>2</sup>'), 54),
  part('6.4', 3, '<p>In ideal conditions, one of these bacteria divides once every 30 minutes.</p><p>A dish contains 200 of these bacteria.</p><p>Calculate the number of bacteria in the dish after 4 hours in ideal conditions.</p><p>Give your answer in standard form.</p>', calc('6.4', 146, 'Number of bacteria', ''), 54));
seen('6.2', 1, 'culturing-microorganisms', 'Disc E was soaked in sterile water and had no clear area. Explain why disc E was included.', 'To show that the disc / paper / water does not affect (kill or stop) the growth of bacteria, or that it is the antibiotic that has the effect [1]. “As a control” alone does not score; allow “to compare with no antibiotic”.');
seen('6.3', 2, 'culturing-microorganisms', 'The diameter of the clear area around disc B is 24 mm. Calculate its area using area = πr², π = 3.14. Give your answer to 3 significant figures.', 'Answer 452 (mm²). 3.14 × 12² (radius of 12 used), or 452.16 [1]. 452 [1]. Using the diameter: 1808.64 given as 1810 scores 1. Correct answer with no working scores 2.');
seen('6.4', 3, 'culturing-microorganisms', 'One of these bacteria divides once every 30 minutes. A dish contains 200 bacteria. Calculate the number after 4 hours in ideal conditions. Give your answer in standard form.', 'Answer 5.12 × 10^4. 8 divisions, allow 2^8 or 256 [1]. 200 × 256 or 51 200 [1]. 5.12 × 10^4 [1]. Allow the standard-form mark for a correct conversion of their own calculated number. Correct answer with no working scores 3.');

page(
  stem(6, '<p>Antibiotic <b>B</b> is a new drug. It must be tested in clinical trials before doctors can use it.</p><p>In one clinical trial some patients are given the drug and some patients are given a placebo. The trial is <b>double blind</b>.</p>'),
  part('6.5', 2, '<p>Explain what is meant by a double blind trial and why one is used.</p>', lines('6.5', 4), 54),
  qend(6, 11),
  stem(7, '<p>Plants make glucose by photosynthesis.</p>'),
  part('7.1', 2, '<p>Complete the balanced symbol equation for photosynthesis.</p>', '<div class="eqn"><span>6CO<sub>2</sub> &nbsp;+&nbsp; 6H<sub>2</sub>O &nbsp;→</span><span class="pp-ans" data-part="7.1" data-sub="first product"></span><span>+</span><span class="pp-ans" data-part="7.1" data-sub="second product"></span></div>', 40));
seen('6.5', 2, 'drugs', 'In one clinical trial some patients are given a new antibiotic and some a placebo. The trial is double blind. Explain what is meant by a double blind trial and why one is used.', 'Neither the patients nor the doctors / scientists know who has the drug and who has the placebo [1]; to prevent bias (in the results) [1].');
seen('7.1', 2, 'photosynthesis', 'Complete the balanced symbol equation for photosynthesis: 6CO2 + 6H2O → ____ + ____', 'C6H12O6 [1]; 6O2 [1]; in either order. O2 without the 6 does not score. Ignore whether subscripts are typed as small figures. Do not accept words.');

page(
  part('7.2', 6, '<p>Pondweed is a plant that lives in water. It releases bubbles of oxygen when it photosynthesises.</p><p>Plan an investigation to find the effect of light intensity on the rate of photosynthesis in pondweed.</p>', lines('7.2', 21), 92));
seen('7.2', 6, 'photosynthesis', 'Pondweed releases bubbles of oxygen when it photosynthesises. Plan an investigation to find the effect of light intensity on the rate of photosynthesis in pondweed.',
  'LEVEL OF RESPONSE. Level 3 (5-6): the method would lead to a valid outcome; the key steps are identified and logically sequenced. Level 2 (3-4): the method would not necessarily lead to a valid outcome; most steps are identified but the method is not fully logically sequenced. Level 1 (1-2): the method would not lead to a valid outcome; some relevant steps but the links are not clear. Level 0: no relevant content. Indicative content: put the pondweed in water in a boiling tube / beaker; cut the end of the stem, cut end upwards; place a lamp (LED) a measured distance away, using a ruler; leave it for a few minutes to adjust at each distance; count the bubbles, or collect the gas in a gas syringe / measuring cylinder / capillary tube and measure the volume, in a set time such as 1 minute; repeat at different distances, e.g. 10, 20, 30, 40, 50 cm; repeat at each distance and calculate a mean; controls: temperature (e.g. beaker of water or heat shield between the lamp and the tube, or LED), carbon dioxide concentration (same amount of sodium hydrogencarbonate in the water), same piece / length of pondweed, darkened room or no other light; rate = number of bubbles or volume ÷ time; light intensity from 1/distance². For Level 3: how light intensity is changed, how the rate is measured with a time, and at least one relevant variable kept the same, in a workable order.');

page(
  part('7.3', 2, '<p>In one investigation the pondweed was 10 cm from a lamp and released 48 bubbles in one minute.</p><p>The lamp was then moved so that it was 20 cm from the pondweed. Light intensity was the only limiting factor.</p><p>Use the inverse square law to calculate the number of bubbles you would expect in one minute.</p>', calc('7.3', 100, 'Number of bubbles', ''), 54),
  stem(7, `<p><b>Figure 7</b> shows the effect of light intensity on the rate of photosynthesis in tomato plants at two concentrations of carbon dioxide.</p>${fig(7, fig7)}`),
  part('7.4', 2, '<p>What is the limiting factor at point <b>X</b> and at point <b>Y</b> in <b>Figure 7</b>?</p>', labelled('7.4', [['X', '<b>X</b>'], ['Y', '<b>Y</b>']]), 54));
seen('7.3', 2, 'photosynthesis', 'Pondweed 10 cm from a lamp released 48 bubbles in one minute. The lamp was moved to 20 cm from the pondweed; light intensity was the only limiting factor. Use the inverse square law to calculate the number of bubbles expected in one minute.', 'Answer 12. Distance doubled so intensity is 1/4, or 1/10² and 1/20² compared, or 48/4 [1]. 12 [1]. 24 scores 0. Correct answer with no working scores 2.');
seen('7.4', 2, 'photosynthesis', 'Figure 7 has two curves of rate of photosynthesis against light intensity, for 0.04% and 0.10% carbon dioxide, both at 20 °C. They rise together and then level off, the 0.10% curve higher. X is on the steep early part where the curves are together. Y is on the level part of the 0.04% curve. What is the limiting factor at X and at Y?', 'X: light (intensity) [1]. Y: carbon dioxide (concentration) [1].');

page(
  part('7.5', 3, '<p>A grower’s tomato plants did not have enough magnesium ions.</p><p>Explain why the leaves turned yellow and the plants grew slowly.</p>', lines('7.5', 6), 54),
  qend(7, 15),
  stem(8, '<p>During hard exercise muscle cells respire aerobically and anaerobically.</p>'),
  part('8.1', 1, '<p>Complete the word equation for anaerobic respiration in muscle cells.</p>', '<div class="eqn"><span>glucose &nbsp;→</span><span class="pp-ans pp-ans-wide" data-part="8.1"></span></div>', 54),
  part('8.2', 3, '<p>Compare aerobic respiration in muscle cells with anaerobic respiration in muscle cells.</p>', lines('8.2', 7), 54));
seen('7.5', 3, 'plant-disease', 'A grower’s tomato plants did not have enough magnesium ions. Explain why the leaves turned yellow and the plants grew slowly.', 'Magnesium (ions) needed to make chlorophyll, so less chlorophyll (so leaves yellow / not green) [1]; less light absorbed, so less photosynthesis [1]; less glucose made, so less for respiration / less energy released / less cellulose or protein made (for growth) [1]. Do not accept nitrate.');
seen('8.1', 1, 'respiration', 'Complete the word equation for anaerobic respiration in muscle cells: glucose → ____', 'Lactic acid [1]. Do not accept any other substance alongside it. Allow lactate.');
seen('8.2', 3, 'respiration', 'Compare aerobic respiration in muscle cells with anaerobic respiration in muscle cells.', 'Any three comparisons from: both use / break down glucose, or both release energy (max 1 mark for similarities); aerobic uses oxygen, anaerobic does not; aerobic produces carbon dioxide and water, anaerobic produces lactic acid; aerobic releases more energy (per glucose); aerobic: glucose fully oxidised, anaerobic: incomplete; aerobic (mostly) in mitochondria, anaerobic in cytoplasm. Each must mention or clearly imply both types. Do not accept energy being produced, on the first occasion only.');

page(
  stem(8, `<p>An athlete exercised hard for 10 minutes.</p><p><b>Figure 8</b> shows the concentration of lactic acid in the athlete’s blood before, during and after the exercise.</p>${fig(8, fig8())}`),
  part('8.3', 2, '<p>Calculate the mean rate of increase in the concentration of lactic acid during the 10 minutes of exercise.</p><p>Use <b>Figure 8</b>.</p>', calc('8.3', 110, 'Mean rate', 'mmol/dm³ per minute'), 54));
seen('8.3', 2, 'exercise-metabolism', 'Figure 8: blood lactic acid concentration is 1.0 mmol/dm³ from 0 to 5 minutes, rises in a straight line from 1.0 at 5 minutes (exercise starts) to 9.0 at 15 minutes (exercise stops), then falls in a curve to 1.0 at 45 minutes. Calculate the mean rate of increase during the 10 minutes of exercise.', 'Answer 0.8 (mmol/dm³ per minute). (9.0 − 1.0)/10 or 8/10 [1]. 0.8 [1]. 0.9 (no subtraction) scores 0. Allow one misreading by up to 0.5 with follow through for 1 mark. Correct answer with no working scores 2.');

page(
  part('8.4', 3, '<p>After the exercise the athlete continued to breathe deeply.</p><p>Explain why the concentration of lactic acid in the athlete’s blood decreased after the exercise.</p>', lines('8.4', 7), 54),
  qend(8, 9),
  '<div class="over">END OF QUESTIONS</div>');
seen('8.4', 3, 'exercise-metabolism', 'After the exercise the athlete continued to breathe deeply. Explain why the concentration of lactic acid in the athlete’s blood decreased after the exercise.', 'Blood transports lactic acid (from the muscles) to the liver [1]; where it is converted (back) to glucose [1]; using the (extra) oxygen taken in / oxygen debt repaid: the oxygen needed to react with and remove the lactic acid [1].');

build({
  title: 'Practice Paper 1', subject: 'biology', heading: 'Biology', ref: 'LM-B1H', tier: 'Higher Tier &nbsp; Paper 1', time: '1 hour 45 minutes', total: 100,
  markerTitle: 'Practice Paper 1: Biology, Paper 1, Higher Tier (AQA GCSE 8461)',
  longAnswers: '<b>04.5</b> and <b>07.2</b>', covers: 'Cell biology, Organisation, Infection and response, and Bioenergetics',
  backName: 'biologyPractice1', backConst: 'BIOLOGY_PRACTICE_1',
});
