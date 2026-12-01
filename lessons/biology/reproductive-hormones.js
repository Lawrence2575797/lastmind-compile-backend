/* Lesson: Hormones in reproduction, contraception and infertility (AQA GCSE Biology 8461, 4.5.3.4, 4.5.3.5, 4.5.3.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var bump = function (h, at, w) { return function (t) { return h * Math.exp(-Math.pow((t - at) / w, 2)); }; };
  var LESSON = {
    id: 'reproductive-hormones',
    subject: 'biology',
    title: 'Hormones in reproduction, contraception and infertility',
    spec: ['4.5.3.4', '4.5.3.5', '4.5.3.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Puberty' },
      { id: 'a-1', type: 'p', lines: ['During puberty, reproductive hormones cause <b>secondary sex characteristics</b> to develop',
        '<b>Oestrogen</b> is the main female reproductive hormone, produced in the <b>ovary</b>',
        '>at puberty, eggs begin to mature, and one is released about every <b>28 days</b>: this is <b>ovulation</b>',
        '<b>Testosterone</b> is the main male reproductive hormone, produced by the <b>testes</b>',
        '>it stimulates sperm production'] },

      { id: 'b-h', type: 'h', text: 'The menstrual cycle' },
      { id: 'b-1', type: 'p', lines: ['Four hormones control the cycle',
        '><b>FSH</b> (follicle stimulating hormone), from the pituitary gland: causes an egg to <b>mature</b> in the ovary',
        '><b>LH</b> (luteinising hormone), from the pituitary gland: stimulates the <b>release</b> of the egg',
        '><b>oestrogen</b> and <b>progesterone</b>, from the ovary: <b>maintain the lining</b> of the uterus',
        'Day 1 is the start of menstruation (the lining breaks down); ovulation is around day 14'] },
      { id: 'b-fig', type: 'fig', plot: {
        x: [0, 28], y: [0, 10], w: 520, h: 300, stepX: 7, stepY: 20, gridX: 7, gridY: 20, xLabel: 'day', yLabel: 'hormone level',
        curves: [{ fn: bump(4, 10, 4), color: M }, { fn: bump(8.6, 14, 1.0), color: 'red' }, { fn: function (t) { return bump(6.5, 12, 2.6)(t) + bump(3, 21, 3)(t); }, color: G }, { fn: bump(7, 21, 3.6), color: B }],
        labels: [{ at: [6.5, 4.2], text: 'FSH', color: M, pos: 'c' }, { at: [15.2, 8.6], text: 'LH', color: 'red', pos: 'e' }, { at: [10.6, 6.9], text: 'oestrogen', color: G, pos: 'w' }, { at: [24.4, 6.4], text: 'progesterone', color: B, pos: 'e' }],
        lines: [{ from: [14, 0], to: [14, 9.4], color: 'red', dash: true }] },
        callouts: [
          { at: [14, 9.4], lines: ['Ovulation, around day 14: triggered by the LH surge'] },
          { at: [21, 7], lines: ['Progesterone keeps the uterus lining thick in the second half', '>if it falls, the lining breaks down (menstruation)'] },
        ],
        alt: 'Hormone levels over 28 days: FSH rises early; oestrogen rises to a peak just before day 14; LH surges sharply at day 14, when ovulation happens; progesterone rises in the second half and falls before day 28.' },
      { id: 'b-2', type: 'p', lines: ['<b>Higher tier</b>: how the hormones interact',
        '>FSH stimulates the ovaries to produce <b>oestrogen</b>',
        '>oestrogen makes the uterus lining grow, <b>inhibits FSH</b>, and stimulates the release of <b>LH</b>',
        '>the LH surge triggers <b>ovulation</b>',
        '>after ovulation, the ovary produces <b>progesterone</b>, which maintains the lining and <b>inhibits FSH and LH</b>',
        '>if no egg is fertilised, progesterone falls, the lining breaks down, and FSH can rise again to start a new cycle'] },

      { id: 'c-h', type: 'h', text: 'Contraception' },
      { id: 'c-1', type: 'p', lines: ['<b>Hormonal</b> methods',
        '><b>oral contraceptive</b> pills contain hormones that inhibit FSH production, so no eggs mature',
        '>an <b>injection, implant or skin patch</b> of slow-release progesterone inhibits the maturation and release of eggs for months or years',
        '<b>Non-hormonal</b> methods',
        '><b>barrier</b> methods (condoms, diaphragms) stop sperm reaching an egg; condoms also protect against STDs',
        '><b>intrauterine devices</b> (IUDs) prevent the implantation of an embryo, or release a hormone',
        '><b>spermicidal</b> agents kill or disable sperm',
        '>abstaining from intercourse when an egg may be in the oviduct',
        '><b>surgical sterilisation</b> of males or females (permanent)'] },
      { id: 'c-2', type: 'p', lines: ['Evaluating them: how effective, side effects, protection against STDs, whether it must be remembered daily, reversible or not',
        'Science alone cannot decide which to use: personal, religious and ethical views matter too'] },

      { id: 'd-h', type: 'h', text: 'Treating infertility (Higher)' },
      { id: 'd-1', type: 'p', lines: ['A <b>fertility drug</b>: a woman is given FSH and LH, so eggs mature and are released; she may then become pregnant in the normal way',
        '<b>IVF</b> (in vitro fertilisation)',
        '>the mother is given FSH and LH to stimulate the maturation of several eggs',
        '>the eggs are collected from the mother and fertilised by sperm from the father in the laboratory',
        '>the fertilised eggs develop into embryos',
        '>at the stage when they are tiny balls of cells, one or two embryos are inserted into the mother’s uterus',
        'Developments in microscopy made IVF possible (e.g. injecting a sperm into an egg)',
        'Issues',
        '>emotionally and physically stressful; success rates are not high',
        '>can lead to multiple births, which are a risk to both the babies and the mother',
        '>ethical concerns: unused embryos are destroyed; the possibility of choosing embryos'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Ovulation</b>: the release of an egg from an ovary, about every 28 days',
        '<b>FSH</b>: follicle stimulating hormone; causes an egg to mature in the ovary',
        '<b>LH</b>: luteinising hormone; stimulates the release of an egg',
        '<b>IVF</b>: in vitro fertilisation; eggs are fertilised by sperm outside the body, and the embryos inserted into the uterus'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Know each hormone’s source and effect: FSH and LH from the pituitary; oestrogen and progesterone from the ovary',
        'The contraceptive pill works by inhibiting FSH, so no eggs mature',
        'Evaluate IVF from the patient’s and the doctor’s point of view'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Name the main female and male reproductive hormones and where each is produced.', scheme: 'B1 for oestrogen, produced in the ovaries. B1 for testosterone, produced in the testes.' },
      { id: 'q2', marks: 4, tex: 'Describe the roles of FSH, LH, oestrogen and progesterone in the menstrual cycle.', scheme: 'B1 for FSH causes an egg to mature (in the ovary). B1 for LH stimulates the release of the egg / ovulation. B1 for oestrogen (builds up and) maintains the uterus lining. B1 for progesterone maintains the uterus lining.' },
      { id: 'q3', marks: 4, tex: '(Higher) Explain how oestrogen and progesterone interact with FSH and LH in the menstrual cycle.', scheme: 'B1 for FSH stimulates oestrogen production. B1 for oestrogen inhibits FSH and stimulates LH release. B1 for LH surge causes ovulation. B1 for progesterone inhibits FSH and LH (and maintains the lining).' },
      { id: 'q4', marks: 2, tex: 'Explain how the oral contraceptive pill prevents pregnancy.', scheme: 'B1 for contains hormones that inhibit FSH (production). B1 for so no eggs mature (or are released).' },
      { id: 'q5', marks: 4, tex: 'Evaluate the use of condoms and of hormone implants as contraception.', scheme: 'B1 for condoms: barrier, protect against STDs. B1 for condoms: must be used every time / can split / less effective in practice. B1 for implants: last for years / very effective / no need to remember. B1 for implants: no STD protection / side effects / needs a doctor to fit. (Comparative conclusion for full marks.)' },
      { id: 'q6', marks: 4, tex: '(Higher) Describe the stages of IVF treatment.', scheme: 'B1 for mother given FSH and LH to stimulate several eggs to mature. B1 for eggs collected. B1 for fertilised with father’s sperm in the laboratory. B1 for one or two embryos (balls of cells) inserted into the mother’s uterus.' },
      { id: 'q7', marks: 3, tex: '(Higher) Give three disadvantages of IVF.', scheme: 'B1 each, any three: emotionally / physically stressful; low success rates; multiple births with risks to babies and mother; expensive; ethical issues about unused embryos.' },
      { id: 'q8', marks: 2, tex: 'Explain why questions about contraception cannot be answered by science alone.', scheme: 'B1 for they involve personal / religious / ethical / moral views. B1 for science can give evidence on effectiveness and risks but not decide what is right for a person.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
