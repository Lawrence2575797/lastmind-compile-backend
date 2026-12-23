const { N, P } = require('./kit');
module.exports = {
  // counting
  'co.product': N('A shop sells `4` kinds of bread and `5` fillings. How many different sandwiches (one bread, one filling) are there?', 20, { w: { '9': 'Added instead of multiplying' } }),
  'co.repeat': N('A PIN has `4` digits, each from `0` to `9`, and digits can repeat. How many PINs are possible?', 10000, { w: { '40': 'Multiplied 4 by 10', '5040': 'Did not allow repeats' } }),
  'co.arrange': N('How many ways can `4` books be put in a row on a shelf?', 24, { w: { '16': 'Used 4 × 4', '4': 'Gave the number of books' } }),
  'co.order': N('How many different teams of `2` can be picked from `5` people, if order does not matter?', 10, { w: { '20': 'Counted AB and BA as different', '25': 'Multiplied 5 by 5' } }),
  'co.restrict': N('How many `3`-digit numbers can be made from the digits `1` to `5`, using each digit at most once?', 60, { w: { '125': 'Allowed repeats', '15': 'Added the choices' } }),
  // probability-basics
  'pb.equal': N('A bag has `4` green, `6` yellow and `5` red counters. One is taken at random. What is the probability it is yellow? Give a fraction.', 6 / 15, { w: { '6/9': 'Compared yellow with the non-yellow green only', '6/5': 'Compared with red only' } }),
  'pb.not': N('The probability a bus is late is `0.12`. What is the probability it is not late?', 0.88, { w: { '0.12': 'Gave the probability it is late', '1.12': 'Added 1 instead of taking away' } }),
  'pb.missing': N('A spinner has `P(red)=0.3`, `P(blue)=0.45` and `P(green)=x`, and nothing else. Find `x`.', 0.25, { w: { '0.75': 'Added the probabilities instead of subtracting from 1', '0.15': 'Subtracted only one of them from 1' } }),
  'pb.indep': N('A coin is flipped and a fair dice is rolled. What is the probability of a head and a `6`? Give a fraction.', 1 / 12, { w: { '2/3': 'Added the probabilities', '1/8': 'Used 1/2 × 1/4' } }),
  'pb.relfreq': N('A biased coin lands on heads `36` times in `120` throws. Estimate the probability of heads.', 0.3, { w: { '3.33': 'Divided the wrong way round', '0.36': 'Used the number of heads over 100' } }),
  // tree-diagrams
  'tr.branch': N('On a tree diagram, the first branches are “wins” with probability `0.65` and “does not win”. What goes on the “does not win” branch?', 0.35, { w: { '0.65': 'Copied the other branch', '1.65': 'Added to 1' } }),
  'tr.or': N('`P(rain)=0.4` each day, independently. What is the probability of rain on exactly one of two days?', 2 * 0.4 * 0.6, { w: { '0.4': 'Gave one route only' } }),
  'tr.without': N('A bag has `3` red and `7` blue counters. Two are taken without replacement. What is the probability both are blue? Give a fraction.', (7 / 10) * (6 / 9), { w: { '49/100': 'Used replacement', '14/20': 'Added the fractions instead of multiplying' } }),
  'tr.atleast': N('`P(rain)=0.4` each day, independently. What is the probability of rain on at least one of two days?', 1 - 0.36, { w: { '0.16': 'Gave the probability of rain on both days', '0.36': 'Gave the probability of no rain' } }),
  'tr.cond': N('A box has `n` pens, and `4` are red. Two are taken without replacement. `P(both red)=2/15`. Find `n`.', 10, { w: { '15': 'Used the probability’s denominator', '4': 'Gave the number of red pens' } }),
  // venn-diagrams
  'vn.notation': N('`A={1,3,5,7}` and `B={3,6,7,9}`. How many elements are in `A∪B`?', 6, { w: { '2': 'Counted the overlap only', '8': 'Counted the shared elements twice' } }),
  'vn.fill': N('In a class of `28`, `15` take art, `11` take music and `4` take both. How many take neither?', 28 - (15 + 11 - 4), { w: { '2': 'Left out the overlap from the total' } }),
  'vn.union': N('`P(A)=0.6`, `P(B)=0.3` and `P(A∩B)=0.1`. Find `P(A∪B)`.', 0.8, { w: { '0.9': 'Did not subtract the overlap', '0.7': 'Subtracted the overlap twice' } }),
  'vn.prob': N('A Venn diagram of `40` people has `A` only `12`, overlap `8`, `B` only `15`, and `5` outside. What is the probability a person chosen is in `A`? Give a fraction.', 20 / 40, { w: { '12/40': 'Used “A only”', '8/40': 'Used the overlap only' } }),
  'vn.given': N('Same diagram (`12`, `8`, `15`, `5` outside). A person in `A` is chosen. What is the probability they are also in `B`? Give a fraction.', 8 / 20, { w: { '8/40': 'Divided by everyone, not by A', '8/23': 'Divided by B' } }),
  // averages
  'av.median': N('Find the median of `14, 2, 9, 21, 5`.', 9, { w: { '10.2': 'Found the mean', '21': 'Took the middle of the unsorted list' } }),
  'av.range': N('Find the range of `8, 21, 3, 14, 9`.', 18, { w: { '21': 'Gave the largest value', '3': 'Gave the smallest value' } }),
  'av.table': N('Pets per home: `0` pets in `5` homes, `1` pet in `8`, `2` pets in `4`, `3` pets in `3`. Find the mean number of pets.', (0 * 5 + 8 + 8 + 9) / 20, { w: { '1.5': 'Averaged the numbers of pets', '5': 'Gave the mean frequency' } }),
  'av.grouped': N('Heights: `0<h≤10`: `6` plants; `10<h≤20`: `8`; `20<h≤40`: `6`. Estimate the mean height.', (5 * 6 + 15 * 8 + 30 * 6) / 20, { w: { '17.5': 'Used the ends of the classes', '20': 'Used the middle of the whole range' } }),
  'av.back': N('The mean of `4` numbers is `12`. Three of them are `10, 15, 9`. Find the fourth.', 14, { w: { '12': 'Gave the mean', '34': 'Gave the total of the three' } }),
  'av.quartile': N('Find the interquartile range of `1, 3, 4, 6, 7, 9, 12`.', 6, { w: { '11': 'Gave the range', '3': 'Used the median instead of Q3' } }),
  // cumulative-frequency
  'cf.total': N('Frequencies `3`, `8`, `10`, `4`. Write the cumulative frequencies. Type them like `a, b, c, d`.', [3, 11, 21, 25], { ord: true, w: { '3,8,10,4': 'Copied the frequencies', '3,11,18,14': 'Added neighbours only' } }),
  'cf.upper': N('The group `30<m≤50` has cumulative frequency `42`. At what value of `m` is the point plotted?', 50, { w: { '30': 'Used the lower boundary', '40': 'Used the middle' } }),
  'cf.read': N('A cumulative frequency graph has total frequency `120`. At what cumulative frequency do you read across for the lower quartile?', 30, { w: { '60': 'Used the median', '90': 'Used the upper quartile' } }),
  'cf.box': N('A box plot has minimum `5`, lower quartile `12`, median `20`, upper quartile `24`, maximum `37`. Find the range.', 32, { w: { '12': 'Gave the interquartile range', '19': 'Subtracted the quartiles' } }),
  'cf.compare': P('Team A: median `40`, IQR `6`. Team B: median `38`, IQR `15`. Which is a fair comparison?', 'Team A has the higher median and is more consistent', [['Team B is more consistent because its IQR is bigger', 'Thought a bigger spread means more consistent'], ['Team B is better because its range is bigger', 'Used a measure of spread to say which is higher']]),
  // histograms
  'hi.why': P('Group `0–5` has `10` people and group `5–20` has `15` people. Which bar is taller on a histogram?', 'The first bar, because its frequency density is higher', [['The second bar, because its frequency is higher', 'Used frequency, not frequency density'], ['They are the same height', 'Thought equal frequency means equal height']]),
  'hi.fd': N('A group `10<t≤15` has frequency `20`. Find the frequency density.', 4, { w: { '100': 'Multiplied by the width', '0.25': 'Divided the width by the frequency' } }),
  'hi.area': N('A histogram bar covers `40` to `60` and its height is `1.5`. What is the frequency of that group?', 30, { w: { '13.3': 'Divided by the width', '1.5': 'Gave the frequency density' } }),
  'hi.part': N('A bar runs from `10` to `30` with frequency density `4`. Estimate how many values are between `10` and `15`.', 20, { w: { '80': 'Used the whole bar', '60': 'Used 15 as the width' } }),
  'hi.scale': N('No scale is given. A bar `4` squares wide and `6` squares high has frequency `48`. How many people is each square worth?', 2, { w: { '12': 'Divided by only the width', '8': 'Divided by only the height' } }),
  // sampling
  'sa.words': P('Everyone in a class of `30` is measured to find the class’s mean height. That is a', 'census', [['sample', 'A sample is only part of the population'], ['bias', 'Bias is a fault, not a type of survey']]),
  'sa.bias': P('To find the most popular sport in a town, you ask only people at a football match. Why is this biased?', 'It is not representative of the town', [['The sample is too big', 'A big sample is not a cause of bias'], ['It uses random sampling', 'The people were not chosen at random']]),
  'sa.strat': N('A college has `800` students, of which `160` study art. A stratified sample of `50` is taken. How many art students should be in it?', 10, { w: { '20': 'Used 160 over 800 as a percentage', '160': 'Gave the number in the group' } }),
  'sa.capture': N('`30` birds are caught, ringed and released. Later `60` are caught, and `9` of them are ringed. Estimate the number of birds.', 200, { w: { '270': 'Multiplied 30 by 9', '20': 'Divided the wrong way' } }),
  'sa.assume': P('Which is an assumption in capture–recapture?', 'The population stays the same between samples', [['The marked animals are easy to catch', 'Marked animals should mix freely'], ['The second sample is bigger than the first', 'The sample sizes do not matter for validity']]),
};
