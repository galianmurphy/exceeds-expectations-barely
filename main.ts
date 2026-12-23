// Entry for make.fun "Your Houseplant Writes Your Performance Review".
// Writes exactly one funny line (<=200 chars), the annual performance
// review a houseplant files on its owner, to /output/entry.txt.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `Annual review: watering "when remembered," light "wherever the sofa fit," holidays "unannounced" — two leaves yellowed in protest, yet I still outperform your succulent.`;

if ([...line].length > 200) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
