// Check: Identifying ions (RP7) and instrumental methods
module.exports = {
  lesson: 'identifying-ions',
  plan: ['kii.flame', 'kii.mask', 'kii.naoh', 'kii.camg', 'kii.carbonate', 'kii.halide', 'kii.sulfate', 'kii.acidfirst', 'kii.instrument'],
  C: {
    'kii.flame': { t: 'Flame test colours', main: 'KII-1a', spare: 'KII-1b', mis: 'CHM-FLAME' },
    'kii.mask': { t: 'Clean loop; colours can mask', main: 'KII-2a', spare: 'KII-2b', mis: 'CHM-FLAME' },
    'kii.naoh': { t: 'Sodium hydroxide precipitates', main: 'KII-3a', spare: 'KII-3b', mis: 'CHM-HYDROXPPT' },
    'kii.camg': { t: 'Telling Al, Ca and Mg apart', main: 'KII-4a', spare: 'KII-4b', mis: 'CHM-HYDROXPPT' },
    'kii.carbonate': { t: 'Carbonates: acid, then limewater', main: 'KII-5a', spare: 'KII-5b', mis: 'CHM-ACIDPROD' },
    'kii.halide': { t: 'Halides: nitric acid + silver nitrate', main: 'KII-6a', spare: 'KII-6b', mis: 'CHM-ANIONTEST' },
    'kii.sulfate': { t: 'Sulfates: hydrochloric acid + barium chloride', main: 'KII-7a', spare: 'KII-7b', mis: 'CHM-ANIONTEST' },
    'kii.acidfirst': { t: 'Why acid first, and which acid', main: 'KII-8a', spare: 'KII-8b', mis: 'CHM-ANIONTEST' },
    'kii.instrument': { t: 'Flame emission spectroscopy', main: 'KII-9a', spare: 'KII-9b', mis: 'CHM-INSTRUMENT' },
  },
  Q: {
    'KII-1a': { k: 'pick', q: 'A compound gives a lilac flame. Which ion does it contain?', o: [['potassium, K⁺', true], ['lithium, Li⁺', 'CHM-FLAME', 'Lithium is crimson'], ['sodium, Na⁺', 'CHM-FLAME', 'Sodium is yellow']] },
    'KII-1b': { k: 'pick', q: 'What flame colour does copper(II) give?', o: [['green', true], ['orange-red', 'CHM-FLAME', 'That is calcium'], ['crimson', 'CHM-FLAME', 'That is lithium']] },

    'KII-2a': { k: 'pick', q: 'Why can a flame test fail for a mixture of ions?', o: [['one colour can mask another', true], ['the flame goes out', 'CHM-FLAME', 'The colours overlap'], ['mixtures never give colours', 'CHM-FLAME', 'Strong colours hide weaker ones']] },
    'KII-2b': { k: 'pick', q: 'How is the wire loop cleaned between tests?', o: [['dip it in hydrochloric acid and heat it until no colour shows', true], ['wipe it on paper', 'CHM-FLAME', 'Acid and the flame clean it'], ['wash it in sodium hydroxide', 'CHM-FLAME', 'Use hydrochloric acid']] },

    'KII-3a': { k: 'pick', q: 'Sodium hydroxide is added to a solution and a blue precipitate forms. Which ion is present?', o: [['Cu²⁺', true], ['Fe²⁺', 'CHM-HYDROXPPT', 'Fe²⁺ gives green'], ['Fe³⁺', 'CHM-HYDROXPPT', 'Fe³⁺ gives brown']] },
    'KII-3b': { k: 'pick', q: 'What colour precipitate does iron(III) give with sodium hydroxide?', o: [['brown', true], ['green', 'CHM-HYDROXPPT', 'That is iron(II)'], ['white', 'CHM-HYDROXPPT', 'White is Al, Ca or Mg']] },

    'KII-4a': { k: 'pick', q: 'A white precipitate with sodium hydroxide dissolves in excess. The ion is', o: [['Al³⁺', true], ['Mg²⁺', 'CHM-HYDROXPPT', 'Mg(OH)₂ does not dissolve in excess'], ['Ca²⁺', 'CHM-HYDROXPPT', 'Only aluminium dissolves in excess']] },
    'KII-4b': { k: 'text', q: 'Two solutions give a white precipitate with sodium hydroxide that does not dissolve in excess. How could you tell calcium from magnesium?', marks: 2,
      pts: [{ m: 'do a flame test', any: ['flame'] }, { m: 'calcium gives orange-red; magnesium gives no colour', any: ['orange|red|brick', 'no colour'], mis: 'CHM-FLAME' }],
      good: ['Do a flame test: calcium gives an orange-red flame and magnesium gives no colour.'],
      bad: [['Add more sodium hydroxide.', 0], ['Do a flame test.', 1]] },

    'KII-5a': { k: 'pick', q: 'How do you test for carbonate ions?', o: [['add dilute acid; the gas turns limewater milky', true], ['add silver nitrate', 'CHM-ANIONTEST', 'That is for halides'], ['add barium chloride', 'CHM-ANIONTEST', 'That is for sulfates']] },
    'KII-5b': { k: 'pick', q: 'Acid is added to a solid and it fizzes. To confirm a carbonate, you', o: [['bubble the gas through limewater', true], ['hold a glowing splint in the gas', 'CHM-GASTEST', 'Carbon dioxide is tested with limewater'], ['smell the gas', 'CHM-GASTEST', 'Use limewater']] },

    'KII-6a': { k: 'pick', q: 'Nitric acid then silver nitrate are added to a solution. A cream precipitate forms. The ion is', o: [['bromide, Br⁻', true], ['chloride, Cl⁻', 'CHM-ANIONTEST', 'Chloride gives white'], ['iodide, I⁻', 'CHM-ANIONTEST', 'Iodide gives yellow']] },
    'KII-6b': { k: 'pick', q: 'What colour precipitate does iodide give with acidified silver nitrate?', o: [['yellow', true], ['white', 'CHM-ANIONTEST', 'That is chloride'], ['cream', 'CHM-ANIONTEST', 'That is bromide']] },

    'KII-7a': { k: 'text', q: 'Describe the test for sulfate ions and the positive result.', marks: 2,
      pts: [{ m: 'add dilute hydrochloric acid, then barium chloride solution', any: ['barium chloride|nitrate', 'barium'], mis: 'CHM-ANIONTEST' },
        { m: 'a white precipitate forms', any: ['white precipitate', 'white'], mis: 'CHM-ANIONTEST' }],
      good: ['Add dilute hydrochloric acid then barium chloride solution: a white precipitate forms.'],
      bad: [['Add silver nitrate: a white precipitate.', 1], ['Add limewater.', 0]] },
    'KII-7b': { k: 'pick', q: 'What is the white precipitate in the sulfate test?', o: [['barium sulfate', true], ['silver sulfate', 'CHM-ANIONTEST', 'Barium chloride is used'], ['calcium carbonate', 'CHM-ANIONTEST', 'That is the limewater precipitate']] },

    'KII-8a': { k: 'pick', q: 'Why is dilute acid added before silver nitrate or barium chloride?', o: [['to remove carbonate ions, which would also form a precipitate', true], ['to speed up the reaction', 'CHM-ANIONTEST', 'It prevents a false positive'], ['to change the colour', 'CHM-ANIONTEST', 'It removes carbonates']] },
    'KII-8b': { k: 'pick', q: 'Why is hydrochloric acid NOT used before silver nitrate in the halide test?', o: [['it would add chloride ions', true], ['it is too strong', 'CHM-ANIONTEST', 'It would add Cl⁻'], ['it reacts with barium', 'CHM-ANIONTEST', 'It would add chloride ions']] },

    'KII-9a': { k: 'pick', q: 'Give an advantage of instrumental methods over chemical tests.', o: [['they are accurate, sensitive and rapid', true], ['they need no electricity', 'CHM-INSTRUMENT', 'They are machines'], ['they always need large samples', 'CHM-INSTRUMENT', 'They work with tiny samples']] },
    'KII-9b': { k: 'pick', q: 'Why is flame emission spectroscopy better than a flame test for a mixture?', o: [['each ion gives its own line spectrum, so colours do not mask each other', true], ['it uses a hotter flame', 'CHM-INSTRUMENT', 'It separates the light into lines'], ['it only works on pure samples', 'CHM-INSTRUMENT', 'It works on mixtures']] },
  },
  MIS: {
    'CHM-FLAME': { t: 'Mixes up flame test colours', check: 'KII-1a',
      clash: 'Street lamps that glow yellow use sodium. So which metal is lilac?',
      teach: ['Li crimson, Na yellow, K lilac', 'Ca orange-red, Cu green', 'Clean the loop with acid; colours can mask'],
      g: ['Flame colour of lithium?', 'crimson', 'Deep red.', 'crimson|red'] },
    'CHM-HYDROXPPT': { t: 'Mixes up the hydroxide precipitate colours', check: 'KII-3a',
      clash: 'Copper sulfate solution is blue. What colour might copper hydroxide be?',
      teach: ['Cu²⁺ blue; Fe²⁺ green; Fe³⁺ brown', 'Al³⁺, Ca²⁺, Mg²⁺ white', 'Only Al(OH)₃ dissolves in excess'],
      g: ['Iron(II) with sodium hydroxide: colour?', 'green', 'Fe²⁺ green.', 'green'] },
    'CHM-ANIONTEST': { t: 'Gets the tests for negative ions wrong', check: 'KII-6a',
      clash: 'The three silver halides go white, cream, yellow as you go down group 7. Which is in the middle?',
      teach: ['Halides: nitric acid, silver nitrate: Cl⁻ white, Br⁻ cream, I⁻ yellow', 'Sulfate: hydrochloric acid, barium chloride: white', 'Acid first removes carbonates'],
      g: ['Chloride with acidified silver nitrate: colour?', 'white', 'Silver chloride.', 'white'] },
    'CHM-INSTRUMENT': { t: 'Misunderstands instrumental methods', check: 'KII-9a',
      clash: 'A machine can find a metal in a tiny sample in seconds. Is that less or more sensitive than a flame test?',
      teach: ['Instrumental methods: accurate, sensitive, rapid', 'Flame emission: line spectrum, compared with references', 'Line intensity shows concentration; works on mixtures'],
      g: ['What does flame emission spectroscopy produce?', 'a line spectrum', 'Compared with reference spectra.', 'spectrum|spectra|lines'] },
  },
};
