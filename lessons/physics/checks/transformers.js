// Check: Transformers
module.exports = {
  lesson: 'transformers',
  plan: ['ptf.structure', 'ptf.how', 'ptf.dc', 'ptf.stepup', 'ptf.turns', 'ptf.power', 'ptf.grid'],
  C: {
    'ptf.structure': { t: 'Two coils on an iron core', main: 'PTF-1a', spare: 'PTF-1b', mis: 'PH-TRANSFORMER' },
    'ptf.how': { t: 'How a transformer works', main: 'PTF-2a', spare: 'PTF-2b', mis: 'PH-TRANSFORMER' },
    'ptf.dc': { t: 'Why it needs a.c.', main: 'PTF-3a', spare: 'PTF-3b', mis: 'PH-TRANSFORMER' },
    'ptf.stepup': { t: 'Step-up and step-down', main: 'PTF-4a', spare: 'PTF-4b', mis: 'PH-TURNS' },
    'ptf.turns': { t: 'Vp/Vs = np/ns', main: 'PTF-5a', spare: 'PTF-5b', mis: 'PH-TURNS' },
    'ptf.power': { t: 'VsIs = VpIp', main: 'PTF-6a', spare: 'PTF-6b', mis: 'PH-VIVI' },
    'ptf.grid': { t: 'Why the grid uses high p.d.', main: 'PTF-7a', spare: 'PTF-7b', mis: 'PH-HIGHV' },
  },
  Q: {
    'PTF-1a': { k: 'pick', q: 'A transformer is made of', o: [['a primary and a secondary coil wound on an iron core', true], ['one coil and a permanent magnet', 'PH-TRANSFORMER', 'It has two coils on an iron core'], ['two coils joined by a wire', 'PH-TRANSFORMER', 'The coils are not connected electrically']] },
    'PTF-1b': { k: 'pick', q: 'The core of a transformer is iron because iron', o: [['is easily magnetised and demagnetised', true], ['conducts the current between the coils', 'PH-TRANSFORMER', 'The core carries the field, not current'], ['is a permanent magnet', 'PH-IRONCORE', 'Iron is easily magnetised, not permanent']] },

    'PTF-2a': { k: 'text', q: 'Explain how a transformer produces a p.d. across its secondary coil.', marks: 3,
      pts: [{ m: 'the alternating current in the primary makes a changing magnetic field', any: ['changing|alternating field', 'changing|alternating magnetic'], mis: 'PH-TRANSFORMER' },
        { m: 'the iron core carries the field through the secondary coil', any: ['core carries|links field|secondary', 'field through|to secondary', 'through secondary'], mis: 'PH-TRANSFORMER' },
        { m: 'the changing field induces an alternating p.d. in the secondary', any: ['induces|induced pd|voltage|potential', 'induced|induces|induce'], mis: 'PH-INDUCE' }],
      good: ['The alternating current in the primary makes a changing magnetic field, which the iron core carries through the secondary coil, where it induces an alternating p.d.'],
      bad: [['The current flows through the core.', 0], ['The a.c. makes a changing magnetic field.', 1]] },
    'PTF-2b': { k: 'pick', q: 'In a transformer, the current passes from the primary to the secondary', o: [['not at all: the iron core carries a changing magnetic field', true], ['through the iron core', 'PH-TRANSFORMER', 'The core carries the field, not current'], ['through a wire between the coils', 'PH-TRANSFORMER', 'The coils are separate']] },

    'PTF-3a': { k: 'pick', q: 'A transformer is connected to a steady d.c. supply. The secondary p.d. is', o: [['zero (apart from at switch-on)', true], ['the same as with a.c.', 'PH-TRANSFORMER', 'A steady field induces nothing'], ['larger', 'PH-TRANSFORMER', 'A steady field induces nothing']] },
    'PTF-3b': { k: 'pick', q: 'Transformers need a.c. because', o: [['only a changing field can induce a p.d.', true], ['d.c. would melt the coils', 'PH-TRANSFORMER', 'It is because a steady field induces nothing'], ['a.c. has more energy', 'PH-ACDC', 'It is about the changing field']] },

    'PTF-4a': { k: 'pick', q: 'A step-up transformer has', o: [['more turns on the secondary than the primary', true], ['fewer turns on the secondary', 'PH-TURNS', 'That steps down'], ['a larger current out than in', 'PH-VIVI', 'Stepping up p.d. steps down current']] },
    'PTF-4b': { k: 'pick', q: 'A transformer has `1000` primary turns and `50` secondary turns. It is', o: [['step-down', true], ['step-up', 'PH-TURNS', 'Fewer secondary turns: lower p.d.'], ['neither', 'PH-TURNS', 'The turns differ, so it changes p.d.']] },

    'PTF-5a': { k: 'num', q: 'A transformer has `1000` primary turns and `50` secondary turns. The primary p.d. is `230` V. Calculate the secondary p.d.', unit: 'V', a: [11.5], w: { '4600': ['PH-TURNS', 'Fewer secondary turns: divide by 20, not multiply'], '0.0115': ['PH-TURNS', 'Vs = 230 × 50 ÷ 1000'] } },
    'PTF-5b': { k: 'num', q: 'A transformer changes `25 000` V to `400 000` V. It has `500` primary turns. How many secondary turns?', unit: 'turns', a: [8000], w: { '31.25': ['PH-TURNS', 'Step-up: more secondary turns'], '31': ['PH-TURNS', 'ns = 500 × 400 000 ÷ 25 000'] } },

    'PTF-6a': { k: 'num', q: 'A `100%` efficient transformer has a `230` V supply. The secondary gives `12` V and `5.0` A. Calculate the primary current, to 2 significant figures.', unit: 'A', a: [0.26], tol: 0.005, w: { '95.8': ['PH-VIVI', 'Ip = Vs × Is ÷ Vp'], '5': ['PH-VIVI', 'Power in = power out, not current in = current out'] } },
    'PTF-6b': { k: 'pick', q: 'A transformer steps up the p.d. For the same power, the current in the secondary is', o: [['smaller than in the primary', true], ['larger than in the primary', 'PH-VIVI', 'VI is the same, so higher V means lower I'], ['the same as in the primary', 'PH-VIVI', 'VsIs = VpIp']] },

    'PTF-7a': { k: 'text', q: 'Explain why step-up transformers are used in the National Grid.', marks: 3,
      pts: [{ m: 'they raise the p.d.', any: ['increase|raise|raises|higher|high pd|voltage', 'step up'], mis: 'PH-HIGHV' },
        { m: 'so the current is smaller for the same power', any: ['current smaller|lower|less|decreases|reduced', 'lower|less|smaller current'], mis: 'PH-HIGHV' },
        { m: 'so less energy is wasted heating the cables', any: ['less energy|heat|power wasted|lost', 'less heating', 'reduce|reduces losses|waste'], mis: 'PH-I2R' }],
      good: ['They raise the p.d., so for the same power the current is smaller, and less energy is wasted heating the cables.'],
      bad: [['To make it faster.', 0], ['They raise the voltage so the current is lower.', 2]] },
    'PTF-7b': { k: 'num', q: '`2` MW is sent at `400 000` V through cables of resistance `10` Ω. Calculate the power wasted in the cables.', unit: 'W', a: [250], w: { '50': ['PH-I2R', 'P = I²R: square the current (5.0 A)'], '100000': ['PH-HIGHV', 'That is at 20 000 V; here I = 5.0 A'] } },
  },
  MIS: {
    'PH-TRANSFORMER': { t: 'Thinks current flows through the transformer core', check: 'PTF-2b',
      clash: 'The two coils are not wired together. So how does anything reach the secondary?',
      teach: ['Primary and secondary coils on an iron core', 'A.c. in the primary → changing field → carried by the core → induces a.c. p.d. in the secondary', 'D.c. gives a steady field, so nothing is induced'],
      g: ['What does the iron core carry from one coil to the other?', 'magnetic field', 'A changing magnetic field.', 'the field|field|changing magnetic field|changing field'] },
    'PH-TURNS': { t: 'Uses the turns ratio wrongly', check: 'PTF-4b',
      clash: 'A step-down transformer should give a smaller p.d. Is your answer smaller?',
      teach: ['Vp ÷ Vs = np ÷ ns', 'Step-up: more secondary turns, Vs > Vp', 'Step-down: fewer secondary turns, Vs < Vp'],
      g: ['np = `100`, ns = `200`, Vp = `10` V. Vs?', '20', 'Twice the turns, twice the p.d.'] },
    'PH-VIVI': { t: 'Thinks current is the same on both sides', check: 'PTF-6b',
      clash: 'If p.d. and current both went up, would more power come out than went in?',
      teach: ['100% efficient: power in = power out', 'Vs × Is = Vp × Ip', 'Step up p.d. → current goes down'],
      g: ['Vp Ip = `100` W. If Vs = `50` V, what is Is in A?', '2', '`100 ÷ 50`.'] },
  },
};
