import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winner of 10 variants compared in variants.md: bureaucratic boomerang —
// the escape attempt (cancelling) is absorbed by retention and returned as a workout.
const LINE = "I tried to cancel my gym membership, spent 47 minutes on hold with retention, and burned 300 calories arguing — so I already worked out today.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) throw new Error(`entry is ${chars} characters, gate is 1-200`);
  if (text.trim().length === 0) throw new Error("entry is only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(LINE);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length}-character entry to ${join(outDir, "entry.txt")}`);
