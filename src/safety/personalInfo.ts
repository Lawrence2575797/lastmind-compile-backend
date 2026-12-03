// Personal details in what a student sends the tutor (a message, their practice page, a paper). They are taken out before the AI sees the text, and
// what kinds were found is returned so that the student can be told. The patterns are narrow on purpose: they run over maths and science working,
// where a run of digits or letters is usually not a phone number or a postcode, and over talk of teachers and places that gives nobody away.

type Rule = { kind: string; tag: string; find: RegExp; ok?: (m: string) => boolean; keep?: boolean };

const digits = (s: string) => s.replace(/\D/g, '');
function luhn(s: string): boolean {
  let sum = 0;
  digits(s).split('').reverse().forEach((c, i) => { let n = Number(c); if (i % 2) { n *= 2; if (n > 9) n -= 9; } sum += n; });
  return sum % 10 === 0 && !/^(\d)\1+$/.test(digits(s));
}
const AREAS = 'AB|AL|BA|BB|BD|BH|BL|BN|BR|BS|BT|CA|CB|CF|CH|CM|CO|CR|CT|CV|CW|DA|DD|DE|DG|DH|DL|DN|DT|DY|EC|EH|EN|EX|FK|FY|GL|GU|GY|HA|HD|HG|HP|HR|HS|HU|HX|IG|IM|IP|IV|JE|KA|KT|KW|KY|LA|LD|LE|LL|LN|LS|LU|ME|MK|ML|NE|NG|NN|NP|NR|NW|OL|OX|PA|PE|PH|PL|PO|PR|RG|RH|RM|SA|SE|SG|SK|SL|SM|SN|SO|SP|SR|SS|ST|SW|SY|TA|TD|TF|TN|TQ|TR|TS|TW|TY|UB|WA|WC|WD|WF|WN|WR|WS|WV|YO|ZE';
const INWARD = '\\d[ABD-HJLNP-UW-Z]{2}';
const NAME = "[A-Za-z][A-Za-z'’-]*(?:\\s+[A-Z][A-Za-z'’-]*){0,3}";
// the words that follow "my name is" and the like when no name is being given
const NOT_NAME = /^(?:not|in|on|at|a|an|the|what|why|how|it|that|this|usually|always|never|never|spelt|spelled|written|mine|irrelevant|private|secret|going|really|very|so|too)\b/i;

