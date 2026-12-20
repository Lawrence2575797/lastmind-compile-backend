const { N, P } = require('./kit');
const r2 = (x) => Math.round(x * 100) / 100;
const s29 = Math.sqrt(29);
const g1 = Math.cbrt(7 - 3 * 1), g2 = Math.cbrt(7 - 3 * g1);
module.exports = {
  // quadratic-graphs
  'qg.form': N('Write `y=4+x-3x^2` as `ax^2+bx+c`. Give `a`, `b`, `c`. Type them like `a, b, c`.', [-3, 1, 4], { ord: true, w: { '4,1,-3': 'Wrote them in the order they appear', '3,1,4': 'Lost the sign of a' } }),
  'qg.table': N('For `y=x^2+3x-4`, find `y` when `x=-3`.', -4, { w: { '-22': 'Treated -3² as -9', '14': 'Made a sign error' } }),
  'qg.shape': P('What shape is the graph of `y=2x^2-3`?', 'A U-shaped curve (a smile)', [['An n-shaped curve (a frown)', 'The x² term is positive, so it opens upward'], ['A straight line', 'There is an x² term, so it curves']]),
  'qg.roots': N('Where does `y=(x-2)(x+5)` cross the `x`-axis? Type both `x` values.', [2, -5], { w: { '-2,5': 'Took the opposite signs', '2,5': 'Lost a sign' } }),
  'qg.line': P('To solve `x^2-4x+1=6` using the graph of `y=x^2-4x+1`, which line do you draw?', '`y=6`', [['`x=6`', 'Drew a vertical line'], ['`y=0`', 'That would solve = 0']]),
  // solving-quadratics
  'sq.kind': P('Which equation is a quadratic?', '`x^2-5x=6`', [['`2x+5=6`', 'It has no x² term'], ['`x^3-5=0`', 'It has an x³ term, so it is a cubic']]),
  'sq.test': P('You are told `x=4` might solve `x^2-3x-4=0`. How can you check without solving it?', 'Put `4` in and see if you get `0`', [['See whether `4` is even', 'That says nothing about the equation'], ['Divide `-4` by `4`', 'That is not a test of the equation']]),
  'sq.graph': N('A parabola `y=x^2-3x-10` crosses the `x`-axis at `x=-2` and `x=5`. What are the solutions of `x^2-3x-10=0`?', [-2, 5], { w: { '2,-5': 'Swapped the signs', '-10': 'Gave the number in the equation' } }),
  'sq.zero': P('`(x-4)(x+1)=0`. What must be true?', '`x-4=0` or `x+1=0`', [['`x=4` and `x=1`', 'Took the numbers from the brackets'], ['`x-4=1` or `x+1=4`', 'Set each bracket to the other number']]),
  // completing-the-square
  'cq.half': P('`x^2+10x+3` is written as `(x+p)^2+q`. What is `p`?', '`5`', [['`10`', 'Did not halve'], ['`25`', 'Squared instead of halving']]),
  'cq.form': { k: 'expr', q: 'Write `x^2-8x+3` in the form `(x+p)^2+q`.', a: '(x-4)^2-13', form: 'square', w: { '(x-4)^2+3': ['Q2-ADDSQ', 'Did not take away the 16'], '(x-4)^2+19': ['Q2-ADDSQ', 'Added the 16'], '(x+4)^2-13': [null, 'Lost the sign in the bracket'] } },
  'cq.a': { k: 'expr', q: 'Write `3x^2+12x+1` in the form `a(x+p)^2+q`.', a: '3(x+2)^2-11', form: 'square', w: { '3(x+2)^2+1': ['Q2-ADDSQ', 'Did not take away the extra'], '3(x+2)^2-13': ['Q2-ADDSQ', 'Took away 12 and then 1'], '3(x+4)^2-47': ['Q2-HALF', 'Did not halve'] } },
  'cq.solve': P('Solve `(x-2)^2=11`.', '`x=2±√11`', [['`x=-2±√11`', 'Lost the sign of the 2'], ['`x=2±11`', 'Forgot to take the square root'], ['`x=2±√9`', 'Took 2 off 11 before rooting']]),
  'cq.turn': N('Find the turning point of `y=(x+3)^2-5`. Type it like `x, y`.', [-3, -5], { ord: true, w: { '3,-5': 'Took the sign in the bracket', '-3,5': 'Lost the sign of the number' } }),
  // quadratic-formula
  'qf.zero': N('To use the formula on `x^2=6x-2`, what are `a`, `b` and `c`? Type them like `a, b, c`.', [1, -6, 2], { ord: true, w: { '1,6,-2': 'Did not move the terms across with changed signs', '1,-6,-2': 'Left the -2 on the same side' } }),
  'qf.sub': N('For `3x^2+2x-5=0`, work out `b^2-4ac`.', 64, { w: { '-56': 'Got the sign of -4ac wrong', '4': 'Left out the -4ac part' } }),
  'qf.whole': N('Solve `x^2-3x-5=0`, giving answers to `2` decimal places.', [r2((3 + s29) / 2), r2((3 - s29) / 2)], { tol: 0.005, w: { '4.19': 'Gave only one answer', '-4.19,1.19': 'Lost the sign of -b' } }),
  'qf.surd': { k: 'expr', q: 'Solve `x^2-6x+2=0`. Give the larger answer in simplest surd form.', a: '3+√7', form: 'surd', w: { '3+√28': [null, 'Did not simplify the surd'], '3-√7': [null, 'Gave the smaller answer'] } },
  'qf.disc': P('How many real solutions does `x^2-10x+25=0` have?', 'One (a repeated solution)', [['None', 'The discriminant is 0, not negative'], ['Two different solutions', 'The discriminant is 0, so the two are the same']]),
  // quadratic-inequalities
  'qi.between': P('Solve `x^2-3x-10<0`.', '`-2<x<5`', [['`x<-2` or `x>5`', 'Chose the outside, not the inside'], ['`x<5`', 'Only used one root']]),
  'qi.outside': P('Solve `x^2-2x-8≥0`.', '`x≤-2` or `x≥4`', [['`-2≤x≤4`', 'Chose the inside, not the outside'], ['`x≥4`', 'Left out the other part']]),
  'qi.sq': P('Solve `x^2≥16`.', '`x≤-4` or `x≥4`', [['`x≥4`', 'Left out the negative values'], ['`-4≤x≤4`', 'Chose the inside, not the outside']]),
  'qi.neg': P('Solve `12-x-x^2>0`.', '`-4<x<3`', [['`x<-4` or `x>3`', 'Did not allow for the negative x²'], ['`-3<x<4`', 'Lost the signs of the roots']]),
  'qi.int': N('List the integers that satisfy `x^2-2x-8<0`.', [-1, 0, 1, 2, 3], { w: { '-2,-1,0,1,2,3,4': 'Included the roots', '0,1,2,3': 'Left out -1' } }),
  // simultaneous-quadratic
  'sz.equal': N('Solve `y=x^2` and `y=2x+3`. Give the two `x` values.', [3, -1], { w: { '-3,1': 'Wrong signs from the factors', '3': 'Gave only one answer' } }),
  'sz.bracket': P('Substitute `y=x-2` into `x^2+y^2=20`. Which is right?', '`x^2+(x-2)^2=20`', [['`x^2+x^2-2^2=20`', 'Squared each term of the bracket'], ['`x^2+x-2=20`', 'Forgot to square y']]),
  'sz.pairs': P('Solving `y=x^2` and `y=2x+3` gives `x=3` or `x=-1`. Which pairs are the solutions?', '`(3, 9)` and `(-1, 1)`', [['`(3, 3)` and `(-1, -1)`', 'Used each x for y as well'], ['`(3, 9)` and `(-1, -5)`', 'Squared -1 wrongly']]),
  'sz.count': P('Solving a line and a curve gives a quadratic with `b^2-4ac<0`. The line', 'does not meet the curve', [['touches the curve once', 'That is for a discriminant of 0'], ['crosses the curve twice', 'That is for a positive discriminant']]),
  'sz.graph': P('You have the graph of `y=x^2-2x-3`. To solve `x^2-4x-2=0`, which line do you draw?', '`y=2x-1`', [['`y=-2x+1`', 'Lost the sign'], ['`y=2x+1`', 'Lost the sign of the constant']]),
  // sequences
  'sq.rules': N('The `n`th term is `5n+2`. What is the `8`th term?', 42, { w: { '40': 'Left out the +2', '52': 'Made an arithmetic slip' } }),
  'sq.nth': { k: 'expr', q: 'Find the `n`th term of `7, 11, 15, 19, …`.', a: '4n+3', w: { 'n+4': [null, 'Used the difference as the first term'], '4n-3': [null, 'Got the sign of the constant wrong'] } },
  'sq.in': P('The `n`th term is `4n-1`. Is `99` in the sequence?', 'Yes, when `n=25`', [['No, because `99` is not a multiple of `4`', 'Looked at 99 on its own instead of solving'], ['No, because `4×99-1≠99`', 'Put 99 in as n']]),
  'sq.quad': N('Find the second differences of `2, 7, 16, 29, 46`.', 4, { w: { '5': 'Gave the first difference', '17': 'Gave the last first difference' } }),
  'sq.qnth': { k: 'expr', q: 'Find the `n`th term of `2, 7, 16, 29, 46`.', a: '2n^2-n+1', w: { '4n^2-n+1': [null, 'Used the second difference as a'], '2n^2+n+1': [null, 'Lost the sign of the linear part'] } },
  'sq.geo': N('A geometric sequence starts `2, 6, 18, 54`. What is the `5`th term?', 162, { w: { '486': 'Went one term too far', '10': 'Added instead of multiplying' } }),
};
