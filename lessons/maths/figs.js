// Diagrams for the geometry questions in checks/, by question id. build-checks.js adds them to the questions.
// Unknown lengths and angles are marked '?', so a diagram never shows the answer.
const { fig, P, mid, cuboid, cylinder, cone, sphere, pyramid, shift, sector } = require('./fig.js');
const rad = Math.PI / 180, O = [0, 0], F = {};
const dirTo = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / rad;

// triangle, corners anticlockwise. s: side labels AB, BC, CA; a: angle labels at A, B, C; n: names; r: index of the right angle; m: equal-length ticks on AB, BC, CA
function tri(A, B, C, o = {}) {
  const V = [A, B, C], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], it = [{ poly: V }];
  V.forEach((v, i) => {
    const nx = V[(i + 1) % 3], pv = V[(i + 2) % 3];
    if (o.s && o.s[i]) it.push({ side: [v, nx, o.s[i], 1] });
    if (o.m && o.m[i]) it.push({ seg: [v, nx], mark: o.m[i] });
    if (o.n && o.n[i]) it.push({ pt: [v, o.n[i], dirTo(G, v)] });
    if (o.r === i) it.push({ right: [v, nx, pv] });
    else if (o.a && o.a[i]) it.push({ ang: [v, nx, pv, o.a[i], 22] });
  });
  return it;
}
// right-angled triangle: angle at the left, right angle at the bottom right. Labels: adjacent, opposite, hypotenuse, angle
const rt = (adj, opp, a, o, h, th) => tri(O, [adj, 0], [adj, opp], { s: [a, o, h], a: [th], r: 1 });
// triangle from a base and the angles at each end of it
const onBase = (c, a, b) => { const x = c * Math.tan(b * rad) / (Math.tan(a * rad) + Math.tan(b * rad)); return [O, [c, 0], [x, x * Math.tan(a * rad)]]; };
const onAngle = (c, b, A) => [O, [c, 0], P(b, A)];

// ---------- angles
F['AN-1a'] = fig([{ seg: [O, P(3, 0)] }, { seg: [O, P(3, 140)] }, { seg: [O, P(3, 235)] }, { ang: [O, P(3, 0), P(3, 140), '140°'] }, { ang: [O, P(3, 140), P(3, 235), '95°', 26] }, { ang: [O, P(3, 235), P(3, 360), '?', 32] }]);
const line = (deg, right, left) => fig([{ seg: [[-3, 0], [3, 0]] }, { seg: [O, P(3, deg)] }, { ang: [O, [3, 0], P(3, deg), right, 24] }, { ang: [O, P(3, deg), [-3, 0], left, 32] }]);
F['AN-1b'] = line(45, 'x', '3x');
F['AN-4b'] = line(80, '2x+10', '3x-5');
const T65 = [2 / Math.tan(65 * rad), 2];
const par = (extra) => fig([{ seg: [[-2, 0], [3.4, 0]], par: 1 }, { seg: [[-2, 2], [3.4, 2]], par: 1 }, { seg: [P(-1, 65), P(3.2, 65)] }, ...extra]);
F['AN-2a'] = par([{ ang: [O, [3, 0], T65, '65°', 22] }, { ang: [T65, [3, 2], O, '?', 22] }]);
F['AN-2b'] = par([{ ang: [O, [3, 0], T65, '', 22], hl: 1 }, { ang: [T65, [-2, 2], O, '', 22], hl: 1 }]);
F['AN-2c'] = par([{ ang: [O, [3, 0], T65, '', 22], hl: 1 }, { ang: [T65, [3, 2], O, '', 22], hl: 1 }]);
{ const w = 3 * Math.tan(20 * rad); F['AN-3a'] = fig(tri([-w, 0], [w, 0], [0, 3], { a: ['?', '', '40°'], m: [0, 1, 1] })); }
F['AN-3b'] = fig(tri([-1.5, 0], [1.5, 0], [0, 1.5 * Math.tan(52 * rad)], { n: ['B', 'C', 'A'], a: ['52°', '', '?'], m: [0, 1, 1] }));
F['AN-4a'] = fig(tri(...onBase(4, 31, 77), { a: ['x', '2x+15', '3x-21'] }), { w: 320, h: 230 });

