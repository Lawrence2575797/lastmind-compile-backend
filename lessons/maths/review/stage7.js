const { N, P } = require('./kit');
const d = (x) => (x * Math.PI) / 180, r1 = (x) => Math.round(x * 10) / 10;
const deg = (x) => (x * 180) / Math.PI;
const sinB = (12 * Math.sin(d(40))) / 9;
module.exports = {
  // surds
  'sd.rules': N('Work out `√7×√7`.', 7, { w: { '49': 'Squared the 7 instead of the root', '14': 'Added instead of multiplying' } }),
  'sd.simplify': { k: 'expr', q: 'Simplify `√98`.', a: '7√2', form: 'surd', formMis: 'D-SQFACT', w: { '49√2': ['D-SQFACT', 'Did not root the square'], '2√49': ['D-SQFACT', 'Not simplified'] } },
  'sd.collect': { k: 'expr', q: 'Simplify `√75+√27`.', a: '8√3', form: 'surd', w: { '√102': [null, 'Added under the root'], '5√3+27': [null, 'Only simplified one of them'] } },
  'sd.expand': { k: 'expr', q: 'Expand and simplify `(√5+1)^2`.', a: '6+2√5', form: 'surd', w: { '6': [null, 'Left out the middle term'], '5+1': [null, 'Squared each term only'] } },
  'sd.rational': { k: 'expr', q: 'Rationalise the denominator of `10/√5`.', a: '2√5', form: 'surd', formMis: 'D-RAT', w: { '10√5': ['D-RAT', 'Multiplied the top only'], '10√5/25': ['D-RAT', 'Used √5 × √5 = 25'] } },
  'sd.conj': { k: 'expr', q: 'Rationalise the denominator of `6/(2-√2)`.', a: '6+3√2', w: { '12+6√2': [null, 'Did not divide by 2'], '6-3√2': [null, 'Used the wrong sign in the bracket'] } },
  // trigonometry
  'tg.label': P('In a right-angled triangle, which side is next to the angle `θ` but is not the hypotenuse?', 'The adjacent', [['The opposite', 'The opposite faces the angle'], ['The hypotenuse', 'The hypotenuse is the longest side']]),
  'tg.choose': P('You know the adjacent and the hypotenuse and want the angle. Which ratio?', '`cos`', [['`sin`', 'Used the opposite'], ['`tan`', 'Ignored the hypotenuse']]),
  'tg.side': N('A right-angled triangle has hypotenuse `9` cm and angle `28°`. Find the side opposite `28°`, to `1` decimal place.', r1(9 * Math.sin(d(28))), { unit: 'cm', tol: 0.05, w: { [r1(9 * Math.cos(d(28)))]: 'Used cos instead of sin' } }),
  'tg.bottom': N('The side opposite `25°` is `6` cm. Find the hypotenuse, to `1` decimal place.', r1(6 / Math.sin(d(25))), { unit: 'cm', tol: 0.05, w: { [r1(6 * Math.sin(d(25)))]: 'Multiplied instead of dividing' } }),
  'tg.angle': N('A right-angled triangle has opposite `9` cm and hypotenuse `12` cm. Find the angle, to `1` decimal place.', r1(deg(Math.asin(0.75))), { unit: '°', tol: 0.05, w: { [r1(deg(Math.acos(0.75)))]: 'Used cos⁻¹ instead of sin⁻¹' } }),
  'tg.exact': P('What is the exact value of `cos60°`?', '`1/2`', [['`√3/2`', 'Mixed it up with sin 60°'], ['`√2/2`', 'Mixed it up with cos 45°'], ['`1`', 'Mixed it up with cos 0°']]),
  'tg.elev': N('From `20` m away on level ground, the angle of elevation to the top of a tower is `25°`. How tall is the tower, to `1` decimal place?', r1(20 * Math.tan(d(25))), { unit: 'm', tol: 0.05, w: { [r1(20 / Math.tan(d(25)))]: 'Divided instead of multiplying' } }),
  // trig-3d
  'td.diag': N('A cuboid has base `5` cm by `12` cm. How long is the diagonal across the base?', 13, { unit: 'cm', w: { '17': 'Added the sides', '169': 'Did not take the square root' } }),
  'td.long': N('A cuboid is `2` cm by `3` cm by `6` cm. Find its longest diagonal.', 7, { unit: 'cm', w: { '6.7': 'Used only two edges', '11': 'Added the sides' } }),
  'td.plane': N('A cuboid is `4` by `3` by `12` cm. Find the angle between the longest diagonal and the base, to `1` decimal place.', r1(deg(Math.atan(12 / 5))), { unit: '°', tol: 0.05, w: { [r1(deg(Math.atan(5 / 12)))]: 'Used the ratio the wrong way up' } }),
  'td.pyramid': N('A pyramid has a square base `8` cm by `8` cm with its apex `6` cm vertically above the centre. Find the length of a sloping edge, to `1` decimal place.', r1(Math.sqrt(32 + 36)), { unit: 'cm', tol: 0.05, w: { '10': 'Used half the side instead of half the diagonal', '8.5': 'Used the wrong half length' } }),
  // constructions-loci
  'cl.bisect': P('Points the same distance from two straight lines that cross lie on', 'the angle bisector', [['the perpendicular bisector', 'That is for two points'], ['a circle', 'A circle is for one point']]),
  'cl.locus': P('The locus of points less than `4` cm from a point `P` is', 'the inside of a circle of radius `4` cm', [['a circle of radius `4` cm only', 'That is “exactly 4 cm”'], ['a straight line', 'A line is not at a fixed distance from a point']]),
  'cl.region': P('A sprinkler waters everywhere within `6` m of a post. Where does it water?', 'Inside and on a circle of radius `6` m', [['Only on the circle', 'That would only be exactly 6 m away'], ['A square of side `6` m', 'Equal distance from a point makes a circle']]),
  'cl.bearing': N('What is the bearing of due south?', 180, { unit: '°', w: { '0': 'Gave due north', '270': 'Gave due west' } }),
  'cl.back': N('The bearing of `B` from `A` is `130°`. What is the bearing of `A` from `B`?', 310, { unit: '°', w: { '130': 'Kept the same bearing', '50': 'Took it from 180', '230': 'Took it from 360' } }),
  'cl.trip': N('A ship sails `5` km north, then `12` km west. How far is it from the start?', 13, { unit: 'km', w: { '17': 'Added the distances', '169': 'Did not take the square root' } }),
  // trig-graphs
  'tw.circle': N('Using the symmetry of the sine graph, `sin120°` equals `sin` of which angle between `0°` and `90°`?', 60, { unit: '°', w: { '30': 'Subtracted 90°', '120': 'Did not use the symmetry' } }),
  'tw.shape': P('What is the smallest value `cosx` can take?', '`-1`', [['`0`', 'Thought it stopped at 0'], ['`-2`', 'Thought the height was 2']]),
  'tw.tan': P('For `0°<x<180°`, at which value of `x` does `y=tanx` have no value?', '`90°`', [['`45°`', 'tan 45° = 1'], ['`180°`', 'tan 180° = 0']]),
  'tw.solve': N('Solve `tanx=1` for `0°≤x≤360°`.', [45, 225], { unit: '°', w: { '45': 'Gave only the calculator answer', '45,315': 'Used the cosine symmetry' } }),
  'tw.neg': N('Solve `tanx=-1` for `0°≤x≤360°`.', [135, 315], { unit: '°', w: { '135': 'Only gave one answer', '45,225': 'Ignored the minus sign' } }),
  // sine-cosine-rules
  'sc.which': P('You know two angles and one side and want another side. Which rule?', 'The sine rule', [['The cosine rule', 'The cosine rule needs two sides and the angle between them'], ['Pythagoras', 'Pythagoras only works in a right-angled triangle']]),
  'sc.sine': N('In triangle `ABC`, `a=8` cm, `A=35°` and `B=70°`. Find `b`, to `1` decimal place.', r1((8 * Math.sin(d(70))) / Math.sin(d(35))), { unit: 'cm', tol: 0.05, w: { [r1((8 * Math.sin(d(35))) / Math.sin(d(70)))]: 'Turned the sine rule upside down' } }),
  'sc.ambig': N('`a=9`, `A=40°` and `b=12`. Find both possible values of `B`, to `1` decimal place.', [r1(deg(Math.asin(sinB))), r1(180 - deg(Math.asin(sinB)))], { unit: '°', tol: 0.05, w: { [r1(deg(Math.asin(sinB)))]: 'Gave only the calculator answer' } }),
  'sc.cos': N('`b=5`, `c=9` and `A=60°`. Find `a`, to `1` decimal place.', r1(Math.sqrt(61)), { unit: 'cm', tol: 0.05, w: { '10.3': 'Left out the −2bc cos A part' } }),
  'sc.cosangle': N('A triangle has sides `6`, `8` and `11`. Find its largest angle, to `1` decimal place.', r1(deg(Math.acos((36 + 64 - 121) / 96))), { unit: '°', tol: 0.05, w: { [r1(180 - deg(Math.acos((36 + 64 - 121) / 96)))]: 'Lost the minus sign in cos C' } }),
  'sc.area': N('A triangle has sides `6` cm and `9` cm with `50°` between them. Find its area, to `1` decimal place.', r1(27 * Math.sin(d(50))), { unit: 'cm²', tol: 0.05, w: { [r1(54 * Math.sin(d(50)))]: 'Forgot to halve' } }),
  'sc.segment': N('A circle has radius `8` cm. A chord cuts off a sector of `90°`. Find the area of the segment, to `2` decimal places.', Math.round((16 * Math.PI - 32) * 100) / 100, { unit: 'cm²', tol: 0.005, w: { '50.27': 'Gave the whole sector', '32': 'Gave the triangle' } }),
};
