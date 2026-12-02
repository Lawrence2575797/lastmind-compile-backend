// Reads the one JSON object the tutor answers with. The model sometimes leaves LaTeX backslashes unescaped (\frac would quietly become a form feed),
// puts real line breaks inside a string, or is cut off part-way, so those are repaired rather than losing the student's reply.
const LATEX = /^(?:beta|bar|begin|binom|bf|big|Big|bmod|bullet|bot|boxed|frac|forall|flat|ne|neq|neg|nu|nabla|ni|nmid|notin|rho|right|rightarrow|rightleftharpoons|Rightarrow|rangle|rfloor|rceil|times|theta|tan|tanh|tau|text|textbf|textit|tfrac|to|top|triangle|therefore|tilde)(?![a-zA-Z])/;

// Returns valid JSON text, closing anything still open. cut is true when it had to.
function repair(src: string): { text: string; cut: boolean } {
  let out = '', inStr = false;
  const open: string[] = [];
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (!inStr) {
      if (c === '"') inStr = true;
      else if (c === '{' || c === '[') open.push(c === '{' ? '}' : ']');
      else if (c === '}' || c === ']') { open.pop(); out += c; if (!open.length) return { text: out, cut: false }; continue; }
      out += c;
    } else if (c === '\\') {
      const n = src[i + 1];
      if (n === undefined) break;
      const keep = n === '\\' || n === '"' || n === '/' || (n === 'u' && /^[0-9a-fA-F]{4}/.test(src.slice(i + 2)))
        || ('bfnrt'.includes(n) && !LATEX.test(src.slice(i + 1, i + 30)));
      if (keep) { out += c + n; i++; } else out += '\\\\';
    } else if (c === '"') {
      // a quote mark that is not followed by what comes after a string is part of the sentence: the model forgot to escape it
      const after = src.slice(i + 1).match(/^\s*(,\s*["{\[\]}]|[}\]:]|$)/);
      if (after) { inStr = false; out += c; } else out += String.fromCharCode(92) + c;
    }
    else if (c === '\n') out += '\\n';
    else if (c === '\r') continue;
    else if (c === '\t') out += '\\t';
    else out += c;
  }
  if (inStr) out += '"';
  return { text: closeUp(out), cut: true };
}

// Cut off: keep what is whole. Drops the last unfinished piece until the rest parses.
function closeUp(text: string): string {
  let t = text;
  for (let k = 0; k < 400 && t; k++) {
    const stack: string[] = [];
    let inStr = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (inStr) { if (c === '\\') i++; else if (c === '"') inStr = false; }
      else if (c === '"') inStr = true;
      else if (c === '{') stack.push('}');
      else if (c === '[') stack.push(']');
      else if (c === '}' || c === ']') stack.pop();
    }
    const done = t.replace(/[,\s]+$/, '') + stack.reverse().join('');
    try { JSON.parse(done); return done; } catch { /* drop a piece and try again */ }
    const at = Math.max(t.lastIndexOf(','), t.lastIndexOf('{'), t.lastIndexOf('['));
    if (at <= 0) break;
    t = t.slice(0, at);
  }
  return text;
}

// If there is no object at all, the text itself is the reply. cut says the reply ended before it was finished.
export function parseReply(raw: string): any {
  const t = raw.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  const a = t.indexOf('{');
  if (a >= 0 && /^\s*(?:"|\}|$)/.test(t.slice(a + 1))) {
    const r = repair(t.slice(a));
    try { const o = JSON.parse(r.text); if (o && typeof o === 'object') return r.cut ? { ...o, cut: true } : o; } catch { /* fall through */ }
  }
  return { reply: t.startsWith('{') ? '' : t };
}