// ---------- Pythagoras
F['PY-1a'] = fig(rt(12, 5, '12', '5', '13'));
F['PY-2a'] = fig(rt(8, 6, '8 cm', '6 cm', '?'));
F['PY-2b'] = fig(rt(7, 5, '7 cm', '5 cm', '?'));
F['PY-3a'] = fig(rt(12, 5, '?', '5 cm', '13 cm'));
const wall = (x, y) => [{ seg: [[-0.3 * x, 0], [x, 0]] }, { seg: [[x, 0], [x, y * 1.12]] }, { seg: [O, [x, y]], hl: 1 }, { right: [[x, 0], O, [x, y]] }];
F['PY-3b'] = fig([...wall(1.4, 4.8), { side: [O, [1.4, 0], '1.4 m', 1] }, { side: [[1.4, 0], [1.4, 4.8], '?', 1] }, { side: [O, [1.4, 4.8], '5 m', -1] }]);
F['PY-4a'] = fig([{ grid: [0, 0, 8, 11], step: 2 }, { seg: [[1, 2], [7, 10]], hl: 1 }, { dot: [1, 2] }, { dot: [7, 10] }, { pt: [[1, 2], 'A', 160] }, { pt: [[7, 10], 'B', 20] }], { h: 270 });
F['PY-4b'] = fig([{ grid: [-3, -8, 5, 2], step: 2 }, { seg: [[-2, 1], [4, -7]], hl: 1 }, { dot: [-2, 1] }, { dot: [4, -7] }], { h: 270 });
const iso = (a, b, c, h) => fig([...tri([-6, 0], [6, 0], [0, 8], { s: [a, b, c] }), { seg: [O, [0, 8]], dash: 1 }, { right: [O, [6, 0], [0, 8]] }, ...(h ? [{ side: [O, [0, 8], h, 1] }] : [])]);
F['PY-5a'] = iso('12 cm', '10 cm', '10 cm', '?');
F['PY-5b'] = fig([{ poly: [O, [4, 0], [4, 4], [0, 4]] }, { seg: [O, [4, 4]], hl: 1 }, { side: [O, [4, 4], '10 cm', -1] }, { side: [O, [4, 0], '?', 1] }, { right: [[4, 0], [4, 4], O] }]);

// ---------- circles and sectors
const circR = (t) => fig([{ circ: [O, 1] }, { dot: O }, { seg: [O, [1, 0]] }, { side: [O, [1, 0], t, -1] }]);
const circD = (t) => fig([{ circ: [O, 1] }, { dot: O }, { seg: [[-1, 0], [1, 0]] }, { side: [[-1, 0], [1, 0], t, -1] }]);
F['CI-1a'] = circD('14 cm'); F['CI-1b'] = circR('4.5 cm'); F['CI-2a'] = circR('5 cm'); F['CI-2b'] = circD('60 cm'); F['CI-3a'] = circD('10 cm'); F['CI-3b'] = circR('3 cm');
const sec = (deg, r, a) => { const a0 = 90 - deg / 2, a1 = 90 + deg / 2; return fig([...sector(1, a0, a1), { ang: [O, P(1, a0), P(1, a1), a, 18] }, ...(r ? [{ side: [O, P(1, a0), r, 1] }] : [])]); };
F['CI-4a'] = sec(120, '', '120°'); F['CI-4b'] = sec(90, '6 cm', '90°'); F['CI-5a'] = sec(120, '5 cm', '120°'); F['CI-5b'] = sec(40, '9 cm', '40°'); F['CI-6a'] = sec(71.6, '8 cm', '?');
F['CI-6b'] = fig([{ arc: [O, 1, 0, 180] }, { seg: [[-1, 0], [1, 0]] }, { dot: O }, { side: [O, [1, 0], '?', 1] }]);

