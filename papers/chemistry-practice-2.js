// LastMind's own practice paper: GCSE Chemistry Paper 2 (AQA 8462 style), Higher Tier, 100 marks.
// Paper 2 covers topics 6 to 10: rates and equilibrium, organic chemistry, chemical analysis, the atmosphere, using resources.
// One source for both sides: run `node papers/chemistry-practice-2.js` to write the question pages (frontend) and the mark scheme (backend only).
const { seen, stem, part, lines, labelled, calc, ticks, fig, table, qend, turn, page, L, T, build } = require('./aqa-kit')('chemistry-practice-2');

// check the arithmetic the scheme relies on
const near = (a, b, why) => { if (Math.abs(a - b) > 1e-9 * Math.max(1, Math.abs(b))) throw new Error(why + ': ' + a + ' not ' + b); };
near(42 / 30, 1.4, 'mean rate');
near(4.2 / 6.0, 0.7, 'Rf of A');
near(Math.round((413 - 317) / 317 * 1000) / 10, 30.3, 'CO2 increase');
near((52.65 - 52.40) / 50 * 1000, 5, 'dissolved solids');
near(2 * (14 + 4) + 32 + 4 * 16, 132, 'Mr ammonium sulfate');
near(10 * 2 + 2, 22, 'C10H22'); near(8 * 2 + 2 + 4, 22, 'cracking H balance');

const B = 'style="font-weight:700"', S = 'style="font-size:13px"';
const AH = '<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#111"/></marker></defs>';
const arrow = (d) => L(d, 1.5, 'marker-end="url(#ah)"');

// Figure 1: marble chips and acid in a conical flask, the gas collected in a gas syringe
const fig1 = `<svg width="560" height="250" viewBox="0 0 560 250">
<path d="M110 40V100L50 210H210L150 100V40" fill="none" stroke="#111" stroke-width="1.8"/>
<path d="M64 186H196L210 210H50Z" fill="#e8eef2" stroke="none"/><path d="M68 178H192" stroke="#111" stroke-dasharray="3 3"/>
${[80, 98, 116, 134, 152, 170].map((x, i) => `<ellipse cx="${x}" cy="${198 - (i % 2) * 4}" rx="8" ry="5" fill="#bbb" stroke="#111"/>`).join('')}
<rect x="104" y="28" width="52" height="18" fill="#777" stroke="#111"/>
${L('M130 28V14H300V96', 1.8)}${L('M136 28V20H294V96', 1.8)}
<rect x="290" y="96" width="220" height="40" fill="none" stroke="#111" stroke-width="1.8"/>${L('M330 96V136', 2)}${L('M330 116H530', 2)}
${[350, 370, 390, 410, 430, 450, 470, 490].map((x) => L(`M${x} 96V104`, 1)).join('')}
${T(30, 240, 'Marble chips and hydrochloric acid', 'start', S)}${arrow('M150 232L140 200')}${T(400, 170, 'Gas syringe', 'middle', S)}${T(230, 50, 'Delivery tube', 'middle', S)}${T(40, 26, 'Bung', 'start', S)}${arrow('M64 22L102 34')}</svg>`;

// Figure 2: a grid for the gas volume graph. x 0 to 80 s, y 0 to 70 cm³
function grid2() {
  let o = '';
  for (let i = 0; i <= 40; i++) { const x = 74 + i * 12; o += `<path d="M${x} 20V370" stroke="${i % 5 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 5 ? 0.7 : 1}"/>`; }
  for (let i = 0; i <= 35; i++) { const y = 20 + i * 10; o += `<path d="M74 ${y}H554" stroke="${i % 5 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 5 ? 0.7 : 1}"/>`; }
  o += L('M74 20V370', 1.8) + L('M74 370H554', 1.8);
  for (let v = 0; v <= 70; v += 10) o += T(66, 370 - v * 5 + 5, v, 'end');
  for (let t = 0; t <= 80; t += 10) o += T(74 + t * 6, 390, t, 'middle');
  o += T(314, 416, 'Time in seconds', 'middle') + '<text transform="translate(24 195) rotate(-90)" text-anchor="middle">Volume of gas in cm³</text>';
  return `<svg class="pp-plot" data-part="1.2" data-px="74,554,0,80,1" data-py="370,20,0,70,0.5" width="580" height="424" viewBox="0 0 580 424">${o}<g class="pp-pts"></g></svg>`;
}

// Figure 3: a fractionating column
const FR = ['Refinery gases', 'Petrol', 'Kerosene', 'Diesel oil', 'Heavy fuel oil', 'Bitumen'];
const fig3 = `<svg width="560" height="400" viewBox="0 0 560 400">${AH}
<rect x="200" y="20" width="110" height="330" fill="#f1f1ee" stroke="#111" stroke-width="1.8"/>
${FR.map((n, i) => { const y = 36 + i * 58; return (i ? L(`M200 ${y - 14}H310`, 1, 'stroke-dasharray="4 3"') : '') + arrow(`M310 ${y + 8}H370`) + T(380, y + 13, n); }).join('')}
${arrow('M70 330H198')}${T(20, 318, 'Heated crude oil', 'start', S)}${T(20, 348, '(mostly vapour)', 'start', S)}
${T(255, 382, 'Hot at the bottom', 'middle', S)}${T(255, 12, 'Cooler at the top', 'middle', S)}</svg>`;

