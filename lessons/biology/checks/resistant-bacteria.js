// Check: Antibiotic-resistant bacteria
module.exports = {
  lesson: 'resistant-bacteria',
  plan: ['rb.how', 'rb.fast', 'rb.spread', 'rb.reduce', 'rb.course'],
  C: {
    'rb.how': { t: 'How resistance evolves', main: 'BRB-1a', spare: 'BRB-1b', mis: 'BI-RESIST' },
    'rb.fast': { t: 'Why bacteria evolve fast', main: 'BRB-2a', spare: 'BRB-2b', mis: 'BI-RESIST' },
    'rb.spread': { t: 'Why resistant strains spread', main: 'BRB-3a', spare: 'BRB-3b', mis: 'BI-RESIST' },
    'rb.reduce': { t: 'Slowing resistance down', main: 'BRB-4a', spare: 'BRB-4b', mis: 'BI-ANTIVIRUS' },
    'rb.course': { t: 'Finishing the course', main: 'BRB-5a', spare: 'BRB-5b', mis: 'BI-RESIST' },
  },
  Q: {
    'BRB-1a': { k: 'text', q: 'Explain how a population of bacteria can become resistant to an antibiotic.', marks: 4, lines: 6,
      pts: [{ m: 'a mutation in a bacterium', any: ['mutation|mutate|mutates|mutated'], mis: 'BI-RESIST',
        not: [['bacteria|they & become|get|build|adapt & resistant|immune|used', 'immune'], 'BI-RESIST', 'Bacteria are not made resistant by the antibiotic: a random mutation was already there', 'always'] },
        { m: 'the antibiotic kills the non-resistant bacteria', any: ['kill|kills|killed|die|dies'] },
        { m: 'resistant bacteria survive and reproduce', any: ['survive|survives|reproduce|reproduces|multiply|multiplies|divide'] }, { m: 'the resistant strain becomes common and spreads', any: ['spread|spreads|common|population|increase|increases|rise|rises'] }],
      good: ['A mutation makes one bacterium resistant to the antibiotic. The antibiotic kills the non-resistant bacteria, but the resistant ones survive and reproduce. The population of the resistant strain rises and spreads.'],
      bad: [['The bacteria get used to the antibiotic and become immune.', 0], ['A mutation makes a bacterium resistant.', 1]] },
    'BRB-1b': { k: 'pick', q: 'Where does the resistance come from?', o: [['a random mutation in a bacterium', true], ['the antibiotic teaching the bacteria to resist', 'BI-RESIST', 'The mutation happens by chance; the antibiotic only selects']] },
    'BRB-1c': { k: 'pick', q: 'What does the antibiotic do in the evolution of resistance?', o: [['kills non-resistant bacteria, leaving resistant ones to multiply', true], ['causes the mutation', 'BI-RESIST', 'Mutations are random; the antibiotic selects']] },

    'BRB-2a': { k: 'text', q: 'Why can bacteria evolve much faster than animals?', marks: 2,
      pts: [{ m: 'they reproduce very quickly', any: ['reproduce|reproduction|divide|divides|generation|generations & fast|quick|quickly|rapid|rapidly|short|minutes'], mis: 'BI-RESIST' }, { m: 'so selection works over many generations in a short time', any: ['many|lot|lots|generation|generations|selection'] }],
      good: ['They reproduce very quickly, so mutations and natural selection happen over many generations in a short time.'],
      bad: [['They are smaller.', 0], ['They reproduce quickly.', 1]] },
    'BRB-2b': { k: 'pick', q: 'Name an antibiotic-resistant bacterium.', o: [['MRSA', true], ['HIV', 'BI-ANTIVIRUS', 'HIV is a virus']] },

    'BRB-3a': { k: 'text', q: 'Explain why a resistant strain spreads quickly once it appears.', marks: 2,
      pts: [{ m: 'people are not immune to it', any: ['not|no|nobody immune|immunity'] }, { m: 'there is no effective treatment', any: ['no|not|nothing|cannot|cant|doesnt|dont treat|treatment|treatments|antibiotic|antibiotics|kill|kills|work|works'] }],
      good: ['People are not immune to the new strain, and there is no effective treatment for it.'],
      bad: [['It is bigger.', 0], ['There is no treatment.', 1]] },
    'BRB-3b': { k: 'pick', q: 'Why will new antibiotics not solve the problem on their own?', o: [['they are slow and costly to develop, and resistance keeps evolving', true], ['bacteria cannot become resistant to new antibiotics', 'BI-RESIST', 'Resistance can evolve to any antibiotic']] },

    'BRB-4a': { k: 'text', q: 'Describe three ways to reduce the development of antibiotic-resistant bacteria.', marks: 3, lines: 4,
      pts: [{ m: 'do not prescribe for non-serious or viral infections', any: ['viral|virus|viruses|serious|inappropriate|inappropriately|unnecessary|unnecessarily|only'], mis: 'BI-ANTIVIRUS' },
        { m: 'patients finish the course', any: ['finish|complete|course|all'] }, { m: 'restrict use in farming', any: ['farm|farming|farms|agriculture|agricultural|animal|animals'] }],
      good: ['Doctors should not prescribe antibiotics for viral or non-serious infections. Patients should complete the course. Antibiotic use in farming should be restricted.'],
      bad: [['Use more antibiotics.', 0], ['Finish the course.', 1]] },
    'BRB-4b': { k: 'pick', q: 'Why should antibiotics not be given for a cold?', o: [['colds are viral, and each use helps resistant bacteria', true], ['colds are too mild for bacteria', 'BI-ANTIVIRUS', 'Colds are caused by viruses, which antibiotics do not kill']] },

    'BRB-5a': { k: 'text', q: 'Explain why patients should finish their course of antibiotics even if they feel better.', marks: 2,
      pts: [{ m: 'so all the bacteria are killed', any: ['all|every'], mis: 'BI-RESIST' }, { m: 'so none survive to form resistant strains', any: ['resistant|resistance|survive|survives|mutate|strain'] }],
      good: ['So that all the bacteria are killed, and none survive to form resistant strains.'],
      bad: [['To use up the tablets.', 0], ['To kill all the bacteria.', 1]] },
    'BRB-5b': { k: 'pick', q: 'A patient stops their antibiotics early. Which bacteria are most likely to be left?', o: [['the most resistant ones', true], ['the weakest ones', 'BI-RESIST', 'The least resistant die first']] },
  },
  MIS: {
    'BI-RESIST': { t: 'Thinks bacteria become resistant because of the antibiotic', check: 'BRB-1c',
      clash: 'If the antibiotic made bacteria resistant, why would some die at all?',
      teach: ['A random mutation makes a resistant strain', 'The antibiotic kills the non-resistant bacteria', 'Resistant ones survive and reproduce: their population rises', 'Bacteria reproduce fast, so this happens quickly'],
      g: ['What causes a bacterium to be resistant in the first place?', 'mutation', 'A random mutation.', 'a mutation|random mutation|mutations'] },
  },
};
