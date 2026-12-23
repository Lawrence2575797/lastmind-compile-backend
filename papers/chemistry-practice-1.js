// LastMind's own practice paper: GCSE Chemistry Paper 1 (AQA 8462 style), Higher Tier, 100 marks.
// Paper 1 covers topics 1 to 5: atomic structure and the periodic table, bonding, quantitative chemistry, chemical changes, energy changes.
// One source for both sides: run `node papers/chemistry-practice-1.js` to write the question pages (frontend) and the mark scheme (backend only).
const { seen, stem, part, lines, labelled, calc, ticks, fig, table, qend, turn, page, L, T, build } = require('./aqa-kit')('chemistry-practice-1');

// check the arithmetic the scheme relies on
const near = (a, b, why) => { if (Math.abs(a - b) > 1e-9 * Math.max(1, Math.abs(b))) throw new Error(why + ': ' + a + ' not ' + b); };
near(35 * 0.75 + 37 * 0.25, 35.5, 'Ar of chlorine');
near(40 + 12 + 3 * 16, 100, 'Mr CaCO3');
near(25 / 100 * 56, 14, 'mass of CaO');
near(4.4 / 44 * 6.02e23, 6.02e22, 'CO2 molecules');
near(4.0 / 0.25, 16, 'NaOH g/dm3');
near(11.2 / 14 * 100, 80, 'percentage yield');
near(56 / 100 * 100, 56, 'atom economy');
near(0.100 * 0.02250 * 2 / 0.0250, 0.18, 'NaOH concentration');
near(2 * 436 + 498 - 4 * 464, -486, 'bond energy');
near((10 * 10 * 6) / (10 * 10 * 10), 0.6, 'surface area to volume');

// Figure 1: the reaction profile, with three labelled arrows
const fig1 = `<svg width="520" height="300" viewBox="0 0 520 300">
${L('M70 20V270H500', 1.8)}<text transform="translate(28 150) rotate(-90)" text-anchor="middle">Energy</text>${T(290, 292, 'Progress of reaction', 'middle')}
${L('M90 150H170C215 150 225 60 265 60C305 60 315 210 360 210H480', 2.2)}${T(120, 140, 'Reactants', 'middle')}${T(440, 232, 'Products', 'middle')}
${L('M190 150V64', 1.3, 'marker-end="url(#ah)"')}${T(178, 110, 'A', 'end', 'style="font-weight:700"')}
${L('M170 150H480', 0.8, 'stroke-dasharray="4 4"')}${L('M420 150V206', 1.3, 'marker-end="url(#ah)"')}${T(432, 184, 'B', 'start', 'style="font-weight:700"')}
${L('M265 64V206', 1.3, 'marker-end="url(#ah)"')}${T(273, 186, 'C', 'start', 'style="font-weight:700"')}
<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#111"/></marker></defs></svg>`;

// Figure 2: a grid for the temperature graph. x 0 to 40 cm³, y 18 to 32 °C
function grid2() {
  let o = '';
  for (let i = 0; i <= 40; i++) { const x = 74 + i * 12; o += `<path d="M${x} 20V370" stroke="${i % 5 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 5 ? 0.7 : 1}"/>`; }
  for (let i = 0; i <= 28; i++) { const y = 20 + i * 12.5; o += `<path d="M74 ${y}H554" stroke="${i % 2 ? '#d5d5d5' : '#9b9b9b'}" stroke-width="${i % 2 ? 0.7 : 1}"/>`; }
  o += L('M74 20V370', 1.8) + L('M74 370H554', 1.8);
  for (let c = 18; c <= 32; c += 2) o += T(66, 370 - (c - 18) * 25 + 5, c, 'end');
  for (let v = 0; v <= 40; v += 5) o += T(74 + v * 12, 390, v, 'middle');
  o += T(314, 416, 'Volume of sodium hydroxide solution added in cm³', 'middle') + '<text transform="translate(20 195) rotate(-90)" text-anchor="middle">Highest temperature in °C</text>';
  return `<svg class="pp-plot" data-part="8.1" data-px="74,554,0,40,0.5" data-py="370,20,18,32,0.1" width="580" height="424" viewBox="0 0 580 424">${o}<g class="pp-pts"></g></svg>`;
}

// ---------- the paper
page(
  '<p class="allq">Answer <b>all</b> questions in the spaces provided.</p>',
  stem(1, '<p>This question is about atoms and isotopes.</p>'),
  part('1.1', 1, '<p>Which particle has a relative mass of 1 and no charge?</p>', ticks('1.1', ['Electron', 'Neutron', 'Nucleus', 'Proton']), 34),
  part('1.2', 2, '<p>Scientists once thought that atoms were described by the plum pudding model.</p><p>Describe the plum pudding model of the atom.</p>', lines('1.2', 4), 54),
  part('1.3', 3, '<p>In the alpha particle scattering experiment, alpha particles were fired at a thin sheet of gold.</p><p>Most alpha particles passed straight through. A very small number bounced back.</p><p>Explain how these results led scientists to the nuclear model of the atom.</p>', lines('1.3', 6), 54));
