// Check: Uses of nuclear radiation
module.exports = {
  lesson: 'radiation-uses',
  plan: ['pru.tracer', 'pru.gamma', 'pru.therapy', 'pru.smoke', 'pru.thick', 'pru.sterile', 'pru.risk'],
  C: {
    'pru.tracer': { t: 'Medical tracers', main: 'PRU-1a', spare: 'PRU-1b', mis: 'PH-HALFUSE' },
    'pru.gamma': { t: 'Why tracers emit gamma', main: 'PRU-2a', spare: 'PRU-2b', mis: 'PH-CHOOSE' },
    'pru.therapy': { t: 'Radiotherapy', main: 'PRU-3a', spare: 'PRU-3b', mis: 'PH-CHOOSE' },
    'pru.smoke': { t: 'Smoke alarms', main: 'PRU-4a', spare: 'PRU-4b', mis: 'PH-CHOOSE' },
    'pru.thick': { t: 'Thickness control', main: 'PRU-5a', spare: 'PRU-5b', mis: 'PH-CHOOSE' },
    'pru.sterile': { t: 'Sterilising and leak detection', main: 'PRU-6a', spare: 'PRU-6b', mis: 'PH-IRRCONT' },
    'pru.risk': { t: 'Risk and benefit', main: 'PRU-7a', spare: 'PRU-7b', mis: 'PH-DOSE' },
  },
  Q: {
    'PRU-1a': { k: 'text', q: 'Describe how a radioactive tracer is used to look at an internal organ.', marks: 2,
      pts: [{ m: 'it is injected or swallowed and collects in the organ', any: ['inject|injected|swallow|swallowed|drink', 'collects|builds|absorbed|taken organ'] },
        { m: 'a detector outside the body picks up the gamma rays', any: ['detector|camera|detect|detected outside|body', 'gamma'], mis: 'PH-CHOOSE' }],
      good: ['It is injected and collects in the organ, and a detector outside the body picks up the gamma rays it emits.'],
      bad: [['It cures the organ.', 0], ['It is injected into the body.', 1]] },
    'PRU-1b': { k: 'pick', q: 'A good medical tracer has a half-life of about', o: [['a few hours', true], ['a few seconds', 'PH-HALFUSE', 'Too short to do the scan'], ['thousands of years', 'PH-HALFUSE', 'It would stay active in the body']] },

    'PRU-2a': { k: 'text', q: 'Give two reasons a medical tracer should emit gamma radiation.', marks: 2,
      pts: [{ m: 'gamma passes out of the body, so it can be detected outside', any: ['pass|passes|leaves|escape out body', 'detected outside', 'penetrate|penetrates|penetrating'], mis: 'PH-CHOOSE' },
        { m: 'gamma is weakly ionising, so less harm to cells', any: ['weakly|least|less|low ionising|ionizing', 'less harm|damage'], mis: 'PH-CHOOSE' }],
      good: ['Gamma passes out of the body so it can be detected outside, and it is weakly ionising so it does less harm to cells.'],
      bad: [['Gamma is safe.', 0], ['It can be detected outside the body.', 1]] },
    'PRU-2b': { k: 'pick', q: 'Why is an alpha emitter no use as a medical tracer?', o: [['alpha cannot get out of the body to be detected', true], ['alpha is not ionising', 'PH-ABG', 'Alpha is the most ionising, which also makes it harmful'], ['alpha has no half-life', 'PH-HALFUSE', 'It is about range: alpha is stopped in the body']] },

    'PRU-3a': { k: 'pick', q: 'In radiotherapy, the gamma beam is turned around the patient so that', o: [['the tumour gets the full dose but healthy tissue gets little', true], ['the patient is not irradiated', 'PH-IRRCONT', 'The patient is irradiated, aimed at the tumour'], ['the tumour becomes radioactive', 'PH-IRRCONT', 'Irradiation does not make it radioactive']] },
    'PRU-3b': { k: 'pick', q: 'A source placed inside a tumour is usually a beta or alpha emitter because', o: [['its short range damages less healthy tissue', true], ['it can be detected outside the body', 'PH-CHOOSE', 'Here the aim is to kill cells nearby'], ['it is weakly ionising', 'PH-CHOOSE', 'Alpha and beta are strongly ionising']] },

    'PRU-4a': { k: 'text', q: 'Why does a smoke alarm use an alpha source with a long half-life?', marks: 2,
      pts: [{ m: 'alpha ionises the air easily but has a short range, so it is safe', any: ['ionise|ionises|ionising|ionize air', 'short range', 'stopped|absorbed smoke', 'safe'], mis: 'PH-CHOOSE' },
        { m: 'long half-life so it does not need replacing', any: ['not need|needs replacing|replaced|replace', 'lasts long|years', 'not replaced'], mis: 'PH-HALFUSE' }],
      good: ['Alpha ionises the air easily and has a short range so it is safe, and a long half-life means it does not need replacing.'],
      bad: [['It is cheap.', 0], ['It lasts for years.', 1]] },
    'PRU-4b': { k: 'pick', q: 'In a smoke alarm, smoke is detected because it', o: [['absorbs the alpha particles, so the current falls', true], ['makes the source more radioactive', 'PH-RANDOM', 'Smoke does not affect decay'], ['reflects gamma rays', 'PH-CHOOSE', 'The source emits alpha']] },

    'PRU-5a': { k: 'text', q: 'A factory checks the thickness of paper using a radioactive source. Why is a beta source used?', marks: 2,
      pts: [{ m: 'beta is partly absorbed by paper, so the reading changes with thickness', any: ['partly|partially|some absorbed|stopped', 'reading|count changes|depends thickness', 'absorbed paper'], mis: 'PH-CHOOSE' },
        { m: 'alpha would all be stopped, gamma would almost all pass through', any: ['alpha stopped|absorbed|blocked', 'gamma pass|passes|through'], mis: 'PH-CHOOSE' }],
      good: ['Beta is partly absorbed by the paper so the count changes with thickness; alpha would all be stopped and gamma would nearly all pass through.'],
      bad: [['Beta is safest.', 0], ['Beta is partly absorbed by paper.', 1]] },
    'PRU-5b': { k: 'pick', q: 'The count-rate through the paper rises. The paper has become', o: [['thinner', true], ['thicker', 'PH-CHOOSE', 'Thicker paper absorbs more, so fewer counts'], ['radioactive', 'PH-IRRCONT', 'The paper is only irradiated']] },

    'PRU-6a': { k: 'pick', q: 'Medical equipment is sterilised with gamma rays because gamma', o: [['kills bacteria and passes through the packaging', true], ['makes the equipment radioactive', 'PH-IRRCONT', 'It is irradiated, not contaminated'], ['is easily stopped by plastic', 'PH-ABG', 'It passes through the packaging']] },
    'PRU-6b': { k: 'pick', q: 'To find a leak in a pipe buried under a road, engineers use', o: [['a gamma tracer with a half-life of a few days', true], ['an alpha tracer with a long half-life', 'PH-CHOOSE', 'Alpha cannot get through the soil'], ['a gamma tracer with a half-life of thousands of years', 'PH-HALFUSE', 'It would contaminate the ground for too long']] },

    'PRU-7a': { k: 'text', q: 'Why are radiotherapy patients given radiation, even though it is harmful?', marks: 1,
      pts: [{ m: 'the benefit (killing the cancer) outweighs the risk', any: ['benefit|benefits outweigh|greater|more risk|risks', 'benefit outweighs', 'outweigh|outweighs'], mis: 'PH-DOSE' }],
      good: ['The benefit of killing the cancer cells outweighs the risk of damage to healthy cells.'],
      bad: [['It is not harmful.', 0]] },
    'PRU-7b': { k: 'pick', q: 'How do hospital staff who work with radiation every day protect themselves?', o: [['shielding, distance, remote control and film badges', true], ['by taking the same dose as patients', 'PH-DOSE', 'Doses are kept as low as possible'], ['by using alpha sources only', 'PH-INOUT', 'They reduce exposure, whatever the source']] },
  },
  MIS: {
    'PH-CHOOSE': { t: 'Picks a radiation without the reason for it', check: 'PRU-5b',
      clash: 'For thickness control, which radiation is only partly stopped by paper?',
      teach: ['Every choice needs a radiation and a half-life, with the reason for each', 'Tracer: gamma (leaves the body, weakly ionising), short half-life', 'Smoke alarm: alpha, long half-life. Paper thickness: beta. Sterilising: gamma'],
      g: ['Which radiation is used to measure the thickness of paper?', 'beta', 'It is partly absorbed by paper.', 'beta particles|β'] },
  },
};
