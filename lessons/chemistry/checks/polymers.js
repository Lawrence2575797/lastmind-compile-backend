// Check: Addition and condensation polymers
module.exports = {
  lesson: 'polymers',
  plan: ['kpy.addition', 'kpy.repeat', 'kpy.monomer', 'kpy.condense', 'kpy.compare', 'kpy.amino', 'kpy.natural'],
  C: {
    'kpy.addition': { t: 'Addition polymerisation: C=C opens, one product', main: 'KPY-1a', spare: 'KPY-1b', mis: 'CHM-POLYADD' },
    'kpy.repeat': { t: 'Drawing the repeating unit', main: 'KPY-2a', spare: 'KPY-2b', mis: 'CHM-POLYADD' },
    'kpy.monomer': { t: 'Working back to the monomer', main: 'KPY-3a', spare: 'KPY-3b', mis: 'CHM-POLYADD' },
    'kpy.condense': { t: 'Condensation: two functional groups, water lost', main: 'KPY-4a', spare: 'KPY-4b', mis: 'CHM-POLYCOND' },
    'kpy.compare': { t: 'Addition against condensation', main: 'KPY-5a', spare: 'KPY-5b', mis: 'CHM-POLYCOND' },
    'kpy.amino': { t: 'Amino acids make polypeptides', main: 'KPY-6a', spare: 'KPY-6b', mis: 'CHM-POLYCOND' },
    'kpy.natural': { t: 'DNA, proteins, starch, cellulose', main: 'KPY-7a', spare: 'KPY-7b', mis: 'CHM-NATPOLY' },
  },
  Q: {
    'KPY-1a': { k: 'pick', q: 'In addition polymerisation, what happens to each monomer?', o: [['its C=C double bond opens and it joins the chain', true], ['it loses a water molecule', 'CHM-POLYCOND', 'That is condensation'], ['it splits into smaller molecules', 'CHM-POLYADD', 'Monomers join; nothing splits']] },
    'KPY-1b': { k: 'pick', q: 'How many products does addition polymerisation make?', o: [['one: the polymer', true], ['two: the polymer and water', 'CHM-POLYCOND', 'Water is lost only in condensation'], ['none', 'CHM-POLYADD', 'The polymer is the product']] },

    'KPY-2a': { k: 'pick', q: 'Ethene, CH₂=CH₂, polymerises. Which is the repeating unit?', o: [['–(CH₂–CH₂)ₙ– with a single C–C bond', true], ['–(CH₂=CH₂)ₙ– with a double bond', 'CHM-POLYADD', 'The double bond opens to a single bond'], ['–(CH₂)ₙ–', 'CHM-POLYADD', 'Both carbons are in the unit']] },
    'KPY-2b': { k: 'pick', q: 'Chloroethene polymerises to make', o: [['poly(chloroethene), PVC', true], ['PTFE', 'CHM-POLYADD', 'PTFE is from tetrafluoroethene'], ['polyester', 'CHM-POLYCOND', 'Polyester is a condensation polymer']] },

    'KPY-3a': { k: 'pick', q: 'A repeating unit is –(CH₂–CH(CH₃))ₙ–. What is the monomer?', o: [['propene, CH₂=CHCH₃', true], ['propane, CH₃CH₂CH₃', 'CHM-POLYADD', 'The monomer has a C=C'], ['ethene', 'CHM-POLYADD', 'Keep the CH₃ group']] },
    'KPY-3b': { k: 'pick', q: 'To get the monomer from a repeating unit you', o: [['put a C=C between the two carbons and remove the side bonds', true], ['add water', 'CHM-POLYADD', 'That is not addition polymerisation'], ['remove all the hydrogens', 'CHM-POLYADD', 'Same atoms; just the bonds change']] },

    'KPY-4a': { k: 'text', q: 'How is condensation polymerisation different from addition polymerisation?', marks: 2,
      pts: [{ m: 'monomers have two functional groups (often two different monomers)', any: ['two functional groups', 'functional groups', 'two different monomers', 'two types|kinds'], mis: 'CHM-POLYCOND' },
        { m: 'a small molecule such as water is lost (two products)', any: ['water', 'small molecule', 'two products'], mis: 'CHM-POLYCOND' }],
      good: ['The monomers each have two functional groups, and a small molecule such as water is lost each time they join.'],
      bad: [['It uses a C=C double bond.', 0], ['Water is lost.', 1]] },
    'KPY-4b': { k: 'pick', q: 'A diol reacts with a dicarboxylic acid. The products are', o: [['a polyester and water', true], ['a polyester only', 'CHM-POLYCOND', 'Water is lost at each link'], ['an alkene and water', 'CHM-POLYCOND', 'A polymer forms']] },

    'KPY-5a': { k: 'pick', q: 'Which statement is true of addition polymerisation only?', o: [['the monomers contain a C=C double bond', true], ['water is produced', 'CHM-POLYCOND', 'That is condensation'], ['the monomers have two functional groups', 'CHM-POLYCOND', 'That is condensation']] },
    'KPY-5b': { k: 'pick', q: 'What link joins the monomers in a polyester?', o: [['an ester group, –COO–', true], ['a C=C double bond', 'CHM-POLYADD', 'Ester links'], ['an –OH group', 'CHM-POLYCOND', 'The –OH reacts to form the ester link']] },

    'KPY-6a': { k: 'pick', q: 'Which two functional groups does an amino acid have?', o: [['–NH₂ and –COOH', true], ['–OH and –COOH', 'CHM-POLYCOND', 'Amine, not hydroxyl'], ['C=C and –OH', 'CHM-POLYCOND', 'An amine and an acid']] },
    'KPY-6b': { k: 'pick', q: 'Amino acids join to make', o: [['polypeptides and proteins, losing water', true], ['starch', 'CHM-NATPOLY', 'Starch is from glucose'], ['DNA', 'CHM-NATPOLY', 'DNA is from nucleotides']] },

    'KPY-7a': { k: 'pick', q: 'What are the monomers of DNA?', o: [['nucleotides', true], ['amino acids', 'CHM-NATPOLY', 'Those make proteins'], ['glucose', 'CHM-NATPOLY', 'That makes starch and cellulose']] },
    'KPY-7b': { k: 'pick', q: 'Starch and cellulose are polymers of', o: [['sugars (glucose)', true], ['amino acids', 'CHM-NATPOLY', 'Those make proteins'], ['ethene', 'CHM-NATPOLY', 'They are natural polymers of sugar']] },
  },
  MIS: {
    'CHM-POLYADD': { t: 'Gets addition polymers or their repeating units wrong', check: 'KPY-2a',
      clash: 'In the chain, each carbon uses one bond of the old C=C to join its neighbour. What is left between the two carbons?',
      teach: ['C=C opens to C–C; bonds out through the brackets, n', 'Keep the side groups on the same carbons', 'One product; same formula as the monomer'],
      g: ['Monomer of poly(propene)?', 'propene', 'Put the C=C back.', 'propene'] },
    'CHM-POLYCOND': { t: 'Mixes up condensation and addition polymerisation', check: 'KPY-4b',
      clash: 'An –OH and a –COOH join, and an H and an OH are left over. What do they make?',
      teach: ['Condensation: monomers with two functional groups', 'A small molecule, usually water, is lost: two products', 'Polyester: diol + dicarboxylic acid'],
      g: ['What small molecule is lost making a polyester?', 'water', 'From –OH and –COOH.', 'water|h2o|h₂o'] },
    'CHM-NATPOLY': { t: 'Mixes up natural polymers and their monomers', check: 'KPY-7a',
      clash: 'Proteins are made of amino acids, and starch of glucose. What is DNA made of?',
      teach: ['DNA: nucleotides, two chains in a double helix', 'Proteins: amino acids', 'Starch and cellulose: glucose'],
      g: ['Monomer of protein?', 'amino acids', 'Joined by condensation.', 'amino'] },
  },
};
