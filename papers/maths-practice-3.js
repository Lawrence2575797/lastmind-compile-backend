// GCSE Maths, Practice Paper 3 (Calculator), Higher Tier, 80 marks, on topics Papers 1 and 2 leave out.
// node papers/maths-practice-3.js writes the question pages for the site and the mark scheme for the backend. The scheme never goes in the pages.
const assert = require('assert');
const { em, x, fr, sq, L, T, I, svg, fig, space, ans, words, seen, mk, part, q, page, build } = require('./maths-kit.js')(3);

// ---- the arithmetic behind the answers
const near = (a, b, e = 0.005) => assert(Math.abs(a - b) <= e, a + ' is not ' + b);
const rad = Math.PI / 180;
near((1 - 0.22 - 0.33) / 3 * 2 * 240, 72, 1e-9);
near(165 / 5 * 8 / 2.2, 120, 1e-9);
assert(4 * 23 + 10 + 3 * 23 + 9 === 180);
near((45 * 6.5 + 15 * 4 - 210) / 210 * 100, 67.857);
near(1.99e30 / 1.9e27, 1047.37);
assert(40 * 50 / 8 === 250 && 5 * 8 + 8 * 6 + 5 * 8 * 6 === 328);
near(600 / (360 / 8.96 + 240 / 7.13), 8.126);
near(0.4181818181818, 23 / 55, 1e-9);
near(130 / 360 * Math.PI * 8.5 ** 2, 81.97); near(0.5 * 8.5 ** 2 * Math.sin(130 * rad), 27.67); near(81.966 - 27.673, 54.29);
near((4 * 2 - 1) / (2 + 3), 1.4); near((3 * 1.4 + 1) / (4 - 1.4), 2, 1e-9);
assert(4 * 3 === 12 && 4 * 3 ** 3 === 108);
near(Math.acos(6 * Math.SQRT2 / 15) / rad, 55.55);
[-1.5, 4].forEach((v) => near(2 * v * v - 5 * v - 12, 0, 1e-9));
[[2, 3], [-1.2, -3.4]].forEach(([a, b]) => { near(a * a + b * b, 13, 1e-9); near(2 * a - b, 1, 1e-9); });

// ---- 1
seen('1', 4, 'probability-basics', 'A spinner can land on red, yellow, blue or green. The table shows the probability that it lands on red (0.22) and on yellow (0.33). The probability that it lands on green is twice the probability that it lands on blue. The spinner is going to be spun 240 times. Work out an estimate for the number of times it will land on green.', 'Answer 72. P1 1 − 0.22 − 0.33 (= 0.45). P1 their 0.45 ÷ 3 (= 0.15) or × 2/3. P1 240 × their 0.3, where their probability is less than 1. A1 72 cao (72/240: P3 A0).');
page('<p style="text-align:center;font-weight:700;margin:0 0 8px">Attempt every question.</p>\n<p style="text-align:center;font-weight:700;margin:0 0 22px">Show every step of your working.</p>',
  q(1, `<p>A spinner can land on red, on yellow, on blue or on green.</p>\n<p>The table shows the probability that the spinner will land on red and the probability that it will land on yellow.</p>\n<div class="tw"><table class="tb"><tr><th>Colour</th><td>red</td><td>yellow</td><td>blue</td><td>green</td></tr><tr><th>Probability</th><td>0.22</td><td>0.33</td><td></td><td></td></tr></table></div>\n<p>The probability that the spinner will land on green is twice the probability that it will land on blue.</p>\n<p>The spinner is going to be spun 240 times.</p>\n<p>Work out an estimate for the number of times the spinner will land on green.</p>` + space(330) + ans('1')));
