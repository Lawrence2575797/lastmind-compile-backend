const { N, P } = require('./kit');
module.exports = {
  // straight-lines
  'sl.read': N('For `y=3x-7`, give the gradient and the `y`-intercept. Type them like `m, c`.', [3, -7], { ord: true, w: { '-7,3': 'Swapped the gradient and intercept', '3,7': 'Lost the sign of the intercept' } }),
  'sl.grad': N('Find the gradient of the line through `(2, 9)` and `(5, 0)`.', -3, { w: { '3': 'Lost the sign', '-1/3': 'Divided run by rise' } }),
  'sl.form': N('Find the gradient of the line `3y=12x-6`.', 4, { w: { '12': 'Did not divide everything by 3', '-2': 'Gave the intercept' } }),
  'sl.equation': { k: 'expr', q: 'Find the equation of the line through `(0, 4)` and `(2, 10)`. Type it as `y=...`.', a: '3x+4', w: { 'y=3x+10': ['L-FINDC', 'Used the other y value as c'], 'y=4x+3': [null, 'Swapped the gradient and intercept'], 'y=x+4': [null, 'Used the wrong gradient'] } },
  'sl.perp': N('What is the gradient of a line perpendicular to `y=-4x+3`?', 0.25, { w: { '4': 'Only changed the sign', '-0.25': 'Only turned it upside down' } }),
  'sl.mid': N('Find the midpoint of `(-2, 5)` and `(6, -1)`. Type it like `x, y`.', [2, 2], { ord: true, w: { '4,6': 'Subtracted instead of adding', '8,4': 'Did not halve' } }),
  // inequalities
  'iq.read': N('List the integers that satisfy `-3<x≤2`.', [-2, -1, 0, 1, 2], { w: { '-3,-2,-1,0,1,2': 'Included -3', '-2,-1,0,1': 'Left out 2' } }),
  'iq.solve': P('Solve `4x+3≤19`.', '`x≤4`', [['`x≥4`', 'Reversed the sign without a reason'], ['`x≤22`', 'Added 3 instead of taking it away'], ['`x≤5.5`', 'Divided before removing the 3']]),
  'iq.neg': P('Solve `7-3x<1`.', '`x>2`', [['`x<2`', 'Did not reverse the sign when dividing by a negative'], ['`x>-2`', 'Lost the sign of the answer'], ['`x<-2`', 'Made both errors']]),
  'iq.double': P('Solve `2<3x-1≤8`.', '`1<x≤3`', [['`3<x≤9`', 'Did not divide by 3'], ['`1≤x<3`', 'Swapped which end is included'], ['`0.33<x≤2.33`', 'Divided before adding 1']]),
  'iq.region': P('The region `y≥x-2` is drawn. What is the boundary line like?', 'Solid', [['Dotted', 'Dotted is for < or >'], ['Curved', 'The boundary of a linear inequality is a straight line']]),
  // simultaneous-linear
  'sm.meaning': P('Which pair satisfies both `x+y=9` and `x-y=3`?', '`x=6, y=3`', [['`x=3, y=6`', 'Swapped x and y'], ['`x=5, y=4`', 'Only satisfies the first'], ['`x=7, y=2`', 'Only satisfies the first']]),
  'sm.elim': N('Solve `2x+y=13` and `x+y=8`. Type it like `x, y`.', [5, 3], { ord: true, w: { '21,-8': 'Added instead of subtracting', '3,5': 'Swapped x and y' } }),
  'sm.match': N('Solve `2x+3y=13` and `5x-2y=4`. Type it like `x, y`.', [2, 3], { ord: true, w: { '3,2': 'Swapped x and y', '1,3.67': 'Matched without multiplying the right-hand side' } }),
  'sm.subst': N('Solve `y=x+3` and `2x+y=15`. Type it like `x, y`.', [4, 7], { ord: true, w: { '7,4': 'Swapped x and y', '5,8': 'Substituted without brackets or made an arithmetic slip' } }),
  'sm.words': N('`3` pens and `2` rulers cost `£7`. `2` pens and `1` ruler cost `£4.50`. Find the price of a pen, in pounds.', 2, { w: { '0.5': 'Found the price of a ruler', '1.5': 'Found a wrong value from the equations' } }),
  'sm.graph': P('The lines `y=x+2` and `y=3x-4` are drawn. How many solutions do the simultaneous equations have?', 'One, where they cross', [['None, because they are parallel', 'These lines have different gradients'], ['Infinitely many', 'That is only true for the same line']]),
  // scatter-graphs
  'sg.type': P('As the temperature goes up, sales of hot chocolate go down. This is', 'negative correlation', [['positive correlation', 'Both go the same way for positive correlation'], ['no correlation', 'There is a clear link']]),
  'sg.cause': P('Shoe size and reading score are positively correlated for children. Does bigger shoe size cause better reading?', 'No, older children have both', [['Yes, correlation proves it', 'Correlation is not proof of cause'], ['Yes, because the line is straight', 'A straight line does not show cause']]),
  'sg.fit': P('A line of best fit must', 'follow the trend, with points on both sides', [['go through the origin', 'It only does if the data suggests it'], ['join the first and last points', 'It should use all of the data']]),
  'sg.extrap': P('Data covers ages `10` to `16`. Using the line to predict for age `40` is', 'extrapolation, and not reliable', [['interpolation, and reliable', 'Interpolation stays inside the data'], ['interpolation, and not reliable', 'Going outside the data is extrapolation']]),
  'sg.meaning': P('A line of best fit for cost `y` (£) against distance `x` (km) is `y=2+0.8x`. What does `0.8` mean?', 'Each extra km adds about £0.80', [['The cost for 0 km is £0.80', 'That is the intercept'], ['The cost of 8 km is £0.80', 'It is a rate, not a total']]),
  // reciprocal-graphs
  'rg.table': N('For `y=24/x`, find `y` when `x=2, 3, 4, 6, 8`. Type them like `a, b, c, d, e`.', [12, 8, 6, 4, 3], { ord: true, w: { '48,72,96,144,192': 'Multiplied instead of dividing', '12,8,6,4,6': 'Made an error at x=8' } }),
  'rg.zero': P('What happens to `y=5/x` at `x=0`?', 'There is no value, because you cannot divide by 0', [['`y=0`', 'Dividing by 0 does not give 0'], ['`y=5`', 'The 5 is not the value at x=0']]),
  'rg.sign': P('Where are the two branches of `y=7/x`?', 'In the top right and bottom left', [['In the top left and bottom right', 'That is for a negative k'], ['Both above the x-axis', 'One branch is below']]),
  'rg.k': N('A curve `y=k/x` passes through `(4, 6)`. Find `y` when `x=8`.', 3, { w: { '12': 'Doubled y when x doubled', '48': 'Multiplied by 8' } }),
  'rg.which': P('A graph is a curve with two branches that never touch the axes. The relationship is', 'inverse proportion', [['direct proportion', 'Direct proportion is a straight line through the origin'], ['no relationship', 'It is a clear relationship']]),
  // circle-equation
  'ce.eq': P('A point `(x, y)` is `7` from the origin. Which equation must it satisfy?', '`x^2+y^2=49`', [['`x^2+y^2=7`', 'Forgot to square the radius'], ['`x+y=7`', 'Added instead of using Pythagoras'], ['`x^2+y^2=14`', 'Doubled the radius']]),
  'ce.radius': N('What is the radius of `x^2+y^2=81`?', 9, { w: { '81': 'Gave the number in the equation', '40.5': 'Halved the number' } }),
  'ce.on': P('Is `(5, 12)` on the circle `x^2+y^2=169`?', 'Yes, because `25+144=169`', [['No, because `5+12≠13`', 'Added the coordinates without squaring'], ['No, because `25+144≠13`', 'Forgot that the right side is r squared']]),
  'ce.tangent': N('The point `(4, 3)` is on `x^2+y^2=25`. What is the gradient of the tangent there?', -4 / 3, { w: { '0.75': 'Gave the gradient of the radius', '4/3': 'Lost the sign' } }),
  // transformations
  'tf.translate': N('The point `(-1, 4)` is translated by the vector with top `5` and bottom `-6`. Where does it land? Type it like `x, y`.', [4, -2], { ord: true, w: { '-6,10': 'Subtracted the vector', '4,10': 'Added the bottom number with the wrong sign' } }),
  'tf.reflect': N('Reflect `(5, 2)` in the line `y=4`. Type the image like `x, y`.', [5, 6], { ord: true, w: { '5,-2': 'Reflected in the x-axis', '3,2': 'Reflected in a vertical line' } }),
  'tf.rotate': N('Rotate `(2, 3)` by `90°` anticlockwise about the origin. Type the image like `x, y`.', [-3, 2], { ord: true, w: { '3,-2': 'Rotated clockwise', '-2,-3': 'Rotated through 180°' } }),
  'tf.enlarge': N('Enlarge `(4, 3)` by scale factor `3` from the centre `(2, 1)`. Type the image like `x, y`.', [8, 7], { ord: true, w: { '12,9': 'Enlarged from the origin', '6,4': 'Added 2 instead of multiplying' } }),
  'tf.negative': N('Enlarge `(3, 2)` by scale factor `-1` from the centre `(1, 1)`. Type the image like `x, y`.', [-1, 0], { ord: true, w: { '5,3': 'Used scale factor 2', '3,2': 'Left the point where it was' } }),
  'tf.describe': P('Which two things fully describe an enlargement?', 'the scale factor and the centre', [['only the scale factor', 'The centre is needed too'], ['the angle and the centre', 'That is for a rotation']]),
  // vectors
  'vc.column': N('Work out `3×(2, 1)-(4, -2)` as column vectors, top first. Type it like `a, b`.', [2, 5], { ord: true, w: { '10,1': 'Added instead of subtracting', '2,1': 'Left out the multiplication by 3' } }),
  'vc.mag': N('Find the length (magnitude) of the vector with top `5` and bottom `12`.', 13, { w: { '17': 'Added the components', '169': 'Did not take the square root' } }),
  'vc.journey': { k: 'expr', q: '`OP=p` and `OQ=q`. Find the vector `QP` in terms of `p` and `q`.', a: 'p-q', w: { 'q-p': ['W-ORDER', 'Went the wrong way'], 'p+q': ['W-AGAINST', 'Added going against the arrow'] } },
  'vc.ab': { k: 'expr', q: '`OA=3a` and `OB=2a+b`. Find `AB`.', a: 'b-a', w: { 'a-b': ['W-ORDER', 'Went the wrong way'], '5a+b': ['W-AGAINST', 'Added going against the arrow'] } },
  'vc.ratio': { k: 'expr', q: '`OA=a` and `OB=b`. `M` is on `AB` with `AM:MB=2:1`. Find `OM`.', a: 'a+2/3(b-a)', w: { 'a+1/3(b-a)': ['W-RATIO', 'Used the wrong fraction of AB'], 'a+2(b-a)': ['W-RATIO', 'Used the ratio number, not the fraction'] } },
  'vc.parallel': P('Is `6a-9b` parallel to `2a-3b`?', 'Yes, because it is `3` times as big', [['No, because the numbers are different', 'Parallel vectors can be different sizes'], ['No, because `6-9≠2-3`', 'Compared the sums, not the multiple']]),
};