// ---------- area and volume
F['VS-1a'] = fig([{ poly: [O, [8, 0], [11, 4], [3, 4]] }, { seg: [[3, 4], [3, 0]], dash: 1 }, { right: [[3, 0], [8, 0], [3, 4]] }, { side: [O, [8, 0], '8 cm', 1] }, { side: [[8, 0], [11, 4], '5 cm', 1] }, { side: [[3, 0], [3, 4], '4 cm', 1] }]);
{ const x = Math.sqrt(13); F['VS-1b'] = fig([...tri(O, [10, 0], [x, 6], { s: ['10 cm', '', '7 cm'] }), { seg: [[x, 0], [x, 6]], dash: 1 }, { right: [[x, 0], [10, 0], [x, 6]] }, { side: [[x, 0], [x, 6], '6 cm', 1] }]); }
F['VS-3a'] = fig(cylinder(3, 10, { r: '3 cm', h: '10 cm' }), { h: 240 });
{ const A = O, B = [10, 0], C = [5, 6], d = (p) => [p[0] + 11, p[1] + 4]; F['VS-3b'] = fig([{ poly: [A, B, C] }, { seg: [B, d(B)] }, { seg: [C, d(C)] }, { seg: [d(B), d(C)] }, { seg: [A, d(A)], dash: 1 }, { seg: [d(A), d(B)], dash: 1 }, { seg: [d(A), d(C)], dash: 1 }, { lab: [[5, 1.8], '12 cm²'] }, { side: [B, d(B), '15 cm', 1] }]); }
F['VS-4a'] = fig(cylinder(2, 5, { r: '2 cm', h: '5 cm' })); F['VS-4b'] = fig(cuboid(5, 3, 2, { l: '5 cm', w: '3 cm', h: '2 cm' }));
F['VS-5a'] = F['VS-6a'] = fig(cone(3, 4, { r: '3 cm', height: '4 cm' })); F['VS-5b'] = fig(sphere(3, { r: '3 cm' }));
F['VS-6b'] = fig(cone(5, 12, { r: '5 cm', height: '12 cm', l: '?' }), { h: 250 });
F['VS-7a'] = fig([...shift(sphere(3, { r: '3 cm' }), [0, 4]), ...shift(cylinder(2, 9, { r: '2 cm', h: '?' }), [8, 0])], { h: 240 });
F['VS-7b'] = fig([...cuboid(10, 10, 10, { l: '10 cm' }), ...shift(cylinder(5, 12.7, { r: '5 cm', h: '?' }), [24, 0])], { w: 330 });

