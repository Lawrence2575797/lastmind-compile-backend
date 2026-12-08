// Makes the Learn card picture for each Warwick module (lastmind-frontend/assets/create/subject-warwick-*.jpg) with fal.ai flux/schnell.
// Run from lastmind-compile-backend:  node scripts/make-module-pictures.js   (reads FAL_KEY from .env and never prints it)
// Until a picture exists, Learn shows the subject's general picture behind it (learn/index.html, UNI_FALLBACK).
require('dotenv').config();
const fs = require('fs');
const path = require('path');

const key = process.env.FAL_KEY;
if (!key) { console.log('FAL_KEY is not set in .env'); process.exit(1); }
const out = path.join(__dirname, '..', '..', 'lastmind-frontend', 'assets', 'create');
// the same look as the other subject cards: a warm photograph of things from the subject, no writing in it
const style = 'Cinematic photograph, warm golden light, shallow depth of field, wooden desk, highly detailed, no text, no words, no letters';
const scenes = {
  'warwick-micro': 'a busy outdoor market stall with fruit, blank price cards, coins changing hands, a set of brass weighing scales in the foreground',
  'warwick-macro': 'a city skyline at dusk seen through a tall window, a central bank building with columns, cargo ships and cranes at a port in the distance',
  'warwick-maths': 'a fountain pen resting on graph paper covered in smooth hand-drawn curves and tangent lines, a brass compass and protractor beside it',
  'warwick-stats': 'scattered dice and playing cards beside a sheet of paper with a hand-drawn bell curve histogram, a vintage calculator',
  'warwick-linalg': 'a glowing lattice grid of lines and arrows floating above a desk, a chalkboard with arrays of numbers in brackets blurred behind',
  'warwick-finance': 'a stock exchange trading floor with glowing price screens blurred in the background, a leather notebook and a small bull figurine on a desk',
  'warwick-history': 'an antique world map spread on a desk with a brass sextant, a model steam train and a model sailing ship, candlelight',
};

(async () => {
  for (const [name, scene] of Object.entries(scenes)) {
    const r = await fetch('https://fal.run/fal-ai/flux/schnell', {
      method: 'POST',
      headers: { Authorization: 'Key ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: style + ', ' + scene, image_size: { width: 1024, height: 576 }, num_images: 1 }),
    });
    if (!r.ok) { console.log(name, 'failed', r.status); continue; }
    const j = await r.json();
    const img = await fetch(j.images[0].url);
    fs.writeFileSync(path.join(out, 'subject-' + name + '.jpg'), Buffer.from(await img.arrayBuffer()));
    console.log(name, 'saved');
  }
})();