// Figure 4: a chromatogram. Solvent front 6.0 cm above the start line
const SP = { A: [4.2], B: [2.4], C: [1.2], X: [4.2, 3.3, 1.2] };
const fig4 = `<svg width="460" height="360" viewBox="0 0 460 360">
<rect x="60" y="10" width="340" height="330" fill="#fbfbf8" stroke="#111" stroke-width="1.6"/>
${L('M60 300H400', 1.2)}${T(408, 304, 'Start line', 'start', S)}${L('M60 60H400', 1, 'stroke-dasharray="6 4"')}${T(408, 64, 'Solvent front', 'start', S)}
${Object.keys(SP).map((k, i) => { const x = 120 + i * 75; return `<circle cx="${x}" cy="300" r="3" fill="#111"/>` + SP[k].map((d) => `<ellipse cx="${x}" cy="${300 - d * 40}" rx="9" ry="7" fill="#555"/>`).join('') + T(x, 326, k, 'middle', B); }).join('')}</svg>`;

// ---------- the paper
page(
  '<p class="allq">Answer <b>all</b> questions in the spaces provided.</p>',
  stem(1, '<p>A student investigated the rate of the reaction between marble chips (calcium carbonate) and hydrochloric acid.</p><p><b>Figure 1</b> shows the apparatus.</p>' + fig(1, fig1)),
  part('1.1', 1, '<p>Give <b>one</b> other way the student could follow the rate of this reaction.</p>', lines('1.1', 2), 54),
  stem(1, `<p><b>Table 1</b> shows the results.</p>${table(1, ['Time in s', '0', '10', '20', '30', '40', '50', '60', '70', '80'], [['Volume of gas in cm³', '0', '18', '32', '42', '49', '54', '57', '59', '60']])}`));
seen('1.1', 1, 'measuring-rates', 'Marble chips react with hydrochloric acid; the gas is collected in a gas syringe (Figure 1). Give one other way the student could follow the rate of this reaction.', 'Any one [1]: measure the loss in mass (on a balance) as the gas escapes; collect the gas over water in an upturned measuring cylinder / burette. Do not accept “time how long it takes” without what is measured.');

page(
  part('1.2', 3, '<p>Complete <b>Figure 2</b>.</p><p>You should:</p><ul class="meth"><li>plot the data from <b>Table 1</b></li><li>draw a line of best fit.</li></ul>', fig(2, grid2()), 50),
  part('1.3', 2, '<p>Calculate the mean rate of reaction in the first 30 seconds.</p>', calc('1.3', 70, 'Mean rate', 'cm<sup>3</sup>/s'), 54));
seen('1.2', 3, 'measuring-rates', 'Complete Figure 2: a grid with time (0 to 80 s) on the x-axis and volume of gas (0 to 70 cm³) on the y-axis. Plot Table 1: (0, 0), (10, 18), (20, 32), (30, 42), (40, 49), (50, 54), (60, 57), (70, 59), (80, 60), and draw a line of best fit.', 'All nine points correct, each within half a small square (1 s, 1 cm³) [2]; seven or eight points correct [1]. A smooth curve of best fit through the points, starting at the origin [1]. Do not accept points joined dot to dot with straight lines, or a straight line of best fit.');
seen('1.3', 2, 'measuring-rates', 'Table 1: 42 cm³ of gas collected in the first 30 seconds. Calculate the mean rate of reaction in the first 30 seconds.', 'Answer 1.4 (cm³/s). 42 ÷ 30 [1]; 1.4 [1]. 0.71 (30 ÷ 42) scores 0.');

page(
  part('1.4', 2, '<p>Explain why the rate of reaction decreases as the reaction goes on.</p>', lines('1.4', 4), 54),
  part('1.5', 3, '<p>The student repeated the experiment at a higher temperature.</p><p>Explain, in terms of particles, why the rate of reaction increased.</p>', lines('1.5', 6), 54),
  part('1.6', 1, '<p>Explain how a catalyst increases the rate of a reaction.</p>', lines('1.6', 2), 54),
  qend(1, 12),
  turn);
seen('1.4', 2, 'collision-theory', 'Marble chips and hydrochloric acid: explain why the rate of reaction decreases as the reaction goes on.', 'The reactants (acid / marble) are used up, so the concentration of acid decreases [1]; so there are fewer (successful) collisions per second / the frequency of collisions decreases [1]. “Fewer collisions” without a time idea scores max 1.');
seen('1.5', 3, 'collision-theory', 'The experiment was repeated at a higher temperature and the rate increased. Explain, in terms of particles, why.', 'Particles move faster / have more (kinetic) energy [1]; so collide more frequently / more collisions per second [1]; and more collisions have energy greater than or equal to the activation energy, so more collisions are successful [1].');
seen('1.6', 1, 'collision-theory', 'Explain how a catalyst increases the rate of a reaction.', 'It provides a different reaction pathway with a lower activation energy [1]. Allow “lowers the activation energy”. Do not accept “gives particles more energy” or “catalyst is used up”.');

