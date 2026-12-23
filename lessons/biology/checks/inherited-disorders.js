// Check: Inherited disorders and sex determination
module.exports = {
  lesson: 'inherited-disorders',
  plan: ['id.poly', 'id.cf', 'id.cfcross', 'id.polycross', 'id.screen', 'id.sex'],
  C: {
    'id.poly': { t: 'Polydactyly', main: 'BID-1a', spare: 'BID-1b', mis: 'BI-DISORDER' },
    'id.cf': { t: 'Cystic fibrosis', main: 'BID-2a', spare: 'BID-2b', mis: 'BI-DISORDER' },
    'id.cfcross': { t: 'Two carriers of cystic fibrosis', main: 'BID-3a', spare: 'BID-3b', mis: 'BI-PUNNETT' },
    'id.polycross': { t: 'Inheriting polydactyly', main: 'BID-4a', spare: 'BID-4b', mis: 'BI-PUNNETT' },
    'id.screen': { t: 'Embryo screening', main: 'BID-5a', spare: 'BID-5b', mis: 'BI-DISORDER' },
    'id.sex': { t: 'Sex determination', main: 'BID-6a', spare: 'BID-6b', mis: 'BI-XY' },
  },
  Q: {
    'BID-1a': { k: 'text', q: 'What causes polydactyly, and what is its effect?', marks: 2,
      pts: [{ m: 'a dominant allele', any: ['dominant'], mis: 'BI-DISORDER', not: [['recessive'], 'BI-DISORDER', 'Polydactyly is caused by a dominant allele'] }, { m: 'extra fingers or toes', any: ['finger|fingers|toe|toes|digit|digits'] }],
      good: ['A dominant allele; it causes extra fingers or toes.'],
      bad: [['A recessive allele; sticky mucus.', 0], ['Extra fingers.', 1]] },
    'BID-1b': { k: 'pick', q: 'Can one parent with polydactyly pass it on?', o: [['yes: it is caused by a dominant allele', true], ['no: both parents must carry it', 'BI-DISORDER', 'That is true of recessive disorders like cystic fibrosis']] },

    'BID-2a': { k: 'text', q: 'What type of allele causes cystic fibrosis, and what part of cells does it affect?', marks: 2,
      pts: [{ m: 'a recessive allele', any: ['recessive'], mis: 'BI-DISORDER', not: [['dominant'], 'BI-DISORDER', 'Cystic fibrosis is caused by a recessive allele'] }, { m: 'cell membranes', any: ['membrane|membranes'] }],
      good: ['A recessive allele; it affects cell membranes.'],
      bad: [['A dominant allele; the nucleus.', 0], ['A recessive allele.', 1]] },
    'BID-2b': { k: 'pick', q: 'Cystic fibrosis is caused by a', o: [['recessive allele', true], ['dominant allele', 'BI-DISORDER', 'Polydactyly is the dominant one']] },
    'BID-2c': { k: 'pick', q: 'A carrier of cystic fibrosis', o: [['has one recessive allele but does not have the disorder', true], ['has the disorder', 'BI-DISORDER', 'Carriers are heterozygous (Ff): unaffected']] },

    'BID-3a': { k: 'num', q: 'Two parents are carriers of cystic fibrosis (Ff × Ff). What is the percentage chance their child has the disorder?', unit: '%', a: [25], w: { '50': ['BI-PUNNETT', 'That is the chance of a carrier'], '75': ['BI-PUNNETT', 'That is the chance of no disorder'], '0': ['BI-PUNNETT', 'Each carrier can pass on f'] } },
    'BID-3b': { k: 'text', q: 'Explain why two parents who do not have cystic fibrosis can have a child with it.', marks: 3, lines: 4,
      pts: [{ m: 'cystic fibrosis is recessive', any: ['recessive'], mis: 'BI-DISORDER' }, { m: 'both parents are carriers', any: ['carrier|carriers|heterozygous'] }, { m: 'the child gets a recessive allele from each', any: ['allele|alleles|ff & each|both|two'] }],
      good: ['Cystic fibrosis is caused by a recessive allele. Both parents are carriers, so the child can inherit a recessive allele from each parent.'],
      bad: [['It is caught from the parents.', 0], ['Both parents are carriers.', 1]] },

    'BID-4a': { k: 'num', q: 'A man heterozygous for polydactyly (Dd) has children with a woman without it (dd). What is the percentage chance a child has polydactyly?', unit: '%', a: [50], w: { '25': ['BI-PUNNETT', 'Dd × dd gives Dd, Dd, dd, dd'], '75': ['BI-PUNNETT', 'That would need Dd × Dd'], '100': ['BI-PUNNETT', 'The father can pass on d'] } },
    'BID-4b': { k: 'pick', q: 'Dd × dd gives offspring', o: [['Dd, Dd, dd, dd', true], ['DD, Dd, Dd, dd', 'BI-PUNNETT', 'That is Dd × Dd']] },

    'BID-5a': { k: 'text', q: 'Give one argument for and one argument against embryo screening.', marks: 2, lines: 3,
      pts: [{ m: 'for: prevents suffering, lowers care costs', any: ['suffer|suffering|cost|costs|pain|healthy|prevent|prevents'] }, { m: 'against: embryos destroyed, designer babies, expense', any: ['destroy|destroyed|kill|killed|discard|discarded|designer|expensive|ethical|wrong|discrimination'] }],
      good: ['It prevents suffering, but embryos with the disorder are destroyed.'],
      bad: [['It is quick.', 0], ['It prevents suffering.', 1]] },
    'BID-5b': { k: 'pick', q: 'In embryo screening, embryos are tested', o: [['before being implanted', true], ['after birth', 'BI-DISORDER', 'Cells from an IVF embryo are tested before implantation']] },

    'BID-6a': { k: 'pick', q: 'In humans, a male has the sex chromosomes', o: [['XY', true], ['XX', 'BI-XY', 'XX is female']] },
    'BID-6b': { k: 'text', q: 'Explain why there is a 50% chance of a baby being a boy.', marks: 2, lines: 3,
      pts: [{ m: 'eggs all carry X; sperm carry X or Y', any: ['sperm & x|y', 'father'], mis: 'BI-XY' }, { m: 'half the offspring are XY', any: ['half|50|xy'] }],
      good: ['The mother’s eggs all carry X, but half the father’s sperm carry X and half carry Y, so half the offspring are XY.'],
      bad: [['The mother decides.', 0], ['Half are XY.', 1]] },
    'BID-6c': { k: 'pick', q: 'Which parent decides the sex of the child?', o: [['the father, through his sperm', true], ['the mother, through her egg', 'BI-XY', 'Every egg carries X; the sperm carries X or Y']] },
  },
  MIS: {
    'BI-DISORDER': { t: 'Mixes up which disorders are dominant or recessive', check: 'BID-2c',
      clash: 'One disorder needs only one allele; one needs two. Which can skip a generation?',
      teach: ['Polydactyly: dominant allele; extra fingers or toes', 'Cystic fibrosis: recessive allele; affects cell membranes; thick mucus', 'Carrier: one recessive allele, no disorder'],
      g: ['Is cystic fibrosis caused by a dominant or a recessive allele?', 'recessive', 'Recessive.', 'a recessive allele'] },
    'BI-XY': { t: 'Mixes up the sex chromosomes', check: 'BID-6c',
      clash: 'Every egg carries the same sex chromosome. So what decides boy or girl?',
      teach: ['23 pairs; one pair are the sex chromosomes', 'Female XX; male XY', 'Eggs carry X; sperm carry X or Y: a 50% chance either way'],
      g: ['Which sex chromosomes does a female have?', 'xx', 'XX.', 'two x|x x'] },
  },
};
