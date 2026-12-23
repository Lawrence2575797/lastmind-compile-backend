// Check: Alcohols, carboxylic acids and esters
module.exports = {
  lesson: 'alcohols-acids',
  plan: ['kaa.oh', 'kaa.props', 'kaa.ferment', 'kaa.cooh', 'kaa.weak', 'kaa.carbonate', 'kaa.ester'],
  C: {
    'kaa.oh': { t: 'Alcohols: –OH, names in -anol', main: 'KAA-1a', spare: 'KAA-1b', mis: 'CHM-ORGNAME' },
    'kaa.props': { t: 'Alcohols: burn, react with sodium, oxidise to acids', main: 'KAA-2a', spare: 'KAA-2b', mis: 'CHM-ALCPROPS' },
    'kaa.ferment': { t: 'Fermentation: yeast, warm, no air', main: 'KAA-3a', spare: 'KAA-3b', mis: 'CHM-FERMENT' },
    'kaa.cooh': { t: 'Carboxylic acids: –COOH; count every carbon', main: 'KAA-4a', spare: 'KAA-4b', mis: 'CHM-ORGNAME' },
    'kaa.weak': { t: 'Carboxylic acids are weak acids', main: 'KAA-5a', spare: 'KAA-5b', mis: 'CHM-STRONGCONC' },
    'kaa.carbonate': { t: 'With carbonates: CO₂ and ethanoates', main: 'KAA-6a', spare: 'KAA-6b', mis: 'CHM-ACIDPROD' },
    'kaa.ester': { t: 'Acid + alcohol → ester + water', main: 'KAA-7a', spare: 'KAA-7b', mis: 'CHM-ESTER' },
  },
  Q: {
    'KAA-1a': { k: 'pick', q: 'What is the functional group of an alcohol?', o: [['–OH', true], ['–COOH', 'CHM-ORGNAME', 'That is a carboxylic acid'], ['C=C', 'CHM-ORGNAME', 'That is an alkene']] },
    'KAA-1b': { k: 'pick', q: 'Which alcohol has the formula C₃H₇OH?', o: [['propanol', true], ['ethanol', 'CHM-ORGNAME', 'Ethanol has 2 carbons'], ['butanol', 'CHM-ORGNAME', 'Butanol has 4 carbons']] },

    'KAA-2a': { k: 'pick', q: 'A small piece of sodium is added to ethanol. What do you see?', o: [['fizzing, as hydrogen is given off', true], ['no reaction', 'CHM-ALCPROPS', 'Alcohols react with sodium'], ['it turns blue', 'CHM-ALCPROPS', 'It fizzes, giving hydrogen']] },
    'KAA-2b': { k: 'pick', q: 'Wine left open to the air turns to vinegar. Why?', o: [['the ethanol is oxidised to ethanoic acid', true], ['the ethanol evaporates', 'CHM-ALCPROPS', 'It is oxidised'], ['the ethanol turns into water', 'CHM-ALCPROPS', 'Vinegar is ethanoic acid']] },

    'KAA-3a': { k: 'text', q: 'Give the conditions needed to make ethanol by fermentation.', marks: 2,
      pts: [{ m: 'yeast (with sugar solution)', any: ['yeast'] },
        { m: 'warm, about 30 °C', any: ['warm|30|35|37|25'], mis: 'CHM-FERMENT', not: [['hot', 'boil', '100'], 'CHM-FERMENT', 'Too hot and the yeast enzymes denature', 'always'] },
        { m: 'no air (anaerobic)', any: ['anaerobic|no air|no oxygen', 'without air|oxygen', 'absence oxygen|air'], mis: 'CHM-FERMENT' }],
      good: ['Sugar solution with yeast, kept warm at about 30 °C, with no air.'],
      bad: [['Heat it to 100 °C with air.', 0], ['Add yeast.', 1]] },
    'KAA-3b': { k: 'pick', q: 'Why must air be kept out during fermentation?', o: [['oxygen would oxidise the ethanol to ethanoic acid', true], ['air would kill the sugar', 'CHM-FERMENT', 'Ethanol would be oxidised'], ['air makes it too hot', 'CHM-FERMENT', 'It is about oxidation']] },

    'KAA-4a': { k: 'pick', q: 'How many carbon atoms are in propanoic acid, C₂H₅COOH?', o: [['`3`', true], ['`2`', 'CHM-ORGNAME', 'The carbon in –COOH counts'], ['`4`', 'CHM-ORGNAME', 'Prop- means 3']] },
    'KAA-4b': { k: 'pick', q: 'What is the formula of ethanoic acid?', o: [['CH₃COOH', true], ['C₂H₅COOH', 'CHM-ORGNAME', 'That has 3 carbons'], ['C₂H₅OH', 'CHM-ORGNAME', 'That is ethanol']] },

    'KAA-5a': { k: 'text', q: 'Why is ethanoic acid a weak acid?', marks: 1,
      pts: [{ m: 'it is only partially ionised in water', any: ['partially|partly|not fully|not completely|some ionised|ionized|ionises|dissociated', 'partially|partly', 'not fully|completely'], mis: 'CHM-STRONGCONC', not: [['dilute'], 'CHM-STRONGCONC', 'Weak is about ionisation, not dilution', 'always'] }],
      good: ['It is only partially ionised in water.'],
      bad: [['It is dilute.', 0]] },
    'KAA-5b': { k: 'pick', q: 'What pH would a solution of ethanoic acid have?', o: [['about `3`–`4`', true], ['about `1`', 'CHM-STRONGCONC', 'That is a strong acid'], ['about `7`', 'CHM-PHSCALE', 'It is still an acid']] },

    'KAA-6a': { k: 'pick', q: 'Ethanoic acid reacts with sodium carbonate. Which gas is given off?', o: [['carbon dioxide', true], ['hydrogen', 'CHM-ACIDPROD', 'Carbonates give carbon dioxide'], ['oxygen', 'CHM-ACIDPROD', 'Carbonates give carbon dioxide']] },
    'KAA-6b': { k: 'pick', q: 'Salts of ethanoic acid are called', o: [['ethanoates', true], ['ethanols', 'CHM-ORGNAME', 'Ethanol is an alcohol'], ['ethyls', 'CHM-ORGNAME', 'Ethyl is the alcohol part of an ester name']] },

    'KAA-7a': { k: 'pick', q: 'Ethanoic acid reacts with ethanol (acid catalyst). The products are', o: [['ethyl ethanoate and water', true], ['ethanoyl ethanol', 'CHM-ESTER', 'Alcohol part first: ethyl; then ethanoate'], ['ethene and water', 'CHM-ESTER', 'An ester forms']] },
    'KAA-7b': { k: 'pick', q: 'Why are esters used in perfumes and flavourings?', o: [['they are volatile and smell fruity', true], ['they are strong acids', 'CHM-ESTER', 'Esters are not acids'], ['they are very reactive', 'CHM-ESTER', 'It is their smell']] },
  },
  MIS: {
    'CHM-ORGNAME': { t: 'Miscounts carbons or mixes up functional groups', check: 'KAA-4a',
      clash: 'C₂H₅COOH: two carbons in C₂H₅ and one more in COOH. How many in all?',
      teach: ['Meth 1, eth 2, prop 3, but 4', 'Alcohol –OH (-anol); acid –COOH (-anoic acid)', 'The carbon in –COOH counts'],
      g: ['Name CH₃OH.', 'methanol', 'One carbon, –OH.', 'methanol'] },
    'CHM-ALCPROPS': { t: 'Gets the reactions of alcohols wrong', check: 'KAA-2a',
      clash: 'Alcohols have an –O–H, like water, and sodium fizzes in water. What might it do in ethanol?',
      teach: ['Dissolve to give neutral solutions', 'Sodium: fizz, hydrogen', 'Burn to CO₂ + water; oxidised to carboxylic acids'],
      g: ['What does ethanol become when oxidised?', 'ethanoic acid', 'Wine to vinegar.', 'ethanoic|acetic|vinegar'] },
    'CHM-FERMENT': { t: 'Gets the conditions for fermentation wrong', check: 'KAA-3b',
      clash: 'Yeast is alive and uses enzymes. What happens to enzymes when it gets too hot?',
      teach: ['Sugar + yeast → ethanol + carbon dioxide', 'Warm, about 30 °C: too hot denatures enzymes', 'No air: oxygen oxidises ethanol to acid'],
      g: ['Gas given off in fermentation?', 'carbon dioxide', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.', 'carbon dioxide|co2|co₂'] },
    'CHM-ESTER': { t: 'Gets ester formation or naming wrong', check: 'KAA-7a',
      clash: 'The name takes the alcohol part first. Ethanol gives “ethyl”. What comes from ethanoic acid?',
      teach: ['Carboxylic acid + alcohol ⇌ ester + water (acid catalyst)', 'Name: alcohol part (ethyl), then acid part (ethanoate)', 'Esters: –COO–, volatile, fruity smells'],
      g: ['Ester from methanol and ethanoic acid?', 'methyl ethanoate', 'Alcohol part first.', 'methyl ethanoate'] },
  },
};
