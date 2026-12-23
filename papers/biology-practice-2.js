// LastMind's own practice paper: GCSE Biology Paper 2 (AQA 8461 style), Higher Tier, 100 marks.
// Paper 2 covers topics 5 to 7: homeostasis and response, inheritance, variation and evolution, ecology.
// One source for both sides: run `node papers/biology-practice-2.js` to write the question pages (frontend) and the mark scheme (backend only).
const { seen, stem, part, lines, labelled, calc, ticks, fig, table, qend, turn, page, L, T, build } = require('./aqa-kit')('biology-practice-2');

// check the arithmetic the scheme relies on
const near = (a, b, why) => { if (Math.abs(a - b) > 1e-9 * Math.max(1, Math.abs(b))) throw new Error(why + ': ' + a + ' not ' + b); };
near((12 + 14 + 11 + 13) / 4, 12.5, 'mean ruler drop');
near(Math.round((4.1 - 2.3) / 2.3 * 1000) / 10, 78.3, 'diabetes increase');
near([3, 5, 2, 0, 4, 6, 3, 1, 4, 2].reduce((a, b) => a + b) / 10, 3, 'mean per quadrat');
near(3 / 0.25 * 60 * 40, 28800, 'daisy population');
near(Math.round(1 / 120 * 10000) / 10000, 0.0083, 'rate of decay');
near(450 / 5000 * 100, 9, 'biomass efficiency');

const B = 'style="font-weight:700"';
const AH = '<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#111"/></marker></defs>';
const arrow = (d) => L(d, 1.6, 'marker-end="url(#ah)"');

// Figure 1: a reflex arc, receptor to effector, three neurones A, B and C
const fig1 = `<svg width="560" height="260" viewBox="0 0 560 260">${AH}
<rect x="190" y="40" width="190" height="150" rx="60" fill="#f1f1ee" stroke="#111" stroke-width="1.6"/>${T(285, 30, 'Spinal cord', 'middle')}
<rect x="20" y="170" width="110" height="44" rx="6" fill="#fff" stroke="#111" stroke-width="1.4"/>${T(75, 197, 'Receptor (skin)', 'middle', 'style="font-size:13px"')}
<rect x="430" y="170" width="110" height="44" rx="6" fill="#fff" stroke="#111" stroke-width="1.4"/>${T(485, 197, 'Effector (muscle)', 'middle', 'style="font-size:13px"')}
${arrow('M130 180C170 170 200 140 236 110')}${T(176, 140, 'A', 'end', B)}
${arrow('M246 104H322')}${T(284, 96, 'B', 'middle', B)}
${arrow('M332 112C370 140 400 170 428 182')}${T(398, 142, 'C', 'start', B)}
<circle cx="241" cy="107" r="5" fill="#111"/><circle cx="327" cy="107" r="5" fill="#111"/>${T(285, 240, 'Arrows show the direction of the impulse', 'middle', 'style="font-size:13px"')}</svg>`;

// Figure 2: blood glucose after a meal, a person without diabetes and a person with type 1 diabetes
function fig2() {
  const X = (t) => 70 + t * 2.6, Y = (g) => 330 - (g - 4) * 30;
  let o = '';
  for (let t = 0; t <= 180; t += 30) { o += `<path d="M${X(t)} ${Y(4)}V${Y(14)}" stroke="#d5d5d5"/>` + T(X(t), 352, t, 'middle'); }
  for (let g = 4; g <= 14; g += 2) { o += `<path d="M${X(0)} ${Y(g)}H${X(180)}" stroke="#d5d5d5"/>` + T(60, Y(g) + 5, g, 'end'); }
  o += L(`M${X(0)} ${Y(14)}V${Y(4)}H${X(180)}`, 1.8);
  const curve = (pts) => 'M' + pts.map(([t, g]) => `${X(t)} ${Y(g)}`).join('L');
  o += L(curve([[0, 5], [15, 6.2], [30, 7.6], [45, 8], [60, 7.4], [90, 5.9], [120, 5.1], [150, 5], [180, 5]]), 2.4);
  o += L(curve([[0, 7], [15, 8.2], [30, 10], [45, 11.6], [60, 12.6], [75, 13], [90, 12.9], [120, 12.3], [150, 11.6], [180, 11]]), 2.4, 'stroke-dasharray="7 5"');
  o += T(X(108), Y(13.4), 'Person with type 1 diabetes', 'start', 'style="font-size:13px"') + T(X(120), Y(6.2), 'Person without diabetes', 'start', 'style="font-size:13px"');
  o += T(X(90), 380, 'Time after the meal in minutes', 'middle') + `<text transform="translate(20 ${Y(9)}) rotate(-90)" text-anchor="middle">Blood glucose in mmol/dm³</text>`;
  return `<svg width="560" height="392" viewBox="0 0 560 392">${o}</svg>`;
}