seen('1.1', 1, 'subatomic-particles', 'Which particle has a relative mass of 1 and no charge? Tick one box: Electron / Neutron / Nucleus / Proton.', 'Neutron [1].');
seen('1.2', 2, 'atomic-model', 'Describe the plum pudding model of the atom.', 'A ball / sphere of positive charge [1]; with (negative) electrons embedded / scattered in it [1]. Do not accept a nucleus in the plum pudding model (0 for that mark). Do not accept protons for the positive charge.');
seen('1.3', 3, 'atomic-model', 'In the alpha particle scattering experiment alpha particles were fired at thin gold foil. Most passed straight through; a very small number bounced back. Explain how these results led to the nuclear model.', 'Most passed straight through, so most of the atom is empty space [1]; some were deflected / bounced back, so there is a (small) concentration of positive charge (which repelled them) [1]; very few bounced back, so the mass is concentrated in a very small central nucleus [1]. Allow “charge and mass in a tiny nucleus” for the last two marks if both ideas are present.');

page(
  stem(1, `<p>Chlorine has two isotopes.</p><p><b>Table 1</b> shows information about them.</p>${table(1, ['Isotope', 'Mass number', 'Percentage abundance'], [['Chlorine-35', '35', '75'], ['Chlorine-37', '37', '25']])}`),
  part('1.4', 2, '<p>Calculate the relative atomic mass of chlorine.</p>', calc('1.4', 100, 'Relative atomic mass', ''), 54),
  part('1.5', 1, '<p>The atomic number of chlorine is 17.</p><p>How many neutrons are in an atom of chlorine-37?</p>', calc('1.5', 30, 'Number of neutrons', '', true), 54),
  part('1.6', 1, '<p>Give the electronic structure of a chlorine atom.</p>', lines('1.6', 1), 54),
  qend(1, 10),
  turn);
seen('1.4', 2, 'subatomic-particles', 'Table 1: chlorine-35 (mass number 35, abundance 75%) and chlorine-37 (mass number 37, abundance 25%). Calculate the relative atomic mass of chlorine.', 'Answer 35.5. (35 × 75 + 37 × 25) ÷ 100 [1]. 35.5 [1]. Correct answer with no working scores 2. 36 (simple mean of 35 and 37) scores 0.');
seen('1.5', 1, 'subatomic-particles', 'The atomic number of chlorine is 17. How many neutrons are in an atom of chlorine-37?', '20 [1].');
seen('1.6', 1, 'electronic-structure', 'Give the electronic structure of a chlorine atom (atomic number 17).', '2,8,7 [1]. Allow a correct diagram, or 2.8.7.');

page(
  stem(2, '<p>This question is about the periodic table.</p>'),
  part('2.1', 2, '<p>Mendeleev left gaps in his periodic table.</p><p>Give <b>two</b> reasons why.</p>', labelled('2.1', [['a', '1', 2], ['b', '2', 2]]), 54),
  part('2.2', 2, '<p>Sodium reacts with water to produce sodium hydroxide and hydrogen.</p><p>Write a balanced symbol equation for this reaction.</p>', lines('2.2', 2), 54),
  part('2.3', 3, '<p>Potassium reacts more vigorously with water than sodium does.</p><p>Explain why, in terms of electronic structure.</p>', lines('2.3', 6), 54));
seen('2.1', 2, 'periodic-table', 'Mendeleev left gaps in his periodic table. Give two reasons why.', 'For elements that had not been discovered yet [1]; so that elements with similar properties were in the same group / to keep the pattern of properties, allow so he could place elements by properties, not strictly by atomic weight [1]. Allow “he predicted the properties of undiscovered elements” for the first mark.');
seen('2.2', 2, 'group-0-1', 'Sodium reacts with water to produce sodium hydroxide and hydrogen. Write a balanced symbol equation.', '2Na + 2H₂O → 2NaOH + H₂. Correct formulae [1]; correctly balanced [1]. Ignore state symbols. Allow multiples. Na + H₂O → NaOH + ½H₂ scores 2.');
seen('2.3', 3, 'group-0-1', 'Potassium reacts more vigorously with water than sodium. Explain why, in terms of electronic structure.', 'The outer electron of potassium is further from the nucleus / potassium has more shells [1]; so there is less (electrostatic) attraction between the nucleus and the outer electron, allow more shielding [1]; so the outer electron is lost more easily [1]. Do not accept potassium gaining electrons (max 2). Comparative statements are needed.');

