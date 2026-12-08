import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One bold line: crypto + AI predictions for 2027.
const PREDICTION =
  "In 2027, Bitcoin breaks $150,000 as quantum-proof upgrades go live, and an AI agent swarm closes the first billion-dollar trade with no human in the loop.";

// Guard: the entry must be exactly one line of at most 200 characters.
// Trim and validate before writing so a stray edit can never produce an
// over-long or multi-line entry.
const line = PREDICTION.trim();
if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error(`Invalid entry line: ${line.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