// Figure 3: three shoots lit from one side
function shoot(x, label, tip) {
  let o = `<path d="M${x - 30} 250H${x + 30}L${x + 22} 290H${x - 22}Z" fill="#f1f1ee" stroke="#111" stroke-width="1.4"/>` + L(`M${x} 250V120`, 4, 'stroke-linecap="round"');
  if (tip === 'foil') o += `<path d="M${x - 8} 132V112Q${x} 100 ${x + 8} 112V132Z" fill="#9b9b9b" stroke="#111"/>` + T(x + 14, 112, 'foil cap', 'start', 'style="font-size:12px"');
  else if (tip === 'cut') o += L(`M${x - 8} 120H${x + 8}`, 1.4) + T(x + 14, 124, 'tip removed', 'start', 'style="font-size:12px"');
  else o += `<path d="M${x - 5} 122Q${x} 106 ${x + 5} 122Z" fill="#111"/>` + T(x + 14, 116, 'tip', 'start', 'style="font-size:12px"');
  return o + T(x, 315, label, 'middle', B);
}
const fig3 = `<svg width="460" height="271" viewBox="0 0 560 330">${AH}${shoot(90, 'A')}${shoot(230, 'B', 'foil')}${shoot(370, 'C', 'cut')}
${arrow('M545 180H470')}${arrow('M545 150H470')}${arrow('M545 210H470')}${T(530, 130, 'Light', 'middle')}</svg>`;

// Figure 4: a family tree for cystic fibrosis
const person = (x, y, male, ill, n) => (male ? `<rect x="${x - 18}" y="${y - 18}" width="36" height="36" fill="${ill ? '#111' : '#fff'}" stroke="#111" stroke-width="1.6"/>` : `<circle cx="${x}" cy="${y}" r="18" fill="${ill ? '#111' : '#fff'}" stroke="#111" stroke-width="1.6"/>`) + T(x, y + 40, n, 'middle');
const fig4 = `<svg width="560" height="250" viewBox="0 0 560 250">
${person(120, 50, true, false, '1')}${person(260, 50, false, false, '2')}${L('M138 50H242', 1.6)}${L('M190 50V110H110V150', 1.6)}${L('M190 110H270V150', 1.6)}
${person(110, 168, false, true, '3')}${person(270, 168, true, false, '4')}
<rect x="330" y="40" width="22" height="22" fill="#fff" stroke="#111"/>${T(362, 57, 'Unaffected male')}<circle cx="341" cy="91" r="11" fill="#fff" stroke="#111"/>${T(362, 96, 'Unaffected female')}
<rect x="330" y="118" width="22" height="22" fill="#111"/>${T(362, 135, 'Male with cystic fibrosis')}<circle cx="341" cy="169" r="11" fill="#111"/>${T(362, 174, 'Female with cystic fibrosis')}</svg>`;

// Figure 5: part of the carbon cycle
const box = (x, y, w, s) => `<rect x="${x}" y="${y}" width="${w}" height="46" rx="6" fill="#fff" stroke="#111" stroke-width="1.4"/>${T(x + w / 2, y + 28, s, 'middle', 'style="font-size:14px"')}`;
const fig5 = `<svg width="580" height="380" viewBox="0 0 580 380">${AH}
${box(170, 10, 240, 'Carbon dioxide in the air')}${box(20, 170, 120, 'Plants')}${box(230, 170, 120, 'Animals')}${box(390, 170, 120, 'Fossil fuels')}${box(150, 310, 280, 'Dead plants, animals and waste')}
${arrow('M190 58L95 166')}${T(128, 105, 'A', 'end', B)}
${arrow('M290 168V60')}${T(300, 118, 'B', 'start', B)}
${arrow('M142 193H226')}${T(184, 186, 'eaten', 'middle', 'style="font-size:12px"')}
${arrow('M80 218L180 306')}${arrow('M290 218V306')}
${arrow('M432 333C578 333 578 40 414 36')}${T(552, 196, 'C', 'start', B)}
${arrow('M440 168L376 60')}${T(418, 108, 'D', 'start', B)}</svg>`;

// ---------- the paper
page(
  '<p class="allq">Answer <b>all</b> questions in the spaces provided.</p>',
  stem(1, '<p>This question is about the nervous system.</p><p>A person touches a hot object and moves their hand away without thinking.</p><p><b>Figure 1</b> shows the reflex arc involved.</p>' + fig(1, fig1)),
  part('1.1', 1, '<p>Which type of neurone is labelled <b>A</b> in <b>Figure 1</b>?</p>', ticks('1.1', ['Motor neurone', 'Relay neurone', 'Sensory neurone', 'Spinal neurone']), 34));
page(
  part('1.2', 2, '<p>Explain why reflex actions are important.</p>', lines('1.2', 4), 54),
  part('1.3', 3, '<p>There is a gap called a synapse between neurone <b>A</b> and neurone <b>B</b>.</p><p>Describe how the impulse passes across the synapse.</p>', lines('1.3', 6), 54));