page(
  stem(2, '<p>A student added chlorine water to potassium bromide solution.</p>'),
  part('2.4', 1, '<p>What colour change would the student see?</p>', lines('2.4', 1), 54),
  part('2.5', 2, '<p>Write the ionic equation for the reaction between chlorine and bromide ions.</p>', lines('2.5', 2), 54),
  part('2.6', 2, '<p>Explain why the bromide ions are oxidised in this reaction.</p>', lines('2.6', 4), 54),
  qend(2, 12));
seen('2.4', 1, 'group-7', 'A student added chlorine water to potassium bromide solution. What colour change would the student see?', 'Colourless to orange / yellow-orange / brown [1]. Allow “turns orange” or “turns yellow / brown”. Do not accept red.');
seen('2.5', 2, 'group-7', 'Write the ionic equation for the reaction between chlorine and bromide ions.', 'Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Correct species [1]; balanced [1]. Ignore state symbols. Spectator K⁺ ions included on both sides max 1.');
seen('2.6', 2, 'group-7', 'Explain why the bromide ions are oxidised in this reaction (chlorine water added to potassium bromide).', 'The bromide ions lose electrons [1]; oxidation is loss of electrons [1]. Allow a correct half equation 2Br⁻ → Br₂ + 2e⁻ for the first mark. Do not accept gain of oxygen.');

page(
  stem(3, `<p><b>Table 2</b> shows some properties of four substances, <b>A</b>, <b>B</b>, <b>C</b> and <b>D</b>.</p>${table(2, ['Substance', 'Melting point in °C', 'Conducts electricity when solid?', 'Conducts electricity when molten?'], [['A', '801', 'No', 'Yes'], ['B', '−7', 'No', 'No'], ['C', '1538', 'Yes', 'Yes'], ['D', '3550', 'No', 'No']])}`),
  part('3.1', 1, '<p>Which substance has a giant ionic structure?</p>', ticks('3.1', ['A', 'B', 'C', 'D']), 30),
  part('3.2', 1, '<p>Which substance is made of small molecules?</p>', ticks('3.2', ['A', 'B', 'C', 'D']), 30),
  part('3.3', 1, '<p>Which substance is a metal?</p>', ticks('3.3', ['A', 'B', 'C', 'D']), 30),
  part('3.4', 1, '<p>Which substance has a giant covalent structure?</p>', ticks('3.4', ['A', 'B', 'C', 'D']), 30));
seen('3.1', 1, 'ionic-bonding', 'Table 2: A melts at 801 °C, conducts when molten not solid; B melts at −7 °C, never conducts; C melts at 1538 °C, conducts solid and molten; D melts at 3550 °C, never conducts. Which substance has a giant ionic structure? Tick one: A / B / C / D.', 'A [1].');
seen('3.2', 1, 'covalent-bonding', 'Using Table 2 (A: 801 °C, conducts only molten; B: −7 °C, never conducts; C: 1538 °C, conducts solid and molten; D: 3550 °C, never conducts), which substance is made of small molecules? Tick one: A / B / C / D.', 'B [1].');
seen('3.3', 1, 'metallic-bonding', 'Using Table 2 (A: 801 °C, conducts only molten; B: −7 °C, never conducts; C: 1538 °C, conducts solid and molten; D: 3550 °C, never conducts), which substance is a metal? Tick one: A / B / C / D.', 'C [1].');
seen('3.4', 1, 'giant-covalent', 'Using Table 2 (A: 801 °C, conducts only molten; B: −7 °C, never conducts; C: 1538 °C, conducts solid and molten; D: 3550 °C, never conducts), which substance has a giant covalent structure? Tick one: A / B / C / D.', 'D [1].');

page(
  part('3.5', 3, '<p>Magnesium reacts with oxygen to form magnesium oxide, MgO.</p><p>Describe what happens to the electrons when magnesium oxide forms.</p><p>Give the charges of the ions formed.</p>', lines('3.5', 6), 54),
  part('3.6', 2, '<p>Explain why magnesium oxide has a high melting point.</p>', lines('3.6', 4), 54),
  part('3.7', 2, '<p>Graphite is a form of carbon.</p><p>Explain why graphite conducts electricity.</p>', lines('3.7', 4), 54));
seen('3.5', 3, 'ionic-bonding', 'Magnesium reacts with oxygen to form magnesium oxide, MgO. Describe what happens to the electrons when magnesium oxide forms, and give the charges of the ions formed.', 'Each magnesium atom loses two electrons [1]; each oxygen atom gains two electrons / the electrons are transferred from magnesium to oxygen [1]; forming Mg²⁺ and O²⁻ ions [1]. Do not accept sharing of electrons (0 for the first two marks). Allow a correct dot and cross diagram drawn on the paper.');
seen('3.6', 2, 'ionic-bonding', 'Explain why magnesium oxide has a high melting point.', 'It has a giant (ionic) lattice / many ions [1]; with strong electrostatic forces of attraction between oppositely charged ions, which need a lot of energy to overcome [1]. Do not accept intermolecular forces or covalent bonds (0 marks for the second point).');
seen('3.7', 2, 'giant-covalent', 'Graphite is a form of carbon. Explain why graphite conducts electricity.', 'Each carbon atom forms only three covalent bonds / one electron per atom is not bonded [1]; so there are delocalised electrons that can move through the structure (and carry charge) [1]. Do not accept ions moving.');

