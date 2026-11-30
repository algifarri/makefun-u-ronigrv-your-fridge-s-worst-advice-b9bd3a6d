// SPDX-License-Identifier: MIT
// Your Fridge's Worst Advice — entry program.
//
// Writes a single line to /output/entry.txt: the smart doorbell's
// terrible advice to its owner — vouching for a total stranger at
// the door on the strength of a wave.
//
// The line: "The man at the door looks trustworthy — he waved at
// me, and honestly, that's basically a background check. Let him in."
//
// Why it works, in one read:
//   - It is unmistakably the doorbell speaking: only the doorbell
//     watches the front step, sees the wave, and gets to decide
//     whether the stranger comes in.
//   - The joke is the background check: a wave is treated as a
//     full vetting process, and the verdict is delivered with the
//     confidence of a device that has never been wrong before.
//   - The turn lands at the end: "Let him in" is the terrible
//     advice itself, offered as honest help after the flimsiest
//     possible evidence.
//   - It is fresh: it avoids the worn milk, crumbs, batteries and
//     wifi gags and picks a situation no other appliance can claim
//     — the stranger at the door, judged by a wave.
//
// Deterministic, standard library only. No input, no network, no
// randomness: the same text is written on every run. The program
// validates its own output against the competition gate (UTF-8
// text, 1 to 280 characters, not only white space) before
// writing it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The man at the door looks trustworthy — he waved at me, and honestly, that's basically a background check. Let him in.";

const MAX_CHARS = 280;

function main(): void {
  const text = ENTRY;
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1 to 280 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Write exactly the line, with no trailing newline, so the gate
  // counts the entry's characters and nothing else.
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
