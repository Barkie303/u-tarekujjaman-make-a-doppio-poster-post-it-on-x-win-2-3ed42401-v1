// Doppio poster entry — Node 22, standard library only.
//
// The entry itself is an X post carrying the poster image. This program
// does the one mechanical job the gate asks for: it passes POST.json along,
// which names that post, to the output directory so the house can read it.
// The post's likes, reposts and quotes are what get scored — nothing this
// program prints or writes about the post affects the score.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, 'POST.json'), join(outputDir, 'POST.json'));
} catch (error) {
  console.error(`Could not copy POST.json out of ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
