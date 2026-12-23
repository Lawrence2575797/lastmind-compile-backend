// Check: Half-life
module.exports = {
  lesson: 'half-life',
  plan: ['phl.def', 'phl.graph', 'phl.after', 'phl.find', 'phl.ratio', 'phl.background', 'phl.choose'],
  C: {
    'phl.def': { t: 'What half-life means', main: 'PHL-1a', spare: 'PHL-1b', mis: 'PH-HALF' },
    'phl.graph': { t: 'Reading half-life from a graph', main: 'PHL-2a', spare: 'PHL-2b', mis: 'PH-HALF' },
    'phl.after': { t: 'What is left after several half-lives', main: 'PHL-3a', spare: 'PHL-3b', mis: 'PH-HALVING' },
    'phl.find': { t: 'Finding the half-life', main: 'PHL-4a', spare: 'PHL-4b', mis: 'PH-HALVING' },
    'phl.ratio': { t: 'Fraction left and fraction decayed', main: 'PHL-5a', spare: 'PHL-5b', mis: 'PH-HALVING' },
    'phl.background': { t: 'Subtracting background', main: 'PHL-6a', spare: 'PHL-6b', mis: 'PH-BACKGROUND' },
    'phl.choose': { t: 'Choosing an isotope by half-life', main: 'PHL-7a', spare: 'PHL-7b', mis: 'PH-HALFUSE' },
  },
  Q: {
    'PHL-1a': { k: 'text', q: 'Define half-life.', marks: 1,
      pts: [{ m: 'the time for the number of radioactive nuclei (or the count-rate) to halve', any: ['time number|nuclei|atoms halve|half', 'time count_rate|activity halve|half', 'time count_rate|activity fall half', 'time half nuclei|atoms decay'], mis: 'PH-HALF', not: [['half time decay completely|all'], 'PH-HALF', 'It keeps halving: it never fully decays in two half-lives', 'always'] }],
      good: ['The time taken for the number of radioactive nuclei in a sample to halve.'],
      bad: [['Half the time it takes to decay completely.', 0]] },
    'PHL-1b': { k: 'pick', q: 'After two half-lives, the fraction of the original nuclei left is', o: [['a quarter', true], ['none', 'PH-HALF', 'Half of a half is left'], ['a half', 'PH-HALVING', 'That is after one half-life']] },

    'PHL-2a': { k: 'pick', q: 'On a count-rate–time graph the count-rate falls from `800` to `400` in `6` minutes, then to `200` by `12` minutes. The half-life is', o: [['6 minutes', true], ['12 minutes', 'PH-HALF', 'That is two half-lives'], ['3 minutes', 'PH-HALF', 'Read the time to halve once']] },
    'PHL-2b': { k: 'pick', q: 'To find a half-life from a decay graph, you', o: [['read the time for the count-rate to fall from any value to half of it', true], ['read where the line hits zero and halve it', 'PH-HALF', 'The curve never reaches zero'], ['read the starting count and halve it', 'PH-HALF', 'You need the time taken to halve']] },

    'PHL-3a': { k: 'num', q: 'A sample has a count-rate of `640` per minute. Its half-life is `3` days. What is the count-rate after `12` days?', unit: 'per minute', a: [40], w: { '160': ['PH-HALVING', 'That is after 2 half-lives; 12 days is 4'], '80': ['PH-HALVING', 'That is after 3 half-lives'], '0': ['PH-HALF', 'It keeps halving; it does not reach zero'] } },
    'PHL-3b': { k: 'num', q: 'A sample contains `8000` radioactive nuclei. The half-life is `2` hours. How many are left after `6` hours?', unit: 'nuclei', a: [1000], w: { '2666.7': ['PH-HALVING', 'Divided by 3; halve three times instead'], '2000': ['PH-HALVING', 'That is after 2 half-lives'], '7000': ['PH-HALVING', 'That is the number that decayed'] } },

    'PHL-4a': { k: 'num', q: 'A count-rate falls from `960` to `120` in `15` hours. Calculate the half-life.', unit: 'hours', a: [5], w: { '7.5': ['PH-HALVING', '960 to 120 is 3 halvings, not 2'], '1.875': ['PH-HALVING', 'Divided by 8; count the halvings: 3'] } },
    'PHL-4b': { k: 'num', q: 'The activity of a source drops from `400` Bq to `50` Bq in `24` days. What is its half-life?', unit: 'days', a: [8], w: { '3': ['PH-HALVING', 'Divided by 8; count the halvings: 3'], '12': ['PH-HALVING', 'Count all three halvings'] } },

    'PHL-5a': { k: 'pick', q: 'What fraction of a sample is left after `3` half-lives?', o: [['`1/8`', true], ['`1/3`', 'PH-HALVING', 'Halve three times: ½ × ½ × ½'], ['`1/6`', 'PH-HALVING', 'Halve three times: ½ × ½ × ½']] },
    'PHL-5b': { k: 'pick', q: 'What fraction of a sample has decayed after `2` half-lives?', o: [['`3/4`', true], ['`1/4`', 'PH-HALVING', 'That is what is left'], ['all of it', 'PH-HALF', 'A quarter is still left']] },

    'PHL-6a': { k: 'num', q: 'A counter reads `210` counts per minute at the start and `60` after `8` days. The background count is `10` per minute. Calculate the half-life.', unit: 'days', a: [4], w: { '4.43': ['PH-BACKGROUND', 'Subtract background first: 200 → 50'], '8': ['PH-BACKGROUND', '200 → 50 is two halvings'] } },
    'PHL-6b': { k: 'pick', q: 'Why is background radiation subtracted from readings?', o: [['so only the radiation from the source is measured', true], ['background radiation is dangerous', 'PH-BACKGROUND', 'It is about measuring only the source'], ['it makes the half-life longer', 'PH-BACKGROUND', 'It would distort the halvings']] },

    'PHL-7a': { k: 'text', q: 'A medical tracer is injected into a patient. Why should it have a half-life of a few hours?', marks: 2,
      pts: [{ m: 'long enough to do the scan (detected)', any: ['long enough', 'scan|detect|detected|measure|test', 'enough time'], mis: 'PH-HALFUSE' },
        { m: 'short enough that little stays in the body (less harm)', any: ['short enough', 'not stay|remain|last', 'little left|remains', 'less harm|damage|dose|exposure', 'decays quickly'], mis: 'PH-HALFUSE' }],
      good: ['It is long enough to do the scan, but short enough that little radioactive material stays in the body.'],
      bad: [['So it is safe.', 0], ['So there is time for the scan.', 1]] },
    'PHL-7b': { k: 'pick', q: 'A smoke alarm source should have', o: [['a long half-life, so it does not need replacing', true], ['a short half-life, so it is safe', 'PH-HALFUSE', 'It would soon stop working'], ['no half-life', 'PH-HALFUSE', 'Every radioactive isotope has one']] },
  },
  MIS: {
    'PH-HALF': { t: 'Thinks half-life is half the time to decay completely', check: 'PHL-1b',
      clash: 'After one half-life, half is left. After two, is anything left?',
      teach: ['Half-life: time for the number of nuclei (or count-rate) to halve', 'It keeps halving: ½, ¼, ⅛ … never zero', 'From a graph: time to fall from any value to half of it'],
      g: ['What fraction is left after one half-life?', 'half', 'Half the nuclei have decayed.', '1/2|0.5|a half'] },
    'PH-HALVING': { t: 'Divides by the number of half-lives instead of halving each time', check: 'PHL-5a',
      clash: 'Three half-lives: is that one third left, or half of a half of a half?',
      teach: ['Number of half-lives = time ÷ half-life', 'Halve that many times, writing each step: 640 → 320 → 160 …', 'Fraction left after n: (½)ⁿ; decayed = 1 − (½)ⁿ'],
      g: ['`100` → `50` → `25`. How many half-lives is that?', '2', 'Count the arrows.'] },
    'PH-BACKGROUND': { t: 'Forgets to subtract background count', check: 'PHL-6b',
      clash: 'The counter clicks even with no source nearby. Should those clicks count?',
      teach: ['Background radiation is always present', 'Subtract it from every reading before halving'],
      g: ['Reading `75`, background `15`. What is the corrected count?', '60', '`75 − 15`.'] },
    'PH-HALFUSE': { t: 'Cannot match half-life to a use', check: 'PHL-7b',
      clash: 'A source inside a patient: should it stay active for years?',
      teach: ['Long half-life: stays active for a long time (risk lasts; good for smoke alarms)', 'Short half-life: activity soon falls (good for tracers in the body)', 'Tracers: long enough for the scan, short enough to leave little behind'],
      g: ['Should a tracer in the body have a short or a long half-life?', 'short', 'A few hours, so little stays in the body.', 'a short one|shorter'] },
  },
};