seen('1.1', 1, 'nervous-system', 'Figure 1 is a reflex arc: receptor in the skin, neurone A to the spinal cord, neurone B inside the spinal cord, neurone C to a muscle. Which type of neurone is A? Tick one: Motor / Relay / Sensory / Spinal.', 'Sensory neurone [1].');
seen('1.2', 2, 'nervous-system', 'Explain why reflex actions are important.', 'They are automatic / do not involve the conscious part of the brain / are very fast [1]; so they protect the body from harm / damage, e.g. less time touching the hot object, allow a correct example [1].');
seen('1.3', 3, 'nervous-system', 'There is a synapse between neurone A and neurone B. Describe how the impulse passes across the synapse.', 'When the impulse reaches the end of neurone A, a chemical (neurotransmitter) is released [1]; the chemical diffuses across the gap / synapse [1]; it binds to receptors on neurone B and starts a new (electrical) impulse [1]. Do not accept the electrical impulse jumping across the gap (max 2).');

page(
  stem(1, `<p>A student investigated reaction time. A partner dropped a ruler and the student caught it. The distance the ruler fell was recorded.</p><p><b>Table 1</b> shows the results.</p>${table(1, ['Test', '1', '2', '3', '4', '5'], [['Distance the ruler fell in cm', '12', '14', '11', '29', '13']])}`),
  part('1.4', 2, '<p>One result is anomalous.</p><p>Calculate the mean distance the ruler fell. Do not include the anomalous result.</p>', calc('1.4', 100, 'Mean distance', 'cm'), 54),
  part('1.5', 1, '<p>Give <b>one</b> variable the student should have kept the same.</p>', lines('1.5', 1), 54),
  part('1.6', 1, '<p>Suggest <b>one</b> reason for the anomalous result.</p>', lines('1.6', 2), 54),
  qend(1, 10),
  turn);
seen('1.4', 2, 'nervous-system', 'Table 1: ruler drop distances 12, 14, 11, 29, 13 cm. One result is anomalous. Calculate the mean distance, not including the anomalous result.', 'Answer 12.5 (cm). (12 + 14 + 11 + 13) ÷ 4 [1]; 12.5 [1]. Including the 29 gives 15.8, which scores 0. Dividing the four correct values by 5 (10) scores 0.');
seen('1.5', 1, 'nervous-system', 'Give one variable the student should have kept the same in the ruler drop reaction time test.', 'Any one [1]: the same hand / the same person catching / the same starting position of the ruler (e.g. zero between the fingers) / the same ruler / the same gap between finger and thumb / no warning before dropping. Ignore “the distance” or “the time”.');
seen('1.6', 1, 'nervous-system', 'Ruler drop results 12, 14, 11, 29, 13 cm. Suggest one reason for the anomalous result (29 cm).', 'Any one [1]: the student was distracted / not concentrating / not ready; the ruler was dropped from a different starting position; the student blinked; misread the ruler. Must be a plausible reason for a longer distance.');

page(
  stem(2, '<p>This question is about the control of blood glucose.</p>'),
  part('2.1', 1, '<p>Name the organ that monitors and controls blood glucose concentration.</p>', lines('2.1', 1), 34),
  stem(2, '<p><b>Figure 2</b> shows the blood glucose concentration of two people after eating the same meal.</p>' + fig(2, fig2())),
  part('2.2', 2, '<p>Describe <b>two</b> differences between the results for the two people.</p>', labelled('2.2', [['a', '1', 2], ['b', '2', 2]]), 54));
page(
  part('2.3', 3, '<p>Explain how the blood glucose concentration of the person without diabetes returns to normal after the meal.</p>', lines('2.3', 6), 54),
  part('2.4', 2, '<p>Later, the blood glucose concentration of the person without diabetes falls below normal.</p><p>Explain how the body responds.</p>', lines('2.4', 4), 54));
seen('2.1', 1, 'blood-glucose', 'Name the organ that monitors and controls blood glucose concentration.', 'Pancreas [1]. Do not accept liver.');
seen('2.2', 2, 'blood-glucose', 'Figure 2: blood glucose after a meal. Person without diabetes: starts at 5 mmol/dm³, peaks at 8 at 45 minutes, back to 5 by 120 to 150 minutes. Person with type 1 diabetes: starts at 7, peaks at 13 at 75 minutes, still 11 at 180 minutes. Describe two differences.', 'Any two [1 each]: the person with diabetes starts at a higher concentration (7 compared with 5); reaches a higher peak (13 compared with 8); peaks later (75 min compared with 45 min); stays high / does not return to normal by 180 minutes, whereas the other returns to 5 by about 120 minutes. Data quoted is not needed but each difference must be comparative.');
seen('2.3', 3, 'blood-glucose', 'Explain how the blood glucose concentration of a person without diabetes returns to normal after a meal.', 'The pancreas detects the rise in blood glucose and releases insulin [1]; insulin causes glucose to move from the blood into cells [1]; in liver and muscle cells excess glucose is converted to glycogen for storage [1]. Do not accept glucagon for insulin. Do not accept insulin turning into glycogen.');

page(
  part('2.5', 2, '<p>Give <b>two</b> differences between type 1 diabetes and type 2 diabetes.</p>', labelled('2.5', [['a', '1', 2], ['b', '2', 2]]), 54),
  stem(2, `<p><b>Table 2</b> shows the number of people in the UK with diabetes in two different years.</p>${table(2, ['Year', 'Number of people with diabetes in millions'], [['2006', '2.3'], ['2021', '4.1']])}`),
  part('2.6', 2, '<p>Calculate the percentage increase in the number of people with diabetes from 2006 to 2021.</p>', calc('2.6', 100, 'Percentage increase', '%'), 54),
  qend(2, 12),
  turn);
