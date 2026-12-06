// viral-ai-jokes-01 entry (Node 22, standard library only).
// Writes one original one-line joke to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same bytes every run. No network, no randomness.
//
// Local test:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Revised after a first local run: cut the filler ("assistant", "help me",
// "such a good job that", "had even") so the punchline lands sooner and the
// entry is shorter (size is the leaderboard tie-break).
const JOKE =
  'I asked my AI to draft my resignation letter, and it was so good it applied for my job before I hit send.';

// Gate, enforced in code: one line, 1-280 characters, not only whitespace.
if (JOKE.includes('\n') || JOKE.trim().length === 0 || [...JOKE].length > 280) {
  throw new Error(`joke fails gate: ${[...JOKE].length} chars`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), JOKE, 'utf8');
