// Fortune Cookie for the Liquidated Trader
// make.fun competition: u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c
//
// Writes one fortune cookie line for a crypto trader who has just been
// liquidated to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The fortune is a fixed string constant: fully deterministic — no clock,
// no randomness, no network, no file reads.
//
// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space. The brief also asks for at most 20 words
// of plain text in a single line. This program self-checks all of that
// before writing, so a bad fortune fails loudly instead of silently.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: 17 words, 94 characters (95 with the trailing newline).
const FORTUNE =
  'Your lucky numbers are 0, 0, 0, 0: the market has balanced your account with cosmic precision.';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function main(): void {
  const text = FORTUNE + '\n';

  // Gate self-check: 1 to 160 characters of UTF-8 text, not only whitespace.
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry is ${text.length} characters, gate allows 1 to 160`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry is only white space');
  }

  // Brief self-check: one line, at most 20 words of plain text.
  if (FORTUNE.includes('\n') || FORTUNE.includes('\r')) {
    throw new Error('entry must be a single line');
  }
  const words = FORTUNE.trim().split(/\s+/);
  if (words.length > 20) {
    throw new Error(`entry is ${words.length} words, brief allows at most 20`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'entry.txt'), text, 'utf8');
  console.log(
    `wrote entry.txt: ${words.length} words, ${text.length} characters`,
  );
}

main();