seen('2.4', 2, 'blood-glucose', 'Later the blood glucose concentration of the person without diabetes falls below normal. Explain how the body responds. (Higher)', 'The pancreas releases glucagon [1]; glucagon causes glycogen (in the liver) to be converted back into glucose, which is released into the blood [1]. Do not accept glycogen as the hormone (0).');
seen('2.5', 2, 'blood-glucose', 'Give two differences between type 1 diabetes and type 2 diabetes.', 'Any two [1 each]: type 1: the pancreas does not produce (enough) insulin, type 2: the body cells no longer respond to insulin; type 1 is treated with insulin injections, type 2 with a carbohydrate-controlled diet and exercise (allow drugs); type 1 usually starts in childhood / young people, type 2 later in life; obesity is a risk factor for type 2, not type 1. Each must be a comparison or clearly say which type.');
seen('2.6', 2, 'blood-glucose', 'Table 2: people with diabetes in the UK, 2006: 2.3 million, 2021: 4.1 million. Calculate the percentage increase.', 'Answer 78 (%), allow 78.3 or 78.26. (4.1 − 2.3) ÷ 2.3 × 100 [1]; 78 [1]. 1.8 ÷ 4.1 × 100 = 43.9 scores 0. 178 scores 1.');

page(
  stem(3, '<p>This question is about hormones in human reproduction.</p>'),
  part('3.1', 1, '<p>Which hormone causes an egg to be released from an ovary?</p>', ticks('3.1', ['FSH', 'LH', 'Oestrogen', 'Progesterone']), 34),
  part('3.2', 2, '<p>Describe the roles of FSH and oestrogen in the menstrual cycle.</p>', lines('3.2', 4), 54),
  part('3.3', 4, '<p>Some couples who cannot have children are treated with IVF.</p><p>Describe how IVF is carried out.</p>', lines('3.3', 8), 54));
page(
  part('3.4', 1, '<p>Give <b>one</b> disadvantage of IVF.</p>', lines('3.4', 2), 54),
  part('3.5', 1, '<p>A woman wants to use a method of contraception that also protects against sexually transmitted infections.</p><p>Name a method she could use.</p>', lines('3.5', 1), 54),
  qend(3, 9),
  turn,
  stem(4, '<p>This question is about homeostasis.</p>'),
  part('4.1', 3, '<p>Thyroxine is a hormone that controls the basal metabolic rate.</p><p>Explain how negative feedback keeps the level of thyroxine in the blood normal.</p>', lines('4.1', 6), 54));
seen('3.1', 1, 'reproductive-hormones', 'Which hormone causes an egg to be released from an ovary? Tick one: FSH / LH / Oestrogen / Progesterone.', 'LH [1].');
seen('3.2', 2, 'reproductive-hormones', 'Describe the roles of FSH and oestrogen in the menstrual cycle.', 'FSH causes an egg to mature (in the ovary), allow stimulates the ovary to produce oestrogen [1]; oestrogen causes the lining of the uterus to (thicken / grow / repair), allow oestrogen inhibits FSH / stimulates LH release [1].');
seen('3.3', 4, 'reproductive-hormones', 'Describe how IVF is carried out. (Higher)', 'Any four [1 each]: the mother is given FSH and LH to stimulate the maturation of several eggs; eggs are collected from the mother; sperm is collected from the father; eggs are fertilised by sperm in the laboratory; the fertilised eggs develop into embryos; at the stage of tiny balls of cells, one or two embryos are inserted into the mother’s uterus.');
seen('3.4', 1, 'reproductive-hormones', 'Give one disadvantage of IVF.', 'Any one [1]: low success rate; emotionally / physically stressful; can lead to multiple births, which is a risk to mother and babies; expensive; ethical issues with unused embryos.');
seen('3.5', 1, 'reproductive-hormones', 'Name a method of contraception that also protects against sexually transmitted infections.', 'Condom, allow male or female condom / barrier method that is a condom [1]. Do not accept diaphragm alone.');

page(
  part('4.2', 2, '<p>Adrenaline is released in times of fear or stress.</p><p>Explain how adrenaline prepares the body for ‘fight or flight’.</p>', lines('4.2', 4), 54),
  part('4.3', 3, '<p>A person goes for a run on a hot day. Their body temperature starts to rise.</p><p>Describe how the body responds to lower its temperature.</p>', lines('4.3', 6), 54),
  part('4.4', 2, '<p>On a cold day, blood vessels supplying the skin capillaries constrict.</p><p>Explain how this helps to keep the body warm.</p>', lines('4.4', 4), 54),
  qend(4, 10),
  turn);
