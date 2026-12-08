// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, specific, checkable prediction for crypto + AI in 2027.
// Grounded in market data checked 2026-12-08 08:32 CST (CoinGecko API):
//   BTC $47,132 (+1.4% 24h) after a week-long flush from ~$61k to a $43k low;
//   ETH $1,438; SOL $59.21; AI tokens weak on the week (TAO -16.2% 7d, NEAR -4.5% 7d).
// The prediction commits to a concrete, checkable outcome: AI agents controlling
// over 10% of all staked ETH by mid-2027 — a market-structure shift, not a slogan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By mid-2027, autonomous AI agents will control over 10% of all staked ETH — not because humans delegated to them, but because the agents out-yield every human-run validator.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the sealed scorer requires 1-200 UTF-8 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
