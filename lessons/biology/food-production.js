/* Lesson: Food security and food production (AQA GCSE Biology 8461, 4.7.5.1 to 4.7.5.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'food-production',
    subject: 'biology',
    title: 'Food security and food production',
    spec: ['4.7.5.1', '4.7.5.2', '4.7.5.3', '4.7.5.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Food security' },
      { id: 'a-1', type: 'p', lines: ['<b>Food security</b> is having enough food to feed a population',
        'Biological factors that threaten food security',
        '>increasing <b>birth rate</b> in some countries',
        '><b>changing diets</b> in developed countries mean scarce food resources are transported around the world',
        '>new <b>pests and pathogens</b> that affect farming',
        '><b>environmental changes</b> that affect food production, e.g. widespread famine when rains fail',
        '>the <b>cost</b> of agricultural inputs (fertiliser, feed, fuel)',
        '><b>conflicts</b> in some parts of the world affect the availability of water or food',
        'Sustainable methods must be found to feed all people on Earth'] },

      { id: 'b-h', type: 'h', text: 'Making farming more efficient' },
      { id: 'b-1', type: 'p', lines: ['Efficiency of food production can be improved by restricting energy transfer from food animals to the environment',
        '><b>limiting their movement</b>: less energy used in muscle contraction, so less glucose respired',
        '><b>controlling the temperature</b> of their surroundings: less energy used keeping warm',
        '>so more of the energy from food goes into biomass',
        'Some animals are fed <b>high-protein foods</b> to increase growth',
        'Ethical objections',
        '>animal welfare: animals kept in small spaces, unable to behave naturally',
        '>disease spreads quickly in crowded conditions, so antibiotics are used, adding to antibiotic resistance',
        '>energy costs of heating, and pollution from waste'] },

      { id: 'c-h', type: 'h', text: 'Sustainable fisheries' },
      { id: 'c-1', type: 'p', lines: ['Fish stocks in the oceans are declining; it is important to maintain fish stocks at a level where breeding continues, or certain species may disappear altogether in some areas',
        '><b>control of net size</b>: a larger mesh lets young fish escape, so they survive to breed',
        '><b>fishing quotas</b>: limits on the number or mass of fish caught, so enough remain to breed',
        'These methods play an important role in the conservation of fish stocks'] },

      { id: 'd-h', type: 'h', text: 'Role of biotechnology' },
      { id: 'd-1', type: 'p', lines: ['Modern biotechnology techniques enable large quantities of microorganisms to be cultured for food',
        'The fungus <b>Fusarium</b> is useful for producing <b>mycoprotein</b>, a protein-rich food suitable for vegetarians',
        '>it is grown on <b>glucose syrup</b>, in aerobic conditions (oxygen supplied), in a fermenter',
        '>the biomass is harvested and purified',
        'A genetically modified bacterium produces human <b>insulin</b>',
        '>when harvested and purified, it is used to treat people with diabetes',
        'GM crops could provide more food or food with improved nutritional value',
        '>e.g. <b>golden rice</b>, modified to contain a substance the body turns into vitamin A'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Food security</b>: having enough food to feed a population',
        '<b>Fishing quota</b>: a limit on the amount of fish that can be caught',
        '<b>Mycoprotein</b>: a protein-rich food made from the fungus Fusarium'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Factory farming: less movement and warm surroundings mean less energy lost in respiration, so more biomass. Always link to respiration',
        'Evaluate: efficiency and cheaper food vs welfare, disease and antibiotics, then a conclusion',
        'Mycoprotein: Fusarium, glucose syrup, aerobic, harvested and purified'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Give four biological factors that threaten food security.', scheme: 'B1 each, max 4: increasing birth rate; changing diets in developed countries; new pests and pathogens; environmental changes (e.g. rains failing); cost of agricultural inputs; conflicts affecting water / food.' },
      { id: 'q2', marks: 4, tex: 'Explain why keeping chickens indoors in warm, crowded sheds increases the efficiency of food production.', scheme: 'B1 for limited movement so less energy used in muscle contraction. B1 for warm surroundings so less energy used to keep warm. B1 for less glucose used in respiration. B1 for more energy / biomass goes into growth.' },
      { id: 'q3', marks: 3, tex: 'Give three ethical objections to factory farming.', scheme: 'B1 each, max 3: poor animal welfare / unable to move or behave naturally; disease spreads easily; overuse of antibiotics leading to resistance; pollution from waste / energy cost.' },
      { id: 'q4', marks: 4, tex: 'Explain how controlling net size and fishing quotas help to maintain fish stocks.', scheme: 'B1 for larger mesh lets young / small fish escape. B1 for so they survive to breed. B1 for quotas limit the number / mass of fish caught. B1 for so enough fish remain to breed and the population is maintained.' },
      { id: 'q5', marks: 4, tex: 'Describe how mycoprotein is produced.', scheme: 'B1 for the fungus Fusarium. B1 for grown on glucose syrup (in a fermenter). B1 for aerobic conditions / oxygen supplied. B1 for biomass harvested and purified.' },
      { id: 'q6', marks: 2, tex: 'How are GM bacteria used to help people with diabetes?', scheme: 'B1 for bacteria modified to produce human insulin. B1 for insulin harvested and purified to treat diabetes.' },
      { id: 'q7', marks: 2, tex: 'What is golden rice, and why was it developed?', scheme: 'B1 for GM rice that contains a substance the body turns into vitamin A. B1 for to reduce vitamin A deficiency / improve nutritional value.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