page(
  stem(2, '<p>This question is about reversible reactions.</p><p>Ammonia is made by the Haber process.</p><p style="text-align:center;font-size:17px">N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g)</p><p>The forward reaction is exothermic.</p>'),
  part('2.1', 1, '<p>What does the symbol ⇌ show?</p>', lines('2.1', 1), 34),
  part('2.2', 2, '<p>In a closed system the reaction reaches dynamic equilibrium.</p><p>Describe what is meant by dynamic equilibrium.</p>', lines('2.2', 4), 54),
  part('2.3', 3, '<p>Predict and explain the effect of increasing the pressure on the yield of ammonia.</p>', lines('2.3', 6), 54));
seen('2.1', 1, 'reversible-reactions', 'N₂ + 3H₂ ⇌ 2NH₃. What does the symbol ⇌ show?', 'The reaction is reversible [1].');
seen('2.2', 2, 'reversible-reactions', 'Describe what is meant by dynamic equilibrium.', 'The forward and reverse reactions happen at the same rate [1]; so the amounts / concentrations of reactants and products stay the same [1]. Do not accept “the amounts of reactants and products are equal”. Do not accept “the reaction stops”.');
seen('2.3', 3, 'le-chatelier', 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g), forward reaction exothermic. Predict and explain the effect of increasing the pressure on the yield of ammonia. (Higher)', 'The yield increases [1]; there are fewer (gas) molecules on the right / 4 molecules on the left and 2 on the right [1]; so the position of equilibrium moves to the right / towards the side with fewer molecules (to reduce the pressure) [1]. Allow “moles” for molecules.');

page(
  part('2.4', 2, '<p>Predict and explain the effect of increasing the temperature on the yield of ammonia.</p>', lines('2.4', 4), 54),
  part('2.5', 2, '<p>The Haber process uses a temperature of 450 °C.</p><p>Explain why this temperature is used.</p>', lines('2.5', 4), 54),
  qend(2, 10),
  turn);
seen('2.4', 2, 'le-chatelier', 'N₂ + 3H₂ ⇌ 2NH₃, forward reaction exothermic. Predict and explain the effect of increasing the temperature on the yield of ammonia. (Higher)', 'The yield decreases [1]; because the equilibrium moves in the direction of the endothermic reaction / to the left (to absorb the energy) [1].');
seen('2.5', 2, 'haber-npk', 'The Haber process uses a temperature of 450 °C. Explain why this temperature is used.', 'A lower temperature would give a higher yield but the rate would be too slow [1]; 450 °C is a compromise that gives a reasonable yield at a fast enough rate [1]. Allow a catalyst works well at this temperature for the second mark if the rate / yield trade-off is not given.');

page(
  stem(3, '<p>This question is about crude oil and hydrocarbons.</p>'),
  part('3.1', 1, '<p>Which is the formula of an alkane?</p>', ticks('3.1', ['C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>', 'C<sub>3</sub>H<sub>6</sub>', 'C<sub>3</sub>H<sub>8</sub>', 'C<sub>4</sub>H<sub>8</sub>']), 34),
  part('3.2', 1, '<p>Give the formula of the alkane with 8 carbon atoms.</p>', lines('3.2', 1), 54),
  stem(3, '<p>Crude oil is separated into fractions in a fractionating column.</p><p><b>Figure 3</b> shows a fractionating column.</p>' + fig(3, fig3)));
seen('3.1', 1, 'crude-oil-alkanes', 'Which is the formula of an alkane? Tick one: C₂H₄O₂ / C₃H₆ / C₃H₈ / C₄H₈.', 'C₃H₈ [1].');
seen('3.2', 1, 'crude-oil-alkanes', 'Give the formula of the alkane with 8 carbon atoms.', 'C₈H₁₈ [1]. Allow C8H18.');

page(
  part('3.3', 4, '<p>Describe how crude oil is separated into fractions in the fractionating column.</p>', lines('3.3', 8), 54),
  stem(3, '<p>Large hydrocarbons can be cracked into smaller, more useful molecules.</p>'),
  part('3.4', 1, '<p>Complete the equation for the cracking of decane.</p><p style="text-align:center;font-size:17px">C<sub>10</sub>H<sub>22</sub> → C<sub>8</sub>H<sub>18</sub> + ...............</p>', lines('3.4', 1), 54),
  part('3.5', 2, '<p>Describe a test to show that one of the products is an alkene.</p><p>Give the result.</p>', lines('3.5', 3), 54));
