const { N, P } = require('./kit');
const r3 = (x) => Math.round(x * 1000) / 1000;
const g1 = Math.cbrt(7 - 3 * 1), g2 = Math.cbrt(7 - 3 * g1);
module.exports = {
  // algebraic-fractions
  'af.cancel': { k: 'expr', q: 'Simplify `(x^2-25)/(x+5)`.', a: 'x-5', form: 'single', w: { 'x^2-5': ['A2-TERMS', 'Cancelled the 5s'], 'x-25': ['A2-TERMS', 'Cancelled x and 5 term by term'] } },
  'af.minus': { k: 'expr', q: 'Simplify `(3-x)/(x^2-9)`.', a: '-1/(x+3)', form: 'single', w: { '1/(x+3)': [null, 'Lost the minus sign'], '-1/(x-3)': [null, 'Cancelled the wrong bracket'] } },
  'af.add': { k: 'expr', q: 'Write `2/(x+1)+3/(x-2)` as a single fraction.', a: '(5x-1)/((x+1)(x-2))', form: 'single', w: { '5/(2x-1)': ['A2-ADDDEN', 'Added tops and bottoms'], '5/((x+1)(x-2))': ['A2-ADDDEN', 'Did not multiply the tops'] } },
  'af.sub': { k: 'expr', q: 'Write `x/2-(x-1)/3` as a single fraction.', a: '(x+3)/6', form: 'single', w: { '(x-1)/6': [null, 'Did not change the sign of the 1'], '(5x-2)/6': [null, 'Did not use brackets on the second top'] } },
  'af.muldiv': { k: 'expr', q: 'Simplify `(x+2)/3÷(x^2-4)/6`.', a: '2/(x-2)', form: 'single', w: { '2/(x+2)': [null, 'Cancelled the wrong bracket'], '(x-2)/2': [null, 'Flipped the answer'] } },
  'af.solve': N('Solve `2/x+3/(x+1)=2`.', [2, -0.5], { w: { '2': 'Gave only one answer', '-2,0.5': 'Lost the signs' } }),
  // proof
  'pf.example': P('Someone checks `2²`, `4²` and `6²` and says “so the square of any even number is a multiple of 4”. Is this a proof?', 'No, examples are not a proof', [['Yes, three examples is enough', 'Examples cannot cover every case'], ['Yes, because they all worked', 'It only shows the pattern for these numbers']]),
  'pf.counter': P('“Every square number is even.” What shows this is false?', '`9` is a square number and is odd', [['`4` is a square number', 'It is even, so it supports the claim'], ['`16` is a square number', 'It is even, so it supports the claim']]),
  'pf.forms': P('Let `n` be an integer. Which is always even?', '`2n+4`', [['`n+4`', 'Only even when n is even'], ['`2n+1`', 'That is always odd']]),
  'pf.consec': P('To prove the sum of three consecutive integers is a multiple of `3`, let them be', '`n`, `n+1` and `n+2`', [['`n`, `n+2` and `n+4`', 'Those are consecutive even or odd numbers'], ['`n`, `2n` and `3n`', 'Those are not consecutive']]),
  'pf.multiple': P('Which line shows that `10n+15` is a multiple of `5`?', '`5(2n+3)`', [['`10(n+15)`', 'That is not the same expression'], ['`2n+3`', 'The factor of 5 is missing']]),
  'pf.identity': { k: 'expr', q: 'Expand and simplify `(n+4)^2-(n-4)^2`.', a: '16n', form: 'simplified', w: { '0': ['X-SQUARE', 'Squared each term only'], '32': ['X-SQUARE', 'Squared each term only'] } },
  // functions
  'fn.sub': { k: 'expr', q: '`f(x)=2x+5`. Find `f(x-3)`.', a: '2x-1', w: { '2x+2': ['N2-SUB', 'Took 3 off the end'], '2x+8': ['N2-SUB', 'Used the wrong sign for the 3'] } },
  'fn.comp': N('`f(x)=x+4` and `g(x)=3x`. Find `gf(2)`.', 18, { w: { '10': 'Did g first', '12': 'Did only g' } }),
  'fn.order': { k: 'expr', q: '`f(x)=x+4` and `g(x)=3x`. Find `gf(x)`.', a: '3x+12', w: { '3x+4': ['N2-SUB', 'Did not use brackets'], '3x+12+4': [null, 'Added the 4 twice'] } },
  'fn.inverse': { k: 'expr', q: '`f(x)=3x-4`. Find `f^(-1)(x)`.', a: '(x+4)/3', w: { '(x-4)/3': ['N2-INV', 'Did not reverse the -4'], '3/(x+4)': ['N2-INV', 'Took the reciprocal'] } },
  // iteration
  'it.sign': P('`f(x)=x^3-3x-1`. `f(1)=-3` and `f(2)=1`. What does this show?', 'There is a root between `1` and `2`', [['The root is `1.5`', 'The change of sign only shows a root in between'], ['There is no root, because the values differ', 'A change of sign shows a root']]),
  'it.rearrange': P('Which shows `x^3+3x-7=0` rearranged correctly?', '`x=∛(7-3x)`', [['`x=∛(7+3x)`', 'Moved the 3x without changing its sign'], ['`x=7-3x`', 'Forgot the cube root']]),
  'it.iterate': N('`x_(n+1)=∛(7-3x_n)` with `x_0=1`. Find `x_2`, to `3` decimal places.', r3(g2), { tol: 0.0005, w: { [r3(g1)]: 'Stopped at x_1' } }),
  'it.bounds': P('To show a root is `2.45` to `2` d.p., which values do you test?', '`2.445` and `2.455`', [['`2.4` and `2.5`', 'Used 1 d.p.'], ['`2.44` and `2.46`', 'Used values that are too far apart']]),
  // other-graphs
  'og.cubic': N('Where does `y=(x-1)(x+3)(x-4)` cross the `x`-axis? Type all three `x` values.', [1, -3, 4], { w: { '-1,3,-4': 'Took the numbers with the wrong signs', '1,-3': 'Missed the third root' } }),
  'og.repeat': P('How does `y=(x+2)^2(x-1)` meet the `x`-axis at `x=-2`?', 'It touches the axis and turns back', [['It crosses the axis', 'A repeated factor touches, not crosses'], ['It does not meet the axis', 'x=-2 is a root']]),
  'og.exp': N('For `y=3^x`, find `y` when `x=4`.', 81, { w: { '12': 'Multiplied 3 by 4', '64': 'Used 4³' } }),
  'og.asym': P('Which point does the graph of `y=2^x` pass through on the `y`-axis?', '`(0, 1)`', [['`(0, 0)`', 'Thought anything to the power 0 is 0'], ['`(0, 2)`', 'Used the base as the intercept']]),
  'og.ab': N('The curve `y=ab^x` passes through `(0, 2)` and `(3, 54)`. Find `a` and `b`. Type them like `a, b`.', [2, 3], { ord: true, w: { '3,2': 'Swapped a and b', '2,9': 'Did not take the cube root' } }),
  'og.which': P('Which equation gives a curve with two separate branches, one in the first quadrant and one in the third?', '`y=5/x`', [['`y=5^x`', 'That is a growth curve'], ['`y=x^2`', 'That is a single U-shape']]),
  // graph-transformations
  'gt.outside': N('`y=f(x)` has a turning point at `(3, 4)`. Where is the turning point of `y=f(x)-5`? Type it like `x, y`.', [3, -1], { ord: true, w: { '-2,4': 'Moved it sideways', '3,9': 'Moved it the wrong way' } }),
  'gt.inside': N('`y=f(x)` has a turning point at `(3, 4)`. Where is the turning point of `y=f(x-2)`? Type it like `x, y`.', [5, 4], { ord: true, w: { '1,4': 'Moved it the wrong way', '3,2': 'Moved it vertically' } }),
  'gt.reflectx': N('`y=f(x)` has a turning point at `(3, 4)`. Where is the turning point of `y=-f(x)`? Type it like `x, y`.', [3, -4], { ord: true, w: { '-3,4': 'Reflected in the y-axis' } }),
  'gt.reflecty': N('`y=f(x)` has a turning point at `(3, 4)`. Where is the turning point of `y=f(-x)`? Type it like `x, y`.', [-3, 4], { ord: true, w: { '3,-4': 'Reflected in the x-axis' } }),
  'gt.track': N('`y=f(x)` passes through `(4, 1)`. Through which point does `y=f(x+3)-2` pass? Type it like `x, y`.', [1, -1], { ord: true, w: { '7,-1': 'Moved sideways the wrong way', '1,3': 'Moved down the wrong way' } }),
  // rates-graphs
  'rt.meaning': P('A graph shows the petrol in a car (litres) against distance (km). Its gradient is `-0.08`. What does that mean?', 'The petrol falls by `0.08` litres each km', [['The car starts with `0.08` litres', 'That would be the intercept'], ['The car travels `0.08` km per litre', 'That has the units upside down']]),
  'rt.dt': N('A distance–time graph goes in a straight line from `(0, 0)` to `(5, 20)`, distance in km and time in hours. Find the speed, in km/h.', 4, { w: { '0.25': 'Divided time by distance', '100': 'Multiplied the numbers' } }),
  'rt.vt': N('A velocity–time graph goes in a straight line from `(0, 3)` to `(4, 19)`, velocity in m/s and time in s. Find the acceleration, in m/s².', 4, { w: { '19': 'Gave the final velocity', '0.25': 'Divided time by the change in velocity' } }),
  'rt.area': N('A velocity–time graph goes from `(0, 0)` up to `(5, 10)`, then stays at `10` m/s until `t=8`. Find the total distance, in m.', 55, { w: { '80': 'Used the top speed for the whole time', '25': 'Only found the first part' } }),
  'rt.tangent': P('To estimate the acceleration at `t=3` s from a curved velocity–time graph, you find', 'the gradient of the tangent at `t=3`', [['the area under the curve up to `t=3`', 'That gives the distance'], ['the height of the curve at `t=3`', 'That gives the velocity']]),
  'rt.trap': N('A velocity is `0`, `4`, `10` and `12` m/s at `0`, `3`, `6` and `9` seconds. Estimate the distance travelled, in m.', 60, { w: { '108': 'Used the top speed for the whole time', '26': 'Added the velocities' } }),
};
