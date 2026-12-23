// Check: The Haber process and NPK fertilisers
module.exports = {
  lesson: 'haber-npk',
  plan: ['khb.eq', 'khb.raw', 'khb.steps', 'khb.temp', 'khb.press', 'khb.cat', 'khb.npk', 'khb.phosphate', 'khb.labind'],
  C: {
    'khb.eq': { t: 'N₂ + 3H₂ ⇌ 2NH₃, exothermic', main: 'KHB-1a', spare: 'KHB-1b', mis: 'CHM-HABER' },
    'khb.raw': { t: 'Nitrogen from air, hydrogen from natural gas', main: 'KHB-2a', spare: 'KHB-2b', mis: 'CHM-HABER' },
    'khb.steps': { t: 'Iron catalyst, 450 °C, 200 atm; cool, remove, recycle', main: 'KHB-3a', spare: 'KHB-3b', mis: 'CHM-HABER' },
    'khb.temp': { t: 'Temperature: yield against rate', main: 'KHB-4a', spare: 'KHB-4b', mis: 'CHM-COMPROMISE' },
    'khb.press': { t: 'Pressure: yield against cost and safety', main: 'KHB-5a', spare: 'KHB-5b', mis: 'CHM-COMPROMISE' },
    'khb.cat': { t: 'The catalyst raises rate, not yield', main: 'KHB-6a', spare: 'KHB-6b', mis: 'CHM-CATALYST' },
    'khb.npk': { t: 'NPK fertilisers and where N and K come from', main: 'KHB-7a', spare: 'KHB-7b', mis: 'CHM-NPK' },
    'khb.phosphate': { t: 'Phosphate rock treated with acid', main: 'KHB-8a', spare: 'KHB-8b', mis: 'CHM-NPK' },
    'khb.labind': { t: 'Ammonium sulfate in the lab and in industry', main: 'KHB-9a', spare: 'KHB-9b', mis: 'CHM-NPK' },
  },
  Q: {
    'KHB-1a': { k: 'pick', q: 'Which is the balanced equation for the Haber process?', o: [['N₂ + 3H₂ ⇌ 2NH₃', true], ['N₂ + H₂ ⇌ NH₃', 'CHM-BALANCE', 'Count N and H on each side'], ['N + 3H ⇌ NH₃', 'CHM-BALANCE', 'Nitrogen and hydrogen are diatomic']] },
    'KHB-1b': { k: 'pick', q: 'What is ammonia mainly used for?', o: [['making fertilisers', true], ['making plastics', 'CHM-HABER', 'Mainly fertilisers'], ['as a fuel', 'CHM-HABER', 'Mainly fertilisers']] },

    'KHB-2a': { k: 'pick', q: 'Where does the hydrogen for the Haber process come from?', o: [['natural gas (methane)', true], ['the air', 'CHM-HABER', 'Nitrogen comes from the air'], ['crude oil fractions only', 'CHM-HABER', 'Mainly natural gas']] },
    'KHB-2b': { k: 'pick', q: 'Where does the nitrogen come from?', o: [['the air', true], ['natural gas', 'CHM-HABER', 'That gives hydrogen'], ['fertilisers', 'CHM-HABER', 'Fertilisers are the product']] },

    'KHB-3a': { k: 'pick', q: 'What are the conditions in the Haber process?', o: [['iron catalyst, about `450` °C, about `200` atmospheres', true], ['nickel catalyst, `60` °C, `1` atmosphere', 'CHM-HABER', 'That is for hydrogenating alkenes'], ['no catalyst, `1000` °C, `2000` atmospheres', 'CHM-HABER', 'Iron, 450 °C, 200 atm']] },
    'KHB-3b': { k: 'text', q: 'What happens to the ammonia and to the unreacted gases after they leave the reactor?', marks: 2,
      pts: [{ m: 'the mixture is cooled; ammonia liquefies and is removed', any: ['cool|cooled|cooling', 'liquefies|liquid|condenses|condensed', 'removed'], mis: 'CHM-HABER' },
        { m: 'unreacted nitrogen and hydrogen are recycled', any: ['recycled|recycle|returned|back'], mis: 'CHM-HABER' }],
      good: ['The mixture is cooled so the ammonia liquefies and is removed, and the unreacted nitrogen and hydrogen are recycled.'],
      bad: [['It is all released into the air.', 0], ['The gases are recycled.', 1]] },

    'KHB-4a': { k: 'text', q: 'Explain why a temperature of about 450 °C is used, even though a lower temperature gives a higher yield.', marks: 2,
      pts: [{ m: 'a lower temperature would make the rate too slow', any: ['slow|slower|rate', 'too slow'], mis: 'CHM-COMPROMISE' },
        { m: '450 °C is a compromise between yield and rate', any: ['compromise', 'reasonable|acceptable yield|rate', 'balance'], mis: 'CHM-COMPROMISE' }],
      good: ['A lower temperature would make the reaction too slow, so 450 °C is a compromise between a reasonable yield and a reasonable rate.'],
      bad: [['A higher temperature gives more ammonia.', 0], ['A lower temperature would be too slow.', 1]] },
    'KHB-4b': { k: 'pick', q: 'Why does a lower temperature give a higher yield of ammonia?', o: [['the forward reaction is exothermic', true], ['the forward reaction is endothermic', 'CHM-LCTEMP', 'It is exothermic'], ['the catalyst works better', 'CHM-CATALYST', 'It is about the position of equilibrium']] },

    'KHB-5a': { k: 'pick', q: 'Why is a higher pressure good for the yield of ammonia?', o: [['there are fewer gas molecules on the right (2 against 4)', true], ['there are more molecules on the right', 'CHM-LCPRESS', '4 on the left, 2 on the right'], ['pressure lowers the temperature', 'CHM-LCPRESS', 'It shifts to fewer molecules']] },
    'KHB-5b': { k: 'pick', q: 'Why is a pressure much higher than `200` atm not used?', o: [['the equipment would be very expensive and dangerous', true], ['the yield would fall', 'CHM-COMPROMISE', 'Higher pressure raises yield'], ['the rate would fall', 'CHM-COMPROMISE', 'It raises the rate too']] },

    'KHB-6a': { k: 'pick', q: 'What does the iron catalyst do?', o: [['equilibrium is reached faster; the yield is unchanged', true], ['it increases the yield', 'CHM-CATALYST', 'It speeds both directions equally'], ['it supplies nitrogen', 'CHM-CATALYST', 'It is not used up']] },
    'KHB-6b': { k: 'pick', q: 'Why does recycling the unreacted gases matter?', o: [['overall, most of the nitrogen and hydrogen becomes ammonia', true], ['it raises the equilibrium yield', 'CHM-HABER', 'It reuses the gases that did not react'], ['it cools the reactor', 'CHM-HABER', 'It avoids waste']] },

    'KHB-7a': { k: 'pick', q: 'Ammonia reacts with nitric acid. Which fertiliser forms?', o: [['ammonium nitrate', true], ['ammonium sulfate', 'CHM-NPK', 'That is from sulfuric acid'], ['potassium nitrate', 'CHM-NPK', 'No potassium']] },
    'KHB-7b': { k: 'pick', q: 'Where does the potassium in NPK fertilisers come from?', o: [['potassium chloride and sulfate are mined', true], ['it is made in the Haber process', 'CHM-NPK', 'That gives nitrogen compounds'], ['from phosphate rock', 'CHM-NPK', 'That gives phosphorus']] },

    'KHB-8a': { k: 'pick', q: 'Why is phosphate rock treated with acid?', o: [['it is insoluble, so plants cannot absorb it', true], ['to add nitrogen', 'CHM-NPK', 'It makes the phosphate soluble'], ['to remove the potassium', 'CHM-NPK', 'It makes it soluble']] },
    'KHB-8b': { k: 'pick', q: 'Phosphate rock treated with sulfuric acid gives', o: [['single superphosphate', true], ['triple superphosphate', 'CHM-NPK', 'That is with phosphoric acid'], ['ammonium phosphate', 'CHM-NPK', 'Calcium phosphate + calcium sulfate']] },

    'KHB-9a': { k: 'pick', q: 'How is ammonium sulfate made in the lab?', o: [['titrate ammonia solution with dilute sulfuric acid, then crystallise', true], ['heat nitrogen and hydrogen with iron', 'CHM-NPK', 'That makes ammonia'], ['mine it', 'CHM-NPK', 'It is made by neutralisation']] },
    'KHB-9b': { k: 'pick', q: 'How does industry’s production of ammonium sulfate differ from the lab method?', o: [['large scale, continuous, several stages from raw materials', true], ['small batches by titration', 'CHM-NPK', 'That is the lab'], ['it uses no acid', 'CHM-NPK', 'Industry is continuous and large scale']] },
  },
  MIS: {
    'CHM-HABER': { t: 'Gets the Haber process details wrong', check: 'KHB-3a',
      clash: 'Nickel is the catalyst for adding hydrogen to alkenes. Which metal is used for ammonia?',
      teach: ['N₂ (air) + 3H₂ (natural gas) ⇌ 2NH₃', 'Iron catalyst, ~450 °C, ~200 atm', 'Cool to liquefy and remove ammonia; recycle the rest'],
      g: ['Catalyst in the Haber process?', 'iron', 'It speeds up the reaction.', 'iron|fe'] },
    'CHM-COMPROMISE': { t: 'Explains conditions with only yield, missing rate or cost', check: 'KHB-5b',
      clash: 'Even higher pressure would give more ammonia. What would it cost to build that plant?',
      teach: ['Temperature: lower gives more yield but too slow: 450 °C compromise', 'Pressure: higher gives more yield and rate, but costly and dangerous', '200 atm: yield against cost and safety'],
      g: ['What two things does 450 °C balance?', 'yield and rate', 'A compromise.', 'yield|rate'] },
    'CHM-NPK': { t: 'Mixes up where N, P and K come from', check: 'KHB-8a',
      clash: 'Phosphate rock is a rock: does it dissolve in rain for roots to take up?',
      teach: ['N: ammonia → ammonium salts and nitric acid', 'P: phosphate rock treated with acid', 'K: potassium chloride or sulfate, mined'],
      g: ['Which element comes from the Haber process?', 'nitrogen', 'Ammonia → ammonium salts.', 'nitrogen|n'] },
  },
};