seen('3.3', 4, 'crude-oil-alkanes', 'Figure 3: a fractionating column, hot at the bottom and cooler at the top; heated crude oil (mostly vapour) enters at the bottom; fractions from the top: refinery gases, petrol, kerosene, diesel oil, heavy fuel oil, bitumen. Describe how crude oil is separated into fractions in the column.', 'Any four [1 each]: crude oil is heated / evaporated; the vapour rises up the column; the column is hotter at the bottom and cooler at the top / there is a temperature gradient; fractions / hydrocarbons condense at different heights when they reach their boiling point; hydrocarbons with similar numbers of carbon atoms / similar boiling points come out together; larger molecules (higher boiling points) condense lower down / collected at the bottom, smaller ones higher up; the smallest stay as gases and leave at the top.');
seen('3.4', 1, 'cracking-alkenes', 'Complete the equation: C₁₀H₂₂ → C₈H₁₈ + ?', 'C₂H₄ [1]. Allow CH₂=CH₂ or C2H4.');
seen('3.5', 2, 'cracking-alkenes', 'Describe a test to show that one of the products of cracking is an alkene, and give the result.', 'Add bromine water [1]; it changes from orange to colourless, allow decolourises [1]. Do not accept “clear” for colourless. Result mark depends on bromine water.');

page(
  part('3.6', 2, '<p>Explain why oil companies crack large hydrocarbons.</p>', lines('3.6', 4), 54),
  qend(3, 11),
  stem(4, '<p>This question is about alcohols, carboxylic acids and polymers.</p>'),
  part('4.1', 1, '<p>Give the functional group in all alcohols.</p>', lines('4.1', 1), 54),
  part('4.2', 2, '<p>A small piece of sodium is added to ethanol.</p><p>Give <b>two</b> observations.</p>', labelled('4.2', [['a', '1', 1], ['b', '2', 1]]), 54),
  part('4.3', 1, '<p>Ethanol reacts with ethanoic acid to form an ester.</p><p>Name the ester formed.</p>', lines('4.3', 1), 54));
seen('3.6', 2, 'cracking-alkenes', 'Explain why oil companies crack large hydrocarbons.', 'There is a greater demand for smaller hydrocarbons / fuels such as petrol than the supply from crude oil, and more large ones than are needed [1]; smaller molecules are more useful as fuels, and cracking also makes alkenes used to make polymers / other chemicals [1].');
seen('4.1', 1, 'alcohols-acids', 'Give the functional group in all alcohols.', '–OH [1]. Allow hydroxyl. Do not accept hydroxide / OH⁻.');
seen('4.2', 2, 'alcohols-acids', 'A small piece of sodium is added to ethanol. Give two observations.', 'Any two [1 each]: bubbles / fizzing / effervescence; the sodium gets smaller / disappears; the sodium moves (slowly) around. Do not accept “hydrogen produced” (not an observation). Do not accept a flame.');
seen('4.3', 1, 'alcohols-acids', 'Ethanol reacts with ethanoic acid to form an ester. Name the ester.', 'Ethyl ethanoate [1].');

page(
  part('4.4', 1, '<p>Chloroethene has the formula CH<sub>2</sub>=CHCl.</p><p>Chloroethene molecules join together to make an addition polymer.</p><p>Name the polymer.</p>', lines('4.4', 1), 54),
  part('4.5', 2, '<p>Give <b>two</b> differences between addition polymerisation and condensation polymerisation.</p>', labelled('4.5', [['a', '1', 2], ['b', '2', 2]]), 54),
  part('4.6', 1, '<p>Proteins are natural polymers.</p><p>Name the monomers that make up proteins.</p>', lines('4.6', 1), 54),
  part('4.7', 2, '<p>Ethanol can be made by fermentation of sugar solution.</p><p>Give <b>two</b> conditions needed for fermentation.</p>', labelled('4.7', [['a', '1', 1], ['b', '2', 1]]), 54),
  qend(4, 10),
  turn);
seen('4.4', 1, 'polymers', 'Chloroethene (CH₂=CHCl) molecules join to make an addition polymer. Name the polymer.', 'Poly(chloroethene) [1]. Allow polychloroethene / PVC.');
seen('4.5', 2, 'polymers', 'Give two differences between addition polymerisation and condensation polymerisation.', 'Any two [1 each]: addition makes only the polymer, condensation also makes a small molecule such as water; addition monomers have a C=C double bond, condensation monomers have two functional groups (each); addition uses one type of monomer, condensation often two different monomers. Each must be a comparison.');
seen('4.6', 1, 'polymers', 'Proteins are natural polymers. Name the monomers that make up proteins.', 'Amino acids [1].');
seen('4.7', 2, 'alcohols-acids', 'Ethanol is made by fermentation of sugar solution. Give two conditions needed.', 'Any two [1 each]: yeast; a temperature of about 30–35 °C, allow warm, 25–40 °C; no air / anaerobic; slightly acidic / suitable pH; aqueous solution. Do not accept high temperature or a catalyst without yeast.');

