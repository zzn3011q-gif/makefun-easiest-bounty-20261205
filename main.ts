// The Easiest Bounty in the World — a one-word entry for make.fun.
//
// psithurism: the sound of wind moving through trees. That is the whole
// entry, and it is the only thing this program has to deliver.
//
// The program copies the word from entry.txt into /output/entry.txt,
// byte for byte, on every run. Node 22+, standard library only, no
// network, and the same ten bytes land in /output each time.
//
// Try it locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.txt', import.meta.url);

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'entry.txt'));

// Self-check: the copy must be exact, or the entry is not the word.
const written = readFileSync(join(outputDir, 'entry.txt'));
if (!written.equals(readFileSync(source))) {
  throw new Error('entry copy mismatch');
}
