/* Lesson: Health, lifestyle and cancer (AQA GCSE Biology 8461, 4.2.2.5, 4.2.2.6, 4.2.2.7). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var pts = [[0, 4], [5, 9], [10, 13], [10, 18], [15, 22], [20, 27], [20, 31], [25, 36], [30, 38], [30, 44], [35, 47], [40, 52], [5, 6], [15, 17], [25, 30]];
  var LESSON = {
    id: 'non-communicable-disease',
    subject: 'biology',
    title: 'Health, lifestyle and cancer',
    spec: ['4.2.2.5', '4.2.2.6', '4.2.2.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Health and disease' },
      { id: 'a-1', type: 'p', lines: ['<b>Health</b> is the state of physical and mental well-being, not just the absence of disease',
        '<b>Communicable</b> diseases are caused by pathogens and can spread between people (flu, measles)',
        '<b>Non-communicable</b> diseases cannot be passed on (coronary heart disease, most cancers, type 2 diabetes)',
        'Both are major causes of ill health; diet, stress and life situations also strongly affect physical and mental health'] },
      { id: 'a-2', type: 'p', lines: ['Different types of disease can interact',
        '>defects in the immune system make a person more likely to suffer from infectious diseases (e.g. people with HIV)',
        '>viruses living in cells can trigger cancers (e.g. HPV and cervical cancer)',
        '>immune reactions first caused by a pathogen can trigger allergies, such as skin rashes and asthma',
        '>severe physical ill health can lead to depression and other mental illness'] },

      { id: 'b-h', type: 'h', text: 'Risk factors' },
      { id: 'b-1', type: 'p', lines: ['A <b>risk factor</b> is linked to an increased rate of a disease',
        '>an aspect of lifestyle (smoking, diet, exercise, alcohol), or a substance in the body or environment',
        'For some, a <b>causal mechanism</b> has been proven (smoking causes lung cancer: chemicals in tar damage DNA); for others there is only a correlation so far',
        'Many diseases are caused by several risk factors interacting'] },
      { id: 'b-2', type: 'p', lines: ['<b>Diet, smoking and lack of exercise</b> → cardiovascular disease',
        '>saturated fat raises cholesterol; smoking damages artery walls and raises blood pressure; exercise lowers both',
        '<b>Obesity</b> → <b>type 2 diabetes</b>',
        '<b>Alcohol</b> → liver damage (cirrhosis) and impaired brain function',
        '<b>Smoking</b> → lung disease (bronchitis, emphysema) and lung cancer',
        '<b>Smoking and alcohol in pregnancy</b> → harm to the unborn baby',
        '>smoking: low birth weight, premature birth; alcohol: damage to brain development (fetal alcohol syndrome)',
        '<b>Carcinogens</b>, including <b>ionising radiation</b> (X-rays, UV from the Sun), → cancer'] },

      { id: 'c-h', type: 'h', text: 'Reading the evidence' },
      { id: 'c-fig', type: 'fig', plot: {
        x: [0, 44], y: [0, 60], w: 480, h: 300, stepX: 10, stepY: 10, gridX: 10, gridY: 10, xLabel: 'cigarettes per day', yLabel: 'risk',
        dots: pts.map(function (p) { return { at: p, color: G }; }),
        lines: [{ from: [0, 4], to: [42, 52], color: B, dash: true }] },
        callouts: [
          { at: [36, 47], lines: ['A <b>positive correlation</b>: more cigarettes, higher risk'] },
          { at: [8, 11], lines: ['A correlation alone does not prove a cause', '>the mechanism (tar damaging DNA) was found separately'] },
        ],
        alt: 'A scatter graph of relative risk of lung disease against cigarettes smoked per day, with points rising from bottom left to top right and a dashed line of best fit.' },
      { id: 'c-1', type: 'p', lines: ['Valid evidence comes from large samples, chosen at random and representative of the population',
        '>a small or biased sample may show a pattern that is not real',
        'You may need to turn data into a bar chart, histogram or frequency table, or read values from them'] },

      { id: 'd-h', type: 'h', text: 'The cost of disease' },
      { id: 'd-1', type: 'p', lines: ['<b>Human cost</b>: pain, shorter lives, lower quality of life, and grief for families',
        '<b>Financial cost</b>',
        '>to the individual: lost earnings, care costs',
        '>to the community and the nation: NHS treatment, lost working days, benefits',
        '>globally: non-communicable diseases are the leading cause of death; poorer countries may lack money for treatment',
        'Incidence differs locally, nationally and globally because lifestyles differ (diet, smoking rates, alcohol)'] },

      { id: 'e-h', type: 'h', text: 'Cancer' },
      { id: 'e-1', type: 'p', lines: ['Cancer is the result of changes in cells that lead to <b>uncontrolled growth and division</b>',
        '>the cells form a mass called a <b>tumour</b>',
        '<b>Benign</b> tumours: growths of abnormal cells contained in one area, usually within a membrane',
        '>they do not invade other parts of the body (though they can still press on organs)',
        '<b>Malignant</b> tumours are cancers',
        '>they invade neighbouring tissues and spread to other parts of the body in the blood, forming <b>secondary tumours</b>',
        'Risk factors',
        '>lifestyle: smoking (lung cancer), obesity (bowel, liver), UV exposure (skin), viral infection (HPV, cervical cancer)',
        '>genetic: inherited faulty alleles (e.g. BRCA genes and breast cancer)'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Health</b>: the state of physical and mental well-being',
        '<b>Risk factor</b>: something linked to an increased rate of a disease',
        '<b>Benign tumour</b>: a growth of abnormal cells contained in one area, usually within a membrane, which does not invade other parts of the body',
        '<b>Malignant tumour</b>: a cancer, which invades neighbouring tissues and spreads to other parts of the body in the blood, forming secondary tumours'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Correlation questions: describe the pattern, then say it does not prove cause, and why (other factors, no mechanism shown)',
        'Benign vs malignant: the key difference is spreading (in the blood) to form secondary tumours',
        'Use data: quote values from the graph or table, with units'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'What is the difference between a communicable and a non-communicable disease? Give an example of each.', scheme: 'B1 for communicable can be spread / passed between people (caused by a pathogen), non-communicable cannot. B1 for correct examples of both, e.g. measles / flu and coronary heart disease / cancer.' },
      { id: 'q2', marks: 3, tex: 'Give three examples of how different types of disease can interact.', scheme: 'B1 each, any three: immune system defects increase chance of infectious disease; viruses can trigger cancers; immune reactions to pathogens can trigger allergies (rashes, asthma); severe physical ill health can lead to depression / mental illness.' },
      { id: 'q3', marks: 1, tex: 'What is a risk factor?', scheme: 'B1 for something linked to an increased rate / likelihood of a disease.' },
      { id: 'q4', marks: 3, tex: 'Name a disease linked to each of these risk factors: obesity; alcohol; ionising radiation.', scheme: 'B1 for obesity: type 2 diabetes (accept CVD). B1 for alcohol: liver disease / cirrhosis (accept impaired brain function). B1 for ionising radiation: cancer.' },
      { id: 'q5', marks: 3, tex: 'A scatter graph shows that people who smoke more cigarettes have a higher risk of lung disease. Describe the correlation, and explain why it does not on its own prove that smoking causes lung disease.', scheme: 'B1 for positive correlation. B1 for correlation does not prove causation / other factors could be involved (e.g. pollution, occupation). B1 for a causal mechanism is needed / must show how (e.g. chemicals in smoke damage cells).' },
      { id: 'q6', marks: 4, tex: 'Compare benign and malignant tumours.', scheme: 'B1 for both are growths of abnormal cells / caused by uncontrolled cell division. B1 for benign tumours are contained in one area / within a membrane. B1 for malignant tumours invade neighbouring tissues. B1 for malignant tumours spread in the blood to form secondary tumours.' },
      { id: 'q7', marks: 2, tex: 'Give two effects on an unborn baby of the mother smoking or drinking alcohol during pregnancy.', scheme: 'B1 each, any two: low birth weight; premature birth; (alcohol) damage to brain development / fetal alcohol syndrome; miscarriage / stillbirth.' },
      { id: 'q8', marks: 4, tex: 'Discuss the human and financial costs of non-communicable diseases.', scheme: 'B1 for a human cost to individuals (pain, reduced quality of life, early death). B1 for a human cost to families (grief, caring). B1 for a financial cost to individuals (lost earnings) or the NHS / nation (treatment costs, lost working days). B1 for a global / community point (leading cause of death worldwide; poorer countries less able to afford treatment).' },
      { id: 'q9', marks: 2, tex: 'Why do scientists use large, random samples when studying risk factors?', scheme: 'B1 for to be representative of the population / reduce bias. B1 for so patterns are not due to chance / results are valid / reliable.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