seen('4.1', 3, 'negative-feedback', 'Thyroxine controls the basal metabolic rate. Explain how negative feedback keeps the level of thyroxine in the blood normal. (Higher)', 'If the thyroxine level is too low, the pituitary (gland) releases TSH [1]; TSH stimulates the thyroid (gland) to release (more) thyroxine [1]; when the thyroxine level is high / back to normal, the release of TSH is inhibited, so less thyroxine is released [1].');
seen('4.2', 2, 'negative-feedback', 'Explain how adrenaline prepares the body for fight or flight.', 'Adrenaline increases heart rate [1]; which increases the delivery of oxygen and glucose to the brain and muscles [1]. Allow “boosts oxygen and glucose to muscles” for the second mark.');
seen('4.3', 3, 'temperature-control', 'A person runs on a hot day and their body temperature starts to rise. Describe how the body responds to lower its temperature.', 'The thermoregulatory centre in the brain detects the rise, allow receptors detect [1]; sweat glands release (more) sweat, which evaporates and transfers energy from the skin [1]; blood vessels supplying the skin capillaries dilate / vasodilation, so more blood flows near the surface and more energy is transferred to the surroundings [1]. Do not accept blood vessels moving towards the surface.');
seen('4.4', 2, 'temperature-control', 'On a cold day, blood vessels supplying the skin capillaries constrict. Explain how this helps to keep the body warm.', 'Less blood flows through the skin capillaries / near the skin surface [1]; so less energy is transferred (by heat) to the surroundings [1]. Do not accept the blood vessels moving (0 for the first mark).');

page(
  stem(5, '<p>A student investigated how shoots respond to light.</p><p><b>Figure 3</b> shows three shoots at the start of the investigation. The shoots were lit from one side for two days.</p>' + fig(3, fig3)),
  part('5.1', 1, '<p>Which shoot or shoots will bend towards the light?</p>', ticks('5.1', ['A only', 'B only', 'A and B only', 'A, B and C']), 34),
  part('5.2', 3, '<p>Explain how a shoot bends towards the light.</p><p>Use ideas about auxin in your answer.</p>', lines('5.2', 6), 54));
page(
  part('5.3', 2, '<p>Plant hormones are used in agriculture and horticulture.</p><p>Give <b>two</b> uses of plant hormones. Name the hormone for each use.</p>', labelled('5.3', [['a', '1', 2], ['b', '2', 2]]), 54),
  part('5.4', 1, '<p>Name the plant hormone used to control the ripening of fruit.</p>', lines('5.4', 1), 54),
  qend(5, 7),
  turn);
seen('5.1', 1, 'plant-hormones', 'Figure 3: three shoots lit from one side. A has its tip, B has a foil cap over its tip, C has its tip removed. Which will bend towards the light? Tick one: A only / B only / A and B only / A, B and C.', 'A only [1].');
seen('5.2', 3, 'plant-hormones', 'Explain how a shoot bends towards the light. Use ideas about auxin.', 'Auxin is made in the tip (and moves down the shoot) [1]; auxin collects on the shaded side, allow unequal distribution of auxin [1]; cells on the shaded side elongate / grow more, so the shoot bends towards the light [1]. Do not accept cells dividing more on the shaded side for the third mark. Do not accept auxin moving towards the light.');
seen('5.3', 2, 'plant-hormones', 'Give two uses of plant hormones in agriculture and horticulture. Name the hormone for each use.', 'Any two [1 each], use and hormone both needed: auxin as weed killer / rooting powder / promoting growth in tissue culture; ethene to control ripening of fruit during storage and transport; gibberellins to end seed dormancy / promote flowering / increase fruit size. Allow the hormone named in the answer to 5.4 here too.');
seen('5.4', 1, 'plant-hormones', 'Name the plant hormone used to control the ripening of fruit.', 'Ethene [1]. Do not accept ethane.');

page(
  stem(6, '<p>This question is about inheritance.</p>'),
  part('6.1', 1, '<p>What is produced when a cell divides by meiosis?</p>', ticks('6.1', ['Two genetically identical cells', 'Two genetically different cells', 'Four genetically identical cells', 'Four genetically different cells']), 34),
  part('6.2', 2, '<p>Describe the structure of DNA.</p>', lines('6.2', 4), 54));
page(
  stem(6, '<p>Cystic fibrosis is an inherited disorder.</p><p><b>Figure 4</b> shows how cystic fibrosis was inherited in one family.</p>' + fig(4, fig4)),
  part('6.3', 2, '<p>Explain how <b>Figure 4</b> shows that cystic fibrosis is caused by a recessive allele.</p>', lines('6.3', 4), 54));
seen('6.1', 1, 'reproduction-meiosis', 'What is produced when a cell divides by meiosis? Tick one: two genetically identical cells / two genetically different cells / four genetically identical cells / four genetically different cells.', 'Four genetically different cells [1].');
seen('6.2', 2, 'dna-protein-synthesis', 'Describe the structure of DNA.', 'Any two [1 each]: a polymer; made of two strands; forming a double helix; made of (repeating) nucleotides, each a sugar, phosphate and one of four bases; complementary bases pair, A with T and C with G.');
seen('6.3', 2, 'inherited-disorders', 'Figure 4 family tree: person 1 (unaffected male) and person 2 (unaffected female) have two children: person 3 (female with cystic fibrosis) and person 4 (unaffected male). Explain how the family tree shows that cystic fibrosis is caused by a recessive allele.', 'Persons 1 and 2 do not have cystic fibrosis but their child, person 3, does [1]; so persons 1 and 2 must each carry the allele without showing it / are heterozygous / carriers, so the allele must be recessive [1]. A general definition of recessive with no reference to the family scores max 1.');