// ---- 2, 3
seen('2', 3, 'compound-measures', 'A train leaves London at 09 40 and arrives in Leeds at 11 52. The train travels 165 miles. 5 miles = 8 kilometres. Work out the average speed of the train in kilometres per hour.', 'Answer 120 km/h. P1 2 h 12 min = 2.2 hours (or 132 minutes ÷ 60), or 165 ÷ 5 × 8 (= 264). P1 a complete process, 264 ÷ 2.2 or 75 × 1.6; condone 2.12 hours for this mark. A1 120 cao.');
seen('3', 3, 'angles-polygons', 'AEB and CFD are parallel lines. EF is a straight line crossing both. Angle BEF = (4x + 10)° and angle EFD = (3x + 9)°, on the same side of EF. Work out the value of x. Give a reason for your answer.', 'Answer 23. M1 4x + 10 + 3x + 9 = 180 oe. A1 23 cao. C1 allied (or co-interior) angles add up to 180° (dep on M1; "C angles" or "interior angles" alone is not enough).');
{
  const F = [190, 160], E = [190 + 110 / Math.tan(78 * rad), 50], on = (t) => [E[0] + (F[0] - E[0]) * t, 50 + 110 * t], s = on(-0.28), e = on(1.28);
  const chev = (a, b) => L(`M${a - 5} ${b - 5}l6 5l-6 5`, 1.4);
  page(q(2, '<p>A train leaves London at 09 40 and arrives in Leeds at 11 52<br>The train travels a distance of 165 miles.</p>\n<div style="margin:0 0 14px"><span class="box">5 miles = 8 kilometres</span></div>\n<p>Work out the average speed of the train in kilometres per hour.</p>' + space(170) + ans('2', { unit: 'km/h' })),
    q(3, `<p>${em('AEB')} and ${em('CFD')} are parallel lines.</p>\n` + fig(svg(430, 205, L('M50 50H380M50 160H380') + L(`M${s}L${e}`) + chev(330, 50) + chev(330, 160)
      + L(`M${E[0] + 24} 50A24 24 0 0 1 ${(E[0] - 24 * Math.cos(78 * rad)).toFixed(1)} ${(50 + 24 * Math.sin(78 * rad)).toFixed(1)}M${F[0] + 24} 160A24 24 0 0 0 ${(F[0] + 24 * Math.cos(78 * rad)).toFixed(1)} ${(160 - 24 * Math.sin(78 * rad)).toFixed(1)}`, 1.2)
      + I(32, 55, 'A') + I(388, 55, 'B') + I(32, 165, 'C') + I(388, 165, 'D') + I(E[0] - 18, 43, 'E') + I(F[0] - 18, 178, 'F')
      + T(E[0] + 24, 80, '(4<tspan class="it">x</tspan> + 10)°') + T(F[0] + 30, 148, '(3<tspan class="it">x</tspan> + 9)°')))
      + `\n<p>Work out the value of ${x}.<br>Give a reason for your answer.</p>` + space(170) + ans('3', { pre: `${x} = ` })));
}
// ---- 4
seen('4a', 1, 'scatter-graphs', 'The scatter graph shows the age (years) and the value (thousands of pounds) of 9 cars of the same type: points (1, 15.2), (2, 13.6), (3, 12.6), (4, 10.2), (5, 9.6), (6, 7.4), (7, 6.8), (8, 4.6), (9, 3.8). (a) What type of correlation does the scatter graph show?', 'B1 negative. (Ignore "strong". A description of the relationship without the word negative does not score.)');
seen('4b', 2, 'scatter-graphs', 'A different car of this type is 5.5 years old. (b) Estimate the value of this car.', 'Answer about £8.7 thousand. M1 a suitable line of best fit drawn, or a correct reading method shown at age 5.5. A1 £8000 to £9400 (accept 8 to 9.4 in thousands).');
seen('4c', 1, 'scatter-graphs', 'Jess wants to use the scatter graph to estimate the value of a car of this type that is 14 years old. (c) Explain why the estimate may not be reliable.', 'C1 14 is outside the range of the data (extrapolation), so the trend may not continue; or the line would give a negative value.');
{
  const X = (a) => 70 + a * 44, Y = (v) => 345 - v * 18; let g = '';
  for (let a = 0; a <= 20; a++) g += `<path d="M${X(a / 2)} ${Y(0)}V${Y(18)}" stroke="${a % 2 ? '#ddd' : '#999'}"/>`;
  for (let v = 0; v <= 18; v++) g += `<path d="M${X(0)} ${Y(v)}H${X(10)}" stroke="${v % 2 ? '#ddd' : '#999'}"/>`;
  for (let a = 0; a <= 10; a++) g += T(X(a), Y(0) + 20, a, 'text-anchor="middle"');
  for (let v = 2; v <= 18; v += 2) g += T(X(0) - 8, Y(v) + 5, v, 'text-anchor="end"');
  g += L(`M${X(0)} ${Y(18) - 8}V${Y(0)}H${X(10) + 10}`, 1.5) + [[1, 15.2], [2, 13.6], [3, 12.6], [4, 10.2], [5, 9.6], [6, 7.4], [7, 6.8], [8, 4.6], [9, 3.8]].map(([a, v]) => L(`M${X(a) - 5} ${Y(v) - 5}l10 10m0 -10l-10 10`, 1.8)).join('');
  g += T(X(5), Y(0) + 44, 'Age (years)', 'text-anchor="middle"') + T(0, 0, 'Value (£ thousands)', `text-anchor="middle" transform="translate(26 ${Y(9)}) rotate(-90)"`);
  page(q(4, '<p>The scatter graph shows information about the ages and the values of 9 cars of the same type.</p>\n' + fig(svg(530, 395, g)) + '\n' + part('4a', 'What type of correlation does the scatter graph show?') + space(62) + ans('4a') + mk('4a')
    + '<p>A different car of this type is 5.5 years old.</p>' + part('4b', 'Estimate the value of this car.') + space(62) + ans('4b', { pre: '£' }) + mk('4b')
    + '<p>Jess wants to use the scatter graph to estimate the value of a car of this type that is 14 years old.</p>' + part('4c', 'Explain why the estimate may not be reliable.') + words('4c') + mk('4c')));
}
// ---- 5
seen('5', 4, 'percentages', 'Tariq buys 60 mugs for a total of £210. He sells 45 of the mugs for £6.50 each. He sells the rest of the mugs for £4 each. Work out Tariq\'s percentage profit. Give your answer correct to 1 decimal place.', 'Answer 67.9%. P1 45 × 6.5 (= 292.5) or 15 × 4 (= 60). P1 total sales 352.5, or the profit 142.5. P1 their profit ÷ 210 × 100, or their 352.5 ÷ 210 × 100 (= 167.8...). A1 67.8 to 67.9.');
page(q(5, '<p>Tariq buys 60 mugs for a total of £210</p>\n<p>He sells 45 of the mugs for £6.50 each.<br>He sells the rest of the mugs for £4 each.</p>\n<p>Work out Tariq’s percentage profit.<br>Give your answer correct to 1 decimal place.</p>' + space(560) + ans('5', { unit: '%' })));
// ---- 6, 7
seen('6', 2, 'standard-form', 'The mass of the Sun is 1.99 × 10^30 kg. The mass of Jupiter is 1.90 × 10^27 kg. Work out how many times greater the mass of the Sun is than the mass of Jupiter. Give your answer in standard form correct to 3 significant figures.', 'Answer 1.05 × 10³. M1 (1.99 × 10³⁰) ÷ (1.90 × 10²⁷), or 1047(.36...) or 1050. A1 1.05 × 10³ cao.');
seen('7', 2, 'bounds', 'A number, n, is truncated to 1 decimal place. The result is 7.4. Complete the error interval for n. (Two boxes: the lower end, then the upper end, in □ ≤ n < □.)', 'Answer 7.4 ≤ n < 7.5. B1 7.4 in the correct position. B1 7.5 in the correct position. (7.35 and 7.45, from rounding: B0 B0.)');
page(q(6, '<p>The mass of the Sun is 1.99 × 10<sup>30</sup> kg.<br>The mass of Jupiter is 1.90 × 10<sup>27</sup> kg.</p>\n<p>Work out how many times greater the mass of the Sun is than the mass of Jupiter.<br>Give your answer in standard form correct to 3 significant figures.</p>' + space(270) + ans('6', { wide: 1 })),
  q(7, `<p>A number, ${em('n')}, is truncated to 1 decimal place.<br>The result is 7.4</p>\n<p>Complete the error interval for ${em('n')}.</p>` + space(120) + `<div class="ans" style="gap:12px"><span class="pp-ans" style="width:130px" data-part="7" data-sub="lower end"></span><span>≤ &nbsp;${em('n')}&nbsp; &lt;</span><span class="pp-ans" style="width:130px" data-part="7" data-sub="upper end"></span></div>` + space(40)));
