// game-character-yelp-line — entry program (Node.js 22, stdlib only).
//
// A video game character reviews the player who controls them,
// Yelp-style: star rating first, then the habits only the character
// would know — the same spike pit 47 times, 99 potions hoarded "for
// later", every cutscene skipped, and the hitbox blamed. Writes the
// line to /output/entry.txt byte-for-byte.
//
//   mkdir -p out && OUTPUT_DIR=out node main.ts
//
// No network, no dependencies, no secrets, deterministic output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "★★☆☆☆ He has died to the same spike pit 47 times, hoards 99 potions 'for later,' skips every cutscene, then blames my hitbox. I am a knight, not a babysitter.";

// Competition gate: UTF-8 text of 1 to 199 characters.
const MAX_LENGTH = 199;

const outDir = process.env.OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.txt');

if (LINE.length === 0 || LINE.length > MAX_LENGTH) {
  throw new Error(`line must be 1-${MAX_LENGTH} characters, got ${LINE.length}`);
}
if (LINE.includes('\n')) {
  throw new Error('review must be a single line');
}
// Star-rating energy up front, then concrete player habits: respawning
// into the same death, loot hoarding, cutscene skipping. The character
// suffered all three, which is why the review stings.
if (!LINE.startsWith('★★☆☆☆')) {
  throw new Error('review must open with its star rating');
}
for (const phrase of ['spike pit 47 times', '99 potions', 'skips every cutscene', 'my hitbox']) {
  if (!LINE.includes(phrase)) {
    throw new Error(`review must keep its player habit: "${phrase}"`);
  }
}

// The last sentence is the character's dignity talking; keep it exact.
if (!LINE.endsWith('I am a knight, not a babysitter.')) {
  throw new Error('review must end on the knight line');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(dest, LINE, 'utf8');

console.log(`wrote ${LINE.length} characters to ${dest}`);
