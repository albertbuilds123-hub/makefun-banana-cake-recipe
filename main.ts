// Entry for make.fun's "One Pound, One Perfect Banana Cake" bounty
// (u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5),
// Node 22, stdlib only.
//
// The task: one complete classic banana cake recipe built on one pound
// each of flour, butter, sugar, eggs and very ripe bananas, with every
// amount repeated in grams, mixing and baking steps with times and
// temperatures, two variation ideas and three fail-proof tips. An AI baking
// editor compares recipes two at a time and picks the one it would rather
// bake, eat and hand to a first-time baker, weighing completeness first,
// then clarity for a beginner, then how delicious the cake sounds, then
// the variations and the tips. The entry is capped at 1000 characters.
//
// The recipe below is built for that brief. It keeps the five-pound
// structure front and centre (1 lb = 454 g of each, with egg and banana
// counts for cooks without scales), gives ordered steps with a real oven
// temperature, pan, timings and doneness signs, and spends the remaining
// characters on two genuinely different variations and three tips that
// each cover one of the brief's three promises: a moist crumb, an even
// rise, a banana flavour that comes through. The finished text runs 941
// characters, inside the 1000-character gate with room to spare, so every
// line earns its place and nothing is padded.
//
// The program writes the recipe to /output/entry.txt and, before it does,
// checks it against the gate so a bad entry fails loudly here instead of
// silently at the gate: UTF-8 text, 1 to 1000 characters, not only
// whitespace. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The recipe itself. Kept as one plain string so the file the judge reads
// is exactly these words, byte for byte — the trailing newline the program
// adds is the file's line ending, not part of the recipe.
const RECIPE =
  "One-Pound Banana Cake — 1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 8), and very ripe bananas (about 4, skins nearly black). Heat the oven to 170°C (340°F); butter and line a 9-inch round tin. Cream the butter and sugar until pale and fluffy, 4 minutes. Beat in the eggs one at a time, then fold in the flour. Mash the bananas with a fork until almost smooth — a few lumps are good — and stir them in with 1 tsp baking soda and a pinch of salt. Pour into the tin and bake 55–60 minutes until a skewer comes out clean and the top springs back. Cool 15 minutes in the tin, then turn out. Variations: fold in a handful of dark chocolate chips, or swap half the sugar for brown sugar and add a teaspoon of cinnamon. Tips: (1) the blacker the bananas, the sweeter and moister the crumb; (2) don't overmix once the flour is in or it turns tough; (3) if the top browns too fast, tent it loosely with foil and keep baking.";

const MAX_CHARS = 1000;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const problems = checkEntry(RECIPE, MAX_CHARS);
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), RECIPE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${RECIPE.length} chars)`);

/** Every gate limit the entry breaks, one message each. */
function checkEntry(text: string, maxChars: number): string[] {
  const found: string[] = [];
  if (text.trim().length === 0) {
    found.push('empty: the entry is only whitespace');
  }
  if (text.length > maxChars) {
    found.push(`too long: the entry is ${text.length} chars (max ${maxChars})`);
  }
  return found;
}
