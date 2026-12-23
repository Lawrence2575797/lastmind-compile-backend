// Check: Titrations (RP2)
module.exports = {
  lesson: 'titrations',
  plan: ['kti.what', 'kti.indicator', 'kti.method', 'kti.why', 'kti.concordant', 'kti.safety', 'kti.calc', 'kti.ratio'],
  C: {
    'kti.what': { t: 'A titration finds the volume that just reacts', main: 'KTI-1a', spare: 'KTI-1b', mis: 'CHM-TITRE' },
    'kti.indicator': { t: 'Choosing an indicator with a sharp change', main: 'KTI-2a', spare: 'KTI-2b', mis: 'CHM-TITRE' },
    'kti.method': { t: 'Pipette, burette, end point', main: 'KTI-3a', spare: 'KTI-3b', mis: 'CHM-TITRE' },
    'kti.why': { t: 'Why each step', main: 'KTI-4a', spare: 'KTI-4b', mis: 'CHM-TITRE' },
    'kti.concordant': { t: 'Titres and concordant results', main: 'KTI-5a', spare: 'KTI-5b', mis: 'CHM-CONCORD' },
    'kti.safety': { t: 'Hazards in a titration', main: 'KTI-6a', spare: 'KTI-6b', mis: 'CHM-TITRE' },
    'kti.calc': { t: 'Finding a concentration from a titration', main: 'KTI-7a', spare: 'KTI-7b', mis: 'CHM-DM3' },
    'kti.ratio': { t: 'The 2 : 1 ratio with sulfuric acid', main: 'KTI-8a', spare: 'KTI-8b', mis: 'CHM-MOLRATIO' },
  },
  Q: {
    'KTI-1a': { k: 'pick', q: 'What is the end point of a titration?', o: [['when the indicator first changes colour permanently', true], ['when the burette is empty', 'CHM-TITRE', 'It is when the reaction is just complete'], ['when the solution boils', 'CHM-TITRE', 'Nothing is heated']] },
    'KTI-1b': { k: 'pick', q: 'A titration is used to find', o: [['the exact volume of one solution that reacts with a known volume of another', true], ['the mass of a solid', 'CHM-TITRE', 'It measures volumes of solutions'], ['the boiling point of an acid', 'CHM-TITRE', 'It measures reacting volumes']] },

    'KTI-2a': { k: 'pick', q: 'Why is universal indicator not used in a titration?', o: [['it changes gradually through many colours, so the end point is unclear', true], ['it does not work with acids', 'CHM-TITRE', 'It does, but the change is gradual'], ['it is too expensive', 'CHM-TITRE', 'The problem is the gradual change']] },
    'KTI-2b': { k: 'pick', q: 'Acid is added from the burette to alkali with phenolphthalein. What colour change shows the end point?', o: [['pink to colourless', true], ['colourless to pink', 'CHM-TITRE', 'Pink in alkali; it goes colourless as the alkali is used up'], ['yellow to red', 'CHM-TITRE', 'That is methyl orange']] },

    'KTI-3a': { k: 'pick', q: 'Which piece of apparatus measures exactly `25.0` cm³ of alkali into the flask?', o: [['a pipette', true], ['a beaker', 'CHM-TITRE', 'Beakers are not accurate'], ['a measuring cylinder', 'CHM-TITRE', 'Less accurate than a pipette']] },
    'KTI-3b': { k: 'text', q: 'Near the end point, how should the acid be added, and why?', marks: 2,
      pts: [{ m: 'drop by drop', any: ['drop|dropwise|drops|slowly'] }, { m: 'so you do not overshoot the end point', any: ['overshoot|overshooting|overshoots|past|miss|accurate|exact|exactly', 'too much', 'end point'], mis: 'CHM-TITRE' }],
      good: ['Drop by drop, to avoid overshooting the end point.', 'Drop by drop, so you stop exactly at the end point.'],
      bad: [['Quickly.', 0], ['Drop by drop.', 1]] },

    'KTI-4a': { k: 'pick', q: 'Why is the burette rinsed with the acid before filling?', o: [['water left inside would dilute the acid', true], ['to warm it up', 'CHM-TITRE', 'It is to stop dilution'], ['to clean off the indicator', 'CHM-TITRE', 'It is to stop dilution']] },
    'KTI-4b': { k: 'pick', q: 'Why is the conical flask put on a white tile?', o: [['to see the colour change clearly', true], ['to keep it warm', 'CHM-TITRE', 'It is to see the colour'], ['to make the reaction faster', 'CHM-TITRE', 'It is to see the colour']] },

    'KTI-5a': { k: 'num', q: 'Titres are `24.15`, `23.80`, `23.70` and `23.75` cm³ (the first is a rough run). Calculate the mean titre from the concordant results.', unit: 'cm³', a: [23.75], tol: 0.001, w: { '23.85': ['CHM-CONCORD', 'Leave out the rough titre'] } },
    'KTI-5b': { k: 'pick', q: 'What are concordant results?', o: [['titres within `0.10` cm³ of each other', true], ['titres that are all the same as the rough one', 'CHM-CONCORD', 'The rough one is left out'], ['any results from the same day', 'CHM-CONCORD', 'Concordant means close together']] },

    'KTI-6a': { k: 'pick', q: 'Why must you never pipette by mouth?', o: [['you could swallow the solution', true], ['it is less accurate', 'CHM-TITRE', 'It is a safety rule'], ['it warms the solution', 'CHM-TITRE', 'It is a safety rule']] },
    'KTI-6b': { k: 'pick', q: 'Why is the burette filled below eye level?', o: [['so acid cannot splash into your eyes', true], ['so it reads more accurately', 'CHM-TITRE', 'It is for safety'], ['so the funnel fits', 'CHM-TITRE', 'It is for safety']] },

    'KTI-7a': { k: 'num', q: '`25.0` cm³ of NaOH is neutralised by `20.0` cm³ of `0.100` mol/dm³ HCl. NaOH + HCl → NaCl + H₂O. Calculate the concentration of the NaOH in mol/dm³.', unit: 'mol/dm³', a: [0.08], w: { '0.125': ['CHM-DM3', 'Divide the moles by the NaOH volume, 0.0250 dm³'], '0.002': ['CHM-DM3', 'That is the moles: ÷ 0.0250'], '80': ['CHM-DM3', 'Convert cm³ to dm³'] } },
    'KTI-7b': { k: 'num', q: '`20.0` cm³ of KOH is neutralised by `25.0` cm³ of `0.200` mol/dm³ HNO₃. KOH + HNO₃ → KNO₃ + H₂O. Calculate the concentration of the KOH in mol/dm³.', unit: 'mol/dm³', a: [0.25], w: { '0.16': ['CHM-DM3', 'Moles of acid ÷ volume of KOH'], '0.005': ['CHM-DM3', 'That is the moles: ÷ 0.0200'] } },

    'KTI-8a': { k: 'num', q: '`25.0` cm³ of `0.100` mol/dm³ NaOH is neutralised by `12.5` cm³ of H₂SO₄. 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O. Calculate the concentration of the acid in mol/dm³.', unit: 'mol/dm³', a: [0.1], w: { '0.2': ['CHM-MOLRATIO', 'NaOH : H₂SO₄ is 2 : 1'], '0.05': ['CHM-MOLRATIO', 'Halve the moles, not the concentration'] } },
    'KTI-8b': { k: 'pick', q: '2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O. `0.004` mol NaOH reacts. How many moles of H₂SO₄ react?', o: [['`0.002`', true], ['`0.004`', 'CHM-MOLRATIO', 'The ratio is 2 : 1'], ['`0.008`', 'CHM-MOLRATIO', 'Half as much acid, not twice']] },
  },
  MIS: {
    'CHM-TITRE': { t: 'Gets the titration method or its reasons wrong', check: 'KTI-3a',
      clash: 'A measuring cylinder is read to about 0.5 cm³; a pipette delivers 25.00 cm³. Which is fit for a titration?',
      teach: ['Pipette the alkali into a flask; add indicator; acid from a burette', 'Swirl, add dropwise near the end, stop at the first permanent change', 'Rinse with the solution itself; white tile to see the colour'],
      g: ['What is the burette used for?', 'adding the acid', 'It measures the volume added.', 'acid|add|volume|titre'] },
    'CHM-CONCORD': { t: 'Includes the rough or far-off titres in the mean', check: 'KTI-5b',
      clash: 'The rough titre was done fast to find roughly where the end point is. Is it as accurate as the careful ones?',
      teach: ['Titre = final − initial reading', 'Concordant: within 0.10 cm³', 'Mean of concordant titres only'],
      g: ['Titres `22.50` (rough), `22.10`, `22.15`. Which are concordant?', '22.10 and 22.15', 'Within 0.10 cm³.', '22.10|22.15|22.1'] },
  },
};