page(
  part('6.4', 3, '<p>Persons <b>1</b> and <b>2</b> plan to have another child.</p><p>Use a Punnett square to find the probability that the child will have cystic fibrosis.</p><p>Use <b>F</b> for the dominant allele and <b>f</b> for the recessive allele.</p>', calc('6.4', 200, 'Probability', ''), 54),
  part('6.5', 2, '<p>Embryos can be screened for cystic fibrosis.</p><p>Give <b>one</b> argument for and <b>one</b> argument against embryo screening.</p>', labelled('6.5', [['a', 'For', 2], ['b', 'Against', 2]]), 54));
page(
  part('6.6', 1, '<p>Give the sex chromosomes of a human male.</p>', lines('6.6', 1), 54),
  part('6.7', 2, '<p>Cystic fibrosis is caused by a mutation in a gene.</p><p>Explain how a mutation can lead to a protein that does not work.</p>', lines('6.7', 4), 54),
  qend(6, 13),
  turn);
seen('6.4', 3, 'genetic-inheritance', 'Persons 1 and 2 (both unaffected parents of a child with cystic fibrosis) plan another child. Use a Punnett square to find the probability that the child will have cystic fibrosis. Use F for the dominant allele and f for the recessive allele.', 'Answer 0.25 / 25% / 1 in 4 / ¼. Both parents Ff [1]; correct Punnett square giving FF, Ff, Ff, ff [1]; probability 0.25 / ¼ / 25% / 1 in 4 [1]. Do not accept 1:3 or 1:4 as a probability (max 2). The answer mark can follow through from an incorrect cross only if the parents’ genotypes are stated.');
seen('6.5', 2, 'inherited-disorders', 'Embryos can be screened for cystic fibrosis. Give one argument for and one argument against embryo screening.', 'For, any one [1]: reduces the number of people born with the disorder / suffering; reduces costs of treatment; parents can make an informed choice. Against, any one [1]: embryos are destroyed / it is unethical to destroy embryos; could lead to designer babies / choosing other characteristics; implies people with disorders are less valued; expensive; the test may be wrong.');
seen('6.6', 1, 'genetic-inheritance', 'Give the sex chromosomes of a human male.', 'XY [1].');
seen('6.7', 2, 'dna-protein-synthesis', 'Cystic fibrosis is caused by a mutation in a gene. Explain how a mutation can lead to a protein that does not work. (Higher)', 'A mutation changes the base sequence / order of bases, so the sequence of amino acids changes [1]; so the protein folds differently / has a different shape, e.g. an enzyme’s active site changes shape, so it cannot work [1].');

page(
  stem(7, '<p>This question is about evolution.</p>'),
  part('7.1', 2, '<p>Darwin’s theory of evolution by natural selection was only gradually accepted.</p><p>Give <b>two</b> reasons why.</p>', labelled('7.1', [['a', '1', 2], ['b', '2', 2]]), 54),
  part('7.2', 6, '<p>Some bacteria are now resistant to antibiotics.</p><p>Explain how a population of bacteria becomes resistant to an antibiotic, and how the development of resistant strains can be reduced.</p>', lines('7.2', 16), 70));
seen('7.1', 2, 'evolution-evidence', 'Darwin’s theory of evolution by natural selection was only gradually accepted. Give two reasons why.', 'Any two [1 each]: it challenged the idea that God made all animals and plants (religious beliefs); there was not enough evidence at the time; the mechanism of inheritance and variation (genes) was not known until 50 years later.');
seen('7.2', 6, 'resistant-bacteria', 'Explain how a population of bacteria becomes resistant to an antibiotic, and how the development of resistant strains can be reduced.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a clear, logically ordered explanation of natural selection of resistant bacteria, with at least two ways resistance can be reduced. Level 2 (3-4): a partial explanation of how resistance develops, with at least one way of reducing it, or a full explanation with no ways. Level 1 (1-2): simple statements, e.g. bacteria mutate, or do not overuse antibiotics. Level 0: no relevant content. Indicative content, how: a mutation in a bacterium; makes it resistant to the antibiotic; when the antibiotic is used, non-resistant bacteria are killed; resistant bacteria survive and reproduce (quickly, by binary fission); the allele for resistance is passed on; the population of resistant bacteria increases; resistant strains spread because people are not immune and there is no effective treatment. Reducing: doctors should not prescribe antibiotics for non-serious or viral infections; patients should complete the full course; restrict agricultural use of antibiotics; good hygiene / isolate infected patients; develop new antibiotics. Do not credit “the bacteria become immune” or “the bacteria get used to the antibiotic”.');