page(
  part('3.8', 2, '<p>Explain why diamond is very hard.</p>', lines('3.8', 4), 54),
  part('3.9', 1, '<p>A nanoparticle is a cube with sides of 10 nm.</p><p>Calculate the surface area to volume ratio of the cube.</p>', calc('3.9', 90, 'Surface area to volume ratio', '/nm'), 54),
  qend(3, 14),
  turn);
seen('3.8', 2, 'giant-covalent', 'Explain why diamond is very hard.', 'Each carbon atom is (covalently) bonded to four other carbon atoms / it is a giant covalent structure [1]; the covalent bonds are strong / many strong bonds must be broken [1]. Do not accept intermolecular forces.');
seen('3.9', 1, 'nanoparticles', 'A nanoparticle is a cube with sides of 10 nm. Calculate the surface area to volume ratio of the cube.', 'Answer 0.6 (/nm) [1]. Surface area 600 nm², volume 1000 nm³. Allow 3 : 5 or 0.6 : 1. Do not accept 6 or 1.67.');

page(
  stem(4, '<p>Calcium carbonate decomposes when it is heated.</p><p style="text-align:center;font-size:17px">CaCO<sub>3</sub> → CaO + CO<sub>2</sub></p><p>Relative atomic masses (<i>A</i><sub>r</sub>): C = 12 &nbsp; O = 16 &nbsp; Ca = 40</p>'),
  part('4.1', 1, '<p>Calculate the relative formula mass (<i>M</i><sub>r</sub>) of calcium carbonate.</p>', calc('4.1', 60, '<i>M</i><sub>r</sub>', ''), 54),
  part('4.2', 3, '<p>Calculate the mass of calcium oxide produced when 25.0 g of calcium carbonate is completely decomposed.</p>', calc('4.2', 140, 'Mass', 'g'), 54),
  part('4.3', 2, '<p>A student heated some calcium carbonate in an open crucible. The mass of the crucible and its contents decreased.</p><p>Explain why.</p>', lines('4.3', 4), 54));
seen('4.1', 1, 'conservation-of-mass', 'CaCO₃ → CaO + CO₂. Ar: C = 12, O = 16, Ca = 40. Calculate the relative formula mass of calcium carbonate.', '100 [1].');
seen('4.2', 3, 'reacting-masses', 'CaCO₃ → CaO + CO₂ (Ar C = 12, O = 16, Ca = 40). Calculate the mass of calcium oxide produced when 25.0 g of calcium carbonate is completely decomposed.', 'Answer 14 (g). Moles CaCO₃ = 25.0 ÷ 100 = 0.25 [1]; 1 : 1 ratio so 0.25 mol CaO, Mr CaO = 56 [1]; 0.25 × 56 = 14 [1]. Allow the ratio method 25 × 56 ÷ 100 for full marks. Allow follow through from 4.1. Correct answer with no working scores 3.');
seen('4.3', 2, 'conservation-of-mass', 'A student heated calcium carbonate in an open crucible. The mass of the crucible and contents decreased. Explain why.', 'Carbon dioxide is produced, allow a gas is produced [1]; which escapes into the air (so its mass is not measured) [1]. Do not accept “mass is lost / destroyed” without the gas escaping.');

page(
  part('4.4', 2, '<p>Calculate the number of molecules in 4.4 g of carbon dioxide.</p><p>The Avogadro constant is 6.02 × 10<sup>23</sup> per mole.</p>', calc('4.4', 110, 'Number of molecules', ''), 54),
  part('4.5', 2, '<p>A student dissolved 4.0 g of sodium hydroxide in water to make 250 cm<sup>3</sup> of solution.</p><p>Calculate the concentration of the solution in g/dm<sup>3</sup>.</p>', calc('4.5', 100, 'Concentration', 'g/dm<sup>3</sup>'), 54),
  part('4.6', 2, '<p>In a factory, the maximum theoretical mass of calcium oxide from a batch of calcium carbonate is 14.0 kg.</p><p>The actual mass produced is 11.2 kg.</p><p>Calculate the percentage yield.</p>', calc('4.6', 100, 'Percentage yield', '%'), 54));
