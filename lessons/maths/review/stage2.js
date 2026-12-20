const { N, P } = require('./kit');
module.exports = {
  // variables
  'va.notation': P('Which means the same as `3a^2`?', '`3×a×a`', [['`3a×3a`', 'Squared the 3 as well'], ['`3×2×a`', 'Multiplied the 3 by the 2'], ['`a×a×a`', 'Read it as a cubed']]),
  'va.order': P('Which means “multiply `n` by `3`, then subtract `4`”?', '`3n-4`', [['`3(n-4)`', 'Subtracted before multiplying'], ['`3-4n`', 'Multiplied the wrong part'], ['`n-12`', 'Multiplied the 4 as well']]),
  'va.like': P('Simplify `7x+3y-2x-5y`.', '`5x-2y`', [['`5x+2y`', 'Ignored the minus sign on `5y`'], ['`9x+8y`', 'Ignored the minus signs'], ['`3xy`', 'Added unlike terms']]),
  'va.multerm': P('Simplify `3a×4a^2`.', '`12a^3`', [['`12a^2`', 'Did not add the powers'], ['`7a^3`', 'Added the numbers instead of multiplying'], ['`7a^2`', 'Added the numbers and did not add the powers']]),
  'va.words': P('Write an expression for “`3` more than twice a number `n`”.', '`2n+3`', [['`2(n+3)`', 'Added 3 before doubling'], ['`3n+2`', 'Swapped the 2 and the 3'], ['`n+5`', 'Added 2 and 3 to n']]),
  // expanding-factorising
  'ex.single': P('Expand `-2(x-5)`.', '`-2x+10`', [['`-2x-10`', 'Did not change the sign of the second term'], ['`-2x-5`', 'Did not multiply the second term'], ['`2x-10`', 'Lost the minus sign on the first term']]),
  'ex.neg': P('Expand and simplify `5(x+2)-3(x-4)`.', '`2x+22`', [['`2x-2`', 'Did not change the sign when multiplying by -3'], ['`8x+22`', 'Treated the minus as a plus'], ['`2x+14`', 'Did not multiply the 4 by 3']]),
  'ex.double': P('Expand and simplify `(x+4)(x-3)`.', '`x^2+x-12`', [['`x^2-12`', 'Left out the middle terms'], ['`x^2+7x-12`', 'Ignored the sign of the 3'], ['`x^2-x-12`', 'Used the wrong signs for the middle term']]),
  'ex.square': P('Expand `(x-6)^2`.', '`x^2-12x+36`', [['`x^2+36`', 'Squared each term and missed the middle term'], ['`x^2-12x-36`', 'Squared -6 as -36'], ['`x^2-6x+36`', 'Did not double the middle term']]),
  'ex.factor': P('Factorise fully `8x^2-12x`.', '`4x(2x-3)`', [['`2x(4x-6)`', 'Not fully factorised'], ['`4(2x^2-3x)`', 'Did not take out the x'], ['`4x(2x+3)`', 'Got the sign wrong']]),
  // substitution
  'su.neg': N('Work out `2x^2-3x` when `x=-4`.', 2 * 16 - 3 * -4, { w: { '20': 'Subtracted 12 instead of adding it', '76': 'Squared the 2 as well as the x' } }),
  'su.formula': N('`v^2=u^2+2as`. Find `v^2` when `u=-3`, `a=4` and `s=5`.', 9 + 2 * 4 * 5, { w: { '31': 'Worked out u² as -9', '7': 'Found v instead of v²' } }),
  'su.power': N('Work out `x^3-2x^2` when `x=3`.', 27 - 18, { w: { '45': 'Added instead of subtracting', '-9': 'Subtracted in the wrong order' } }),
  'su.table': N('For `y=3-2x^2`, find `y` when `x=-2`.', 3 - 2 * 4, { w: { '-13': 'Squared -2x instead of x', '11': 'Made the `x^2` term positive' } }),
  // functions-identities
  'fi.words': P('Which of these is an equation?', '`3x+1=16`', [['`3x+1`', 'This is an expression'], ['`A=πr^2`', 'This is a formula'], ['`2(x+3)≡2x+6`', 'This is an identity']]),
  'fi.identity': P('Which of these is an identity?', '`3(x+2)≡3x+6`', [['`3(x+2)=15`', 'True only when x=3'], ['`x^2=9`', 'True only when x=3 or x=-3'], ['`2x+1=x+7`', 'True only when x=6']]),
  'fi.index': P('Simplify `(2a^3b)^2`.', '`4a^6b^2`', [['`2a^6b^2`', 'Did not square the 2'], ['`4a^5b^2`', 'Added the powers 3 and 2'], ['`4a^6b`', 'Did not square the b']]),
  'fi.eval': N('`f(x)=x^2-5x`. Find `f(-3)`.', 9 + 15, { w: { '6': 'Worked out (-3)² as -9', '-6': 'Did not change the sign of -5x' } }),
  'fi.back': N('`f(x)=3x-4` and the output is `20`. What was the input?', 8, { w: { '56': 'Put 20 into the function instead of undoing it', '16/3': 'Subtracted 4 instead of adding it' } }),
  // rearranging
  're.one': P('Make `x` the subject of `y=5x-2`.', '`x=(y+2)/5`', [['`x=(y-2)/5`', 'Subtracted 2 instead of adding it'], ['`x=5y+2`', 'Multiplied instead of dividing'], ['`x=y/5+2`', 'Divided y by 5 but added 2 without dividing it']]),
  're.frac': P('Make `x` the subject of `y=x/4+3`.', '`x=4(y-3)`', [['`x=4y-3`', 'Did not multiply the 3 by 4'], ['`x=(y-3)/4`', 'Divided instead of multiplying'], ['`x=4y+3`', 'Added 3 instead of subtracting it']]),
  're.negx': P('Make `x` the subject of `y=7-2x`.', '`x=(7-y)/2`', [['`x=(y-7)/2`', 'Lost the minus sign on the x term'], ['`x=(y+7)/2`', 'Added 7 instead of subtracting'], ['`x=7-y/2`', 'Divided only the y by 2']]),
  're.root': P('Make `r` the subject of `A=4r^2`, for a positive `r`.', '`r=√(A/4)`', [['`r=√A/4`', 'Did not take the square root of the 4'], ['`r=(A/4)^2`', 'Squared instead of taking the square root'], ['`r=A/8`', 'Treated r² as 2r']]),
  're.twice': P('Make `x` the subject of `x+3=a(x-1)`.', '`x=(a+3)/(a-1)`', [['`x=(a+3)/(1-a)`', 'Made a sign error when collecting the x terms'], ['`x=(a-3)/(a-1)`', 'Moved the 3 across with the wrong sign'], ['`x=a+3`', 'Did not collect the x terms']]),
  // linear-equations
  'le.meaning': P('Is `x=2` a solution of `5x-3=2x+3`?', 'Yes, both sides are `7`', [['No, the left side is `13`', 'Added 3 instead of subtracting it'], ['No, the right side is `1`', 'Subtracted 3 instead of adding it']]),
  'le.undo': N('Solve `4x-9=23`.', 8, { w: { '3.5': 'Subtracted 9 instead of adding it', '32': 'Forgot to divide by 4' } }),
  'le.both': N('Solve `7x-4=3x+12`.', 4, { w: { '2': 'Subtracted 4 instead of adding it', '-4': 'Moved the terms across with the wrong signs' } }),
  'le.brackets': N('Solve `3(x+4)=2(x+9)`.', 6, { w: { '14': 'Did not multiply the 4 by 3', '-6': 'Moved the terms with the wrong signs' } }),
  'le.frac': N('Solve `(x+5)/3=4`.', 7, { w: { '17': 'Added 5 instead of subtracting it', '-3': 'Divided only the x by 3' } }),
  'le.form': N('Three consecutive whole numbers add up to `75`. What is the smallest?', 24, { w: { '25': 'Gave the middle number', '26': 'Gave the largest number' } }),
  // recurring-decimals
  'rd.dots': P('Which is `0.2̇7̇`?', '`0.272727…`', [['`0.27`', 'Ignored the dots'], ['`0.27777…`', 'Repeated only the 7'], ['`0.2727`', 'Stopped after two repeats']]),
  'rd.term': P('Which of these fractions is a terminating decimal?', '`7/20`', [['`1/3`', '3 is not a factor of a power of 10'], ['`5/12`', 'The bottom has a factor of 3'], ['`2/7`', '7 is not a factor of a power of 10']]),
  'rd.one': N('Write `0.8̇` as a fraction.', 8 / 9, { w: { '8/10': 'Treated it as a terminating decimal', '8/99': 'Used 99 for a one-digit repeat' } }),
  'rd.two': N('Write `0.4̇5̇` as a fraction in its simplest form.', 5 / 11, { simplest: true, w: { '45/99': 'Not in its simplest form', '45/100': 'Treated it as a terminating decimal' } }),
  'rd.mixed': N('Write `0.23̇` as a fraction in its simplest form.', 7 / 30, { simplest: true, w: { '23/99': 'Treated all the digits as repeating', '23/90': 'Took the wrong amount away' } }),
};
