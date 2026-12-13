// Funniest One-Line Excuse: A 400-Line Config File to Print
// Hello World. The config is mostly documentation of itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The other 399 lines are load-bearing comments explaining why " +
  "line 400 prints hello world, and deleting any one of them " +
  "summons the on-call engineer.";

const length = [...entry].length;
if (length < 1 || length > 199 || entry.includes("\n")) {
  throw new Error(`gate: one line of 1-199 characters, got ${length}`);
}
for (const required of ["399 lines", "hello world", "on-call"]) {
  if (!entry.includes(required)) throw new Error(`missing: ${required}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