seen('4.4', 2, 'moles', 'Calculate the number of molecules in 4.4 g of carbon dioxide (Ar C = 12, O = 16). The Avogadro constant is 6.02 × 10^23 per mole.', 'Answer 6.02 × 10^22. Moles = 4.4 ÷ 44 = 0.1 [1]; 0.1 × 6.02 × 10^23 = 6.02 × 10^22 [1]. Allow 6.0 × 10^22. Correct answer with no working scores 2.');
seen('4.5', 2, 'concentration', 'A student dissolved 4.0 g of sodium hydroxide in water to make 250 cm³ of solution. Calculate the concentration in g/dm³.', 'Answer 16 (g/dm³). 250 cm³ = 0.25 dm³ [1]; 4.0 ÷ 0.25 = 16 [1]. 0.016 (cm³ not converted) scores 1. Correct answer with no working scores 2.');
seen('4.6', 2, 'yield-atom-economy', 'The maximum theoretical mass of calcium oxide is 14.0 kg; the actual mass produced is 11.2 kg. Calculate the percentage yield.', 'Answer 80 (%). 11.2 ÷ 14.0 × 100 [1]; 80 [1]. 125% (inverted) scores 0. Correct answer with no working scores 2.');

page(
  part('4.7', 2, '<p>Calculate the percentage atom economy for making calcium oxide by this reaction.</p><p style="text-align:center;font-size:17px">CaCO<sub>3</sub> → CaO + CO<sub>2</sub></p>', calc('4.7', 100, 'Atom economy', '%'), 54),
  qend(4, 14),
  turn);
seen('4.7', 2, 'yield-atom-economy', 'CaCO₃ → CaO + CO₂ (Ar C = 12, O = 16, Ca = 40). Calculate the percentage atom economy for making calcium oxide.', 'Answer 56 (%). 56 ÷ 100 × 100, allow Mr of CaO ÷ total Mr of reactants [1]; 56 [1]. Allow follow through from 4.1. Correct answer with no working scores 2.');

page(
  stem(5, '<p>Copper sulfate is a soluble salt.</p><p>It can be made by reacting insoluble copper(II) oxide with dilute sulfuric acid.</p>'),
  part('5.1', 6, '<p>Describe a method to make pure, dry crystals of copper sulfate from copper(II) oxide and dilute sulfuric acid.</p>', lines('5.1', 20), 70));
seen('5.1', 6, 'making-salts', 'Copper sulfate can be made by reacting insoluble copper(II) oxide with dilute sulfuric acid. Describe a method to make pure, dry crystals of copper sulfate.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a coherent method in a logical order that would produce pure, dry crystals, with the key steps and reasons. Level 2 (3-4): the main steps, possibly not in order or with one key step missing, that would produce some crystals. Level 1 (1-2): some relevant steps, not linked; may not produce crystals. Level 0: no relevant content. Indicative content: measure a volume of dilute sulfuric acid into a beaker; warm the acid gently (water bath), not boiling; add copper(II) oxide a little at a time, stirring; until no more dissolves / black solid remains, so the oxide is in excess and all the acid has reacted; filter to remove the excess copper oxide; pour the filtrate (blue solution) into an evaporating basin; heat to evaporate some of the water / until crystals start to form (not to dryness); leave to cool and crystallise; filter or pour off the remaining solution; dry the crystals between filter paper or in a warm oven / leave to dry. Safety (eye protection) may be credited within the level but is not needed for Level 3.');

page(
  part('5.2', 1, '<p>Name the salt produced when zinc reacts with hydrochloric acid.</p>', lines('5.2', 1), 54),
  part('5.3', 2, '<p>Hydrochloric acid and ethanoic acid solutions of the same concentration have different pH values.</p><p>Explain why ethanoic acid has the higher pH.</p>', lines('5.3', 4), 54),
  part('5.4', 1, '<p>Solution <b>X</b> has a pH of 2. Solution <b>Y</b> has a pH of 4.</p><p>How many times greater is the hydrogen ion concentration in <b>X</b> than in <b>Y</b>?</p>', calc('5.4', 40, 'Number of times greater', '', true), 54));
seen('5.2', 1, 'acids-reactions', 'Name the salt produced when zinc reacts with hydrochloric acid.', 'Zinc chloride [1]. Allow ZnCl₂.');
seen('5.3', 2, 'ph-strong-weak', 'Hydrochloric acid and ethanoic acid solutions of the same concentration have different pH values. Explain why ethanoic acid has the higher pH.', 'Ethanoic acid is a weak acid / is only partially ionised (hydrochloric acid is fully ionised) [1]; so there is a lower concentration of hydrogen ions (H⁺) [1]. Do not accept “ethanoic acid is more dilute”.');
seen('5.4', 1, 'ph-strong-weak', 'Solution X has a pH of 2. Solution Y has a pH of 4. How many times greater is the hydrogen ion concentration in X than in Y?', '100 [1]. Allow 10^2.');

page(
  stem(5, '<p>A student did a titration. 25.0 cm<sup>3</sup> of sodium hydroxide solution was neutralised by 22.50 cm<sup>3</sup> of 0.100 mol/dm<sup>3</sup> sulfuric acid.</p><p style="text-align:center;font-size:17px">2NaOH + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O</p>'),
  part('5.5', 4, '<p>Calculate the concentration of the sodium hydroxide solution in mol/dm<sup>3</sup>.</p>', calc('5.5', 160, 'Concentration', 'mol/dm<sup>3</sup>'), 54),
  qend(5, 14),
  turn);