// ---- 8, 9
seen('8a', 1, 'cumulative-frequency', 'The box plots show the times, in minutes, that the students in class A and class B spent on their homework. Class A: least 12, lower quartile 20, median 28, upper quartile 40, greatest 52. Class B: least 16, lower quartile 28, median 36, upper quartile 42, greatest 58. (a) Work out the interquartile range for class A.', 'B1 20 cao.');
seen('8b', 2, 'cumulative-frequency', '(b) Compare the distribution of the times for class A with the distribution of the times for class B.', 'C1 a correct comparison of the medians (28 and 36): class B spent longer on average. C1 a correct comparison of the interquartile ranges (20 and 14) or the ranges (40 and 42): the times for class B are less spread out / more consistent by interquartile range. At least one comparison must be in context for full marks; ft their interquartile range.');
seen('9a', 2, 'sampling', 'Nia wants to estimate the number of fish in a lake. On Monday she catches 40 fish, marks each one and puts them back. On Friday she catches 50 fish, and 8 of them are marked. (a) Work out an estimate for the total number of fish in the lake.', 'Answer 250. M1 40/N = 8/50 oe, or 50 ÷ 8 × 40. A1 250 cao.');
seen('9b', 1, 'sampling', '(b) Write down one assumption you made in your answer to part (a).', 'C1 one valid assumption, e.g. the number of fish has not changed (none born, died, arrived or left); the marks have not come off; the marked fish have mixed fully with the others; every fish is equally likely to be caught.');
{
  const X = (m) => 70 + m * 7; let g = '';
  for (let m = 0; m <= 60; m += 2) g += `<path d="M${X(m)} 14V150" stroke="${m % 10 ? '#e2e2e2' : '#aaa'}"/>`;
  const bp = (y, [a, b, c, d, e]) => L(`M${X(b)} ${y - 16}H${X(d)}V${y + 16}H${X(b)}ZM${X(c)} ${y - 16}V${y + 16}M${X(a)} ${y}H${X(b)}M${X(d)} ${y}H${X(e)}M${X(a)} ${y - 9}v18M${X(e)} ${y - 9}v18`, 1.8);
  g += bp(46, [12, 20, 28, 40, 52]) + bp(110, [16, 28, 36, 42, 58]) + L(`M${X(0)} 150H${X(60)}`, 1.5) + T(4, 51, 'Class A') + T(4, 115, 'Class B');
  for (let m = 0; m <= 60; m += 10) g += T(X(m), 170, m, 'text-anchor="middle"');
  g += T(X(30), 192, 'Time (minutes)', 'text-anchor="middle"');
  page(q(8, '<p>The box plots show information about the times, in minutes, that the students in class A and the students in class B spent on their homework.</p>\n' + fig(svg(510, 200, g)) + '\n' + part('8a', 'Work out the interquartile range for class A.') + space(62) + ans('8a', { unit: 'minutes' }) + mk('8a')
    + part('8b', 'Compare the distribution of the times for class A with the distribution of the times for class B.') + words('8b') + mk('8b')),
  q(9, '<p>Nia wants to estimate the number of fish in a lake.</p>\n<p>On Monday she catches 40 fish. She marks each fish and puts it back in the lake.<br>On Friday she catches 50 fish. She finds that 8 of them are marked.</p>\n' + part('9a', 'Work out an estimate for the total number of fish in the lake.') + space(110) + ans('9a') + mk('9a') + part('9b', 'Write down one assumption you made in your answer to part (a).') + words('9b') + mk('9b')));
}
// ---- 10
seen('10', 3, 'transformations', 'The grid shows triangle A with vertices (0, 2), (2, 2), (0, 3) and triangle B with vertices (−3, −1), (−7, −1), (−3, −3). Describe fully the single transformation that maps triangle A onto triangle B.', 'Answer enlargement, scale factor −2, centre (−1, 1). B1 enlargement. B1 scale factor −2. B1 centre (−1, 1). If more than one transformation is named, B0 B0 B0.');
{
  const X = (a) => 270 + a * 30, Y = (b) => 175 - b * 30; let g = '';
  for (let a = -8; a <= 5; a++) g += `<path d="M${X(a)} ${Y(5)}V${Y(-5)}" stroke="#bbb"/>`;
  for (let b = -5; b <= 5; b++) g += `<path d="M${X(-8)} ${Y(b)}H${X(5)}" stroke="#bbb"/>`;
  const tri = (p) => `<path d="M${p.map(([a, b]) => X(a) + ' ' + Y(b)).join('L')}Z" fill="rgba(0,0,0,.08)" stroke="#111" stroke-width="2"/>`;
  g += L(`M${X(-8)} ${Y(0)}H${X(5) + 12}M${X(0)} ${Y(-5)}V${Y(5) - 12}`, 1.6) + tri([[0, 2], [2, 2], [0, 3]]) + tri([[-3, -1], [-7, -1], [-3, -3]]);
  for (let a = -8; a <= 5; a++) if (a) g += T(X(a), Y(0) + 16, String(a).replace('-', '−'), 'text-anchor="middle" style="font-size:13px"');
  for (let b = -5; b <= 5; b++) if (b) g += T(X(0) - 5, Y(b) + 5, String(b).replace('-', '−'), 'text-anchor="end" style="font-size:13px"');
  g += T(X(0) - 5, Y(0) + 15, 'O', 'class="it" text-anchor="end"') + I(X(5) + 17, Y(0) + 5, 'x') + I(X(0) + 9, Y(5) - 5, 'y') + T(X(0.45), Y(2.15), 'A', 'style="font-weight:700"') + T(X(-4.3), Y(-1.75), 'B', 'style="font-weight:700"');
  page(q(10, '<p>Triangle <b>A</b> and triangle <b>B</b> are drawn on the grid.</p>\n' + fig(svg(450, 350, g)) + '\n<p>Describe fully the single transformation that maps triangle <b>A</b> onto triangle <b>B</b>.</p>' + space(170) + words('10')));
}
// ---- 11
seen('11', 4, 'compound-measures', 'A metal bar is made by mixing copper and zinc. mass of copper : mass of zinc = 3 : 2. The bar has a mass of 600 g. The density of copper is 8.96 g/cm³. The density of zinc is 7.13 g/cm³. Work out the density of the metal bar. Give your answer correct to 3 significant figures.', 'Answer 8.13 g/cm³. P1 sharing 600 in the ratio 3 : 2 (360 and 240). P1 360 ÷ 8.96 (= 40.17...) or 240 ÷ 7.13 (= 33.66...). P1 600 ÷ (their 40.17... + their 33.66...). A1 8.12 to 8.13. (Averaging the densities, e.g. (3 × 8.96 + 2 × 7.13)/5 = 8.228: P0 for that step.)');
page(q(11, '<p>A metal bar is made by mixing copper and zinc.</p>\n<p style="text-align:center">mass of copper : mass of zinc = 3 : 2</p>\n<p>The bar has a mass of 600 g.</p>\n<p>The density of copper is 8.96 g/cm<sup>3</sup><br>The density of zinc is 7.13 g/cm<sup>3</sup></p>\n<p>Work out the density of the metal bar.<br>Give your answer correct to 3 significant figures.</p>' + space(480) + ans('11', { unit: 'g/cm<sup>3</sup>' })));
// ---- 12
seen('12', 3, 'counting', 'A restaurant menu has 5 starters, 8 main courses and 6 desserts. Eli is going to choose one of these combinations: a starter and a main course; a main course and a dessert; a starter, a main course and a dessert. Show that there are 328 different ways for Eli to choose.', 'M1 5 × 8 (= 40) or 8 × 6 (= 48). M1 5 × 8 × 6 (= 240). C1 40 + 48 + 240 = 328, clearly shown.', false);
page(q(12, '<p>A restaurant menu has 5 starters, 8 main courses and 6 desserts.</p>\n<p>Eli is going to choose one of these combinations.</p>\n<p style="padding-left:60px">a starter and a main course<br>a main course and a dessert<br>a starter, a main course and a dessert</p>\n<p>Show that there are 328 different ways for Eli to choose.</p>' + space(560)));
// ---- 13
seen('13', 4, 'straight-lines', 'A is the point with coordinates (−2, 5). B is the point with coordinates (4, 2). Find an equation of the perpendicular bisector of AB.', 'Answer y = 2x + 1.5. P1 gradient of AB = (2 − 5)/(4 − (−2)) (= −1/2). P1 midpoint (1, 3.5). P1 perpendicular gradient 2 (ft negative reciprocal of their gradient) used with their midpoint in y = mx + c oe. A1 y = 2x + 1.5 oe, e.g. 2y = 4x + 3.');
page(q(13, `<p>${em('A')} is the point with coordinates (−2, 5)<br>${em('B')} is the point with coordinates (4, 2)</p>\n<p>Find an equation of the perpendicular bisector of ${em('AB')}.</p>` + space(640) + ans('13', { wide: 1 })));
// ---- 14
seen('14', 3, 'recurring-decimals', 'Prove algebraically that the recurring decimal 0.4181818... (0.418 with dots over the 1 and the 8) can be written as 23/55', 'M1 x = 0.41818... and a multiple chosen to line up the recurring digits, e.g. 10x = 4.1818... and 1000x = 418.1818.... M1 (dep) subtracting to eliminate the recurring part, e.g. 990x = 414 (or 99x = 41.4). A1 x = 414/990 = 23/55 with all working shown.', false);
const dot = (d) => `<span style="position:relative;display:inline-block">${d}<span style="position:absolute;left:50%;top:2px;width:3px;height:3px;margin-left:-1.5px;border-radius:50%;background:#111"></span></span>`;
page(q(14, `<p>Prove algebraically that the recurring decimal &nbsp;0.4${dot(1)}${dot(8)}&nbsp; can be written as &nbsp;${fr(23, 55)}</p>` + space(740)));
// ---- 15
seen('15', 4, 'arcs-sectors', 'OAB is a sector of a circle, centre O and radius 8.5 cm. Angle AOB = 130°. The segment between the chord AB and the arc AB is shaded. Work out the area of the shaded segment. Give your answer correct to 3 significant figures.', 'Answer 54.3 cm². P1 area of the sector 130/360 × π × 8.5² (= 81.9...). P1 area of triangle OAB ½ × 8.5² × sin 130 (= 27.6...) or a complete alternative. P1 their sector − their triangle. A1 54.2 to 54.3.');
{
  const O = [190, 172], r = 140, p = (d) => [(O[0] + r * Math.cos(d * rad)).toFixed(1), (O[1] - r * Math.sin(d * rad)).toFixed(1)], A = p(155), B = p(25);
  page(q(15, `<p>${em('OAB')} is a sector of a circle, centre ${em('O')} and radius 8.5 cm.</p>\n` + fig(svg(400, 205, `<path d="M${A}A${r} ${r} 0 0 1 ${B}Z" fill="#cfcfcf" stroke="none"/>` + L(`M${O}L${A}A${r} ${r} 0 0 1 ${B}ZM${A}L${B}`)
    + L(`M${O[0] - 22 * Math.cos(25 * rad)} ${O[1] - 22 * Math.sin(25 * rad)}A22 22 0 0 1 ${O[0] + 22 * Math.cos(25 * rad)} ${O[1] - 22 * Math.sin(25 * rad)}`, 1.2) + T(O[0], O[1] - 30, '130°', 'text-anchor="middle"') + T(270, 162, '8.5 cm') + I(O[0] - 5, O[1] + 20, 'O') + I(+A[0] - 20, +A[1] + 6, 'A') + I(+B[0] + 8, +B[1] + 6, 'B')))
    + `\n<p>Angle ${em('AOB')} = 130°</p>\n<p>Work out the area of the shaded segment.<br>Give your answer correct to 3 significant figures.</p>` + space(400) + ans('15', { unit: 'cm<sup>2</sup>' })));
}
// ---- 16
seen('16', 4, 'rearranging', 'Make t the subject of the formula p = (4t − 1)/(t + 3)', 'Answer t = (3p + 1)/(4 − p). M1 p(t + 3) = 4t − 1, removing the fraction. M1 expanding and collecting the terms in t on one side, e.g. 3p + 1 = 4t − pt. M1 factorising, t(4 − p). A1 t = (3p + 1)/(4 − p) oe, e.g. (−3p − 1)/(p − 4).');
page(q(16, `<p>Make ${em('t')} the subject of the formula &nbsp; ${em('p')} = ${fr(`4${em('t')} − 1`, `${em('t')} + 3`)}</p>` + space(690) + ans('16', { wide: 1 })));
// ---- 17, 18
seen('17', 3, 'other-graphs', 'The curve with equation y = ka^x, where k and a are positive constants, passes through the points (1, 12) and (3, 108). Work out the value of k and the value of a.', 'Answers k = 4, a = 3. P1 12 = ka or 108 = ka³. P1 dividing to get a² = 9, or a complete process to eliminate k or a. A1 a = 3 and k = 4 (a = −3 must be rejected if seen).');
seen('18a', 1, 'graph-transformations', 'The curve with equation y = f(x) has exactly one turning point, at (3, −4). Write down the coordinates of the turning point of the curve with equation (a) y = f(x) + 5', 'B1 (3, 1).');
seen('18b', 1, 'graph-transformations', '(b) y = f(−x)', 'B1 (−3, −4).');
seen('18c', 1, 'graph-transformations', '(c) y = f(x + 2)', 'B1 (1, −4).');
page(q(17, `<p>The curve with equation &nbsp;${em('y')} = ${em('ka')}<sup>${x}</sup>&nbsp; where ${em('k')} and ${em('a')} are positive constants, passes through the points (1, 12) and (3, 108)</p>\n<p>Work out the value of ${em('k')} and the value of ${em('a')}.</p>` + space(290) + ans('17', { pre: `${em('k')} = `, sub: 'k' }) + ans('17', { pre: `${em('a')} = `, sub: 'a' })),
  q(18, `<p>The curve with equation &nbsp;${em('y')} = f(${x})&nbsp; has exactly one turning point.<br>The coordinates of the turning point are (3, −4)</p>\n<p>Write down the coordinates of the turning point of the curve with equation</p>\n` + space(14) + part('18a', `${em('y')} = f(${x}) + 5`) + ans('18a') + mk('18a') + part('18b', `${em('y')} = f(−${x})`) + ans('18b') + mk('18b') + part('18c', `${em('y')} = f(${x} + 2)`) + ans('18c') + mk('18c')));