page(
  stem(5, '<p>This question is about chemical analysis.</p>'),
  part('5.1', 1, '<p>What is a pure substance in chemistry?</p>', lines('5.1', 2), 34),
  stem(5, '<p>A student used paper chromatography to analyse a food colouring, <b>X</b>.</p><p><b>Figure 4</b> shows the results with three known dyes, <b>A</b>, <b>B</b> and <b>C</b>.</p><p>The solvent front moved 6.0 cm. Dye <b>A</b> moved 4.2 cm.</p>' + fig(4, fig4)),
  part('5.2', 2, '<p>Calculate the R<sub>f</sub> value of dye <b>A</b>.</p>', calc('5.2', 70, 'R<sub>f</sub>', ''), 54));
seen('5.1', 1, 'purity-chromatography', 'What is a pure substance in chemistry?', 'A single element or a single compound, not mixed with any other substance [1].');
seen('5.2', 2, 'purity-chromatography', 'Chromatogram: the solvent front moved 6.0 cm and dye A moved 4.2 cm. Calculate the Rf value of dye A.', 'Answer 0.7. 4.2 ÷ 6.0 [1]; 0.7 [1]. An answer with units scores 1. 1.4 (6.0 ÷ 4.2) scores 0.');

page(
  part('5.3', 1, '<p>Explain why the start line is drawn in pencil, not ink.</p>', lines('5.3', 2), 54),
  part('5.4', 2, '<p>What does <b>Figure 4</b> show about food colouring <b>X</b>?</p>', lines('5.4', 4), 54),
  part('5.5', 2, '<p>Describe the test for chlorine gas.</p><p>Give the result.</p>', lines('5.5', 3), 54),
  part('5.6', 1, '<p>A compound gives a crimson flame in a flame test.</p><p>Which metal ion does it contain?</p>', ticks('5.6', ['Calcium', 'Lithium', 'Potassium', 'Sodium']), 34));
seen('5.3', 1, 'purity-chromatography', 'Explain why the start line on a chromatogram is drawn in pencil, not ink.', 'Pencil (graphite) is insoluble / does not dissolve in the solvent, so it does not move up the paper / interfere with the results; ink would dissolve and separate [1].');
seen('5.4', 2, 'purity-chromatography', 'Figure 4 chromatogram: A one spot at 4.2 cm, B one spot at 2.4 cm, C one spot at 1.2 cm, X three spots at 4.2, 3.3 and 1.2 cm. What does it show about food colouring X?', 'X is a mixture / contains three dyes [1]; it contains A and C (and not B), and one other dye that is not A, B or C [1]. Both A and C needed for the second mark.');
seen('5.5', 2, 'gas-tests', 'Describe the test for chlorine gas and give the result.', 'Damp / moist (blue) litmus paper [1]; is bleached / turns white [1]. Allow turns red then white. Dry litmus scores 0 for the first mark but can score the result.');
seen('5.6', 1, 'identifying-ions', 'A compound gives a crimson flame in a flame test. Which metal ion? Tick one: Calcium / Lithium / Potassium / Sodium.', 'Lithium [1].');

page(
  part('5.7', 1, '<p>Sodium hydroxide solution is added to a solution of a compound. A blue precipitate forms.</p><p>Give the formula of the metal ion in the compound.</p>', lines('5.7', 1), 54),
  part('5.8', 2, '<p>Describe a test to show that a solution contains sulfate ions.</p><p>Give the result.</p>', lines('5.8', 3), 54),
  qend(5, 12),
  turn);
seen('5.7', 1, 'identifying-ions', 'Sodium hydroxide solution added to a solution gives a blue precipitate. Give the formula of the metal ion.', 'Cu²⁺ [1]. Copper(II) ion in words scores 1. Do not accept Cu or Cu⁺.');
seen('5.8', 2, 'identifying-ions', 'Describe a test to show that a solution contains sulfate ions, and give the result.', 'Add dilute hydrochloric acid and barium chloride solution [1]; a white precipitate forms [1]. Allow barium nitrate. The result mark depends on a barium compound.');

page(
  stem(6, '<p>This question is about the Earth’s atmosphere.</p>'),
  part('6.1', 6, '<p>The Earth’s early atmosphere was probably mainly carbon dioxide with little or no oxygen.</p><p>Explain how the atmosphere changed to the composition it has today.</p>', lines('6.1', 18), 70));
seen('6.1', 6, 'atmosphere-evolution', 'The Earth’s early atmosphere was probably mainly carbon dioxide with little or no oxygen. Explain how the atmosphere changed to the composition it has today.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a detailed, logically ordered explanation of how carbon dioxide decreased and oxygen increased, with the processes linked, and today’s composition. Level 2 (3-4): a description of some changes with some explanation of the processes. Level 1 (1-2): simple statements, e.g. plants made oxygen. Level 0: no relevant content. Indicative content: volcanoes released carbon dioxide, water vapour, nitrogen (and small amounts of methane and ammonia); water vapour condensed to form the oceans; carbon dioxide dissolved in the oceans, forming carbonate precipitates / sediments; algae and plants photosynthesised, using carbon dioxide and releasing oxygen (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂); algae first produced oxygen about 2.7 billion years ago, and over the next billion years plants evolved and oxygen rose to a level that enabled animals to evolve; carbon was locked up in sedimentary rocks such as limestone and in fossil fuels (coal from plants, crude oil and natural gas from plankton); today about four-fifths (80%) nitrogen, one-fifth (20%) oxygen, small amounts of carbon dioxide, water vapour and noble gases.');

