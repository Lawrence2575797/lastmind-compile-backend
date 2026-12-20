// Helpers for writing review questions (one new question per idea, so a review never asks what the lesson asked).
// N(question, answer, { w: { wrongAnswer: 'what they did' }, unit, tol, ord, simplest })  a typed number (or several: [a, b])
// P(question, right, [[wrong, 'what they thought'], ...])                            pick one
const mix = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
exports.N = (q, a, o = {}) => {
  const out = { k: 'num', q, a: Array.isArray(a) ? a : [a] };
  if (o.unit) out.unit = o.unit; if (o.tol) out.tol = o.tol; if (o.ord) out.ord = true; if (o.simplest) out.simplest = true;
  out.w = Object.fromEntries(Object.entries(o.w || {}).map(([k, v]) => [k, Array.isArray(v) ? v : [null, v]]));
  return out;
};
exports.P = (q, right, wrongs) => {
  const o = wrongs.map((w) => [w[0], null, w[1]]), at = mix(q) % (o.length + 1);
  o.splice(at, 0, [right, true]);
  return { k: 'pick', q, o };
};
