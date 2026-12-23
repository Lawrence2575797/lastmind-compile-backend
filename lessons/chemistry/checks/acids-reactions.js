// Check: Reactions of acids
module.exports = {
  lesson: 'acids-reactions',
  plan: ['kar.salt', 'kar.name', 'kar.metal', 'kar.base', 'kar.carbonate', 'kar.formula', 'kar.redox'],
  C: {
    'kar.salt': { t: 'A salt: the acid’s hydrogen replaced by a metal', main: 'KAR-1a', spare: 'KAR-1b', mis: 'CHM-SALTNAME' },
    'kar.name': { t: 'Chlorides, sulfates, nitrates', main: 'KAR-2a', spare: 'KAR-2b', mis: 'CHM-SALTNAME' },
    'kar.metal': { t: 'Acid + metal → salt + hydrogen', main: 'KAR-3a', spare: 'KAR-3b', mis: 'CHM-ACIDPROD' },
    'kar.base': { t: 'Acid + oxide or hydroxide → salt + water', main: 'KAR-4a', spare: 'KAR-4b', mis: 'CHM-ACIDPROD' },
    'kar.carbonate': { t: 'Acid + carbonate → salt + water + carbon dioxide', main: 'KAR-5a', spare: 'KAR-5b', mis: 'CHM-ACIDPROD' },
    'kar.formula': { t: 'Writing salt formulae', main: 'KAR-6a', spare: 'KAR-6b', mis: 'CHM-FORMULA' },
    'kar.redox': { t: 'Acid + metal is redox', main: 'KAR-7a', spare: 'KAR-7b', mis: 'CHM-OILRIG' },
  },
  Q: {
    'KAR-1a': { k: 'pick', q: 'What is a salt?', o: [['the compound made when the hydrogen of an acid is replaced by a metal', true], ['any compound containing sodium', 'CHM-SALTNAME', 'Table salt is just one salt'], ['a compound of hydrogen and oxygen', 'CHM-SALTNAME', 'That is water']] },
    'KAR-1b': { k: 'pick', q: 'Which part of the name of a salt comes from the acid?', o: [['the second part, e.g. sulfate', true], ['the first part, e.g. zinc', 'CHM-SALTNAME', 'The metal gives the first part'], ['neither', 'CHM-SALTNAME', 'The acid gives the ending']] },

    'KAR-2a': { k: 'pick', q: 'Zinc reacts with sulfuric acid. Name the salt.', o: [['zinc sulfate', true], ['zinc chloride', 'CHM-SALTNAME', 'Hydrochloric acid makes chlorides'], ['zinc nitrate', 'CHM-SALTNAME', 'Nitric acid makes nitrates']] },
    'KAR-2b': { k: 'pick', q: 'Which acid makes nitrates?', o: [['nitric acid', true], ['hydrochloric acid', 'CHM-SALTNAME', 'That makes chlorides'], ['sulfuric acid', 'CHM-SALTNAME', 'That makes sulfates']] },

    'KAR-3a': { k: 'pick', q: 'Complete: magnesium + hydrochloric acid →', o: [['magnesium chloride + hydrogen', true], ['magnesium chloride + water', 'CHM-ACIDPROD', 'A metal gives hydrogen'], ['magnesium oxide + hydrogen', 'CHM-ACIDPROD', 'The salt is a chloride']] },
    'KAR-3b': { k: 'pick', q: 'Which metal does NOT give hydrogen with dilute acid?', o: [['copper', true], ['zinc', 'CHM-REACTORD', 'Zinc is above hydrogen'], ['magnesium', 'CHM-REACTORD', 'Magnesium fizzes in acid']] },

    'KAR-4a': { k: 'pick', q: 'Complete: copper oxide + sulfuric acid →', o: [['copper sulfate + water', true], ['copper sulfate + hydrogen', 'CHM-ACIDPROD', 'An oxide gives water, not hydrogen'], ['copper + water', 'CHM-ACIDPROD', 'A salt forms']] },
    'KAR-4b': { k: 'pick', q: 'Sodium hydroxide + hydrochloric acid gives', o: [['sodium chloride + water', true], ['sodium chloride + hydrogen', 'CHM-ACIDPROD', 'Hydroxides give water'], ['sodium + chlorine + water', 'CHM-ACIDPROD', 'A salt forms']] },

    'KAR-5a': { k: 'pick', q: 'Complete: calcium carbonate + hydrochloric acid →', o: [['calcium chloride + water + carbon dioxide', true], ['calcium chloride + hydrogen', 'CHM-ACIDPROD', 'Carbonates give carbon dioxide'], ['calcium oxide + carbon dioxide', 'CHM-ACIDPROD', 'With acid, a salt forms']] },
    'KAR-5b': { k: 'text', q: 'An acid is added to a solid and it fizzes. The gas turns limewater milky. What type of solid was it, and what gas formed?', marks: 2,
      pts: [{ m: 'a (metal) carbonate', any: ['carbonate'], mis: 'CHM-ACIDPROD' }, { m: 'carbon dioxide', any: ['carbon dioxide|co2|co₂'], mis: 'CHM-ACIDPROD' }],
      good: ['A metal carbonate, giving carbon dioxide.'],
      bad: [['A metal, giving hydrogen.', 0], ['Carbon dioxide.', 1]] },

    'KAR-6a': { k: 'pick', q: 'What is the formula of aluminium sulfate (Al³⁺, SO₄²⁻)?', o: [['Al₂(SO₄)₃', true], ['AlSO₄', 'CHM-FORMULA', '3+ and 2− do not cancel one to one'], ['Al₃(SO₄)₂', 'CHM-FORMULA', '3 × 3+ and 2 × 2− do not cancel']] },
    'KAR-6b': { k: 'pick', q: 'What is the formula of magnesium nitrate (Mg²⁺, NO₃⁻)?', o: [['Mg(NO₃)₂', true], ['MgNO₃', 'CHM-FORMULA', '2+ needs two 1− ions'], ['MgNO₆', 'CHM-FORMULA', 'Keep the nitrate in brackets']] },

    'KAR-7a': { k: 'pick', q: 'Mg + 2H⁺ → Mg²⁺ + H₂. What happens to the hydrogen ions?', o: [['they gain electrons: they are reduced', true], ['they lose electrons: they are oxidised', 'CHM-OILRIG', '2H⁺ + 2e⁻ → H₂'], ['nothing: they are spectators', 'CHM-OILRIG', 'They become hydrogen gas']] },
    'KAR-7b': { k: 'pick', q: 'In acid + metal, which ions are spectator ions with hydrochloric acid?', o: [['chloride ions', true], ['hydrogen ions', 'CHM-OILRIG', 'They react to make hydrogen'], ['magnesium ions', 'CHM-OILRIG', 'They are made from the metal']] },
  },
  MIS: {
    'CHM-SALTNAME': { t: 'Names salts from the wrong acid', check: 'KAR-2a',
      clash: 'Hydrochloric acid is HCl. Where would the “chloride” in a salt come from?',
      teach: ['Metal first, then the acid’s ending', 'Hydrochloric → chloride; sulfuric → sulfate; nitric → nitrate', 'A salt: the acid’s H replaced by a metal'],
      g: ['Name the salt from potassium hydroxide and nitric acid.', 'potassium nitrate', 'Nitric acid makes nitrates.', 'potassium nitrate'] },
    'CHM-ACIDPROD': { t: 'Gives the wrong products for an acid reaction', check: 'KAR-4a',
      clash: 'Copper oxide has no carbon, and it is not a metal on its own. Could it give hydrogen or carbon dioxide?',
      teach: ['Metal: salt + hydrogen', 'Oxide or hydroxide: salt + water', 'Carbonate: salt + water + carbon dioxide'],
      g: ['Zinc oxide + hydrochloric acid → zinc chloride + ?', 'water', 'An oxide gives water.', 'water'] },
  },
};
