/* Lesson: Vaccination (AQA GCSE Biology 8461, 4.3.1.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // antibody concentration: a small slow rise after the vaccine, a fast big rise after infection
  var curve = function (t) {
    var a = t < 2 ? 0 : 2.2 * (t - 2) / 3 * Math.exp(1 - (t - 2) / 3);
    var b = t < 16 ? 0 : 9 * Math.min(1, (t - 16) / 2.2) * Math.exp(-Math.max(0, t - 19) / 9);
    return 0.2 + a + b;
  };
  var LESSON = {
    id: 'vaccination',
    subject: 'biology',
    title: 'Vaccination',
    spec: ['4.3.1.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Pathogens carry <b>antigens</b>: proteins on their surface',
        'White blood cells make <b>antibodies</b> that fit one specific antigen',
        'The first time, making the right antibody is slow; the pathogen multiplies and you become ill'] },

      { id: 'b-h', type: 'h', text: 'How a vaccine works' },
      { id: 'b-1', type: 'p', lines: ['Vaccination introduces small quantities of <b>dead or inactive</b> forms of a pathogen into the body',
        '>they carry the pathogen’s antigens, but cannot cause the disease',
        'This stimulates the white blood cells to produce <b>antibodies</b> against them',
        '>memory cells remain, which “remember” the antigen',
        'If the same live pathogen re-enters the body later, the white blood cells respond <b>quickly</b>, producing the correct antibodies',
        '>the pathogen is destroyed before it can multiply enough to cause illness: the person is <b>immune</b>'] },
      { id: 'b-fig', type: 'fig', plot: {
        x: [0, 32], y: [0, 10], w: 520, h: 320, noTicks: true, xLabel: 'time', yLabel: 'antibody concentration',
        curves: [{ fn: curve, color: G }],
        lines: [{ from: [2, 0], to: [2, 2.6], color: M, dash: true }, { from: [16, 0], to: [16, 2.0], color: M, dash: true }],
        labels: [{ at: [2, 2.8], text: 'vaccine', color: M, pos: 'n' }, { at: [16, 2.2], text: 'infection', color: M, pos: 'n' }] },
        callouts: [
          { at: [5, 2.4], lines: ['After the vaccine: a slow, small rise in antibodies'] },
          { at: [19, 9.1], lines: ['After the real infection: a much <b>faster</b> and <b>bigger</b> response', '>the pathogen is destroyed before symptoms develop'] },
        ],
        alt: 'Antibody concentration against time. After the vaccine, antibodies rise slowly to a small peak and fall. After infection with the live pathogen later, antibodies rise much faster and much higher.' },

      { id: 'c-h', type: 'h', text: 'Protecting a population' },
      { id: 'c-1', type: 'p', lines: ['If a large proportion of the population is immunised, the pathogen cannot spread easily',
        '>there are few people for it to infect, so chains of infection are broken',
        '>this protects people who cannot be vaccinated (babies, people with weak immune systems): <b>herd immunity</b>',
        'Global vaccination has greatly reduced diseases such as measles and polio, and eradicated smallpox'] },
      { id: 'c-2', type: 'p', lines: ['Evaluating vaccination',
        '>benefits: prevents illness and death; stops epidemics; cheaper than treating disease; protects the unvaccinated through herd immunity',
        '>drawbacks: not every vaccine gives full protection; occasional side effects; some people refuse; vaccines must be stored and delivered, which is hard in some countries',
        'You do not need vaccination schedules or the side effects of particular vaccines'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Vaccination</b>: introducing small quantities of dead or inactive forms of a pathogen into the body, to stimulate white blood cells to produce antibodies',
        '<b>Immune</b>: able to destroy a pathogen quickly before it causes illness, because white blood cells already recognise it',
        '<b>Herd immunity</b>: when most of a population is immune, the pathogen cannot spread easily, protecting those who are not'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['The full sequence: dead or inactive pathogen → white blood cells make antibodies → same pathogen later → white blood cells respond quickly with the correct antibodies → pathogen destroyed before you are ill',
        'A vaccine contains antigens, not antibodies (that would be a different treatment)'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Explain how vaccination prevents a person from becoming ill with a disease.', scheme: 'B1 for vaccine contains dead / inactive pathogens (antigens). B1 for stimulates white blood cells to produce antibodies. B1 for if the same pathogen enters later, white blood cells respond quickly / produce the correct antibodies rapidly. B1 for pathogen destroyed before it can cause illness.' },
      { id: 'q2', marks: 2, tex: 'Why are dead or inactive pathogens used in vaccines?', scheme: 'B1 for they still have the antigens / stimulate antibody production. B1 for but cannot cause the disease / reproduce.' },
      { id: 'q3', marks: 3, tex: 'Explain why vaccinating a large proportion of a population protects people who are not vaccinated.', scheme: 'B1 for fewer people can catch / spread the pathogen. B1 for the pathogen cannot spread easily / chains of transmission are broken. B1 for less chance of an unvaccinated person meeting the pathogen (herd immunity).' },
      { id: 'q4', marks: 3, tex: 'A graph shows antibody levels after a vaccine and after a later infection with the same pathogen. Describe and explain the difference between the two responses.', scheme: 'B1 for the second response is faster. B1 for the second response produces more antibodies / higher concentration. B1 for memory cells / white blood cells recognise the antigen from the vaccine.' },
      { id: 'q5', marks: 4, tex: 'Evaluate the use of vaccination to prevent disease worldwide.', scheme: 'B1 for an advantage, e.g. prevents illness / deaths; eradicated smallpox. B1 for a second advantage, e.g. prevents epidemics / herd immunity / cheaper than treatment. B1 for a disadvantage, e.g. side effects / not always effective / refusal / storage and distribution difficulties. B1 for a justified conclusion.' },
      { id: 'q6', marks: 1, tex: 'Does a vaccine contain antigens or antibodies?', scheme: 'B1 for antigens (on dead or inactive pathogens).' },
      { id: 'q7', marks: 2, tex: 'Poultry in the UK are vaccinated against salmonella. Suggest how this protects humans.', scheme: 'B1 for chickens do not carry / are not infected with salmonella. B1 for so less chance of salmonella in food / eggs / meat eaten by humans.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