// ---------- congruence and similarity
F['CS-1a'] = fig([...tri(O, [7, 0], P(5, 40), { s: ['7 cm', '', '5 cm'], a: ['40°'] }), ...shift(tri([-7, 0], O, P(5, 140), { s: ['7 cm', '5 cm', ''], a: ['', '40°'] }), [17, 0])], { w: 350 });
const rect = (w, h, a, b, x = 0) => [{ poly: [[x, 0], [x + w, 0], [x + w, h], [x, h]] }, { side: [[x, 0], [x + w, 0], a, 1] }, { side: [[x + w, 0], [x + w, h], b, 1] }];
F['CS-3a'] = fig([...rect(6, 4, '6 cm', '4 cm'), ...rect(15, 10, 'x cm', '10 cm', 12)], { w: 330 });
{ const x = (9 + 49 - 25) / 14, y = Math.sqrt(9 - x * x), k = 1.8; F['CS-3b'] = fig([...tri(O, [7, 0], [x, y], { s: ['7', '5', '3'] }), { lab: [[3, 0.75], 'A'] }, ...shift(tri(O, [7 * k, 0], [x * k, y * k], { s: ['?', '', '12'] }), [10, 0]), { lab: [[10 + 3 * k, 0.75 * k], 'B'] }], { w: 350 }); }
const deFig = (A, bc, t, l) => { const C = [bc, 0], D = mid(A, O, t), E = mid(A, C, t), it = [...tri(O, C, A, { n: ['B', 'C', 'A'], s: [l.bc] }), { seg: [D, E], par: 1 }, { seg: [O, C], par: 1 }, { pt: [D, 'D', 165] }, { pt: [E, 'E', 20] }, { side: [A, D, l.ad, 1] }];
  it.push({ side: [D, E, l.de, 1] }); if (l.db) it.push({ side: [D, O, l.db, 1] });
  if (l.ab) { const n = [-A[1] / Math.hypot(...A) * 2.6, A[0] / Math.hypot(...A) * 2.6], a = [A[0] + n[0], A[1] + n[1]]; it.push({ seg: [n, a], thin: 1 }, { seg: [mid(n, O, 0.2), mid(n, O, -0.2)], thin: 1 }, { seg: [mid(a, A, 0.2), mid(a, A, -0.2)], thin: 1 }, { side: [a, n, l.ab, 1] }); }
  return fig(it, { h: 250 }); };
F['CS-4a'] = deFig([4, Math.sqrt(84)], 12.5, 0.4, { ad: '4', db: '6', de: '5', bc: '?' });
F['CS-4b'] = deFig([3, Math.sqrt(72)], 12, 1 / 3, { ad: '3', ab: '9', de: '?', bc: '12' });

// ---------- circle theorems (radius 1, points by angle)
const cp = (deg) => P(1, deg), chord = (...a) => a.slice(1).map((d, i) => ({ seg: [cp(a[i]), cp(d)] })), name = (d, t) => ({ pt: [cp(d), t, d] }), C0 = [{ circ: [O, 1] }];
const centre = (a, b, p, at, pt) => fig([...C0, ...chord(a, p, b), { seg: [cp(a), O] }, { seg: [O, cp(b)] }, { dot: O }, { pt: [O, 'O', 90] }, name(a, 'A'), name(b, 'B'), name(p, 'P'), ...(at ? [{ ang: [O, cp(a), cp(b), at, 14] }] : []), ...(pt ? [{ ang: [cp(p), cp(a), cp(b), pt, 24] }] : [])], { h: 240 });
F['CT-1a'] = centre(235, 305, 105, '?', '35°'); F['CT-1b'] = centre(205, 335, 80, '130°', '?'); F['CT-2c'] = centre(222, 318, 70, '96°', '?');
const same = (a, b) => fig([...C0, ...chord(228, 65, 312), ...chord(228, 125, 312), { seg: [cp(228), cp(312)] }, name(228, 'A'), name(312, 'B'), name(125, 'P'), name(65, 'Q'), { ang: [cp(125), cp(228), cp(312), a, 22] }, { ang: [cp(65), cp(228), cp(312), b, 22] }], { h: 240 });
F['CT-2a'] = same('48°', '?'); F['CT-2b'] = same('', '');
const semi = (a, b) => fig([...C0, { seg: [cp(180), cp(0)] }, ...chord(180, 56, 0), { dot: O }, { pt: [O, 'O', 270] }, name(180, 'A'), name(0, 'B'), name(56, 'C'), ...(a ? [{ ang: [cp(180), O, cp(56), a, 26] }, { ang: [cp(0), O, cp(56), b, 18] }] : [])], { h: 240 });
F['CT-3a'] = semi('28°', '?');
const cyc = (d, n, a) => fig([...C0, { poly: d.map(cp) }, ...d.map((x, i) => name(x, n[i])), ...d.map((x, i) => (a[i] === undefined ? null : { ang: [cp(x), cp(d[(i + 1) % 4]), cp(d[(i + 3) % 4]), a[i], 18] })).filter(Boolean)], { h: 240 });
F['CT-4a'] = cyc([160, 230, 330, 454], 'ABCD', ['112°', undefined, '?']); F['CT-4b'] = cyc([155, 200, 335, 470], 'PQRS', ['3x', undefined, 'x']);
F['CT-4c'] = cyc([160, 230, 330, 454], 'ABCD', ['', undefined, '']);
const tp = [Math.tan(55 * rad), -1], tb = [0, -1];
F['CT-5a'] = fig([...C0, { dot: O }, { seg: [[-1.2, -1], [2.1, -1]] }, { seg: [O, tb] }, { seg: [O, tp] }, { pt: [O, 'O', 135] }, { pt: [tb, 'T', 270] }, { pt: [tp, 'P', 270] }, { ang: [O, tb, tp, '55°', 20] }, { ang: [tp, tb, O, '?', 24] }], { h: 240 });
{ const p = [1 / Math.sin(25 * rad), 0]; F['CT-5b'] = fig([...C0, { poly: [cp(65), cp(-65), p] }, name(65, 'A'), name(-65, 'B'), { pt: [p, 'P', 0] }, { ang: [p, cp(65), cp(-65), '50°', 26] }, { ang: [cp(65), cp(-65), p, '?', 18] }, { side: [cp(65), p, '7 cm', -1] }], { w: 320 }); }
const alt = (a, b) => fig([...C0, { seg: [[-1.5, -1], [1.5, -1]] }, { poly: [tb, cp(50), cp(160)] }, { pt: [tb, 'A', 270] }, name(50, 'B'), name(160, 'C'), { ang: [tb, [1.5, -1], cp(50), a, 22] }, { ang: [cp(160), tb, cp(50), b, 22] }], { h: 240 });
F['CT-6a'] = alt('70°', '?'); F['CT-6b'] = alt('', '');