// ---- 19
seen('19', 3, 'proof', 'Prove algebraically that the difference between the squares of any two consecutive odd numbers is always a multiple of 8', 'M1 two consecutive odd numbers in algebra, e.g. 2n + 1 and 2n + 3 (or 2n − 1 and 2n + 1). M1 squaring both and subtracting, e.g. 4n² + 12n + 9 − (4n² + 4n + 1), or using the difference of two squares. C1 8n + 8 = 8(n + 1) (or 8n), with a conclusion that it is a multiple of 8. Numerical examples only: no marks.', false);
page(q(19, '<p>Prove algebraically that the difference between the squares of any two consecutive odd numbers is always a multiple of 8</p>' + space(720)));
// ---- 20
seen('20', 4, 'trig-3d', 'VABCD is a pyramid with a horizontal square base ABCD of side 12 cm. VA = VB = VC = VD = 15 cm. Work out the size of the angle between VA and the base ABCD. Give your answer correct to 1 decimal place.', 'Answer 55.6°. P1 AC² = 12² + 12² (AC = 16.97...). P1 half the diagonal, AM = 8.48(5...) . P1 cos VAM = their 8.485 ÷ 15 oe. A1 55.5 to 55.6. (Using the angle VAB = 66.4: at most P0.)');
{
  const A = [50, 250], B = [250, 250], C = [340, 180], D = [140, 180], V = [195, 30];
  page(q(20, `<p>The diagram shows a pyramid ${em('VABCD')} with a horizontal square base ${em('ABCD')}.</p>\n` + fig(svg(390, 285, L(`M${V}L${A}L${B}L${C}ZM${V}L${B}`) + L(`M${A}L${D}L${C}M${D}L${V}`, 1.2, 'stroke-dasharray="6 5"')
    + I(190, 22, 'V') + I(34, 266, 'A') + I(252, 268, 'B') + I(346, 186, 'C') + I(121, 176, 'D') + T(130, 270, '12 cm') + T(66, 140, '15 cm')))
    + `\n<p>${em('AB')} = 12 cm<br>${em('VA')} = ${em('VB')} = ${em('VC')} = ${em('VD')} = 15 cm</p>\n<p>Work out the size of the angle between ${em('VA')} and the base ${em('ABCD')}.<br>Give your answer correct to 1 decimal place.</p>` + space(330) + ans('20', { unit: '°' })));
}
// ---- 21
seen('21', 3, 'quadratic-inequalities', 'Solve 2x² − 5x − 12 > 0', 'Answer x < −1.5 or x > 4. M1 a correct method to solve 2x² − 5x − 12 = 0, e.g. (2x + 3)(x − 4). A1 critical values −1.5 and 4. A1 x < −1.5, x > 4 oe (−1.5 > x > 4 as one statement: A0).');
page(q(21, `<p>Solve &nbsp; 2${x}<sup>2</sup> − 5${x} − 12 &gt; 0</p>` + space(710) + ans('21', { wide: 1 })));
// ---- 22
seen('22', 5, 'simultaneous-quadratic', 'Solve algebraically the simultaneous equations x² + y² = 13 and 2x − y = 1', 'Answers x = 2, y = 3 and x = −1.2, y = −3.4. M1 y = 2x − 1 substituted into the quadratic, x² + (2x − 1)² = 13 (or x = (y + 1)/2). M1 expanding and simplifying to a 3-term quadratic, 5x² − 4x − 12 = 0 (or 5y² + 2y − 51 = 0). M1 a correct method to solve their quadratic, e.g. (5x + 6)(x − 2) = 0 or the formula. A1 both x values (or both y values). A1 both pairs, correctly matched. One correct pair from trial with no algebra: no marks.');
page(q(22, `<p>Solve algebraically the simultaneous equations</p>\n<p style="padding-left:200px">${x}<sup>2</sup> + ${em('y')}<sup>2</sup> = 13<br>2${x} − ${em('y')} = 1</p>` + space(630) + ans('22', { wide: 1 })));
// ---- 23
seen('23a', 1, 'vectors', 'OAB is a triangle. OA = a and OB = b (vectors). M is the midpoint of OB. P is the point on AB such that AP : PB = 3 : 1. OP and AM cross at the point X. (a) Find the vector AM in terms of a and b.', 'B1 ½b − a oe.');
seen('23b', 5, 'vectors', '(b) Use a vector method to work out the ratio OX : XP', 'Answer 4 : 3. P1 OP = a + ¾(b − a) = ¼a + ¾b. P1 OX = k(¼a + ¾b) for some k (OX is a multiple of OP). P1 OX = a + t(½b − a) = (1 − t)a + ½t b (using AX as a multiple of AM). P1 comparing the coefficients of a and of b, k/4 = 1 − t and 3k/4 = t/2, with a process to solve (k = 4/7, t = 6/7). A1 4 : 3 oe from vector working. (A correct second route, e.g. X found along AM first, or a ratio from similar triangles with a constructed parallel, scores in the same way only where vectors are used.)');
{
  const O = [50, 245], A = [140, 35], B = [430, 245], M = [240, 245], P = [A[0] + 0.75 * (B[0] - A[0]), A[1] + 0.75 * (B[1] - A[1])], X = [O[0] + 4 / 7 * (P[0] - O[0]), O[1] + 4 / 7 * (P[1] - O[1])];
  near((X[0] - A[0]) / (M[0] - A[0]), 6 / 7, 1e-9); near((X[1] - A[1]) / (M[1] - A[1]), 6 / 7, 1e-9);
  const arrow = (u, v, t) => { const n = Math.hypot(v[0] - u[0], v[1] - u[1]), d = [(v[0] - u[0]) / n, (v[1] - u[1]) / n], p = [u[0] + t * (v[0] - u[0]), u[1] + t * (v[1] - u[1])], w = (k) => `${(p[0] - 12 * d[0] - 6 * k * d[1]).toFixed(1)} ${(p[1] - 12 * d[1] + 6 * k * d[0]).toFixed(1)}`; return L(`M${w(1)}L${p[0]} ${p[1]}L${w(-1)}`, 1.5); };
  const vc = (s) => `<span class="vc">${s}</span>`;
  page(q(23, `<p>${em('OAB')} is a triangle.</p>\n` + fig(svg(470, 280, L(`M${O}L${A}L${B}ZM${O}L${P}M${A}L${M}`) + I(32, 260, 'O') + I(132, 26, 'A') + I(438, 258, 'B') + I(234, 266, 'M') + I(P[0] + 6, P[1] - 8, 'P') + I(X[0] + 2, X[1] - 12, 'X') + T(78, 136, 'a', 'style="font-weight:700"') + T(330, 266, 'b', 'style="font-weight:700"') + arrow(O, A, 0.5) + arrow(O, B, 0.78)))
    + `\n<p>${vc('OA')} = <b>a</b> &nbsp;&nbsp; and &nbsp;&nbsp; ${vc('OB')} = <b>b</b></p>\n<p>${em('M')} is the midpoint of ${em('OB')}.<br>${em('P')} is the point on ${em('AB')} such that ${em('AP')} : ${em('PB')} = 3 : 1<br>${em('OP')} and ${em('AM')} cross at the point ${em('X')}.</p>\n`
    + part('23a', `Find ${vc('AM')} in terms of <b>a</b> and <b>b</b>.`) + space(66) + ans('23a') + mk('23a') + part('23b', `Use a vector method to work out the ratio &nbsp;${em('OX')} : ${em('XP')}`) + space(300) + ans('23b') + mk('23b')),
  '<div class="total" style="border-top:3px solid #aaa;padding-top:8px">TOTAL FOR PAPER IS 80 MARKS</div>');
}
build();
