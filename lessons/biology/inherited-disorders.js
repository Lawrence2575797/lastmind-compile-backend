/* Lesson: Inherited disorders and sex determination (AQA GCSE Biology 8461, 4.6.1.7, 4.6.1.8). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'inherited-disorders',
    subject: 'biology',
    title: 'Inherited disorders and sex determination',
    spec: ['4.6.1.7', '4.6.1.8'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A <b>dominant</b> allele shows with one copy; a <b>recessive</b> allele only with two',
        'A <b>carrier</b> has one copy of a recessive allele for a disorder but does not have the disorder (heterozygous)',
        'A Punnett square gives the probability of each genotype in the offspring'] },

      { id: 'b-h', type: 'h', text: 'Two inherited disorders' },
      { id: 'b-1', type: 'p', lines: ['Some disorders are inherited: they are caused by the inheritance of certain alleles',
        '<b>Polydactyly</b>: having extra fingers or toes',
        '>caused by a <b>dominant</b> allele, so one copy is enough (one affected parent can pass it on)',
        '<b>Cystic fibrosis</b>: a disorder of <b>cell membranes</b>',
        '>thick, sticky mucus builds up in the lungs and the digestive system, causing breathing problems, infections and difficulty digesting food',
        '>caused by a <b>recessive</b> allele, so a person must inherit two copies; two carrier parents can have an affected child'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Two carriers of cystic fibrosis', lines: ['F = normal allele (dominant), f = cystic fibrosis allele (recessive); parents Ff × Ff',
        '>offspring: FF, Ff, Ff, ff',
        '>probability of a child with cystic fibrosis (ff) $= \\dfrac{1}{4}$ (25%)',
        '>probability of a carrier (Ff) $= \\dfrac{2}{4} = \\dfrac{1}{2}$'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Polydactyly', lines: ['D = polydactyly (dominant), d = normal; parents Dd × dd',
        '>offspring: Dd, Dd, dd, dd',
        '>probability of polydactyly $= \\dfrac{1}{2}$ (50%)'] },

      { id: 'c-h', type: 'h', text: 'Embryo screening and gene therapy' },
      { id: 'c-1', type: 'p', lines: ['<b>Embryo screening</b>: cells from an embryo (e.g. made by IVF) are tested for the alleles of a disorder before it is implanted',
        '>only embryos without the disorder are implanted',
        'Arguments for: prevents suffering; reduces the cost of care for the family and health services',
        'Arguments against: embryos are destroyed; it is expensive; it could lead to “designer babies” (choosing other characteristics); the procedure has risks; it may suggest people with disorders are less valued',
        '<b>Gene therapy</b>: inserting a working allele into a person’s cells to treat a disorder',
        '>may relieve suffering, but raises ethical issues (safety, long-term effects, whether changes are passed to offspring)'] },

      { id: 'd-h', type: 'h', text: 'Sex determination' },
      { id: 'd-1', type: 'p', lines: ['Ordinary human body cells contain <b>23 pairs</b> of chromosomes',
        '>22 pairs control characteristics only',
        '>one pair carries the genes that determine sex',
        'In females the sex chromosomes are the same: <b>XX</b>',
        'In males they are different: <b>XY</b>'] },
      { id: 'd-eq', type: 'eq', tex: '\\begin{array}{c|cc} & X & Y \\\\ \\hline X & XX & XY \\\\ X & XX & XY \\end{array}' },
      { id: 'd-2', type: 'p', lines: ['Mother’s eggs all carry X; father’s sperm carry X or Y',
        '>offspring: 2 XX (girls) : 2 XY (boys)',
        '>ratio 1 : 1; probability of a boy (or a girl) $= \\dfrac{1}{2}$ (50%) for every child',
        'The sperm decides the sex of the child'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Inherited disorder</b>: a disorder caused by the inheritance of certain alleles',
        '<b>Carrier</b>: a person with one copy of a recessive allele for a disorder, who does not have the disorder',
        '<b>Embryo screening</b>: testing embryos for alleles that cause disorders, before implantation'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Polydactyly is dominant; cystic fibrosis is recessive: the most-asked fact here',
        'Ethics questions: give points for and against, then a conclusion; use the information in the question',
        'The probability is the same for each child, however many children came before'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'What causes polydactyly, and what is its effect?', scheme: 'B1 for a dominant allele. B1 for extra fingers or toes.' },
      { id: 'q2', marks: 2, tex: 'What type of allele causes cystic fibrosis, and what part of cells does it affect?', scheme: 'B1 for recessive. B1 for cell membranes.' },
      { id: 'q3', marks: 4, tex: 'Two parents are carriers of cystic fibrosis. Use a Punnett square to find the probability that their child will have the disorder.', scheme: 'B1 for parents Ff × Ff (letters defined). B1 for gametes F and f from each. B1 for offspring FF, Ff, Ff, ff. B1 for 1/4 / 25%.' },
      { id: 'q4', marks: 3, tex: 'A man with polydactyly (heterozygous) has children with a woman who does not have it. What is the probability that a child has polydactyly? Show your working.', scheme: 'B1 for Dd × dd. B1 for offspring Dd, Dd, dd, dd. B1 for 1/2 / 50%.' },
      { id: 'q5', marks: 3, tex: 'Explain why two parents who do not have cystic fibrosis can have a child with it.', scheme: 'B1 for cystic fibrosis is caused by a recessive allele. B1 for both parents are carriers / heterozygous. B1 for the child inherits a recessive allele from each parent (ff).' },
      { id: 'q6', marks: 4, tex: 'Evaluate the use of embryo screening for inherited disorders.', scheme: 'B1 for a benefit, e.g. prevents suffering / child born without the disorder. B1 for a second benefit, e.g. reduces cost of care. B1 for an issue, e.g. embryos destroyed / expensive / designer babies / risk / discrimination. B1 for a justified conclusion.' },
      { id: 'q7', marks: 3, tex: 'Use a genetic cross to show that there is a 50% chance of a baby being a boy.', scheme: 'B1 for mother XX, father XY. B1 for Punnett square giving XX, XX, XY, XY. B1 for 2 out of 4 XY = 50% boys.' },
      { id: 'q8', marks: 2, tex: 'How many pairs of chromosomes are in a human body cell, and how many pairs determine sex?', scheme: 'B1 for 23 pairs. B1 for one pair (the sex chromosomes).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
