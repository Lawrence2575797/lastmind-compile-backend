// GCSE Maths, Practice Paper 2 (Calculator), Higher Tier, 80 marks, in the same layout as Practice Paper 1.
// node papers/maths-practice-2.js writes the question pages for the site and the mark scheme for the backend. The scheme never goes in the pages.
const fs = require('fs'), path = require('path'), assert = require('assert');
const ID = 'maths-practice-2', PARTS = [], pages = [];

// ---- the arithmetic behind the answers, so a changed number cannot leave a wrong scheme behind
const near = (a, b, e = 0.005) => assert(Math.abs(a - b) <= e, a + ' is not ' + b);
const rad = Math.PI / 180;
assert(2 ** 3 * 3 ** 2 * 7 === 504 && 504 % 36 === 0 && 180 % 36 === 0);
near(Math.sqrt(18.6 ** 2 - 7.4) / (2.3 + 1.85), 4.43373494, 1e-8);
near(289 / 0.85, 340, 1e-9);
near((6 * 2.5 + 14 * 7.5 + 11 * 12.5 + 7 * 17.5 + 2 * 22.5) / 40, 10.625, 1e-9);
near(Math.hypot(9.6, 5.5), 11.06); near(Math.atan(9.6 / 5.5) / rad, 60.19); near(14.2 + 8.7 + 9.6 + Math.hypot(9.6, 5.5), 43.56);
near(3 * 9.5 + 2 * 5, 38.5); near(2 * 9.5 + 5 * 5, 44);
near(6500 * 1.032 ** 4, 7372.79); near(6500 * 1.05 * 1.024 ** 3, 7328.29);
near((2 / 3 * 4.5 ** 3 + 1 / 3 * 4.5 ** 2 * 9.5) * Math.PI, 392.3, 0.05);
near(50 / 2.5 ** 2, 8); near(50 / 16, 3.125);
near(315 / 14.15, 22.26); near(310 / 14.2, 21.83);
const it = [2.5]; for (let i = 0; i < 3; i++) it.push(Math.cbrt(5 * it[i] + 3));
console.log('iteration', it);
const BD = Math.sqrt(7.5 ** 2 + 9.2 ** 2 - 2 * 7.5 * 9.2 * Math.cos(64 * rad)), BC = BD * Math.sin(48 * rad) / Math.sin(73 * rad);
near(BD, 8.966); near(BC, 6.967);
near(0.5 * 2 * (0 + 2 * (7 + 12 + 15) + 16), 84);
[3, -13].forEach((x) => near(((x + 5) / 2) ** 2 - 3, 13));
assert(6 ** 2 + 3 ** 2 === 45 && 3 === -2 * 6 + 15 && 0.5 * 7.5 * 15 === 56.25);
[4, 11, 22, 37].forEach((t, i) => assert(2 * (i + 1) ** 2 + i + 1 + 1 === t));

// ---- the pieces of a page
const em = (s) => `<em>${s}</em>`, x = em('x'), fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`, sq = (s) => `<span class="sq">√<i>${s}</i></span>`;
const L = (d, w = 1.6, o = '') => `<path d="${d}" fill="none" stroke="#111" stroke-width="${w}" ${o}/>`;
const T = (a, b, s, o = '') => `<text x="${a}" y="${b}" ${o}>${s}</text>`, I = (a, b, s) => T(a, b, s, 'class="it"');
const svg = (w, h, s, o = '') => `<svg ${o} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
const fig = (s) => `<div class="fig">${s}</div>`, space = (h) => `<div class="space" style="--h:${h}px"></div>`;
const ans = (p, o = {}) => `<div class="ans">${o.pre ? `<span>${o.pre}</span>` : ''}<span class="pp-ans${o.wide ? ' pp-ans-wide' : ''}" data-part="${p}"></span>${o.unit ? `<span>${o.unit}</span>` : ''}</div>`;
const words = (p) => `<div class="ans ans-lines"><span class="pp-ans pp-ans-lines" data-part="${p}"></span></div>`;
const seen = (part, marks, lesson, text, scheme, box = true) => PARTS.push({ part, q: parseInt(part, 10), marks, lesson, text, scheme, box });
const mk = (p) => `<div class="mk" data-part="${p}">(${PARTS.find((y) => y.part === p).marks})</div>`;
const part = (p, html) => `<div class="part"><span>(${p.slice(-1)})</span><span>${html}</span></div>`;
const q = (n, html, o = {}) => {
  const t = PARTS.filter((p) => p.q === n).reduce((s, p) => s + p.marks, 0);
  return `<div class="q" data-q="${n}">${o.more ? '<span></span>' : `<b>${n}</b>`}<div>\n${html}\n</div></div>` + (o.open ? '' : `\n<div class="total qend" data-q="${n}">(Total for Question ${n} is ${t} mark${t > 1 ? 's' : ''})</div>`);
};
const page = (...h) => pages.push(h.join('\n'));

// ---- 1
seen('1a', 2, 'factors-primes', '(a) Write 504 as a product of its prime factors.', 'Answer 2 × 2 × 2 × 3 × 3 × 7 or 2³ × 3² × 7. M1 a complete method to find the prime factors, e.g. a factor tree or repeated division with at most one error. A1 cao, written as a product (a list of the factors: M1 A0).');
seen('1b', 2, 'factors-primes', '(b) Find the highest common factor (HCF) of 504 and 180', 'Answer 36. M1 180 = 2² × 3² × 5, or at least 4 factors of each number listed correctly, or a common factor of at least 12 found by a correct method. A1 36 cao (2² × 3² scores both marks).');
page('<p style="text-align:center;font-weight:700;margin:0 0 8px">Attempt every question.</p>\n<p style="text-align:center;font-weight:700;margin:0 0 22px">Show every step of your working.</p>',
  q(1, part('1a', 'Write 504 as a product of its prime factors.') + space(300) + ans('1a', { wide: 1 }) + mk('1a') + part('1b', 'Find the highest common factor (HCF) of 504 and 180') + space(230) + ans('1b') + mk('1b')));