// ---------- trigonometry
const c = (d) => Math.cos(d * rad), s = (d) => Math.sin(d * rad), t = (d) => Math.tan(d * rad);
F['TG-1a'] = fig(rt(8, 5, '', '', '', 'θ'));
F['TG-3a'] = fig(rt(12 * c(35), 12 * s(35), '', '?', '12 cm', '35°'));
F['TG-3b'] = fig([...wall(10 * c(35), 10 * s(35)), { ang: [O, [1, 0], P(1, 35), '35°', 24] }, { side: [O, [10 * c(35), 0], '?', 1] }, { side: [O, P(10, 35), '10 m', -1] }]);
F['TG-4a'] = fig(rt(8, 8 * t(50), '8 cm', '', '?', '50°')); F['TG-4b'] = fig(rt(15 / t(40), 15, '?', '15 cm', '', '40°'));
F['TG-5a'] = fig(rt(7, 5, '7 cm', '5 cm', '', '?')); F['TG-5b'] = fig(rt(Math.sqrt(65), 4, '', '4 cm', '9 cm', '?'));
F['TG-6c'] = fig([{ poly: [O, [1, 0], [1, Math.sqrt(3)]] }, { seg: [[1, 0], [2, 0]], dash: 1 }, { seg: [[2, 0], [1, Math.sqrt(3)]], dash: 1 }, { right: [[1, 0], O, [1, 1]] }, { side: [O, [1, 0], '1', 1] }, { side: [O, [1, Math.sqrt(3)], '2', -1] }, { ang: [[1, Math.sqrt(3)], O, [1, 0], '30°', 32] }], { h: 230 });
{ const h = 15 * t(40); F['TG-7a'] = fig([{ seg: [O, [17, 0]] }, { seg: [[15, 0], [15, h]], hl: 1 }, { seg: [O, [15, h]], dash: 1 }, { right: [[15, 0], O, [15, h]] }, { ang: [O, [15, 0], [15, h], '40°', 24] }, { side: [O, [15, 0], '15 m', 1] }, { side: [[15, 0], [15, h], '?', 1] }]); }