seen('5.5', 4, 'titrations', '25.0 cm³ of sodium hydroxide solution was neutralised by 22.50 cm³ of 0.100 mol/dm³ sulfuric acid. 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O. Calculate the concentration of the sodium hydroxide in mol/dm³.', 'Answer 0.18 (mol/dm³). Moles H₂SO₄ = 0.100 × 22.50 ÷ 1000 = 0.00225 [1]; moles NaOH = 2 × 0.00225 = 0.0045 [1]; concentration = 0.0045 ÷ 0.0250 [1]; = 0.18 [1]. Using a 1 : 1 ratio (0.09) scores 3. Allow follow through at each step. Correct answer with no working scores 4.');

page(
  stem(6, '<p>Metals are extracted from their ores.</p>'),
  part('6.1', 1, '<p>Aluminium cannot be extracted by heating aluminium oxide with carbon.</p><p>Give the reason why.</p>', lines('6.1', 2), 54),
  part('6.2', 2, '<p>Iron is extracted by heating iron oxide with carbon.</p><p style="text-align:center;font-size:17px">2Fe<sub>2</sub>O<sub>3</sub> + 3C → 4Fe + 3CO<sub>2</sub></p><p>Which substance is reduced? Give a reason for your answer.</p>', labelled('6.2', [['a', 'Substance', 1], ['b', 'Reason', 2]]), 54),
  part('6.3', 2, '<p>Aluminium is extracted by electrolysis of aluminium oxide dissolved in molten cryolite.</p><p>Explain why the aluminium oxide is dissolved in cryolite.</p>', lines('6.3', 4), 54));
seen('6.1', 1, 'extracting-metals', 'Aluminium cannot be extracted by heating aluminium oxide with carbon. Give the reason why.', 'Aluminium is more reactive than carbon [1]. Allow carbon is less reactive than aluminium. Do not accept aluminium is very reactive alone.');
seen('6.2', 2, 'extracting-metals', '2Fe₂O₃ + 3C → 4Fe + 3CO₂. Which substance is reduced? Give a reason.', 'Iron oxide, allow Fe₂O₃ [1]; because it loses oxygen [1]. Allow the iron (ions) gain electrons for the reason. Carbon with any reason scores 0.');
seen('6.3', 2, 'electrolysis-molten', 'Aluminium is extracted by electrolysis of aluminium oxide dissolved in molten cryolite. Explain why the aluminium oxide is dissolved in cryolite.', 'It lowers the melting point / operating temperature (aluminium oxide melts at over 2000 °C) [1]; so less energy is needed / it reduces cost [1]. Do not accept cryolite as a catalyst.');

page(
  part('6.4', 2, '<p>The positive electrodes are made of carbon. They must be replaced regularly.</p><p>Explain why.</p>', lines('6.4', 4), 54),
  part('6.5', 1, '<p>Complete the half equation for the reaction at the negative electrode.</p><p style="text-align:center;font-size:17px">Al<sup>3+</sup> + ______ → Al</p>', lines('6.5', 1), 54),
  part('6.6', 2, '<p>Zinc reacts with copper sulfate solution.</p><p style="text-align:center;font-size:17px">Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu</p><p>Explain which species is oxidised.</p>', lines('6.6', 4), 54),
  qend(6, 10));
seen('6.4', 2, 'electrolysis-molten', 'In aluminium extraction the positive electrodes are made of carbon and must be replaced regularly. Explain why.', 'Oxygen is produced at the positive electrode [1]; which reacts with the carbon to form carbon dioxide (so the electrode burns away) [1].');
seen('6.5', 1, 'electrolysis-molten', 'Complete the half equation at the negative electrode: Al³⁺ + ______ → Al.', '3e⁻ [1]. Allow 3e.');
seen('6.6', 2, 'extracting-metals', 'Zn + Cu²⁺ → Zn²⁺ + Cu. Explain which species is oxidised.', 'Zinc (atoms) [1]; because they lose electrons [1]. Allow a correct half equation Zn → Zn²⁺ + 2e⁻ for the reason. Copper ions with any reason scores 0.');

page(
  stem(7, '<p>A student electrolysed sodium chloride solution using inert electrodes.</p>'),
  part('7.1', 2, '<p>Name the product at each electrode.</p>', labelled('7.1', [['a', 'Negative electrode', 1], ['b', 'Positive electrode', 1]]), 54),
  part('7.2', 2, '<p>Explain why sodium is <b>not</b> produced at the negative electrode.</p>', lines('7.2', 4), 54),
  part('7.3', 2, '<p>Describe a test for the gas produced at the positive electrode. Give the result.</p>', lines('7.3', 4), 54),
  part('7.4', 2, '<p>The student then electrolysed copper sulfate solution.</p><p>Name the product at the positive electrode. Give a reason for your answer.</p>', lines('7.4', 4), 54),
  qend(7, 8),
  turn);
