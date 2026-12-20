const { N, P } = require('./kit');
module.exports = {
  // number-operations
  'num.place': P('Which of these numbers is the largest?', '`0.7`', [['`0.65`', 'Thought more digits means bigger'], ['`0.699`', 'Thought more digits means bigger'], ['`0.07`', 'Ignored which place the digit is in']]),
  'num.neg-add': N('Work out `-6+(-4)-(-3)`', -6 + -4 - -3, { w: { '-13': 'Subtracted the 3 instead of adding it', '7': 'Lost the minus sign' } }),
  'num.neg-mul': N('Work out `(-48)÷(-6)×(-2)`', (-48 / -6) * -2, { w: { '16': 'Lost the sign at the end' } }),
  'num.dec-mul': N('Work out `0.4×0.05`', 0.4 * 0.05, { w: { '0.2': 'Counted too few decimal places', '2': 'Did not put the size back', '0.002': 'Counted too many decimal places' } }),
  'num.dec-div': N('Work out `9÷0.03`', 9 / 0.03, { w: { '30': 'Moved the point one place, not two', '3': 'Changed only the 0.03', '0.27': 'Multiplied instead of dividing' } }),
  'num.powers': P('What is `√81+4^2`?', '`25`', [['`17`', 'Doubled the 4 instead of squaring it'], ['`97`', 'Did not take the square root of 81'], ['`13`', 'Did not square the 4']]),
  'num.order': N('Work out `(18-6)÷3+2×5`', (18 - 6) / 3 + 2 * 5, { w: { '30': 'Worked from left to right, ignoring the order of operations' } }),
  // factors-primes
  'fp.factor': P('Which of these is a factor of `54`?', '`27`', [['`108`', 'Gave a multiple, not a factor'], ['`7`', '54 does not divide by 7'], ['`5`', '54 does not divide by 5']]),
  'fp.prime': P('Which of these is a prime number?', '`53`', [['`51`', 'It is 3×17'], ['`57`', 'It is 3×19'], ['`49`', 'It is 7×7']]),
  'fp.pfd': P('Which is `84` as a product of prime factors?', '`2^2×3×7`', [['`2×6×7`', '6 is not a prime'], ['`4×3×7`', '4 is not a prime'], ['`2×3×14`', '14 is not a prime']]),
  'fp.hcf': N('Find the highest common factor of `45` and `75`.', 15, { w: { '225': 'Found the lowest common multiple', '5': 'Gave a common factor, but not the highest', '3': 'Gave a common factor, but not the highest' } }),
  'fp.lcm': N('Find the lowest common multiple of `9` and `15`.', 45, { w: { '3': 'Found the highest common factor', '135': 'Multiplied the two numbers' } }),
  'fp.which': N('Square tiles are cut from sheets of card that are `18` cm by `24` cm. The sheets are laid edge to edge to make the smallest possible square. How long is its side, in cm?', 72, { unit: 'cm', w: { '6': 'Found the highest common factor', '432': 'Multiplied the two lengths' } }),
  // fractions
  'fr.equiv': P('Which fraction is equal to `2/5`?', '`6/15`', [['`2/15`', 'Changed only the bottom'], ['`6/5`', 'Changed only the top'], ['`3/6`', 'Added 1 to the top and to the bottom']]),
  'fr.compare': P('Which is smaller, `5/6` or `7/9`?', '`7/9`', [['`5/6`', 'Compared only the tops'], ['They are equal', 'Did not use a common denominator']]),
  'fr.add': N('Work out `3/5-1/4`', 3 / 5 - 1 / 4, { w: { '2': 'Subtracted the tops and subtracted the bottoms', '2/20': 'Subtracted the tops and multiplied the bottoms' } }),
  'fr.mixed': N('Work out `2 1/3+1 3/4`. Give your answer as a fraction or mixed number.', 2 + 1 + 1 / 3 + 3 / 4, { w: { '25/7': 'Added the fractions by adding the tops and adding the bottoms' } }),
  'fr.mul': N('Work out `3/8×4/9`', (3 / 8) * (4 / 9), { w: { '7/17': 'Added the tops and added the bottoms' } }),
  'fr.div': N('Work out `2/5÷3/10`', (2 / 5) / (3 / 10), { w: { '3/25': 'Multiplied instead of dividing', '3/4': 'Turned over the first fraction instead of the second' } }),
  'fr.of': N('`2/7` of a number is `18`. What is the number?', (18 / 2) * 7, { w: { '36/7': 'Multiplied 18 by 2/7 instead of undoing it', '126': 'Multiplied by 7 without dividing by 2' } }),
  'fr.dec': N('Write `0.45` as a fraction in its simplest form.', 9 / 20, { simplest: true, w: { '45/10': 'Read 0.45 as tenths', '45/100': 'Not in its simplest form' } }),
  // percentages
  'pc.of': N('Find `15%` of `£280`.', 0.15 * 280, { w: { '4200': 'Multiplied by 15 and did not divide by 100', '4.2': 'Moved the decimal point the wrong way' } }),
  'pc.as': N('What is `£9` as a percentage of `£60`?', (9 / 60) * 100, { w: { '540': 'Multiplied the two amounts', '0.15': 'Gave a decimal, not a percentage' } }),
  'pc.mult': P('Which multiplier increases an amount by `8%`?', '`1.08`', [['`0.08`', 'Used the percentage on its own'], ['`1.8`', 'Wrote 8% as 0.8'], ['`0.92`', 'Used the decrease multiplier']]),
  'pc.change': N('A phone costing `£250` is reduced to `£205`. Find the percentage decrease.', ((250 - 205) / 250) * 100, { w: { '45': 'Gave the change in pounds', '82': 'Found the new price as a percentage of the old price' } }),
  'pc.reverse': N('After a `12%` increase, a bike costs `£168`. What was the original price, in pounds?', 168 / 1.12, { w: { '147.84': 'Took 12% off the new price', '188.16': 'Added 12% to the new price' } }),
  'pc.repeat': N('`£800` is invested at `5%` compound interest per year. How much is it worth after `2` years, in pounds?', 800 * 1.05 * 1.05, { w: { '880': 'Added 5% of the original amount each year', '840': 'Only added the interest for one year' } }),
  // indices
  'ix.mul': N('`3^5×3^6=3^n`. What is `n`?', 11, { w: { '30': 'Multiplied the powers', '1': 'Subtracted the powers' } }),
  'ix.div': N('`2^9÷2^4=2^n`. What is `n`?', 5, { w: { '13': 'Added the powers', '36': 'Multiplied the powers' } }),
  'ix.pow': N('`(5^2)^4=5^n`. What is `n`?', 8, { w: { '6': 'Added the powers', '16': 'Worked out 2^4' } }),
  'ix.zero': N('Work out `15^0+3^0`.', 2, { w: { '0': 'Thought anything to the power 0 is 0', '1': 'Counted only one of the two' } }),
  'ix.neg': N('Work out `5^(-2)`. Give a fraction or decimal.', 1 / 25, { w: { '-25': 'Made the answer negative', '-10': 'Multiplied 5 by -2', '25': 'Ignored the negative sign' } }),
  'ix.frac': N('Work out `27^(2/3)`.', 9, { w: { '18': 'Multiplied 27 by 2/3', '3': 'Took the cube root but did not square it' } }),
  // standard-form
  'sf.write': P('Write `5600000` in standard form.', '`5.6×10^6`', [['`56×10^5`', 'The front number must be between 1 and 10'], ['`5.6×10^5`', 'Counted one place too few'], ['`0.56×10^7`', 'The front number must be at least 1']]),
  'sf.small': P('Write `0.00039` in standard form.', '`3.9×10^(-4)`', [['`3.9×10^4`', 'Used a positive power for a small number'], ['`3.9×10^(-3)`', 'Counted one place too few'], ['`39×10^(-5)`', 'The front number must be between 1 and 10']]),
  'sf.adjust': P('Write `0.8×10^6` in standard form.', '`8×10^5`', [['`8×10^6`', 'Moved the point but did not change the power'], ['`8×10^7`', 'Changed the power the wrong way'], ['`0.8×10^6`', 'This is not in standard form']]),
  'sf.muldiv': P('Work out `(9×10^6)÷(3×10^2)`, in standard form.', '`3×10^4`', [['`3×10^8`', 'Added the powers instead of subtracting'], ['`6×10^4`', 'Subtracted the front numbers'], ['`3×10^12`', 'Multiplied the powers']]),
  'sf.add': P('Work out `6×10^4+5×10^3`, in standard form.', '`6.5×10^4`', [['`1.1×10^5`', 'Added the front numbers without matching the powers'], ['`6.5×10^3`', 'Used the smaller power'], ['`11×10^7`', 'Added the front numbers and added the powers']]),
  // bounds
  'bd.dp': N('Round `5.0749` to `2` decimal places.', 5.07, { w: { '5.08': 'Rounded up because of the 49 that follows', '5.1': 'Rounded to 1 decimal place' } }),
  'bd.sf': N('Round `0.03586` to `2` significant figures.', 0.036, { w: { '0.035': 'Cut the digits off without rounding up', '0.04': 'Gave 1 significant figure', '0.03': 'Gave 1 significant figure, cut off' } }),
  'bd.est': N('Estimate `(29.6×4.1)÷0.39` by rounding each number to `1` significant figure.', (30 * 4) / 0.4, { w: { '30': 'Divided by 4 instead of by 0.4', '3': 'Put the decimal point in the wrong place' } }),
  'bd.interval': P('A mass is `58` kg, to the nearest kg. Which is its error interval?', '`57.5≤m<58.5`', [['`57≤m<59`', 'Went 1 kg either side'], ['`57.5≤m≤58.5`', 'The upper bound should not be included'], ['`57.95≤m<58.05`', 'Used the accuracy of 1 decimal place']]),
  'bd.trunc': P('`y` truncated to `1` decimal place is `3.2`. Which is its error interval?', '`3.2≤y<3.3`', [['`3.15≤y<3.25`', 'Treated it as rounding'], ['`3.1<y≤3.2`', 'Cut off the wrong end'], ['`3.2≤y≤3.3`', 'The upper bound should not be included']]),
  'bd.calc': P('A rectangle is `12` cm by `8` cm, both to the nearest cm. Which calculation gives the upper bound of its area?', '`12.5×8.5`', [['`12×8`', 'Used the measurements without bounds'], ['`11.5×7.5`', 'Used the lower bounds'], ['`12.5×7.5`', 'Mixed an upper and a lower bound']]),
};
