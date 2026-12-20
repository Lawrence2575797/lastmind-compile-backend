// Review questions: one new question per idea, asked in reviews and weak points before the lesson's own questions come round again.
// { concept id: question }. The build (scripts/build-checks.js) gives each the id RV-<concept> and sets the concept's `rev`.
const out = {};
['stage1', 'stage2', 'stage3', 'stage4', 'stage5', 'stage6', 'stage7', 'stage8', 'stage9'].forEach((f) => { try { Object.assign(out, require('./' + f)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND' || !String(e.message).includes('./' + f)) throw e; } });
module.exports = out;