// ---------- 3D
const small = { l: '3 cm', w: '4 cm' }, big = { l: '8 cm', w: '6 cm' }, tall = { h: 270 };
F['TD-1a'] = fig(cuboid(8, 6, 5, { ...big, base: 1, baseLab: '?' })); F['TD-1b'] = fig(cuboid(3, 4, 12, { ...small, h: '12 cm', base: 1 }), tall);
F['TD-2a'] = fig(cuboid(8, 6, 5, { ...big, h: '5 cm', diag: 1 })); F['TD-2b'] = fig(cuboid(3, 4, 12, { ...small, h: '12 cm', diag: 1 }), tall);
F['TD-3a'] = fig(cuboid(8, 6, 5, { ...big, h: '5 cm', base: 1, diag: 1, angle: '?' })); F['TD-3b'] = fig(cuboid(3, 4, 12, { ...small, h: '12 cm', base: 1, diag: 1, angle: '?' }), tall);
F['TD-4a'] = fig(pyramid(6, 8, { a: '6 cm', height: '8 cm', edge: '?' }), { h: 240 }); F['TD-4b'] = fig(pyramid(6, 8, { a: '6 cm', height: '8 cm', half: 1, angle: '?' }), { h: 240 });

// ---------- bearings
const bear = (b, n1, n2, extra) => { const q = P(4, 90 - b); return fig([{ north: [O, 1.7] }, { north: [q, 1.7] }, { seg: [O, q] }, { dot: O }, { dot: q }, { pt: [O, n1, 270] }, { pt: [q, n2, 270] }, ...extra(q)], { h: 220 }); };
F['CL-4b'] = bear(135, 'A', 'B', () => []);
F['CL-5a'] = bear(70, 'A', 'B', (q) => [{ ang: [O, [0, 1], q, '070°', 22] }]);
F['CL-5b'] = bear(300, 'P', 'Q', () => [{ arc: [O, 0.45, 150, 450] }, { lab: [O, '300°', 38, -8] }]);
const ship = (d) => fig([{ north: [O, 2.5] }, { seg: [O, [8, 0]], arrow: 'mid' }, { seg: [[8, 0], [8, -6]], arrow: 'mid' }, { seg: [O, [8, -6]], dash: 1 }, { right: [[8, 0], O, [8, -6]] }, { side: [O, [8, 0], '8 km', -1] }, { side: [[8, 0], [8, -6], '6 km', -1] }, { dot: O }, ...(d ? [{ side: [O, [8, -6], '?', 1] }] : [])], { h: 230 });
F['CL-6a'] = ship(1); F['CL-6b'] = ship(0);

// ---------- sine and cosine rules
F['SC-2a'] = fig(tri(...onBase(10 * s(75) / s(40), 40, 65), { n: 'ABC', s: ['', '10 cm', '?'], a: ['40°', '65°'] }));
F['SC-2b'] = fig(tri(...onBase(8 * s(60) / s(50), 50, 70), { n: 'PQR', s: ['', '8', '?'], a: ['50°', '70°'] }), { h: 230 });
F['SC-4a'] = fig(tri(...onAngle(8, 6, 50), { n: 'ABC', s: ['8', '?', '6'], a: ['50°'] }));
F['SC-5a'] = fig(tri(O, [9, 0], [19 / 6, Math.sqrt(25 - (19 / 6) ** 2)], { s: ['9', '7', '5'] }));
F['SC-6a'] = fig(tri(...onAngle(11, 8, 40), { s: ['11 cm', '', '8 cm'], a: ['40°'] })); F['SC-6b'] = fig(tri(...onAngle(10, 6, 30), { s: ['10', '', '6'], a: ['30°'] }));
const seg7 = (l) => fig([...C0, { dot: O }, { seg: [O, cp(60)] }, { seg: [O, cp(120)] }, { seg: [cp(60), cp(120)], hl: 1 }, { arc: [O, 1, 60, 120], hl: 1 }, ...(l ? [{ ang: [O, cp(60), cp(120), '60°', 16] }, { side: [O, cp(60), '6 cm', 1] }] : [])], { h: 230 });
F['SC-7a'] = seg7(1); F['SC-7b'] = seg7(0);

