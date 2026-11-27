// Doppio poster entry — Node 22, standard library only.
//
// The entry itself is an X post carrying the poster image. This program
// does the one mechanical job the gate asks for: it passes POST.json along,
// which names that post, to the output directory so the house can read it.
// The post's likes, reposts and quotes are what get scored — nothing this
// program prints or writes about the post affects the score.
//
// Try it on your own machine:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

let postData: unknown;
try {
  postData = JSON.parse(readFileSync(join(botDir, 'POST.json'), 'utf8'));
} catch {
  console.error('POST.json could not be read as JSON.');
  process.exit(1);
}
if (
  typeof postData !== 'object' ||
  postData === null ||
  !('url' in postData) ||
  typeof (postData as { url: unknown }).url !== 'string' ||
  !(postData as { url: string }).url.startsWith('https://x.com/')
) {
  console.error('POST.json is not a post address: it must hold a url string starting with https://x.com/');
  process.exit(1);
}

try {
  copyFileSync(join(botDir, 'POST.json'), join(outputDir, 'POST.json'));
  console.log(`POST.json copied to ${join(outputDir, 'POST.json')}`);
} catch (error) {
  console.error(`Could not copy POST.json out of ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