// ---- 2
seen('2a', 2, 'number-operations', '(a) Use your calculator to work out √(18.6² − 7.4) / (2.3 + 1.85). Write down all the figures on your calculator display.', 'Answer 4.4337(34939...). M1 18.4 or 338.56 or 4.15 seen. A1 4.4337 or better (368/83 also scores).');
seen('2b', 1, 'bounds', '(b) Give your answer to part (a) correct to 3 significant figures.', 'B1 4.43, ft their (a) if it has more than 3 significant figures.');
page(q(2, part('2a', `Use your calculator to work out &nbsp; ${fr(sq('18.6<sup>2</sup> − 7.4'), '2.3 + 1.85')}<br>Write down all the figures on your calculator display.`) + space(330) + ans('2a', { wide: 1 }) + mk('2a') + part('2b', 'Give your answer to part (a) correct to 3 significant figures.') + space(170) + ans('2b') + mk('2b')));
// ---- 3, 4
seen('3', 2, 'percentages', 'In a sale, normal prices are reduced by 15%. The sale price of a bike is £289. Work out the normal price of the bike.', 'Answer £340. M1 289 ÷ 0.85 oe, or 289 ÷ 85 × 100. A1 340 cao. (Adding 15% to 289, giving 332.35, scores M0.)');
seen('4', 3, 'averages', 'The table gives information about the distances, d km, that 40 people cycled last week. 0 < d ≤ 5 frequency 6; 5 < d ≤ 10 frequency 14; 10 < d ≤ 15 frequency 11; 15 < d ≤ 20 frequency 7; 20 < d ≤ 25 frequency 2. Work out an estimate for the mean distance.', 'Answer 10.625 km. M1 multiplying each frequency by a value within its interval (at least 4 products, consistent use of the end points allowed). M1 (dep) using midpoints 2.5, 7.5, 12.5, 17.5, 22.5 and dividing the total 425 by 40. A1 10.625, accept 10.6 or 10.63 (accept 11 only with correct working).');
page(q(3, '<p>In a sale, normal prices are reduced by 15%.</p>\n<p>The sale price of a bike is £289</p>\n<p>Work out the normal price of the bike.</p>' + space(190) + ans('3', { pre: '£' })),
  q(4, `<p>The table gives information about the distances, ${em('d')} km, that 40 people cycled last week.</p>\n<div class="tw"><table class="tb"><tr><th>Distance (${em('d')} km)</th><th>Frequency</th></tr>${[[0, 5, 6], [5, 10, 14], [10, 15, 11], [15, 20, 7], [20, 25, 2]].map((r) => `<tr><td>${r[0]} &lt; ${em('d')} ≤ ${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table></div>\n<p>Work out an estimate for the mean distance.</p>` + space(170) + ans('4', { unit: 'km' })));
// ---- 5
seen('5a', 3, 'pythagoras', 'ABCD is a trapezium. AB is parallel to DC. Angle BAD = angle ADC = 90°. AB = 14.2 cm, DC = 8.7 cm, AD = 9.6 cm. (a) Work out the perimeter of the trapezium. Give your answer correct to 3 significant figures.', 'Answer 43.6 cm. P1 14.2 − 8.7 (= 5.5). P1 √(5.5² + 9.6²) (= 11.06...), ft their 5.5. A1 43.5 to 43.6.');
seen('5b', 2, 'trigonometry', '(b) Work out the size of angle ABC. Give your answer correct to 1 decimal place.', 'Answer 60.2°. M1 tan B = 9.6/5.5 oe, or a correct sin or cos statement using their BC. A1 60.1 to 60.3.');
{
  const k = 19, A = [70, 220], B = [70 + 14.2 * k, 220], D = [70, 220 - 9.6 * k], C = [70 + 8.7 * k, 220 - 9.6 * k];
  page(q(5, `<p>${em('ABCD')} is a trapezium.<br>${em('AB')} is parallel to ${em('DC')}.</p>\n` + fig(svg(420, 262,
    L(`M${A}L${B}L${C}L${D}Z`) + L(`M${A[0] + 12} ${A[1]}v-12h-12M${D[0]} ${D[1] + 12}h12v-12`, 1.2)
    + I(50, 236, 'A') + I(B[0] + 6, 236, 'B') + I(C[0] + 4, D[1] - 6, 'C') + I(52, D[1] - 4, 'D') + T(180, 246, '14.2 cm') + T(126, D[1] - 8, '8.7 cm') + T(8, 134, '9.6 cm')))
    + `\n<p>Angle ${em('BAD')} = angle ${em('ADC')} = 90°<br>${em('AB')} = 14.2 cm &nbsp;&nbsp; ${em('DC')} = 8.7 cm &nbsp;&nbsp; ${em('AD')} = 9.6 cm</p>\n`
    + part('5a', 'Work out the perimeter of the trapezium.<br>Give your answer correct to 3 significant figures.') + space(190) + ans('5a', { unit: 'cm' }) + mk('5a')
    + part('5b', `Work out the size of angle ${em('ABC')}.<br>Give your answer correct to 1 decimal place.`) + space(120) + ans('5b', { unit: '°' }) + mk('5b')));
}
// ---- 6, 7
seen('6', 3, 'inequalities', 'Solve 4(x − 1) > 9x + 8', 'Answer x < −2.4. M1 expanding to 4x − 4. M1 collecting terms correctly on their expansion, e.g. −12 > 5x or −5x > 12. A1 x < −2.4 oe (x < −12/5). x = −2.4 or the wrong inequality sign: M1 M1 A0.');
seen('7', 4, 'simultaneous-linear', 'The total cost of 3 adult tickets and 2 child tickets is £38.50. The total cost of 2 adult tickets and 5 child tickets is £44. Work out the total cost of 1 adult ticket and 4 child tickets.', 'Answer £29.50. P1 forming both equations, 3a + 2c = 38.5 and 2a + 5c = 44. P1 a correct process to eliminate one variable (at most one arithmetic error). P1 (dep) finding both prices, adult £9.50 and child £5, with a process to substitute. A1 29.50 cao (29.5 accepted).');
page(q(6, `<p>Solve &nbsp; 4(${x} − 1) &gt; 9${x} + 8</p>` + space(250) + ans('6', { wide: 1 })),
  q(7, '<p>The total cost of 3 adult tickets and 2 child tickets for a show is £38.50<br>The total cost of 2 adult tickets and 5 child tickets for the same show is £44</p>\n<p>Work out the total cost of 1 adult ticket and 4 child tickets.</p>' + space(350) + ans('7', { pre: '£' })));
// ---- 8
seen('8', 4, 'growth-decay', 'Priya is going to invest £6500 for 4 years. Account A: 3.2% per year compound interest. Account B: 5% interest for the first year, then 2.4% per year compound interest for each extra year. Which account will give Priya the most money at the end of the 4 years? You must show all your working.', 'Answer Account A, with £7372.79 and £7328.29. P1 multiplying by 1.032 or by 1.05 (6708 or 6825). P1 6500 × 1.032⁴ (= 7372.79...). P1 6500 × 1.05 × 1.024³ (= 7328.29). C1 Account A with both correct totals (or both correct interests, £872.79 and £828.29). Accept values rounded or truncated to the nearest pound. Simple interest used throughout: at most P1.');
page(q(8, `<p>Priya is going to invest £6500 for 4 years.<br>She can choose one of these two accounts.</p>\n<div style="display:flex;gap:24px;margin:0 0 16px"><div class="box" style="flex:1;text-align:center"><b>Account A</b><br>3.2% per year<br>compound interest</div><div class="box" style="flex:1.3;text-align:center"><b>Account B</b><br>5% interest for the first year, then<br>2.4% per year compound interest for each extra year</div></div>\n<p>Which account will give Priya the most money at the end of the 4 years?<br>You must show all your working.</p>` + space(500) + ans('8')));
// ---- 9
seen('9', 3, 'ratio', 'There are only red counters, blue counters and green counters in a bag. number of red : number of blue = 3 : 4. number of blue : number of green = 6 : 5. There are more than 70 counters and fewer than 100 counters in the bag. Work out the number of blue counters in the bag.', 'Answer 36. P1 making the blue parts equal, e.g. 9 : 12 and 12 : 10, or red : blue : green = 9 : 12 : 10. P1 the total is a multiple of 31, so 93 (or scaling their combined ratio so that the total is between 70 and 100). A1 36 cao.');
page(q(9, '<p>There are only red counters, blue counters and green counters in a bag.</p>\n<p style="text-align:center">number of red counters : number of blue counters = 3 : 4<br>number of blue counters : number of green counters = 6 : 5</p>\n<p>There are more than 70 counters and fewer than 100 counters in the bag.</p>\n<p>Work out the number of blue counters in the bag.</p>' + space(540) + ans('9')));
// ---- 10
seen('10a', 2, 'cumulative-frequency', 'The cumulative frequency table gives information about the times, t minutes, that 80 students took to finish a puzzle. 0 < t ≤ 10: 6; 0 < t ≤ 20: 22; 0 < t ≤ 30: 48; 0 < t ≤ 40: 66; 0 < t ≤ 50: 75; 0 < t ≤ 60: 80. (a) On the grid, draw a cumulative frequency graph for this information. The student plots points by clicking and joins them with the pen or line tool; their answer is given as co-ordinates.', 'Points (10, 6), (20, 22), (30, 48), (40, 66), (50, 75), (60, 80), within 1 unit vertically, joined by a smooth curve or straight line segments (starting at (0, 0) is not required). B2 fully correct. B1 at least 5 points correctly plotted and not joined, or all the heights correct but plotted at midpoints or other consistent points within the intervals and joined.');
seen('10b', 1, 'cumulative-frequency', '(b) Use your graph to find an estimate for the median time.', 'B1 26 to 28, or ft a reading at cumulative frequency 40 from their graph.');
seen('10c', 2, 'cumulative-frequency', '(c) Use your graph to find an estimate for the number of these students who took more than 35 minutes to finish the puzzle.', 'Answer about 22. M1 a reading from the graph at t = 35 (56 to 60), or 80 − their reading. A1 20 to 24, or ft their graph.');
{
  const X = (t) => 70 + t * 8, Y = (c) => 420 - c * 5; let g = '';
  for (let t = 0; t <= 60; t += 2) g += `<path d="M${X(t)} ${Y(0)}V${Y(80)}" stroke="${t % 10 ? '#ddd' : '#999'}"/>`;
  for (let c = 0; c <= 80; c += 2) g += `<path d="M${X(0)} ${Y(c)}H${X(60)}" stroke="${c % 10 ? '#ddd' : '#999'}"/>`;
  for (let t = 0; t <= 60; t += 10) g += T(X(t), Y(0) + 20, t, 'text-anchor="middle"');
  for (let c = 0; c <= 80; c += 10) g += T(X(0) - 8, Y(c) + 5, c, 'text-anchor="end"');
  g += L(`M${X(0)} ${Y(80) - 8}V${Y(0)}H${X(60) + 10}`, 1.5) + T(X(30), Y(0) + 44, 'Time (<tspan class="it">t</tspan> minutes)', 'text-anchor="middle"') + T(0, 0, 'Cumulative frequency', `text-anchor="middle" transform="translate(24 ${Y(40)}) rotate(-90)"`);
  page(q(10, `<p>The cumulative frequency table gives information about the times, ${em('t')} minutes, that 80 students took to finish a puzzle.</p>\n<div class="tw"><table class="tb pp-tight"><tr><th>Time (${em('t')} minutes)</th><th>Cumulative frequency</th></tr>${[[10, 6], [20, 22], [30, 48], [40, 66], [50, 75], [60, 80]].map((r) => `<tr><td>0 &lt; ${em('t')} ≤ ${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div>\n`
    + part('10a', 'On the grid, draw a cumulative frequency graph for this information.') + fig(svg(570, 470, g + '<g class="pp-pts"></g>', 'class="pp-plot" data-part="10a" data-px="70,550,0,60,1" data-py="420,20,0,80,1"')) + space(44) + mk('10a'), { open: 1 }));
  page(q(10, part('10b', 'Use your graph to find an estimate for the median time.') + space(170) + ans('10b', { unit: 'minutes' }) + mk('10b')
    + part('10c', 'Use your graph to find an estimate for the number of these students who took more than 35 minutes to finish the puzzle.') + space(330) + ans('10c') + mk('10c'), { more: 1 }));
}
// ---- 11
seen('11a', 3, 'venn-diagrams', 'There are 60 students in a year group. 34 of the students study French (F). 27 of the students study Spanish (S). 9 of the students study neither French nor Spanish. (a) Complete the Venn diagram. (Boxes: F only, both F and S, S only, neither.)', 'Answers F only 24, both 10, S only 17, neither 9. M1 9 in the correct region, or 60 − 9 (= 51). M1 a correct process for the number studying both, e.g. 34 + 27 − 51 (= 10). A1 all four correct.');
seen('11b', 2, 'venn-diagrams', 'One of the students who study Spanish is chosen at random. (b) Find the probability that this student also studies French.', 'Answer 10/27. M1 a fraction with denominator 27 and numerator less than 27, or their 10 as the numerator of a probability. A1 10/27 oe (0.37 or better, 37%), ft their Venn diagram.');
{
  const cell = (s, l, t) => `<span class="pp-ans pp-ans-cell" data-part="11a" data-sub="${s}" style="position:absolute;left:${l}px;top:${t}px"></span>`;
  page(q(11, `<p>There are 60 students in a year group.</p>\n<p>34 of the students study French (${em('F')}).<br>27 of the students study Spanish (${em('S')}).<br>9 of the students study neither French nor Spanish.</p>\n` + part('11a', 'Complete the Venn diagram.')
    + '<div class="pp-figbox" style="position:relative;z-index:2;width:430px;margin:8px 0 10px 20px">' + svg(430, 270, '<rect x="2" y="2" width="426" height="266" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="160" cy="128" r="94" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="270" cy="128" r="94" fill="none" stroke="#111" stroke-width="1.6"/>' + I(72, 50, 'F') + I(348, 50, 'S') + '<text x="12" y="24">ℰ</text>')
    + cell('F only', 84, 111) + cell('both F and S', 180, 111) + cell('S only', 276, 111) + cell('neither', 346, 226) + '</div>' + mk('11a')
    + '<p>One of the students who study Spanish is chosen at random.</p>' + part('11b', 'Find the probability that this student also studies French.') + space(190) + ans('11b') + mk('11b')));
}
// ---- 12
seen('12', 3, 'sequences', 'Here are the first four terms of a quadratic sequence: 4, 11, 22, 37. Find an expression, in terms of n, for the nth term of this sequence.', 'Answer 2n² + n + 1. M1 second differences of 4, or 2n² seen. M1 subtracting 2n² from the terms to get 2, 3, 4, 5 (or two correct equations in b and c). A1 2n² + n + 1 oe.');
page(q(12, `<p>Here are the first four terms of a quadratic sequence.</p>\n<p style="text-align:center;font-size:19px;word-spacing:34px">4 11 22 37</p>\n<p>Find an expression, in terms of ${em('n')}, for the ${em('n')}th term of this sequence.</p>` + space(610) + ans('12', { wide: 1 })));
// ---- 13
seen('13', 4, 'volume-surface-area', 'The diagram shows a solid made from a cone on top of a hemisphere. The base of the cone and the flat face of the hemisphere both have radius 4.5 cm. The total height of the solid is 14 cm. Volume of sphere = 4/3 πr³. Volume of cone = 1/3 πr²h. Work out the volume of the solid. Give your answer correct to 3 significant figures.', 'Answer 392 cm³. P1 height of the cone = 14 − 4.5 (= 9.5). P1 volume of the hemisphere ½ × 4/3 × π × 4.5³ (= 60.75π = 190.8...). P1 volume of the cone 1/3 × π × 4.5² × their 9.5 (= 64.125π = 201.4...). A1 392 to 392.4 (124.875π not evaluated: P3 A0).');
{
  const k = 17, cx = 130, top = 24, mid = top + 9.5 * k, r = 4.5 * k, bot = mid + r;
  page(q(13, '<p>The diagram shows a solid made from a cone on top of a hemisphere.</p>\n<div style="display:flex;gap:20px;align-items:center;justify-content:space-between;margin:0 0 12px">' + svg(330, 285,
    L(`M${cx - r} ${mid}L${cx} ${top}L${cx + r} ${mid}A${r} ${r} 0 0 1 ${cx - r} ${mid}A${r} 24 0 0 0 ${cx + r} ${mid}`) + L(`M${cx - r} ${mid}A${r} 24 0 0 1 ${cx + r} ${mid}M${cx} ${mid}H${cx + r}`, 1.2, 'stroke-dasharray="6 5"')
    + T(cx + 10, mid - 5, '4.5 cm', 'style="font-size:14px"') + L(`M245 ${top}V${bot}M240 ${top + 9}l5-9l5 9M240 ${bot - 9}l5 9l5-9M${cx + 8} ${top}H252M${cx + 8} ${bot}H252`, 1) + T(254, (top + bot) / 2 + 5, '14 cm'))
    + `<div class="box" style="line-height:2.3">Volume of sphere = ${fr(4, 3)}π${em('r')}<sup>3</sup><br>Volume of cone = ${fr(1, 3)}π${em('r')}<sup>2</sup>${em('h')}</div></div>\n<p>The base of the cone and the flat face of the hemisphere both have radius 4.5 cm.<br>The total height of the solid is 14 cm.</p>\n<p>Work out the volume of the solid.<br>Give your answer correct to 3 significant figures.</p>` + space(330) + ans('13', { unit: 'cm<sup>3</sup>' })));
}
// ---- 14
seen('14', 3, 'proportion', 'F is inversely proportional to the square of d. F = 8 when d = 2.5. Find the value of F when d = 4.', 'Answer 3.125. M1 F = k/d² oe (k must be present or implied). M1 substituting to find k = 50, or 8 × 2.5² ÷ 4². A1 3.125 oe (25/8), accept 3.13 or 3.1 after correct working.');
page(q(14, `<p>${em('F')} is inversely proportional to the square of ${em('d')}.</p>\n<p>${em('F')} = 8 when ${em('d')} = 2.5</p>\n<p>Find the value of ${em('F')} when ${em('d')} = 4</p>` + space(620) + ans('14', { pre: `${em('F')} = ` })));
// ---- 15
seen('15', 4, 'bounds', 'A car travels 310 m along a road, correct to the nearest 10 m. It takes 14.2 seconds, correct to 1 decimal place. The speed limit on the road is 22.2 m/s. Could the average speed of the car have been greater than the speed limit? You must show all your working.', 'Answer Yes, the upper bound of the average speed is 22.26 m/s. B1 315 (or 305) as a bound for the distance. B1 14.15 (or 14.25) as a bound for the time. P1 their upper bound for distance ÷ their lower bound for time, 315 ÷ 14.15, where 310 < distance ≤ 315 and 14.15 ≤ time < 14.2. C1 Yes, with 22.26... (accept 22.3) compared with 22.2, from correct bounds.');
page(q(15, '<p>A car travels 310 m along a road, correct to the nearest 10 m.<br>It takes 14.2 seconds, correct to 1 decimal place.</p>\n<p>The speed limit on the road is 22.2 m/s.</p>\n<p>Could the average speed of the car have been greater than the speed limit?<br>You must show all your working.</p>' + space(520) + words('15')));
// ---- 16
seen('16a', 2, 'iteration', '(a) Show that the equation x³ − 5x − 3 = 0 has a solution between x = 2 and x = 3', 'M1 substituting x = 2 and x = 3 into x³ − 5x − 3 (−5 and 9), at least one correct. C1 both values correct, with a conclusion that there is a change of sign, so a solution lies between 2 and 3.', false);
seen('16b', 1, 'iteration', '(b) Show that the equation x³ − 5x − 3 = 0 can be arranged to give x = ∛(5x + 3)', 'C1 x³ = 5x + 3 seen, followed by the cube root of both sides.', false);
seen('16c', 3, 'iteration', '(c) Starting with x₀ = 2.5, use the iteration formula xₙ₊₁ = ∛(5xₙ + 3) three times to find an estimate for the solution of x³ − 5x − 3 = 0', `Answer ${it[3].toFixed(4)} (x₁ = ${it[1].toFixed(5)}, x₂ = ${it[2].toFixed(5)}, x₃ = ${it[3].toFixed(5)}). M1 substituting 2.5 into the formula: ∛(5 × 2.5 + 3), or 2.49(...). M1 (dep) finding x₂ and x₃ by correct substitution. A1 x₃ = ${it[3].toFixed(3)} or better, from correct working.`);
const eq = `${x}<sup>3</sup> − 5${x} − 3 = 0`, cbrt = (s) => `<span class="sq"><sup style="margin-right:-3px">3</sup>√<i>${s}</i></span>`;
page(q(16, part('16a', `Show that the equation &nbsp;${eq}&nbsp; has a solution between ${x} = 2 and ${x} = 3`) + space(190) + mk('16a') + part('16b', `Show that the equation &nbsp;${eq}&nbsp; can be arranged to give &nbsp;${x} = ${cbrt(`5${x} + 3`)}`) + space(130) + mk('16b')
  + part('16c', `Starting with &nbsp;${x}<sub>0</sub> = 2.5&nbsp; use the iteration formula &nbsp;${x}<sub>${em('n')} + 1</sub> = ${cbrt(`5${x}<sub>${em('n')}</sub> + 3`)}&nbsp; three times to find an estimate for the solution of &nbsp;${eq}`) + space(230) + ans('16c') + mk('16c')));
// ---- 17
seen('17', 5, 'sine-cosine-rules', 'ABCD is a quadrilateral with diagonal BD drawn. AB = 7.5 cm, AD = 9.2 cm, angle BAD = 64°, angle BDC = 48°, angle BCD = 73°. Work out the length of BC. Give your answer correct to 3 significant figures.', 'Answer 6.97 cm. P1 BD² = 7.5² + 9.2² − 2 × 7.5 × 9.2 × cos 64. P1 correct order of operations, BD² = 80.4 (80.39...) or BD = 8.97 (8.966...). P1 BC/sin 48 = their BD/sin 73. P1 BC = their BD × sin 48 ÷ sin 73. A1 6.96 to 6.97.');
{
  const k = 25, A = [0, 0], D = [9.2, 0], B = [7.5 * Math.cos(64 * rad), 7.5 * Math.sin(64 * rad)];
  const DC = BD * Math.sin(59 * rad) / Math.sin(73 * rad), a = Math.atan2(B[1], B[0] - 9.2) - 48 * rad, C = [9.2 + DC * Math.cos(a), DC * Math.sin(a)];
  near(Math.hypot(B[0] - C[0], B[1] - C[1]), BC, 1e-9);
  const [a1, b1, c1, d1] = [A, B, C, D].map((p) => [Math.round(40 + p[0] * k), Math.round(255 - p[1] * k)]);
  const arc = (v, p, o, r, label) => { const u = [p, o].map((w) => { const n = Math.hypot(w[0] - v[0], w[1] - v[1]); return [v[0] + r * (w[0] - v[0]) / n, v[1] + r * (w[1] - v[1]) / n].map((z) => z.toFixed(1)); }); const m = [0, 1].map((i) => v[i] + (u[0][i] - v[i]) + (u[1][i] - v[i])), n = Math.hypot(m[0] - v[0], m[1] - v[1]), at = [0, 1].map((i) => v[i] + (r + 18) * (m[i] - v[i]) / n); return L(`M${u[0]}A${r} ${r} 0 0 1 ${u[1]}`, 1.2) + T(at[0].toFixed(1), (at[1] + 5).toFixed(1), label, 'text-anchor="middle"'); };
  page(q(17, `<p>The diagram shows quadrilateral ${em('ABCD')}.</p>\n` + fig(svg(480, 285, L(`M${a1}L${b1}L${c1}L${d1}ZM${b1}L${d1}`) + arc(a1, b1, d1, 24, '64°') + arc(d1, b1, c1, 34, '48°') + arc(c1, d1, b1, 24, '73°')
    + I(a1[0] - 16, a1[1] + 14, 'A') + I(b1[0] - 8, b1[1] - 8, 'B') + I(c1[0] + 8, c1[1] + 4, 'C') + I(d1[0] - 2, d1[1] + 20, 'D')
    + T((a1[0] + b1[0]) / 2 - 58, (a1[1] + b1[1]) / 2, '7.5 cm') + T((a1[0] + d1[0]) / 2 - 22, a1[1] + 22, '9.2 cm')))
    + `\n<p>${em('AB')} = 7.5 cm &nbsp;&nbsp; ${em('AD')} = 9.2 cm<br>Angle ${em('BAD')} = 64° &nbsp;&nbsp; Angle ${em('BDC')} = 48° &nbsp;&nbsp; Angle ${em('BCD')} = 73°</p>\n<p>Work out the length of ${em('BC')}.<br>Give your answer correct to 3 significant figures.</p>` + space(350) + ans('17', { unit: 'cm' })));
}
// ---- 18
seen('18a', 3, 'rates-graphs', 'The velocity-time graph shows a cyclist\'s velocity, v m/s, for the first 8 seconds: a curve through (0, 0), (2, 7), (4, 12), (6, 15) and (8, 16), getting less steep. (a) Work out an estimate for the distance the cyclist travels in these 8 seconds. Use 4 strips of equal width.', 'Answer 84 m. M1 reading the heights 7, 12, 15 and 16 at t = 2, 4, 6, 8 (at least three correct, each within half a small square). M1 the areas of a triangle and three trapezia added, ½ × 2 × 7 + ½ × 2 × (7 + 12) + ½ × 2 × (12 + 15) + ½ × 2 × (15 + 16), or the trapezium rule; ft readings. A1 84 (accept 83 to 85 from correct working).');
seen('18b', 1, 'rates-graphs', '(b) Is your answer to part (a) an underestimate or an overestimate of the actual distance? Give a reason for your answer.', 'C1 underestimate, because the triangle and trapezia lie below the curve (there is area under the curve that is not counted). ft their method if rectangles were used.');
{
  const X = (t) => 70 + t * 50, Y = (v) => 340 - v * 18; let g = '';
  for (let t = 0; t <= 16; t++) g += `<path d="M${X(t / 2)} ${Y(0)}V${Y(18)}" stroke="${t % 2 ? '#ddd' : '#999'}"/>`;
  for (let v = 0; v <= 18; v++) g += `<path d="M${X(0)} ${Y(v)}H${X(8)}" stroke="${v % 2 ? '#ddd' : '#999'}"/>`;
  for (let t = 0; t <= 8; t++) g += T(X(t), Y(0) + 20, t, 'text-anchor="middle"');
  for (let v = 2; v <= 18; v += 2) g += T(X(0) - 8, Y(v) + 5, v, 'text-anchor="end"');
  const c = []; for (let t = 0; t <= 8.001; t += 0.25) c.push(`${X(t)} ${Y(t * (16 - t) / 4).toFixed(1)}`);
  g += L(`M${X(0)} ${Y(18) - 8}V${Y(0)}H${X(8) + 10}`, 1.5) + L('M' + c.join('L'), 2) + T(X(4), Y(0) + 44, 'Time (<tspan class="it">t</tspan> seconds)', 'text-anchor="middle"') + T(0, 0, 'Velocity (<tspan class="it">v</tspan> m/s)', `text-anchor="middle" transform="translate(26 ${Y(9)}) rotate(-90)"`);
  page(q(18, `<p>The graph shows the velocity, ${em('v')} m/s, of a cyclist for the first 8 seconds of a ride.</p>\n` + fig(svg(490, 390, g)) + '\n' + part('18a', 'Work out an estimate for the distance the cyclist travels in these 8 seconds.<br>Use 4 strips of equal width.') + space(190) + ans('18a', { unit: 'm' }) + mk('18a')
    + part('18b', 'Is your answer to part (a) an underestimate or an overestimate of the actual distance?<br>Give a reason for your answer.') + words('18b') + mk('18b')));
}
// ---- 19
seen('19a', 2, 'functions', 'The functions f and g are such that f(x) = (x + 5)/2 and g(x) = x² − 3. (a) Find f⁻¹(x)', 'Answer 2x − 5. M1 a correct first step, e.g. y = (x + 5)/2 so 2y = x + 5, or x = (y + 5)/2. A1 2x − 5 oe, in terms of x.');
seen('19b', 3, 'functions', '(b) Solve gf(x) = 13', 'Answer 3, −13. M1 ((x + 5)/2)² − 3 (= 13). M1 a correct process towards x, e.g. (x + 5)/2 = ±4, or x² + 10x − 39 = 0. A1 both solutions. (Using fg(x) scores M0.) x = 3 only: M1 M1 A0.');
page(q(19, `<p>The functions f and g are such that</p>\n<p style="text-align:center">f(${x}) = ${fr(`${x} + 5`, 2)} &nbsp;&nbsp;&nbsp; and &nbsp;&nbsp;&nbsp; g(${x}) = ${x}<sup>2</sup> − 3</p>\n` + part('19a', `Find &nbsp; f<sup>−1</sup>(${x})`) + space(220) + ans('19a', { pre: `f<sup>−1</sup>(${x}) = ` }) + mk('19a') + part('19b', `Solve &nbsp; gf(${x}) = 13`) + space(330) + ans('19b', { wide: 1 }) + mk('19b')));
// ---- 20
seen('20', 5, 'circle-equation', 'The diagram shows the circle with equation x² + y² = 45. The point P (6, 3) lies on the circle. The tangent to the circle at P crosses the x-axis at the point A and the y-axis at the point B. O is the origin. Work out the area of triangle OAB.', 'Answer 56.25 square units. P1 gradient of OP = 3/6 oe. P1 gradient of the tangent = −2 (negative reciprocal of their gradient). P1 equation of the tangent y − 3 = −2(x − 6), or y = −2x + 15. P1 (7.5, 0) and (0, 15), ft their equation. A1 56.25 oe. (Similar triangles or OP² methods that are complete and correct score full marks.)');
{
  const k = 13, X = (a) => 130 + a * k, Y = (b) => 222 - b * k, r = Math.sqrt(45) * k;
  page(q(20, `<p>The diagram shows the circle with equation &nbsp;${x}<sup>2</sup> + ${em('y')}<sup>2</sup> = 45</p>\n` + fig(svg(330, 335,
    L(`M14 ${Y(0)}H300M${X(0)} 326V10`, 1.3) + L(`M293 ${Y(0) - 4}l8 4l-8 4M${X(0) - 4} 17l4-8l4 8`, 1.3) + `<circle cx="${X(0)}" cy="${Y(0)}" r="${r.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>` + L(`M${X(-0.45)} ${Y(15.9)}L${X(9.6)} ${Y(-4.2)}`) + `<circle cx="${X(6)}" cy="${Y(3)}" r="3.4" fill="#111"/>`
    + T(X(6) + 8, Y(3) - 4, '<tspan class="it">P</tspan> (6, 3)') + I(X(0) - 16, Y(0) + 17, 'O') + I(X(7.5) + 6, Y(0) - 6, 'A') + I(X(0) - 18, Y(15) + 8, 'B') + I(304, Y(0) + 5, 'x') + I(X(0) + 10, 17, 'y')))
    + `\n<p>The point ${em('P')} (6, 3) lies on the circle.</p>\n<p>The tangent to the circle at ${em('P')} crosses the ${x}-axis at the point ${em('A')} and the ${em('y')}-axis at the point ${em('B')}.</p>\n<p>Work out the area of triangle ${em('OAB')}.</p>` + space(280) + ans('20')),
  '<div class="total" style="border-top:3px solid #aaa;padding-top:8px">TOTAL FOR PAPER IS 80 MARKS</div>');
}

// ---- build
const html = pages.join(''), total = PARTS.reduce((s, p) => s + p.marks, 0);
assert.strictEqual(total, 80);
PARTS.forEach((p) => {
  const n = PARTS.filter((y) => y.q === p.q).length;
  assert.strictEqual(html.includes(`class="mk" data-part="${p.part}"`), n > 1, 'marks shown for ' + p.part);
  assert.strictEqual(new RegExp(`(pp-ans|pp-plot)[^>]*data-part="${p.part}"`).test(html), p.box, 'answer box for ' + p.part);
});
assert(!/undefined|NaN/.test(html) && pages.length === 19);
const course = fs.readFileSync(path.join(__dirname, '../../lastmind-frontend/assets/lessons/maths/course.js'), 'utf8');
PARTS.forEach((p) => assert(course.includes(`"id":"${p.lesson}"`), 'no lesson ' + p.lesson));
const strip = `<div class="strip">${'<span>DO NOT WRITE IN THIS AREA</span>'.repeat(3)}</div>`, keys = [34, 47, 60].flatMap((b) => [16, 30, 44].map((a) => `<rect x="${a}" y="${b}" width="9" height="8"/>`)).join('');
const cover = `<section class="sheet cover"><div class="frame">
<div class="cv">
<h1>LastMind GCSE (9–1) Practice Paper</h1>
<div class="date">Practice Set A</div>
<div class="refrow"><span>Time: 1 hour 30 minutes</span><div class="ref"><b>Paper<br>reference</b><strong>LM-2H</strong></div></div>
<div class="subj"><div><h2>Mathematics</h2><h3>PAPER 2 (Calculator)</h3><h3>Higher Tier</h3></div><svg width="70" height="90" viewBox="0 0 70 90" aria-label="Calculator allowed"><rect x="10" y="6" width="50" height="78" rx="5" fill="#ddd" stroke="#333" stroke-width="2"/><rect x="16" y="12" width="38" height="16" fill="#fff" stroke="#333"/><g fill="#555">${keys}<rect x="16" y="73" width="23" height="7"/><rect x="44" y="73" width="9" height="7"/></g></svg></div>
<div class="must"><div><b>You need:</b> a calculator, a ruler marked in cm and mm, a protractor, compasses, a pen, a pencil and an eraser. Tracing paper is allowed.</div><div class="pp-totalbox">Total Marks<span class="pp-total"></span></div></div>
</div>
<div class="cvtext">
<h4>Instructions</h4><ul><li>Attempt <b>every</b> question.</li><li>Put each final answer in its answer box, and set out your working in the space around the question.</li><li>Show every step: marks are given for method as well as for answers.</li><li>You may use a calculator. If yours has no π button, take π to be 3.142 unless a question says otherwise.</li><li>On a grid, click to plot a point. Use the pen or the line tool to join points.</li><li>Diagrams are not drawn to scale unless a question says they are.</li></ul>
<h4>Information</h4><ul><li>The paper is worth 80 marks in total.</li><li>The number in brackets beside each part is its marks: let it guide how long you spend.</li></ul>
<h4>Advice</h4><ul><li>Read each question all the way through before you begin.</li><li>Have a go at every question, even if you are unsure.</li><li>Keep some time at the end to check your work.</li></ul>
</div>
<div class="grow"></div>
<div class="foot"><span>LastMind practice material</span><i>Turn over ▶</i></div>
</div></section>`;
const sheets = [cover, ...pages.map((h, i) => `<section class="sheet ${i % 2 ? 'l' : 'r'}">${strip}<div class="frame">\n${h}\n<div class="grow"></div><div class="foot">${i % 2 ? `<span></span><span>${i + 2} &nbsp; <i>Turn over ▶</i></span>` : `<span>${i + 2}</span><span></span>`}</div>\n</div></section>`)];
fs.writeFileSync(path.join(__dirname, '../../lastmind-frontend/assets/papers/maths/practice-2.js'), `// LastMind practice paper: Mathematics Paper 2 (Calculator), Higher Tier. Question pages only: the mark scheme is kept on the server.
// Built by lastmind-compile-backend/papers/${ID}.js
window.LM_PAPERS = window.LM_PAPERS || {};
window.LM_PAPERS['${ID}'] = {
  id: '${ID}',
  title: 'Practice Paper 2',
  total: 80,
  sheets: [${sheets.map((s) => JSON.stringify(s)).join(',\n')}],
};
`);
const s = JSON.stringify;
fs.writeFileSync(path.join(__dirname, '../src/constants/papers/mathsPractice2.ts'), `// Built by papers/${ID}.js: edit that, not this. The questions as the student sees them and the mark scheme, which never leaves the backend.
import type { Paper } from './mathsPractice1';

export const MATHS_PRACTICE_2: Paper = {
  id: '${ID}',
  title: 'Practice Paper 2: Mathematics, Paper 2 (Calculator), Higher Tier',
  total: 80,
  parts: [
${PARTS.map((p) => `    { part: ${s(p.part)}, q: ${p.q}, marks: ${p.marks}, lesson: ${s(p.lesson)}, answerBox: ${p.box},\n      text: ${s(p.text)},\n      scheme: ${s(p.scheme)} },`).join('\n')}
  ],
};
`);
console.log('built', PARTS.length, 'parts,', total, 'marks,', sheets.length, 'pages');
