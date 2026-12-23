// Exceeds Expectations (Barely)
// The annual review a houseplant files on its human, one line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review =
  'Annual review: watering "when remembered," light "wherever the sofa fit," holidays "unannounced" — two leaves yellowed in protest, yet I still outperform your succulent.';

const length = [...review].length;
if (length > 200) {
  throw new Error(`review is ${length} characters, past the 200 limit`);
}
if (review.includes('\n')) {
  throw new Error('the review must fit on one line');
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, 'entry.txt'), review + '\n', 'utf8');
console.log(`review filed, ${length} characters, barely exceeds`);
