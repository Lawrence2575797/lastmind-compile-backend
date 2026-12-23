// Check: Electronic structure
module.exports = {
  lesson: 'electronic-structure',
  plan: ['kes.lowest', 'kes.fill', 'kes.twenty', 'kes.group', 'kes.period', 'kes.similar'],
  C: {
    'kes.lowest': { t: 'Electrons fill the lowest energy level first', main: 'KES-1a', spare: 'KES-1b', mis: 'CHM-SHELL' },
    'kes.fill': { t: 'Writing an electronic structure (2, 8, 8)', main: 'KES-2a', spare: 'KES-2b', mis: 'CHM-SHELL' },
    'kes.twenty': { t: 'Potassium and calcium start the fourth shell', main: 'KES-3a', spare: 'KES-3b', mis: 'CHM-SHELL' },
    'kes.group': { t: 'Outer electrons give the group', main: 'KES-4a', spare: 'KES-4b', mis: 'CHM-GROUPPER' },
    'kes.period': { t: 'Number of shells gives the period', main: 'KES-5a', spare: 'KES-5b', mis: 'CHM-GROUPPER' },
    'kes.similar': { t: 'Same outer electrons, similar reactions', main: 'KES-6a', spare: 'KES-6b', mis: 'CHM-GROUPPER' },
  },
  Q: {
    'KES-1a': { k: 'pick', q: 'Which shell do electrons fill first?', o: [['the one closest to the nucleus', true], ['the outermost one', 'CHM-SHELL', 'The lowest energy level is closest in'], ['whichever is largest', 'CHM-SHELL', 'Closest to the nucleus fills first']] },
    'KES-1b': { k: 'pick', q: 'How many electrons can the first shell hold?', o: [['`2`', true], ['`8`', 'CHM-SHELL', 'That is the second and third shells'], ['`18`', 'CHM-SHELL', 'For GCSE: 2, then 8, then 8']] },

    'KES-2a': { k: 'pick', q: 'What is the electronic structure of aluminium (atomic number `13`)?', o: [['2,8,3', true], ['2,11', 'CHM-SHELL', 'The second shell holds only 8'], ['8,5', 'CHM-SHELL', 'The first shell holds only 2'], ['3,8,2', 'CHM-SHELL', 'Write from the inside out']] },
    'KES-2b': { k: 'pick', q: 'Which element has the electronic structure 2,8,6?', o: [['sulfur (atomic number `16`)', true], ['oxygen (atomic number `8`)', 'CHM-SHELL', 'Oxygen is 2,6'], ['argon (atomic number `18`)', 'CHM-SHELL', 'Argon is 2,8,8']] },

    'KES-3a': { k: 'pick', q: 'What is the electronic structure of calcium (atomic number `20`)?', o: [['2,8,8,2', true], ['2,8,10', 'CHM-SHELL', 'The third shell holds 8 before the fourth starts'], ['2,18', 'CHM-SHELL', 'The second shell holds 8']] },
    'KES-3b': { k: 'pick', q: 'Potassium has atomic number `19`. How many electrons are in its outer shell?', o: [['`1`', true], ['`9`', 'CHM-SHELL', 'The third shell holds 8, then the fourth starts'], ['`3`', 'CHM-SHELL', '2,8,8,1']] },

    'KES-4a': { k: 'pick', q: 'Phosphorus is 2,8,5. Which group is it in?', o: [['Group 5', true], ['Group 3', 'CHM-GROUPPER', 'The number of shells gives the period'], ['Group 15', 'CHM-GROUPPER', 'Count only the outer electrons']] },
    'KES-4b': { k: 'pick', q: 'An element is in Group 2 and Period 3. What is its electronic structure?', o: [['2,8,2', true], ['2,3', 'CHM-GROUPPER', 'Group gives outer electrons, period gives shells'], ['2,8,3', 'CHM-GROUPPER', 'Group 2 means 2 outer electrons']] },

    'KES-5a': { k: 'pick', q: 'Chlorine is 2,8,7. Which period is it in?', o: [['Period 3', true], ['Period 7', 'CHM-GROUPPER', '7 is the outer electrons: the group'], ['Period 2', 'CHM-GROUPPER', 'Count the shells']] },
    'KES-5b': { k: 'num', q: 'An element is 2,8,8,1. Which period is it in?', a: [4], w: { '1': ['CHM-GROUPPER', 'That is its group'], '3': ['CHM-GROUPPER', 'Count all four shells'] } },

    'KES-6a': { k: 'text', q: 'Lithium (2,1) and sodium (2,8,1) react in similar ways. Explain why.', marks: 2,
      pts: [{ m: 'both have one electron in the outer shell', any: ['one|1|same electron|electrons outer|outside|last', 'one|1 outer|outside electron|electrons', 'same number outer|outside electrons'], mis: 'CHM-GROUPPER' },
        { m: 'reactions involve the outer electrons', any: ['reactions|react involve|depend|use outer|electrons', 'outer electrons react|reaction|reactions'] }],
      good: ['They both have one electron in their outer shell, and reactions involve the outer electrons.'],
      bad: [['They have the same number of shells.', 0], ['They both have one outer electron.', 1]] },
    'KES-6b': { k: 'pick', q: 'Which pair would you expect to react in similar ways?', o: [['fluorine 2,7 and chlorine 2,8,7', true], ['sodium 2,8,1 and magnesium 2,8,2', 'CHM-GROUPPER', 'Same period, but different outer electrons'], ['helium 2 and lithium 2,1', 'CHM-GROUPPER', 'Different numbers of outer electrons']] },
  },
  MIS: {
    'CHM-SHELL': { t: 'Puts the wrong number of electrons in a shell', check: 'KES-2a',
      clash: 'The second shell can hold at most 8. Could sodium’s 11 electrons be 2,9?',
      teach: ['Fill from the inside: 2, then 8, then 8, then the fourth', 'Write the numbers from the inside out', 'The total must equal the atomic number'],
      g: ['What is the electronic structure of magnesium, atomic number `12`?', '2,8,2', '2 + 8 + 2 = 12.', '2 8 2'] },
    'CHM-GROUPPER': { t: 'Mixes up group and period', check: 'KES-5a',
      clash: 'Oxygen is 2,6. It has 2 shells and 6 outer electrons. Which number tells you the column, and which the row?',
      teach: ['Group (column) = outer electrons', 'Period (row) = number of shells', 'Same group, same outer electrons, similar reactions'],
      g: ['Silicon is 2,8,4. Which group?', '4', 'Four outer electrons.'] },
  },
};