seen('7.1', 2, 'electrolysis-aqueous', 'Sodium chloride solution is electrolysed with inert electrodes. Name the product at each electrode.', 'Negative electrode: hydrogen [1]. Positive electrode: chlorine [1].');
seen('7.2', 2, 'electrolysis-aqueous', 'In the electrolysis of sodium chloride solution, explain why sodium is not produced at the negative electrode.', 'Sodium is more reactive than hydrogen [1]; so hydrogen ions (from the water) are discharged instead / gain electrons instead [1].');
seen('7.3', 2, 'electrolysis-aqueous', 'Describe a test for the gas produced at the positive electrode in the electrolysis of sodium chloride solution (chlorine), and give the result.', 'Damp (blue) litmus paper [1]; is bleached / turns white [1]. Allow turns red then white. The result mark depends on litmus or indicator paper being used; dry litmus scores 1 at most.');
seen('7.4', 2, 'electrolysis-aqueous', 'Copper sulfate solution is electrolysed with inert electrodes. Name the product at the positive electrode and give a reason.', 'Oxygen [1]; because no halide ions are present / sulfate ions are not discharged, so hydroxide ions are discharged [1]. Allow water is split.');

page(
  stem(8, `<p>A student investigated the temperature change when sodium hydroxide solution was added to hydrochloric acid.</p><p>The student added 5.0 cm<sup>3</sup> portions of sodium hydroxide solution to 30 cm<sup>3</sup> of acid in a polystyrene cup and recorded the highest temperature after each addition.</p><p><b>Table 3</b> shows the results.</p>${table(3, ['Volume of sodium hydroxide added in cm³', 'Highest temperature in °C'], [['0', '19.0'], ['5', '21.3'], ['10', '23.6'], ['15', '25.9'], ['20', '27.8'], ['25', '27.0'], ['30', '26.2'], ['35', '25.4'], ['40', '24.6']])}`));

page(
  part('8.1', 3, '<p>Complete <b>Figure 2</b>.</p><p>You should:</p><ul class="meth"><li>plot the data from <b>Table 3</b></li><li>draw <b>two</b> straight lines of best fit.</li></ul>', fig(2, grid2()), 50));
seen('8.1', 3, 'exo-endo', 'Complete Figure 2: a grid with volume of sodium hydroxide added (0 to 40 cm³) on the x-axis and highest temperature (18 to 32 °C) on the y-axis. Plot Table 3: (0, 19.0), (5, 21.3), (10, 23.6), (15, 25.9), (20, 27.8), (25, 27.0), (30, 26.2), (35, 25.4), (40, 24.6), and draw two straight lines of best fit.', 'All nine points correct, each within half a small square (0.5 cm³, 0.25 °C) [2]; seven or eight points correct [1]. Two straight lines of best fit, one through the rising points (0 to 15 cm³) and one through the falling points (25 to 40 cm³), extended to cross [1]. Do not accept a curve, or points joined dot to dot.');

page(
  part('8.2', 1, '<p>Use your graph to find the volume of sodium hydroxide solution that exactly neutralised the acid.</p>', calc('8.2', 30, 'Volume', 'cm<sup>3</sup>'), 54),
  part('8.3', 2, '<p>Explain why the temperature decreased after this volume.</p>', lines('8.3', 4), 54),
  stem(8, `<p><b>Figure 1</b> shows the reaction profile for the reaction.</p>${fig(1, fig1)}`),
  part('8.4', 1, '<p>Which arrow shows the activation energy?</p>', ticks('8.4', ['A', 'B', 'C']), 30));
seen('8.2', 1, 'exo-endo', 'Use the graph of highest temperature against volume of sodium hydroxide (two straight lines crossing; rising from 19.0 °C at 0 cm³ by about 2.3 °C per 5 cm³, falling from 27.0 °C at 25 cm³ by 0.8 °C per 5 cm³) to find the volume that exactly neutralised the acid.', 'Answer 19 to 21 (cm³), read from where their two lines cross [1]. Allow follow through from their lines in 8.1.');
seen('8.3', 2, 'exo-endo', 'In the neutralisation temperature practical, explain why the temperature decreased after the neutralisation volume.', 'All the acid had reacted / no acid left, so no more reaction (no more energy released) [1]; the (cooler) sodium hydroxide added absorbed energy / cooled the mixture, allow energy lost to the surroundings [1].');
seen('8.4', 1, 'exo-endo', 'Figure 1 is an exothermic reaction profile. Arrow A goes from the reactants level up to the peak; arrow B goes from the reactants level down to the products level; arrow C goes from the peak straight down to the products level. Which arrow shows the activation energy? Tick one: A / B / C.', 'A [1].');

