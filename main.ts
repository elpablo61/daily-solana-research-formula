import { mkdirSync, writeFileSync } from "node:fs";

// The Daily Solana Research Formula — writes the entry text to /output/entry.txt
// Gate: UTF-8 text, 1-600 chars, not only whitespace.
const entry = `Daily SOL Research Formula. 06:00 UTC, then every 15 min. 1) Pull CoinGecko SOL price+volume, Helius RPC on-chain (new mints, whale wallets >$50k), Birdeye DEX flows, Santiment social volume. 2) Score 0-3 each: price ±5%/1h, volume 2x 24h avg, whale net inflow >$1M, sentiment 3-sigma spike. 3) GPT-5-mini ranks top 3 with one-line thesis each. 4) Alert: score >=7 Telegram @sol-desk + Discord #alerts; >=9 SMS. Dedup: same token 4h cooldown; 18:00 UTC digest. 5) Guardrails: Helius 429 backoff 60s x3 then cached snapshot; missing feed flagged, never silent; cost cap $4/day; crash pages PagerDuty.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