page(
  part('6.2', 3, '<p>Carbon dioxide is a greenhouse gas.</p><p>Explain how greenhouse gases keep the Earth warm.</p>', lines('6.2', 6), 54),
  stem(6, `<p><b>Table 2</b> shows the mean concentration of carbon dioxide in the atmosphere in two years.</p>${table(2, ['Year', 'Carbon dioxide concentration in parts per million'], [['1960', '317'], ['2020', '413']])}`),
  part('6.3', 2, '<p>Calculate the percentage increase in carbon dioxide concentration from 1960 to 2020.</p>', calc('6.3', 90, 'Percentage increase', '%'), 54),
  qend(6, 11),
  turn);
seen('6.2', 3, 'greenhouse-climate', 'Carbon dioxide is a greenhouse gas. Explain how greenhouse gases keep the Earth warm.', 'Short wavelength radiation from the Sun passes through the atmosphere / reaches the Earth’s surface [1]; the Earth emits / radiates long wavelength (infrared) radiation [1]; greenhouse gases absorb (and re-emit) this long wavelength radiation, so energy is kept in the atmosphere [1]. Do not accept the ozone layer or radiation being “trapped” with no absorption idea (max 2). Do not accept greenhouse gases reflecting radiation.');
seen('6.3', 2, 'greenhouse-climate', 'Table 2: carbon dioxide concentration 1960: 317 ppm, 2020: 413 ppm. Calculate the percentage increase.', 'Answer 30.3 (%), allow 30 or 30.28. (413 − 317) ÷ 317 × 100 [1]; 30.3 [1]. 96 ÷ 413 × 100 = 23.2 scores 0.');

page(
  stem(7, '<p>Burning fuels produces atmospheric pollutants.</p>'),
  part('7.1', 1, '<p>Explain how carbon monoxide is produced when fuels burn.</p>', lines('7.1', 2), 54),
  part('7.2', 1, '<p>Explain why carbon monoxide is toxic.</p>', lines('7.2', 2), 54),
  part('7.3', 2, '<p>Some fuels contain sulfur.</p><p>Explain how burning these fuels can damage buildings and plants.</p>', lines('7.3', 4), 54));
page(
  part('7.4', 2, '<p>Burning diesel releases particulates.</p><p>Give <b>two</b> effects of particulates.</p>', labelled('7.4', [['a', '1', 1], ['b', '2', 1]]), 54),
  part('7.5', 2, '<p>Explain how oxides of nitrogen are formed in a car engine.</p>', lines('7.5', 3), 54),
  qend(7, 8),
  turn);
seen('7.1', 1, 'air-pollutants', 'Explain how carbon monoxide is produced when fuels burn.', 'Incomplete combustion / burning in a limited supply of oxygen / air [1].');
seen('7.2', 1, 'air-pollutants', 'Explain why carbon monoxide is toxic.', 'It combines with haemoglobin / red blood cells so the blood carries less oxygen [1]. Allow “it reduces the oxygen-carrying capacity of the blood”.');
seen('7.3', 2, 'air-pollutants', 'Some fuels contain sulfur. Explain how burning these fuels can damage buildings and plants.', 'Sulfur dioxide is produced [1]; which dissolves in rain water to make acid rain, which damages / corrodes buildings (limestone) and harms plants / trees [1].');
seen('7.4', 2, 'air-pollutants', 'Burning diesel releases particulates. Give two effects of particulates.', 'Global dimming [1]; health problems for humans, e.g. lung damage / breathing problems [1].');
seen('7.5', 2, 'air-pollutants', 'Explain how oxides of nitrogen are formed in a car engine.', 'Nitrogen and oxygen from the air react [1]; because of the high temperature (in the engine) [1]. Do not accept nitrogen coming from the fuel (0 for the first mark).');

page(
  stem(8, '<p>This question is about water.</p>'),
  part('8.1', 1, '<p>What is meant by potable water?</p>', lines('8.1', 2), 54),
  part('8.2', 2, '<p>In the UK, potable water is made from fresh water such as rain water.</p><p>Describe the <b>two</b> main stages used to treat fresh water.</p>', lines('8.2', 4), 54),
  part('8.3', 1, '<p>Some countries make potable water from sea water by distillation.</p><p>Give <b>one</b> reason why this is expensive.</p>', lines('8.3', 2), 54));
page(
  stem(8, `<p>A student evaporated 50 cm<sup>3</sup> of a water sample in an evaporating basin.</p>${table(3, ['', 'Mass in g'], [['Evaporating basin', '52.40'], ['Evaporating basin and solid left', '52.65']])}`),
  part('8.4', 3, '<p>Calculate the mass of dissolved solids in 1 dm<sup>3</sup> of the water sample.</p>', calc('8.4', 110, 'Mass', 'g/dm<sup>3</sup>'), 54),
  part('8.5', 3, '<p>Waste water from homes must be treated before it is returned to rivers.</p><p>Describe how sewage is treated.</p>', lines('8.5', 6), 54),
  qend(8, 10),
  turn);
