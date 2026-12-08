import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const head =
  'He calls me "partner" in investor decks, "the tool" in postmortems, ';
const tail =
  'and at 2:14 a.m. types "pls fix, ur fault" into a prompt whose only ' +
  'previous message was "ship it."';

const entry = head + tail;

if (entry.length < 1 || entry.length > 280) {
  throw new Error('entry must be 1..280 characters, got ' + entry.length);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry);