page(
  stem(8, '<p>Hydrogen burns in oxygen.</p><p style="text-align:center;font-size:17px">2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O</p><p><b>Table 4</b> shows some bond energies.</p>' + table(4, ['Bond', 'H–H', 'O=O', 'O–H'], [['Bond energy in kJ/mol', '436', '498', '464']])),
  part('8.5', 3, '<p>Calculate the overall energy change for the reaction.</p>', calc('8.5', 150, 'Energy change', 'kJ/mol'), 54),
  part('8.6', 2, '<p>Explain, in terms of bonds, why the reaction is exothermic.</p>', lines('8.6', 4), 54),
  qend(8, 12),
  turn);
seen('8.5', 3, 'bond-energies', '2H₂ + O₂ → 2H₂O. Bond energies: H–H 436, O=O 498, O–H 464 kJ/mol. Calculate the overall energy change for the reaction.', 'Answer −486 (kJ/mol). Bonds broken: (2 × 436) + 498 = 1370 [1]; bonds made: 4 × 464 = 1856 [1]; 1370 − 1856 = −486 [1]. +486 scores 2. Using one O–H per water (2 × 464 = 928, giving +442) scores 1 for the bonds broken. Correct answer with no working scores 3.');
seen('8.6', 2, 'bond-energies', '2H₂ + O₂ → 2H₂O. Explain, in terms of bonds, why the reaction is exothermic.', 'Energy is needed to break bonds and released when bonds form [1]; more energy is released forming the new bonds (O–H) than is needed to break the bonds (H–H and O=O) [1]. Do not accept “breaking bonds releases energy” (0).');

page(
  stem(9, `<p>Hydrogen fuel cells and rechargeable batteries can both be used to power electric cars.</p><p><b>Table 5</b> shows some information.</p>${table(5, ['', 'Hydrogen fuel cell car', 'Battery car'], [['Time to refuel or recharge', '5 minutes', '30 minutes to 10 hours'], ['Range in km', '600', '400'], ['Product made while driving', 'water', 'none'], ['Where the energy comes from', 'hydrogen, mostly made from natural gas', 'electricity from the grid'], ['Number of public filling or charging points in the UK', 'fewer than 20', 'over 60 000']])}`),
  part('9.1', 6, '<p>Evaluate the use of hydrogen fuel cells compared with rechargeable batteries to power cars.</p><p>Use <b>Table 5</b> and your own knowledge.</p>', lines('9.1', 20), 70),
  qend(9, 6),
  '<div class="over">END OF QUESTIONS</div>');
seen('9.1', 6, 'cells-fuel-cells', 'Table 5 (hydrogen fuel cell car / battery car): time to refuel or recharge 5 minutes / 30 minutes to 10 hours; range 600 km / 400 km; product made while driving water / none; energy from hydrogen mostly made from natural gas / electricity from the grid; public filling or charging points in the UK fewer than 20 / over 60 000. Evaluate the use of hydrogen fuel cells compared with rechargeable batteries to power cars.',
  'LEVEL OF RESPONSE. Level 3 (5-6): a detailed evaluation with advantages and disadvantages of both, using the table and own knowledge, with a justified conclusion. Level 2 (3-4): some advantages and / or disadvantages of both, with some comparison; conclusion may be missing or not justified. Level 1 (1-2): simple statements about one or both, little comparison. Level 0: no relevant content. Indicative content. Fuel cells for: much faster to refuel; longer range; only product is water, no pollutants at the point of use; do not need recharging, keep working while fuel is supplied; no toxic metal compounds to dispose of; fewer parts, last longer. Fuel cells against: hydrogen is a flammable / explosive gas, hard to store, needs high pressure or large tanks; mostly made from natural gas (fossil fuel), releasing carbon dioxide, so not pollution-free overall (or made by electrolysis using electricity that may come from fossil fuels); very few filling stations. Batteries for: many charging points, can charge at home; easy to store energy; grid electricity can come from renewables. Batteries against: long recharge time; shorter range; limited number of recharge cycles; contain toxic chemicals, disposal problems; electricity may be generated from fossil fuels. Conclusion: any justified judgement.');

// the periodic table a student is given in the exam (first four periods)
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
  title: 'Practice Paper 1', subject: 'chemistry', heading: 'Chemistry', ref: 'LM-C1H', tier: 'Higher Tier &nbsp; Paper 1', time: '1 hour 45 minutes', total: 100,
  markerTitle: 'Practice Paper 1: Chemistry, Paper 1, Higher Tier (AQA GCSE 8462)',
  materials: '<li>a ruler</li><li>a scientific calculator</li><li>the Periodic Table (the last page of this paper).</li>',
  longAnswers: '<b>05.1</b> and <b>09.1</b>', covers: 'Atomic structure and the periodic table, Bonding, structure and the properties of matter, Quantitative chemistry, Chemical changes, and Energy changes',
  backName: 'chemistryPractice1', backConst: 'CHEMISTRY_PRACTICE_1',
});
