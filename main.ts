// Sell a Comb to a Bald Man in One Line — make.fun entry.
// Writes the single sales line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, as the grader does locally).
// Node 22.18+ runs this TypeScript as-is; stdlib only, no network, no secrets.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "For $9, this comb doubles as a back scratcher, a beard tamer, and the only hair product you'll ever need twice.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