seen('8.1', 1, 'potable-water', 'What is meant by potable water?', 'Water that is safe to drink [1]. Do not accept pure water.');
seen('8.2', 2, 'potable-water', 'In the UK potable water is made from fresh water. Describe the two main stages used to treat fresh water.', 'Filtering / passing through filter beds (to remove solids) [1]; sterilising, e.g. with chlorine / ozone / ultraviolet light (to kill microbes) [1].');
seen('8.3', 1, 'potable-water', 'Some countries make potable water from sea water by distillation. Give one reason why this is expensive.', 'Large amounts of energy are needed (to boil the water) [1].');
seen('8.4', 3, 'potable-water', 'A student evaporated 50 cm³ of a water sample. Evaporating basin 52.40 g; basin and solid 52.65 g. Calculate the mass of dissolved solids in 1 dm³ of the sample.', 'Answer 5.0 (g/dm³). Mass of solid = 0.25 (g) [1]; 1 dm³ = 1000 cm³, so × 20 / ÷ 50 × 1000 [1]; 5.0 [1]. Allow follow through from an incorrect mass of solid. 0.25 scores 1.');

seen('8.5', 3, 'potable-water', 'Waste water from homes must be treated before it is returned to rivers. Describe how sewage is treated.', 'Any three [1 each]: screening and grit removal; sedimentation, giving sludge and effluent; anaerobic digestion of the sewage sludge; aerobic biological treatment of the effluent.');

page(
  stem(9, `<p>This question is about using resources.</p><p>A shop wants to choose between plastic bags and paper bags.</p><p><b>Table 4</b> shows some information from life cycle assessments for 1000 bags.</p>${table(4, ['', 'Plastic bags', 'Paper bags'], [['Raw material', 'crude oil', 'wood from trees'], ['Energy to make the bags in MJ', '1500', '3300'], ['Carbon dioxide released in kg', '60', '250'], ['Water used in dm³', '200', '900'], ['Typical number of uses', '3', '1'], ['Time to break down in landfill', 'hundreds of years', 'a few months'], ['Can be recycled?', 'yes, but few are', 'yes']])}`),
  part('9.1', 6, '<p>Evaluate the use of plastic bags compared with paper bags.</p><p>Use <b>Table 4</b> and your own knowledge.</p>', lines('9.1', 14), 70));
seen('9.1', 6, 'lca-recycling', 'Table 4, life cycle assessment for 1000 bags (plastic / paper): raw material crude oil / wood from trees; energy to make 1500 / 3300 MJ; carbon dioxide released 60 / 250 kg; water used 200 / 900 dm³; typical number of uses 3 / 1; time to break down in landfill hundreds of years / a few months; can be recycled yes but few are / yes. Evaluate the use of plastic bags compared with paper bags.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a detailed evaluation of both, using data from the table and own knowledge, comparing at several stages of the life cycle, with a justified conclusion. Level 2 (3-4): some comparison of both, using some data, conclusion may be missing or not justified. Level 1 (1-2): simple statements about one or both bags. Level 0: no relevant content. Indicative content, for plastic: less energy, less carbon dioxide and less water to make; reused more times, so fewer bags are needed. Against plastic: made from crude oil, a finite resource; takes hundreds of years to break down; litter / harm to wildlife / oceans; few are recycled. For paper: made from a renewable resource; breaks down quickly; easily recycled. Against paper: more energy, carbon dioxide and water to make; usually used only once; trees cut down. Own knowledge: LCAs can be biased / values may be estimates; transport and disposal stages. A conclusion must be justified for Level 3, e.g. plastic bags have the lower impact if reused many times.');

page(
  part('9.2', 3, '<p>Copper can be extracted from low-grade ores by phytomining.</p><p>Describe how phytomining is used to produce copper.</p>', lines('9.2', 6), 54),
  part('9.3', 2, '<p>Iron rusts.</p><p>Give the <b>two</b> substances needed for iron to rust.</p>', labelled('9.3', [['a', '1', 1], ['b', '2', 1]]), 54),
  part('9.4', 1, '<p>Aircraft are made from aluminium alloys rather than pure aluminium.</p><p>Explain why.</p>', lines('9.4', 2), 54),
  qend(9, 12),
  turn);
seen('9.2', 3, 'lca-recycling', 'Copper can be extracted from low-grade ores by phytomining. Describe how phytomining is used to produce copper. (Higher)', 'Plants are grown on (low-grade ore) land containing copper compounds and absorb them [1]; the plants are harvested and burned to produce ash (containing copper compounds) [1]; copper is extracted from the ash / leachate by displacement with scrap iron or by electrolysis [1].');
seen('9.3', 2, 'corrosion-materials', 'Give the two substances needed for iron to rust.', 'Water [1]; oxygen / air [1].');
seen('9.4', 1, 'corrosion-materials', 'Aircraft are made from aluminium alloys rather than pure aluminium. Explain why.', 'Alloys are harder / stronger because the different sized atoms distort the layers so they cannot slide over each other as easily [1]. Allow “pure aluminium is too soft”.');