const RULES: Rule[] = [
  { kind: 'an email address', tag: '[email]', find: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}/g },
  { kind: 'a card number', tag: '[card number]', find: /(?<![\d.])\d{4}(?:[ -]?\d{4}){3}(?![\d.]*\d)/g, ok: luhn },
  { kind: 'a phone number', tag: '[phone number]', find: /(?<![\d.+])(?:(?:\+44|0044)[ -]?(?:\(0\)[ -]?)?|\(?0)[1237]\d{1,3}\)?[ -]?\d{3,4}[ -]?\d{3,4}(?![\d.]*\d)/g, ok: (m) => { const n = digits(m).replace(/^(?:0044|44)0?/, '0'); return n.length === 11 || (n.length === 10 && n[1] === '1'); } },
  { kind: 'a phone number', tag: '[phone number]', find: /\b(my (?:phone |mobile |home )?number\s*(?:is|:|=)\s*)\+?\d[\d -]{7,}\d/gi, keep: true },
  { kind: 'a postcode', tag: '[postcode]', find: new RegExp(`\\b(?:${AREAS}|[BEGLMNSW])\\d[A-Z\\d]?\\s?${INWARD}\\b`, 'g') },
  { kind: 'a postcode', tag: '[postcode]', find: new RegExp(`\\b(?:${AREAS})\\d[a-z\\d]?\\s${INWARD}\\b`, 'gi'), ok: (m) => m === m.toLowerCase() },
  { kind: 'a postcode', tag: '[postcode]', find: /\b((?:my\s+)?post\s?code\s*(?:is|:|=)\s*)[a-z]{1,2}\d[a-z\d]?\s*\d[a-z]{2}\b/gi, keep: true },
  { kind: 'an address', tag: '[address]', find: /\b(i(?:['’]m| am)? (?:live|living|stay) (?:at|on)|my (?:home )?address is)(?!\s+(?:the moment|present|home|my own|the (?:same|other)))\s+[^.;\n]{3,80}/gi, keep: true },
  { kind: 'an address', tag: '[address]', find: /\b\d{1,3}[a-z]?,?\s+(?:[A-Z][a-z]+\s+){1,2}(?:Street|Road|Avenue|Lane|Close|Drive|Court|Gardens|Grove|Crescent|Terrace)\b/g, ok: (m) => !/^(?:10 Downing|221[bB]? Baker)/.test(m) },
  { kind: 'a username', tag: '[username]', find: /\b(my\s+(?:insta(?:gram)?|snap(?:chat)?|tik\s?tok|discord|twitter|xbox|psn|roblox)(?:\s+(?:name|username|user|account|handle|tag))*\s*(?:is|:|=|@)\s*|(?:add|follow|message|dm) me on\s+(?:insta(?:gram)?|snap(?:chat)?|tik\s?tok|discord|twitter|xbox|psn|roblox)\s*[,:@]?\s*)(?!distract|annoying|really|very|so\b|too\b|not\b|bad|taking|full|and\b|please)@?[\w.]{3,}(?:#\d{4})?/gi, keep: true },
  { kind: 'a username', tag: '[username]', find: /(?<![\w.@)\]])@(?=[a-z_]*[a-z]{3})[a-z_][\w.]{2,30}/gi },
  { kind: 'a password', tag: '[password]', find: /\b(my (?:[a-z]+ )?(?:password|passcode|pin(?: code)?)\s*(?:is|:|=)\s*)\S{3,}/gi, keep: true },
  { kind: 'a National Insurance number', tag: '[number]', find: /\b[A-CEGHJ-PR-TW-Z]{2}\s?\d{2}\s?\d{2}\s?\d{2}\s?[A-D]\b/g },
  { kind: 'a date of birth', tag: '[date of birth]', find: /\b(my (?:date of birth|dob|birthday)\s*(?:is|:|=|was)?\s*(?:on\s+)?|i was born (?:on|in)\s+)(?:the\s+)?(?:\d{1,2}(?:st|nd|rd|th)?[ /.-](?:of\s+)?(?:\d{1,2}|[A-Za-z]{3,9})(?:[ /.,-]+\d{2,4})?|[A-Za-z]{3,9}\s+\d{1,2}(?:st|nd|rd|th)?(?:,?\s+\d{4})?)/gi, keep: true },
  { kind: 'a name', tag: '[name]', find: new RegExp(`\\b((?:[Mm]y|MY) (?:(?:full|real|last|first) )?(?:name|surname)(?:\\s*(?:is|:|=)|['’]s)\\s+)(${NAME})`, 'g'), keep: true },
  { kind: 'a name', tag: '[name]', find: new RegExp(`\\b([Mm]y (?:teacher|tutor|mum|mam|mom|dad|brother|sister|friend|best friend|boyfriend|girlfriend|doctor|head ?teacher)(?:['’]s name)?(?:\\s+(?:is called|is named|is|called|named)|['’]s name is|,)?\\s+)((?:Mr|Mrs|Miss|Ms|Dr)\\.?\\s+[A-Z][A-Za-z'’-]+)`, 'g'), keep: true },
  { kind: 'a name', tag: '[name]', find: new RegExp(`\\b([Mm]y (?:teacher|tutor|mum|mam|mom|dad|brother|sister|friend|best friend|boyfriend|girlfriend|doctor)(?:['’]s name is|\\s+is called|\\s+is named)\\s+)(${NAME})`, 'g'), keep: true },
  { kind: 'the name of a school', tag: '[school]', find: /\b((?:[Ii] (?:go to|attend|study at|am at)|[Ii]['’]m at|[Mm]y school(?: is|['’]s)(?: called)?)\s+)((?:[A-Z][\w'’.]*\s+){1,5}(?:[Ss]chool|[Cc]ollege|[Aa]cademy|[Gg]rammar|[Hh]igh|[Ss]ixth [Ff]orm)(?:\s+[Ss]chool)?)/g, keep: true },
  { kind: 'the name of a school', tag: '[school]', find: /\b([Mm]y school(?:['’]s name is| is called)\s+)([A-Za-z][\w'’. ]{2,50})/g, keep: true },
];

// the text with personal details taken out, and the kinds that were in it
export function takeOutPersonal(text: string): { text: string; kinds: string[] } {
  const kinds: string[] = [];
  let out = String(text || '');
  for (const r of RULES) {
    out = out.replace(r.find, (...m: any[]) => {
      const whole: string = m[0];
      if (r.ok && !r.ok(whole)) return whole;
      if (r.kind === 'a name' && typeof m[2] === 'string' && NOT_NAME.test(m[2])) return whole;
      if (/\[[a-z ]+\]/.test(whole.slice(r.keep ? String(m[1]).length : 0))) return whole;      // already taken out by an earlier rule
      if (!kinds.includes(r.kind)) kinds.push(r.kind);
      return (r.keep ? String(m[1]).replace(/\s*$/, ' ') : '') + r.tag;
    });
  }
  return { text: out, kinds };
}

const list = (k: string[]) => (k.length < 2 ? k.join('') : k.slice(0, -1).join(', ') + ' and ' + k[k.length - 1]);

// what the student is told. `message`: found in what they typed to LastMind. `page`: found on a page or paper of theirs that was sent to be read.
export function personalNotice(message: string[], page: string[] = [], where = 'your page'): string {
  const said: string[] = [];
  if (message.length) said.push(`Please don’t send personal information here. Your message had ${list(message)} in it, which I took out before reading it. It won’t be stored.`);
  if (page.length) said.push(`There is ${list(page)} on ${where}. I took it out before reading it, and it won’t be stored in my records, but it is still written on ${where}, so please delete it.`);
  return said.join('\n\n');
}

// personal details the AI spotted that no pattern had: the exact words, taken out of the student's message
export function takeOutPhrases(text: string, phrases: unknown): { text: string; found: boolean } {
  let out = text, found = false;
  (Array.isArray(phrases) ? phrases : []).slice(0, 6).forEach((p) => {
    if (typeof p !== 'string' || p.trim().length < 2 || p.length > 120 || !out.includes(p.trim()) || /^\[[a-z ]+\]$/.test(p.trim())) return;
    out = out.split(p.trim()).join('[personal information]'); found = true;
  });
  return { text: out, found };
}
