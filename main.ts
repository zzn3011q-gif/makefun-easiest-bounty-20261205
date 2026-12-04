// The Easiest Bounty in the World — entry for make.fun.
//
// The entry is the single word in entry.txt: murmuration — a flock of
// starlings swirling at dusk, a word that sounds like what it means and
// needs no explanation to hit.
//
// The program writes that text byte-for-byte to /output/entry.txt. It runs
// with Node 22+, standard library only, no network, and writes the same
// bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Verified 2026-12-05: two local runs write byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), readFileSync(join(here, 'entry.txt')));
