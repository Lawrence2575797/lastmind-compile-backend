const { N, P } = require('./kit');
module.exports = {
  // ratio
  'ra.simplify': N('Write `60` g `:` `1.5` kg in its simplest form. Type it like `a:b`.', [1, 25], { ord: true, w: { '60,1.5': 'Did not change the units', '2,50': 'Not fully simplified', '40,1': 'Changed the units the wrong way' } }),
  'ra.share': N('Share `£56` in the ratio `3:5`. How much is the smaller share?', (56 / 8) * 3, { w: { '35': 'Gave the larger share', '7': 'Gave the value of one part' } }),
  'ra.onepart': N('Cara and Dev share sweets in the ratio `4:7`. Dev gets `15` more than Cara. How many sweets does Cara get?', (15 / 3) * 4, { w: { '35': 'Gave Dev’s share', '5': 'Gave the value of one part' } }),
  'ra.combine': N('`a:b=3:4` and `b:c=6:5`. Find `a:b:c`. Type it like `a:b:c`.', [9, 12, 10], { ord: true, w: { '3,4,5': 'Joined the ratios without matching b', '9,12,5': 'Did not scale c' } }),
  'ra.fraction': N('Red `:` blue `=3:5`. What fraction of the total is blue?', 5 / 8, { w: { '5/3': 'Compared blue with red', '3/8': 'Gave the fraction that is red' } }),
  // proportion
  'pr.direct': N('`y` is directly proportional to `x`. When `x=6`, `y=15`. Find `y` when `x=10`.', (15 / 6) * 10, { w: { '19': 'Added the same amount to y as to x', '9': 'Divided instead of multiplying' } }),
  'pr.inverse': N('`y` is inversely proportional to `x`. When `x=6`, `y=4`. Find `y` when `x=3`.', (6 * 4) / 3, { w: { '2': 'Treated it as direct proportion', '1': 'Multiplied by 6 and divided by 24 wrongly' } }),
  'pr.power': N('`y` is proportional to `x^2`. When `x=2`, `y=12`. Find `y` when `x=5`.', (12 / 4) * 25, { w: { '30': 'Treated it as direct proportion', '300': 'Squared the 12' } }),
  'pr.scale': N('`y` is inversely proportional to `x^2`. If `x` is doubled, `y` is multiplied by what? Give a decimal or fraction.', 1 / 4, { w: { '0.5': 'Used x instead of x²', '4': 'Multiplied instead of dividing', '2': 'Doubled y' } }),
  'pr.ratioeq': N('The ratio `(x+4):(2x-1)` is `3:5`. Find `x`.', 23, { w: { '17/7': 'Crossed the ratio the wrong way round', '-23': 'Made a sign error when collecting terms' } }),
  // compound-measures
  'cm.formula': N('A cyclist rides `27` km in `1.5` hours. Find her average speed, in km/h.', 27 / 1.5, { w: { '40.5': 'Multiplied distance by time' } }),
  'cm.time': N('A runner covers `10` km in `50` minutes. Find her speed, in km/h.', 10 / (50 / 60), { w: { '0.2': 'Divided by 50 minutes without changing to hours', '500': 'Multiplied by 50' } }),
  'cm.convert': N('A speed is `72` km/h. Write it in m/s.', 20, { w: { '259.2': 'Multiplied by 3.6 instead of dividing', '1.2': 'Divided by 60' } }),
  'cm.average': N('A cyclist rides `30` km at `10` km/h, then `30` km at `15` km/h. Find her average speed for the whole journey, in km/h.', 60 / (30 / 10 + 30 / 15), { w: { '12.5': 'Found the mean of the two speeds' } }),
  'cm.density': N('A metal has density `7.8` g/cm³. Find the mass of `50` cm³ of it, in g.', 7.8 * 50, { w: { '6.41': 'Divided the volume by the density', '57.8': 'Added the numbers' } }),
  // growth-decay
  'gd.compound': N('`£3000` is invested at `2%` compound interest per year. How much is it worth after `4` years, to the nearest pound?', 3000 * 1.02 ** 4, { tol: 0.5, w: { '3240': 'Used simple interest', '3060': 'Only added one year of interest' } }),
  'gd.periods': N('`£800` is invested at `1.5%` per month for `3` years. What power goes on the multiplier `1.015`?', 36, { w: { '3': 'Used the number of years', '4.5': 'Multiplied 1.5 by 3' } }),
  'gd.decay': N('A machine worth `£12000` loses `20%` of its value each year. Find its value after `2` years, in pounds.', 12000 * 0.8 * 0.8, { w: { '7200': 'Took 20% of the original value off each year', '9600': 'Only worked out one year' } }),
  'gd.back': N('After `2` years of `10%` growth, a population is `1210`. What was it at the start?', 1210 / 1.21, { w: { '1008.33': 'Took off 20%, as if it were 20% growth', '1331': 'Applied the 10% growth again' } }),
  'gd.when': N('A tank holds `400` litres and leaks `10%` of what is left each day. After how many whole days is less than `100` litres left?', 14, { w: { '13': 'Gave one day too few', '4': 'Divided 400 by 100' } }),
};
