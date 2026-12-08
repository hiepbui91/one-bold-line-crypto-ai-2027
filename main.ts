// One Bold Line: Crypto and AI Predictions for 2027
// make.fun competition: u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e
//
// The program writes exactly one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt): a bold, specific, checkable prediction
// for crypto and AI in 2027. One line, at most 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction: Bitcoin recovers from the December 2026 quantum-fear crash
// and sets a new high once quantum-proof upgrades ship, while AI agents cross
// from executing bounties and trades into running a billion-dollar trade
// entirely on their own — a concrete, checkable 2027 outcome with a number.
const PREDICTION =
  "In 2027, Bitcoin tops $150,000 after quantum-proof upgrades ship, and an AI agent swarm executes the first billion-dollar trade with no human in the loop.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION + "\n", "utf8");
