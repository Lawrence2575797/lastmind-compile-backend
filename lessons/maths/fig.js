// Diagrams for lesson checks. Everything is drawn from real coordinates (y up), then fitted into an SVG.
// Items:
//   { seg: [p, q], dash, hl, mark: n (equal-length ticks), par: n (parallel arrows), arrow }
//   { poly: [p, q, r, ...], dash, hl }        { circ: [c, r], dash, hl }      { arc: [c, r, a0, a1], hl }  (degrees, anticlockwise)
//   { ell: [c, rx, ry], back: 'dash' }        (back half dashed, for solids)
//   { dot: p }   { pt: [p, 'A', dir] }   { lab: [p, 'text', dx, dy] }   { side: [p, q, 'text', o] }  (o = 1: on the right walking p→q, -1: left)
//   { ang: [v, p, q, 'text', r] }  { right: [v, p, q] }  { grid: [x0, y0, x1, y1], axes: true }  { north: [p, len] }
const r2 = (x) => Math.round(x * 10) / 10;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/-/g, '−');
const letter = (s) => /^([a-zA-Zθ]|[a-zA-Z]['′]?|[a-z]_\d)$/.test(s);
let box = null; // how far the labels reach, so none is cut off at the edge
const text = (x, y, s, anchor = 'middle') => {
  const half = 4 + String(s).length * 3.7; if (box) { box[0] = Math.min(box[0], x - half); box[1] = Math.min(box[1], y - 10); box[2] = Math.max(box[2], x + half); box[3] = Math.max(box[3], y + 10); }
  const st = letter(s) ? 'font:italic 15px Georgia,serif' : 'font:13px Arial,sans-serif';
  return `<text x="${r2(x)}" y="${r2(y)}" text-anchor="${anchor}" dominant-baseline="central" style="${st}" fill="currentColor" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${esc(s)}</text>`;
};
const P = (r, deg, c = [0, 0]) => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] + r * Math.sin((deg * Math.PI) / 180)];
const mid = (p, q, t = 0.5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

function fig(items, opt = {}) {
  const W = opt.w || 300, H = opt.h || 210, pad = opt.pad || 26, pts = [];
  items.forEach((it) => {
    const add = (p) => pts.push(p);
    if (it.seg) it.seg.forEach(add); if (it.poly) it.poly.forEach(add); if (it.dot) add(it.dot); if (it.pt) add(it.pt[0]); if (it.lab) add(it.lab[0]);
    if (it.circ || it.arc) { const [c, r] = it.circ || it.arc; add([c[0] - r, c[1] - r]); add([c[0] + r, c[1] + r]); }
    if (it.ell) { const [c, rx, ry] = it.ell; add([c[0] - rx, c[1] - ry]); add([c[0] + rx, c[1] + ry]); }
    if (it.grid) { add([it.grid[0], it.grid[1]]); add([it.grid[2], it.grid[3]]); }
    if (it.north) { add(it.north[0]); add([it.north[0][0], it.north[0][1] + (it.north[1] || 1)]); }
  });
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = Math.min((W - 2 * pad) / Math.max(x1 - x0, 1e-9), (H - 2 * pad) / Math.max(y1 - y0, 1e-9));
  const VW = Math.round((x1 - x0) * s + 2 * pad), VH = Math.round((y1 - y0) * s + 2 * pad);
  const T = (p) => [pad + (p[0] - x0) * s, pad + (y1 - p[1]) * s];
  const L = (p, q, a = '') => { const [ax, ay] = T(p), [bx, by] = T(q); return `<line x1="${r2(ax)}" y1="${r2(ay)}" x2="${r2(bx)}" y2="${r2(by)}"${a}/>`; };
  const sty = (it) => (it.dash ? ' stroke-dasharray="5 4"' : '') + (it.hl ? ' stroke="#2c664b" stroke-width="2.4"' : '') + (it.thin ? ' stroke-width="1"' : '');
  box = [0, 0, VW, VH];
  let out = '', labels = '';
  items.forEach((it) => {
    if (it.grid) {
      const [gx0, gy0, gx1, gy1] = it.grid;
      for (let x = Math.ceil(gx0); x <= gx1; x++) out += L([x, gy0], [x, gy1], ' stroke="#dfe8e3" stroke-width="1"');
      for (let y = Math.ceil(gy0); y <= gy1; y++) out += L([gx0, y], [gx1, y], ' stroke="#dfe8e3" stroke-width="1"');
      if (it.axes !== false) {
        if (gy0 <= 0 && gy1 >= 0) out += L([gx0, 0], [gx1, 0], ' stroke-width="1.3"');
        if (gx0 <= 0 && gx1 >= 0) out += L([0, gy0], [0, gy1], ' stroke-width="1.3"');
        const step = it.step || 1;
        for (let x = Math.ceil(gx0); x <= gx1; x++) if (x && x % step === 0 && gy0 <= 0 && gy1 >= 0) { const [a, b] = T([x, 0]); labels += `<text x="${r2(a)}" y="${r2(b + 11)}" text-anchor="middle" style="font:10px Arial,sans-serif" fill="currentColor" stroke="none">${esc(x)}</text>`; }
        for (let y = Math.ceil(gy0); y <= gy1; y++) if (y && y % step === 0 && gx0 <= 0 && gx1 >= 0) { const [a, b] = T([0, y]); labels += `<text x="${r2(a - 5)}" y="${r2(b)}" text-anchor="end" dominant-baseline="central" style="font:10px Arial,sans-serif" fill="currentColor" stroke="none">${esc(y)}</text>`; }
        const [ox, oy] = T([gx1, 0]), [px, py] = T([0, gy1]);
        if (gy0 <= 0 && gy1 >= 0) labels += text(ox + 9, oy, 'x'); if (gx0 <= 0 && gx1 >= 0) labels += text(px, py - 14, 'y');
      }
    }
    if (it.seg) {
      const [p, q] = it.seg; out += L(p, q, sty(it));
      const [ax, ay] = T(p), [bx, by] = T(q), len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len, nx = -uy, ny = ux, mx = (ax + bx) / 2, my = (ay + by) / 2;
      for (let k = 0; k < (it.mark || 0); k++) { const o = (k - ((it.mark - 1) / 2)) * 4; out += `<line x1="${r2(mx + o * ux - 5 * nx)}" y1="${r2(my + o * uy - 5 * ny)}" x2="${r2(mx + o * ux + 5 * nx)}" y2="${r2(my + o * uy + 5 * ny)}"/>`; }
      for (let k = 0; k < (it.par || 0); k++) { const cx = mx + (k * 6 - (it.par - 1) * 3) * ux, cy = my + (k * 6 - (it.par - 1) * 3) * uy; out += `<path d="M${r2(cx - 6 * ux - 4 * nx)} ${r2(cy - 6 * uy - 4 * ny)}L${r2(cx)} ${r2(cy)}L${r2(cx - 6 * ux + 4 * nx)} ${r2(cy - 6 * uy + 4 * ny)}"/>`; }
      if (it.arrow) { const ex = it.arrow === 'mid' ? mx + 5 * ux : bx, ey = it.arrow === 'mid' ? my + 5 * uy : by; out += `<path d="M${r2(ex - 9 * ux - 5 * nx)} ${r2(ey - 9 * uy - 5 * ny)}L${r2(ex)} ${r2(ey)}L${r2(ex - 9 * ux + 5 * nx)} ${r2(ey - 9 * uy + 5 * ny)}"/>`; }
    }
    if (it.poly) out += `<polygon points="${it.poly.map((p) => T(p).map(r2).join(',')).join(' ')}"${sty(it)}/>`;
    if (it.circ) { const [c, r] = it.circ, [cx, cy] = T(c); out += `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r * s)}"${sty(it)}/>`; }
    if (it.arc) {
      const [c, r, a0, a1] = it.arc, [sx, sy] = T(P(r, a0, c)), [ex, ey] = T(P(r, a1, c)), big = ((a1 - a0) % 360 + 360) % 360 > 180 ? 1 : 0;
      out += `<path d="M${r2(sx)} ${r2(sy)}A${r2(r * s)} ${r2(r * s)} 0 ${big} 0 ${r2(ex)} ${r2(ey)}"${sty(it)}/>`;
    }
    if (it.ell) {
      const [c, rx, ry] = it.ell, [cx, cy] = T(c), RX = rx * s, RY = ry * s;
      out += `<path d="M${r2(cx - RX)} ${r2(cy)}A${r2(RX)} ${r2(RY)} 0 0 0 ${r2(cx + RX)} ${r2(cy)}"/>`;
      out += `<path d="M${r2(cx + RX)} ${r2(cy)}A${r2(RX)} ${r2(RY)} 0 0 0 ${r2(cx - RX)} ${r2(cy)}"${it.back === 'dash' ? ' stroke-dasharray="5 4"' : ''}/>`;
    }
    if (it.dot) { const [x, y] = T(it.dot); out += `<circle cx="${r2(x)}" cy="${r2(y)}" r="2.6" fill="currentColor" stroke="none"/>`; }
    if (it.pt) { const [p, t, dir = 90] = it.pt, [x, y] = T(p), d = (dir * Math.PI) / 180; labels += text(x + 13 * Math.cos(d), y - 13 * Math.sin(d), t); }
    if (it.lab) { const [p, t, dx = 0, dy = 0] = it.lab, [x, y] = T(p); labels += text(x + dx, y - dy, t); }
    if (it.side) {
      const [p, q, t, o = 1, gap = 13] = it.side, [ax, ay] = T(p), [bx, by] = T(q), len = Math.hypot(bx - ax, by - ay);
      const nx = (ay - by) / len, ny = (bx - ax) / len, k = gap + (letter(t) ? 0 : Math.abs(nx) * 3 * String(t).length);
      labels += text((ax + bx) / 2 + o * nx * k, (ay + by) / 2 + o * ny * k, t);
    }
    if (it.ang) {
      const [v, p, q, t, rr = 20] = it.ang, [vx, vy] = T(v), [px, py] = T(p), [qx, qy] = T(q);
      const a1 = Math.atan2(py - vy, px - vx), a2 = Math.atan2(qy - vy, qx - vx);
      const u1 = [Math.cos(a1), Math.sin(a1)], u2 = [Math.cos(a2), Math.sin(a2)], cross = u1[0] * u2[1] - u1[1] * u2[0];
      out += `<path d="M${r2(vx + rr * u1[0])} ${r2(vy + rr * u1[1])}A${rr} ${rr} 0 0 ${cross > 0 ? 1 : 0} ${r2(vx + rr * u2[0])} ${r2(vy + rr * u2[1])}"${it.hl ? ' stroke="#2c664b" stroke-width="2.2"' : ''}/>`;
      if (t) { let bx = u1[0] + u2[0], by = u1[1] + u2[1]; const bl = Math.hypot(bx, by) || 1; bx /= bl; by /= bl; const k = rr + 9 + (letter(t) ? 0 : 3 * String(t).length); labels += text(vx + k * bx, vy + k * by, t); }
    }
    if (it.right) {
      const [v, p, q] = it.right, [vx, vy] = T(v), [px, py] = T(p), [qx, qy] = T(q), k = 10;
      const a = [(px - vx) / Math.hypot(px - vx, py - vy), (py - vy) / Math.hypot(px - vx, py - vy)], b = [(qx - vx) / Math.hypot(qx - vx, qy - vy), (qy - vy) / Math.hypot(qx - vx, qy - vy)];
      out += `<path d="M${r2(vx + k * a[0])} ${r2(vy + k * a[1])}L${r2(vx + k * a[0] + k * b[0])} ${r2(vy + k * a[1] + k * b[1])}L${r2(vx + k * b[0])} ${r2(vy + k * b[1])}" stroke-width="1.2"/>`;
    }
    if (it.north) { const [p, len = 1] = it.north, q = [p[0], p[1] + len]; out += L(p, q, ' stroke-width="1.2"'); const [x, y] = T(q); out += `<path d="M${r2(x - 4)} ${r2(y + 7)}L${r2(x)} ${r2(y)}L${r2(x + 4)} ${r2(y + 7)}" stroke-width="1.2"/>`; labels += text(x, y - 9, 'N'); }
  });
  const [bx, by, bw, bh] = [Math.floor(box[0]), Math.floor(box[1]), Math.ceil(box[2] - Math.floor(box[0])), Math.ceil(box[3] - Math.floor(box[1]))];
  return `<svg class="fig" viewBox="${bx} ${by} ${bw} ${bh}" style="width:${bw}px" role="img" aria-label="${esc(opt.alt || 'Diagram')}"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${out}</g>${labels}</svg>`;
}

// ---------- solids (oblique view: depth goes up and to the right)
const DEPTH = [0.45, 0.32];
const dep = (p, d) => [p[0] + d * DEPTH[0], p[1] + d * DEPTH[1]];
function cuboid(l, w, h, o = {}) {
  const A = [0, 0], B = [l, 0], C = dep(B, w), D = dep(A, w), E = [0, h], F = [l, h], G = dep(F, w), Hh = dep(E, w);
  const it = [{ poly: [A, B, F, E] }, { seg: [B, C] }, { seg: [C, G] }, { seg: [F, G] }, { seg: [E, Hh] }, { seg: [Hh, G] }, { seg: [A, D], dash: 1 }, { seg: [D, C], dash: 1 }, { seg: [D, Hh], dash: 1 }];
  if (o.l) it.push({ side: [A, B, o.l, 1] }); if (o.w) it.push({ side: [B, C, o.w, 1] }); if (o.h) it.push({ side: [A, E, o.h, -1] });
  if (o.base) it.push({ seg: [A, C], hl: 1 }); if (o.diag) it.push({ seg: [A, G], hl: 1 }); if (o.angle) it.push({ ang: [A, C, G, o.angle, 26] });
  if (o.baseLab) it.push({ side: [A, C, o.baseLab, 1, 9] });
  return it;
}
function cylinder(r, h, o = {}) {
  const ry = r * 0.32, it = [{ ell: [[0, 0], r, ry], back: 'dash' }, { ell: [[0, h], r, ry] }, { seg: [[-r, 0], [-r, h]] }, { seg: [[r, 0], [r, h]] }, { seg: [[0, 0], [r, 0]], dash: 1 }];
  if (o.r) it.push({ side: [[0, 0], [r, 0], o.r, -1, 10] }); if (o.h) it.push({ side: [[r, 0], [r, h], o.h, 1] });
  return it;
}
function cone(r, h, o = {}) {
  const ry = r * 0.32, top = [0, h], it = [{ ell: [[0, 0], r, ry], back: 'dash' }, { seg: [[-r, 0], top] }, { seg: [[r, 0], top] }];
  if (o.height) it.push({ seg: [[0, 0], top], dash: 1 }, { right: [[0, 0], top, [r, 0]] }, { side: [[0, 0], top, o.height, -1, 9] });
  if (o.r) it.push({ seg: [[0, 0], [r, 0]], dash: 1 }, { side: [[0, 0], [r, 0], o.r, -1, 10] });
  if (o.l) it.push({ side: [[r, 0], top, o.l, 1] });
  return it;
}
function sphere(r, o = {}) {
  const it = [{ circ: [[0, 0], r] }, { ell: [[0, 0], r, r * 0.3], back: 'dash' }, { dot: [0, 0] }, { seg: [[0, 0], [r, 0]] }];
  if (o.r) it.push({ side: [[0, 0], [r, 0], o.r, -1, 10] });
  return it;
}
function pyramid(a, h, o = {}) {
  const A = [0, 0], B = [a, 0], C = dep(B, a), D = dep(A, a), M = dep([a / 2, 0], a / 2), top = [M[0], M[1] + h];
  const it = [{ seg: [A, B] }, { seg: [B, C] }, { seg: [A, D], dash: 1 }, { seg: [D, C], dash: 1 }, { seg: [A, top] }, { seg: [B, top] }, { seg: [C, top] }, { seg: [D, top], dash: 1 }];
  if (o.a) it.push({ side: [A, B, o.a, 1] });
  if (o.height) it.push({ seg: [M, top], dash: 1 }, { side: [M, top, o.height, 1, 9] });
  if (o.half) it.push({ seg: [A, M], hl: 1 });
  if (o.edge) it.push({ side: [A, top, o.edge, -1] });
  if (o.angle) it.push({ ang: [A, M, top, o.angle, 22] });
  return it;
}

// move a set of items by d
function shift(items, d) {
  const s = (p) => [p[0] + d[0], p[1] + d[1]];
  return items.map((it) => {
    const n = { ...it };
    if (n.seg) n.seg = n.seg.map(s); if (n.poly) n.poly = n.poly.map(s); if (n.right) n.right = n.right.map(s); if (n.dot) n.dot = s(n.dot);
    for (const k of ['circ', 'arc', 'ell', 'pt', 'lab', 'north']) if (n[k]) n[k] = [s(n[k][0]), ...n[k].slice(1)];
    if (n.side) n.side = [s(n.side[0]), s(n.side[1]), ...n.side.slice(2)];
    if (n.ang) n.ang = [s(n.ang[0]), s(n.ang[1]), s(n.ang[2]), ...n.ang.slice(3)];
    return n;
  });
}
// a sector of radius r from angle a0 to a1 (degrees, anticlockwise), centre c
function sector(r, a0, a1, c = [0, 0]) { const A = P(r, a0, c), B = P(r, a1, c); return [{ seg: [c, A] }, { seg: [c, B] }, { arc: [c, r, a0, a1] }]; }

module.exports = { fig, P, mid, cuboid, cylinder, cone, sphere, pyramid, shift, sector };