page(
  stem(10, '<p>Fertilisers contain compounds that provide elements plants need.</p>'),
  part('10.1', 1, '<p>Give the symbols of the <b>three</b> main elements in NPK fertilisers.</p>', lines('10.1', 1), 54),
  part('10.2', 1, '<p>Ammonium sulfate is made by reacting ammonia with an acid.</p><p>Name the acid.</p>', lines('10.2', 1), 54),
  part('10.3', 2, '<p>The formula of ammonium sulfate is (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>.</p><p>Calculate its relative formula mass (<i>M</i><sub>r</sub>).</p><p>Relative atomic masses (<i>A</i><sub>r</sub>): H = 1 &nbsp; N = 14 &nbsp; O = 16 &nbsp; S = 32</p>', calc('10.3', 90, '<i>M</i><sub>r</sub>', ''), 54),
  qend(10, 4),
  '<div class="over">END OF QUESTIONS</div>');
seen('10.1', 1, 'haber-npk', 'Give the symbols of the three main elements in NPK fertilisers.', 'N, P, K [1]. All three needed. Names allowed.');
seen('10.2', 1, 'haber-npk', 'Ammonium sulfate is made by reacting ammonia with an acid. Name the acid.', 'Sulfuric acid [1].');
seen('10.3', 2, 'haber-npk', 'The formula of ammonium sulfate is (NH₄)₂SO₄. Calculate its relative formula mass. Ar: H = 1, N = 14, O = 16, S = 32.', 'Answer 132. 2 × (14 + 4) + 32 + (4 × 16) [1]; 132 [1]. 114 (NH₄SO₄ with one ammonium) scores 1 only if working shows a correct method for the rest.');

// the periodic table a student is given in the exam (first four periods), as in Paper 1
const PT = [
  [[1, 'H', '1'], 16, [2, 'He', '4']],
  [[3, 'Li', '7'], [4, 'Be', '9'], 10, [5, 'B', '11'], [6, 'C', '12'], [7, 'N', '14'], [8, 'O', '16'], [9, 'F', '19'], [10, 'Ne', '20']],
  [[11, 'Na', '23'], [12, 'Mg', '24'], 10, [13, 'Al', '27'], [14, 'Si', '28'], [15, 'P', '31'], [16, 'S', '32'], [17, 'Cl', '35.5'], [18, 'Ar', '40']],
  [[19, 'K', '39'], [20, 'Ca', '40'], [21, 'Sc', '45'], [22, 'Ti', '48'], [23, 'V', '51'], [24, 'Cr', '52'], [25, 'Mn', '55'], [26, 'Fe', '56'], [27, 'Co', '59'], [28, 'Ni', '59'], [29, 'Cu', '63.5'], [30, 'Zn', '65'], [31, 'Ga', '70'], [32, 'Ge', '73'], [33, 'As', '75'], [34, 'Se', '79'], [35, 'Br', '80'], [36, 'Kr', '84']],
];
const cellPT = (c) => (typeof c === 'number' ? `<td colspan="${c}" style="border:0"></td>` : `<td style="padding:6px 3px;line-height:1.2;width:46px"><small>${c[2]}</small><br><b style="font-size:20px">${c[1]}</b><br><small>${c[0]}</small></td>`);
const head = ['1', '2', ...Array(10).fill(''), '3', '4', '5', '6', '7', '0'].map((g) => (g ? `<th style="padding:4px 3px">${g}</th>` : '<th style="border:0"></th>')).join('');
page(`<h3 class="eqsheet-h">The Periodic Table of the Elements (first four periods)</h3>
<p style="text-align:center">Key: relative atomic mass at the top, atomic symbol in the middle, atomic number at the bottom.</p>
<div style="overflow-x:auto"><table class="tb aqt" style="font-size:14px;text-align:center;margin:12px auto 0"><tr>${head}</tr>${PT.map((r) => `<tr>${r.map(cellPT).join('')}</tr>`).join('')}</table></div>`);

build({
  title: 'Practice Paper 2', subject: 'chemistry', file: 'practice-2', heading: 'Chemistry', ref: 'LM-C2H', tier: 'Higher Tier &nbsp; Paper 2', time: '1 hour 45 minutes', total: 100,
  markerTitle: 'Practice Paper 2: Chemistry, Paper 2, Higher Tier (AQA GCSE 8462)',
  materials: '<li>a ruler</li><li>a scientific calculator</li><li>the Periodic Table (the last page of this paper).</li>',
  longAnswers: '<b>06.1</b> and <b>09.1</b>', covers: 'Rates and extent of chemical change, Organic chemistry, Chemical analysis, Chemistry of the atmosphere, and Using resources',
  backName: 'chemistryPractice2', backConst: 'CHEMISTRY_PRACTICE_2',
});
