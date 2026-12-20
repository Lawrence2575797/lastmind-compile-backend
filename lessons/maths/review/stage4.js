const { N, P } = require('./kit');
module.exports = {
  // angles-polygons
  'an.facts': N('Angles on a straight line are `x`, `2x` and `3x`. Find `x`.', 180 / 6, { unit: '°', w: { '60': 'Divided 180 by 3 instead of by 6', '90': 'Used 90° for a straight line' } }),
  'an.parallel': N('Two parallel lines are cut by a straight line. One angle between the parallel lines is `65°`. Find the angle between the parallel lines on the same side of the cutting line, next to it.', 180 - 65, { unit: '°', w: { '65': 'Used alternate angles', '25': 'Used 90°' } }),
  'an.triangle': N('An isosceles triangle has two equal angles of `72°`. Find the third angle.', 180 - 144, { unit: '°', w: { '108': 'Took away only one of the 72° angles', '72': 'Said all three angles are equal' } }),
  'an.algebra': N('The angles of a quadrilateral are `x`, `x+20`, `2x` and `x+40` degrees. Find `x`.', (360 - 60) / 5, { w: { '72': 'Divided 360 by 5 and ignored the +20 and +40', '40': 'Used 180° instead of 360°' } }),
  'an.interior': N('Find the size of one interior angle of a regular octagon.', (6 * 180) / 8, { unit: '°', w: { '1080': 'Gave the sum of the angles', '45': 'Gave the exterior angle' } }),
  'an.exterior': N('An exterior angle of a regular polygon is `24°`. How many sides does it have?', 360 / 24, { w: { '156': 'Gave the interior angle', '24': 'Gave the angle again' } }),
  // pythagoras
  'py.hyp': P('A right-angled triangle has sides `9`, `40` and `41`. Which is the hypotenuse?', '`41`', [['`9`', 'Chose the shortest side'], ['`40`', 'Chose the middle side']]),
  'py.find': N('A right-angled triangle has shorter sides `9` cm and `12` cm. Find the hypotenuse, in cm.', 15, { unit: 'cm', w: { '21': 'Added the two sides', '225': 'Did not take the square root' } }),
  'py.short': N('A ladder `2.5` m long reaches `2.4` m up a wall. How far is its foot from the wall, in m?', 0.7, { unit: 'm', w: { '0.49': 'Did not take the square root', '3.5': 'Added the squares and made an error' } }),
  'py.coord': N('Find the distance from `P(-2, 1)` to `Q(4, 9)`.', 10, { w: { '14': 'Added the differences instead of using Pythagoras', '100': 'Did not take the square root' } }),
  'py.split': N('An isosceles triangle has equal sides `13` cm and a base of `10` cm. Find its height, in cm.', 12, { unit: 'cm', w: { '8.31': 'Used the whole base instead of half of it', '144': 'Did not take the square root' } }),
  'py.converse': P('Is a triangle with sides `8`, `15` and `17` right-angled?', 'Yes, because `8^2+15^2=17^2`', [['No, because `8+15≠17`', 'Added the sides instead of squaring them'], ['No, because `8^2+17^2≠15^2`', 'Did not use the longest side as the hypotenuse']]),
  // arcs-sectors
  'ci.parts': N('A circle has radius `4.5` cm. What is its diameter, in cm?', 9, { unit: 'cm', w: { '2.25': 'Halved instead of doubling' } }),
  'ci.circ': N('Find the circumference of a circle with diameter `8` cm, to `1` decimal place.', Math.PI * 8, { unit: 'cm', tol: 0.05, w: { '50.3': 'Used 2π times the diameter', '201.1': 'Used the area formula with the diameter' } }),
  'ci.area': N('Find the area of a circle with radius `6` cm, to `1` decimal place.', Math.PI * 36, { unit: 'cm²', tol: 0.05, w: { '37.7': 'Found the circumference', '226.2': 'Used 2πr²' } }),
  'ci.fraction': N('A sector has angle `45°`. What fraction of the whole circle is it?', 1 / 8, { w: { '1/45': 'Put 1 over the angle', '1/4': 'Used 180° instead of 360°' } }),
  'ci.arc': N('A sector has radius `6` cm and angle `60°`. Find its arc length, to `1` decimal place.', (60 / 360) * 2 * Math.PI * 6, { unit: 'cm', tol: 0.05, w: { '18.8': 'Used one half instead of one sixth', '37.7': 'Gave the whole circumference' } }),
  'ci.back': N('A sector has arc length `5π` cm and angle `100°`. Find the radius, in cm.', (5 * 360) / (100 * 2), { unit: 'cm', w: { '18': 'Used πr instead of 2πr for the circumference', '4.5': 'Divided by 4 instead of 2' } }),
  // volume-surface-area
  'vs.area': N('A trapezium has parallel sides `7` cm and `11` cm, and a perpendicular height of `5` cm. Find its area, in cm².', ((7 + 11) / 2) * 5, { unit: 'cm²', w: { '385': 'Multiplied all three numbers', '90': 'Forgot to halve' } }),
  'vs.units': N('How many cm³ are in `1` m³?', 1000000, { w: { '100': 'Used the length conversion', '1000': 'Used 10³ instead of 100³' } }),
  'vs.prism': N('A triangular prism has a cross-section of area `12` cm² and a length of `9` cm. Find its volume, in cm³.', 12 * 9, { unit: 'cm³', w: { '21': 'Added the numbers', '54': 'Halved the answer' } }),
  'vs.surface': N('Find the total surface area of a closed cuboid `3` cm by `4` cm by `5` cm, in cm².', 2 * (12 + 15 + 20), { unit: 'cm²', w: { '60': 'Found the volume', '47': 'Forgot to double' } }),
  'vs.cone': N('A sphere has radius `6` cm. Find its volume, to `1` decimal place.', (4 / 3) * Math.PI * 216, { unit: 'cm³', tol: 0.05, w: { '452.4': 'Used the surface area formula', '226.2': 'Used the formula for a cone' } }),
  'vs.slant': N('A cone has radius `5` cm and perpendicular height `12` cm. Find its slant height, in cm.', 13, { unit: 'cm', w: { '10.9': 'Subtracted the squares instead of adding', '17': 'Added the lengths' } }),
  'vs.compound': N('A solid cube of side `6` cm is melted and recast as a cuboid with a square base of side `3` cm. How tall is the cuboid, in cm?', 216 / 9, { unit: 'cm', w: { '6': 'Kept the side of the cube', '72': 'Divided by 3 instead of by 9' } }),
  // congruence-similarity
  'cs.cong': P('Triangle `ABC` has `AB=6`, `BC=8` and `AC=10`. Triangle `PQR` has `PQ=6`, `QR=8` and `PR=10`. Are they congruent?', 'Yes, because all three sides match', [['No, they are only similar', 'Thought equal angles had to be given as well'], ['There is not enough information', 'Did not see that three matching sides is enough']]),
  'cs.aaa': P('Two triangles have all three angles equal. Which is always true?', 'They are similar', [['They are congruent', 'Equal angles do not fix the size'], ['They have equal areas', 'Similar triangles can be different sizes']]),
  'cs.scale': N('Two similar triangles: the smaller has sides `6`, `8` and `10` cm. The larger has a shortest side of `9` cm. Find its longest side, in cm.', 15, { unit: 'cm', w: { '13': 'Added the same amount to each side', '12': 'Found the middle side instead' } }),
  'cs.nested': N('In triangle `ABC`, `D` is on `AB` and `E` is on `AC`, with `DE` parallel to `BC`. `AD=3` cm, `AB=9` cm and `DE=4` cm. Find `BC`, in cm.', 12, { unit: 'cm', w: { '1.33': 'Divided by the scale factor instead of multiplying', '7': 'Added the difference of the sides' } }),
  'cs.area': N('Two similar shapes have lengths in the ratio `2:5`. The smaller has area `12` cm². Find the area of the larger, in cm².', 12 * 6.25, { unit: 'cm²', w: { '30': 'Used the length ratio instead of its square', '48': 'Used a scale factor of 2' } }),
  'cs.volume': N('Two similar solids have lengths in the ratio `1:3`. The smaller has volume `10` cm³. Find the volume of the larger, in cm³.', 270, { unit: 'cm³', w: { '30': 'Used the length ratio', '90': 'Used the area ratio' } }),
  // circle-theorems
  'ct.centre': N('`A`, `B` and `C` are on a circle with centre `O`. Angle `ACB=40°`, with `C` on the major arc. Find angle `AOB`.', 80, { unit: '°', w: { '20': 'Halved instead of doubling', '140': 'Took 40 from 180' } }),
  'ct.same': N('`A`, `B`, `C` and `D` are on a circle, with `C` and `D` on the same side of chord `AB`. Angle `ACB=55°`. Find angle `ADB`.', 55, { unit: '°', w: { '125': 'Used opposite angles of a cyclic quadrilateral', '110': 'Doubled it' } }),
  'ct.semi': N('`PQ` is a diameter of a circle and `R` is on the circle. Angle `RPQ=34°`. Find angle `PQR`.', 56, { unit: '°', w: { '146': 'Took 34 from 180', '90': 'Gave the angle in the semicircle' } }),
  'ct.cyclic': N('`ABCD` is a cyclic quadrilateral. Angle `B=95°`. Find angle `D`, opposite `B`.', 85, { unit: '°', w: { '95': 'Said opposite angles are equal', '265': 'Took 95 from 360' } }),
  'ct.tangent': N('A tangent touches a circle at `T`. `O` is the centre and `P` is on the tangent. Angle `OPT=32°`. Find angle `TOP`.', 58, { unit: '°', w: { '148': 'Took 32 from 180', '32': 'Gave the angle in the question' } }),
  'ct.alt': N('A tangent touches a circle at `A`. The chord `AB` makes an angle of `62°` with the tangent. `C` is on the circle in the alternate segment. Find angle `ACB`.', 62, { unit: '°', w: { '118': 'Took 62 from 180', '31': 'Halved it' } }),
};