page(
  part('7.3', 2, '<p>In 1990 Carl Woese proposed a new classification system.</p><p>Name the <b>three</b> domains in this system.</p>', lines('7.3', 2), 54),
  part('7.4', 1, '<p>Give <b>one</b> reason why there are few fossils of the earliest forms of life.</p>', lines('7.4', 2), 54),
  qend(7, 11));
page(
  stem(8, '<p>A student estimated the number of daisy plants in a field.</p><p>The field measured 60 m by 40 m.</p><p>The student placed 10 quadrats in the field. Each quadrat had an area of 0.25 m<sup>2</sup>.</p><p><b>Table 3</b> shows the results.</p>' + table(3, ['Quadrat', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], [['Number of daisies', '3', '5', '2', '0', '4', '6', '3', '1', '4', '2']])),
  part('8.1', 1, '<p>Calculate the mean number of daisies per quadrat.</p>', calc('8.1', 60, 'Mean', 'daisies per quadrat'), 54),
  part('8.2', 3, '<p>Estimate the number of daisies in the whole field.</p>', calc('8.2', 140, 'Number of daisies', ''), 54));
seen('7.3', 2, 'classification', 'In 1990 Carl Woese proposed a new classification system. Name the three domains.', 'Archaea; Bacteria; Eukaryota [2]. Two correct [1]. Allow true bacteria for bacteria and eukaryotes for Eukaryota. Ignore spelling if recognisable.');
seen('7.4', 1, 'evolution-evidence', 'Give one reason why there are few fossils of the earliest forms of life.', 'Any one [1]: early forms of life were soft-bodied, so they did not fossilise; fossils have been destroyed by geological activity (e.g. movement of rocks); the conditions for fossil formation were rarely present.');
seen('8.1', 1, 'ecological-sampling', 'Table 3: daisies in 10 quadrats: 3, 5, 2, 0, 4, 6, 3, 1, 4, 2. Calculate the mean number of daisies per quadrat.', 'Answer 3 / 3.0 [1].');
seen('8.2', 3, 'ecological-sampling', 'The field is 60 m by 40 m. Each quadrat is 0.25 m². Mean 3 daisies per quadrat (from 8.1). Estimate the number of daisies in the whole field.', 'Answer 28 800. Area of field = 2400 (m²) [1]; daisies per m² = 3 ÷ 0.25 = 12, allow number of quadrats in field = 9600 [1]; 12 × 2400 = 28 800 [1]. Allow follow through from an incorrect mean in 8.1. 7200 (3 × 2400) scores 1.');

page(
  part('8.3', 1, '<p>Explain why the quadrats should be placed randomly.</p>', lines('8.3', 2), 54),
  part('8.4', 3, '<p>The student wanted to find out how the number of daisies changes with distance from a large tree.</p><p>Describe a method the student could use.</p>', lines('8.4', 6), 54),
  part('8.5', 1, '<p>Suggest <b>one</b> abiotic factor that could change with distance from the tree.</p>', lines('8.5', 1), 54),
  qend(8, 9),
  turn);
seen('8.3', 1, 'ecological-sampling', 'Explain why the quadrats should be placed randomly.', 'To avoid bias / so the sample is representative of the whole field [1].');
seen('8.4', 3, 'ecological-sampling', 'Describe a method to find out how the number of daisies changes with distance from a large tree.', 'Place a tape measure / line from the tree (across the field), a transect [1]; place a quadrat at regular intervals along the line, e.g. every 2 m [1]; count the daisies in each quadrat, allow estimate percentage cover, and repeat with more transects [1].');
seen('8.5', 1, 'communities', 'Suggest one abiotic factor that could change with distance from a large tree.', 'Any one [1]: light intensity; soil moisture / water; soil pH; mineral ions; temperature. Do not accept biotic factors.');

page(
  stem(9, '<p>This question is about the carbon cycle and decay.</p><p><b>Figure 5</b> shows part of the carbon cycle.</p>' + fig(5, fig5)),
  part('9.1', 2, '<p>Name the processes labelled <b>A</b> and <b>D</b>.</p>', labelled('9.1', [['a', 'A', 1], ['d', 'D', 1]]), 54),
  part('9.2', 2, '<p>Process <b>C</b> is carried out by microorganisms.</p><p>Explain why this process is important.</p>', lines('9.2', 4), 54));
seen('9.1', 2, 'cycles-decay', 'Figure 5: carbon cycle. A is the arrow from carbon dioxide in the air to plants; D is the arrow from fossil fuels to carbon dioxide in the air. Name processes A and D.', 'A: photosynthesis [1]. D: combustion / burning [1].');
seen('9.2', 2, 'cycles-decay', 'In the carbon cycle, process C (dead plants, animals and waste to carbon dioxide in the air) is carried out by microorganisms. Explain why this process is important.', 'Decay / respiration by microorganisms returns carbon (dioxide) to the air, so it can be used again for photosynthesis [1]; and mineral ions are returned to the soil (for plants) [1].');

