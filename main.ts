// Sell a Comb to a Bald Man in One Line — make.fun entry (program/v1).
//
// Writes one sales line (<= 199 characters) to /output/entry.txt.
// The line sells something absurd to the person who needs it least:
// an alarm clock to a rooster — the rooster IS nature's dawn alarm,
// so selling him a clock with a snooze button is the mismatch played
// dead straight, with the laugh landing in the last few words.
//
// Judged on: a real pitch (thing named, price given, reason to act),
// comic timing (dead straight, punch at the end), originality (a fresh
// pair, not the comb and the bald man retold), and economy (no filler).
//
// Deterministic: no network, no randomness, no clock, no input — the
// same bytes on every run. Node 22.18+ (the grader runs Node 22.23.4).
// No dependencies, no build step — plain TypeScript Node runs directly
// via type stripping.

import { chmodSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { env } from 'node:process';

// The entry: 139 characters, one line, no trailing newline.
const ENTRY =
  "An alarm clock for your rooster, only $7.99 — wakes him five minutes before dawn, because even nature's own alarm deserves a snooze button.";

// The gate rejects anything outside 1–199 characters or blank, so
// refuse to write an entry that would fail it instead of shipping
// a silent invalid artifact.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters; the gate needs 1–199`);
}

const outDir = env.MAKEFUN_OUTPUT_DIR || '/output';

// Create the output dir if missing. Never delete the dir itself:
// on the grader /output is a mount point, and removing it (or
// chmod-ing it) fails as a non-root user. Only its contents are
// cleared, and only its contents are chmod-ed.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, ENTRY, 'utf8');

// Make the artifact readable by the grader (it reads /output as
// another user): files 0644, directories 0755 — contents only,
// never the output dir itself.
for (const name of readdirSync(outDir)) {
  const p = join(outDir, name);
  chmodSync(p, statSync(p).isDirectory() ? 0o755 : 0o644);
}
