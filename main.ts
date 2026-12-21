// Grandpa's Funniest One-Liner — entry for make.fun.
// The line is a genuine grandpa text: he has "secured" the house WiFi
// with a password that points at Grandma, who does not know it either,
// and signs off the way grandpas sign texts, as if it were a letter.
// The twist lands twice — the password, then the security claim — and
// every word is doing character work.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "I changed the WiFi password to askyourgrandmother. She doesn't know it either. That's called security. - Grandpa";

// The sealed gate from the competition kit: 1 to 200 characters.
const MAX_CHARS = 200;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // It has to read as a text a grandpa actually sent: first person,
  // complete sentences, and his sign-off at the end.
  if (!/\bI\b/.test(text)) {
    throw new Error("entry must be in the grandpa's own voice");
  }
  if (!text.endsWith("- Grandpa")) {
    throw new Error("entry must end with the grandpa sign-off");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