page(
  stem(9, `<p>A student investigated the effect of temperature on the rate of decay of fresh milk.</p><p>The student added lipase to milk with an indicator and timed how long it took for the pH to fall to a set value.</p><p><b>Table 4</b> shows the results.</p>${table(4, ['Temperature in °C', '10', '20', '30', '40', '50'], [['Time in seconds', '480', '240', '120', '90', '300']])}`),
  part('9.3', 2, '<p>Calculate the rate of the reaction at 30 °C.</p><p>Use rate = <span class="fr"><span>1</span><span>time</span></span> &nbsp;and give your answer to 2 significant figures.</p>', calc('9.3', 60, 'Rate', 's<sup>−1</sup>'), 54),
  part('9.4', 2, '<p>Explain why the time at 50 °C is longer than the time at 40 °C.</p>', lines('9.4', 3), 54),
  part('9.5', 1, '<p>Explain why the pH falls as the milk decays.</p>', lines('9.5', 2), 54),
  qend(9, 9),
  turn);
seen('9.3', 2, 'cycles-decay', 'Table 4: time for milk with lipase to reach a set pH: 10 °C 480 s, 20 °C 240 s, 30 °C 120 s, 40 °C 90 s, 50 °C 300 s. Calculate the rate at 30 °C using rate = 1 ÷ time, to 2 significant figures.', 'Answer 0.0083 (s⁻¹). 1 ÷ 120 [1]; 0.0083 [1]. 0.00833 scores 1 (not 2 s.f.). Allow 8.3 × 10⁻³.');
seen('9.4', 2, 'cycles-decay', 'Lipase and milk: time to reach a set pH was 90 s at 40 °C and 300 s at 50 °C. Explain why the time at 50 °C is longer.', 'At 50 °C the enzyme / lipase is denatured, allow begins to denature [1]; the active site changes shape so the substrate / fat no longer fits, so fewer fat molecules are broken down per second [1]. Do not accept the enzyme being killed.');
seen('9.5', 1, 'cycles-decay', 'Explain why the pH falls as milk decays when lipase is added.', 'Lipase breaks down fat / lipids into fatty acids (and glycerol) [1].');

page(
  stem(10, '<p>This question is about biodiversity and food chains.</p>'),
  part('10.1', 6, '<p>Explain how human activities reduce biodiversity, and describe ways that biodiversity can be maintained.</p>', lines('10.1', 18), 70));
page(
  stem(10, `<p><b>Table 5</b> shows the biomass at two trophic levels in a food chain.</p>${table(5, ['Trophic level', 'Biomass in g/m²'], [['Producers', '5000'], ['Primary consumers', '450']])}`),
  part('10.2', 2, '<p>Calculate the efficiency of biomass transfer from the producers to the primary consumers.</p>', calc('10.2', 80, 'Efficiency', '%'), 54),
  part('10.3', 2, '<p>Give <b>two</b> reasons why biomass is lost between trophic levels.</p>', labelled('10.3', [['a', '1', 2], ['b', '2', 2]]), 54),
  qend(10, 10),
  '<div class="over">END OF QUESTIONS</div>');
seen('10.1', 6, 'human-impact', 'Explain how human activities reduce biodiversity, and describe ways that biodiversity can be maintained.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a detailed explanation of several human activities linked to loss of biodiversity, and several ways of maintaining it, logically organised. Level 2 (3-4): some activities and some ways, with some explanation, or one side covered well. Level 1 (1-2): simple statements of activities or ways, little explanation. Level 0: no relevant content. Indicative content, reducing: deforestation for cattle / rice / biofuels destroys habitats; peat bog destruction; building, quarrying, farming and dumping waste reduce land for other organisms; pollution of water (sewage, fertiliser, toxic chemicals), air (acid rain) and land (pesticides, herbicides) kills organisms; global warming changes distribution and causes extinctions; monoculture. Maintaining: breeding programmes for endangered species; protection and regeneration of rare habitats; reintroduction of field margins and hedgerows; reduction of deforestation and carbon dioxide emissions by some governments; recycling resources rather than dumping waste in landfill; nature reserves / protected areas.');
seen('10.2', 2, 'trophic-levels', 'Table 5: biomass of producers 5000 g/m², primary consumers 450 g/m². Calculate the efficiency of biomass transfer from producers to primary consumers.', 'Answer 9 (%). 450 ÷ 5000 × 100 [1]; 9 [1]. 0.09 scores 1.');
seen('10.3', 2, 'trophic-levels', 'Give two reasons why biomass is lost between trophic levels.', 'Any two [1 each]: not all the ingested material is absorbed, some is egested as faeces; some is lost as waste, e.g. carbon dioxide and water in respiration, urea in urine; large amounts of glucose are used in respiration; not all parts of the organism are eaten (e.g. roots, bones).');

build({
  title: 'Practice Paper 2', subject: 'biology', file: 'practice-2', heading: 'Biology', ref: 'LM-B2H', tier: 'Higher Tier &nbsp; Paper 2', time: '1 hour 45 minutes', total: 100,
  markerTitle: 'Practice Paper 2: Biology, Paper 2, Higher Tier (AQA GCSE 8461)',
  longAnswers: '<b>07.2</b> and <b>10.1</b>', covers: 'Homeostasis and response, Inheritance, variation and evolution, and Ecology',
  backName: 'biologyPractice2', backConst: 'BIOLOGY_PRACTICE_2',
});
