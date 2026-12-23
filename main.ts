// Santa's Backup Reindeer: The One-Line Naming Contest
// Node standard library only. Writes the single-line entry to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt in the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for economy: name first, backup role explicit, joke in one breath
// instead of explaining the pun. "Noseferatu" keeps Rudolph's nose in view
// while twisting it somewhere nobody expects a Christmas name to go.
const line =
  "Meet Noseferatu, Santa's backup reindeer: Rudolph's glow, but make it goth.";

if (line.trim().length === 0 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry must be one non-empty line of at most 160 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
console.log(`${line} (${line.length} chars -> ${entryPath})`);