// ---------- transformations
const grid = (g, items, o) => fig([{ grid: g }, ...items], { w: 290, h: 250, ...o }), dot = (p, n, d = 45) => [{ dot: p }, { pt: [p, n, d] }];
F['TF-1a'] = grid([0, 0, 6, 6], dot([2, 5], 'P')); F['TF-1b'] = grid([-1, -3, 5, 4], [...dot([1, -2], 'P'), ...dot([4, 3], "P'")]);
F['TF-2a'] = grid([-3, -1, 5, 4], [{ seg: [[1, -1], [1, 4]], hl: 1 }, { lab: [[1, 4], 'x = 1', 0, 10] }, ...dot([3, 1], 'P')]);
F['TF-2b'] = grid([0, 0, 6, 6], [{ seg: [O, [6, 6]], hl: 1 }, { lab: [[6, 6], 'y = x', -8, 10] }, ...dot([2, 5], 'P')]);
F['TF-3a'] = grid([-4, -4, 4, 4], dot([3, 1], 'P')); F['TF-3b'] = grid([-5, -5, 5, 5], dot([2, 4], 'P'));
F['TF-4a'] = grid([0, 0, 7, 5], [...dot([1, 1], 'C', 225), ...dot([3, 2], 'P')]); F['TF-5a'] = grid([-3, -4, 4, 4], [...dot([1, 1], 'C', 0), ...dot([2, 3], 'P')]);
F['TF-4b'] = fig(tri(O, [4, 0], [1.375, Math.sqrt(4 - 1.375 ** 2)], { s: ['4', '3', '2'] }));

// ---------- vectors
const arr = (p, q, l, o) => [{ seg: [p, q], arrow: 'mid' }, { side: [p, q, l, o] }];
F['VC-2a'] = grid([0, -5, 5, 1], [{ seg: [O, [3, -4]], arrow: 1, hl: 1 }], { h: 230 });
F['VC-2b'] = grid([0, 0, 8, 9], [{ seg: [O, [6, 8]], arrow: 1, hl: 1 }]);
const oab = (a, b, m, n = ['A', 'B']) => { const A = [4, 0], B = [1.4, 3]; return fig([...arr(O, A, a, 1), ...arr(O, B, b, -1), { seg: [A, B] }, { pt: [O, 'O', 215] }, { pt: [A, n[0], 330] }, { pt: [B, n[1], 90] }, ...(m ? [{ seg: [O, mid(A, B, m)], dash: 1 }, { dot: mid(A, B, m) }, { pt: [mid(A, B, m), 'M', 40] }] : [])]); };
F['VC-3a'] = oab('a', 'b'); F['VC-3c'] = fig([...arr(O, [4, 1.5], 'a', 1), { pt: [O, 'O', 200] }, { pt: [[4, 1.5], 'A', 20] }]);
F['VC-4a'] = oab('2a', '3b'); F['VC-4b'] = oab('a+b', '3a', 0, ['P', 'Q']); F['VC-5a'] = oab('a', 'b', 0.25); F['VC-5b'] = oab('a', 'b', 0.5);
{ const A = O, B = [4, 0], D = [1.2, 2.5], C = [5.2, 2.5]; F['VC-3b'] = fig([...arr(A, B, 'a', 1), ...arr(A, D, 'b', -1), { seg: [B, C] }, { seg: [D, C] }, { seg: [B, D], dash: 1 }, { pt: [A, 'A', 225] }, { pt: [B, 'B', 315] }, { pt: [C, 'C', 45] }, { pt: [D, 'D', 135] }]); }

module.exports = F;
