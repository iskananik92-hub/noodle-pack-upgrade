// One Instant Noodle Pack, One Genius Upgrade — entry program.
// Writes a single sentence describing the best real-world upgrade
// for a packet of instant noodles to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) and self-checks the 1-180 character gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Drop a soft-boiled egg with a jammy golden yolk into the steaming broth and watch it melt into a rich, silky sauce that coats every noodle like liquid gold.";

// Gate: UTF-8 text of 1-180 characters, not only whitespace, one line.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry fails gate: ${chars} characters (need 1-180)`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry fails gate: only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry fails gate: must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

checkGate(ENTRY);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify what actually landed on disk, not just the in-memory string.
const written = readFileSync(outPath, "utf8");
checkGate(written);
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry");
}
console.log(`wrote entry.txt (${[...written].length} characters)`);
