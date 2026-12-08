# Daily Solana Research Formula

[![Daily Solana Research Formula](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/elpablo61/daily-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/elpablo61/daily-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula for automating daily Solana market research and alerting.

## The formula

`main.ts` writes the formula to `/output/entry.txt` (599 characters, inside the 1–600 gate):

> Daily SOL Research Formula. 06:00 UTC, then every 15 min. 1) Pull CoinGecko SOL price+volume, Helius RPC on-chain (new mints, whale wallets >$50k), Birdeye DEX flows, Santiment social volume. 2) Score 0-3 each: price ±5%/1h, volume 2x 24h avg, whale net inflow >$1M, sentiment 3-sigma spike. 3) GPT-5-mini ranks top 3 with one-line thesis each. 4) Alert: score >=7 Telegram @sol-desk + Discord #alerts; >=9 SMS. Dedup: same token 4h cooldown; 18:00 UTC digest. 5) Guardrails: Helius 429 backoff 60s x3 then cached snapshot; missing feed flagged, never silent; cost cap $4/day; crash pages PagerDuty.

## How it runs

```sh
node main.ts   # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Named sources (CoinGecko, Helius RPC, Birdeye, Santiment), a named model (GPT-5-mini), real thresholds (±5%/1h, 2× volume, >$1M whale inflow, 3σ sentiment, score ≥7/≥9), ordered daily loop, alert routing with dedup, and fail-safe guardrails (backoff, cached snapshot, cost cap, loud PagerDuty page).

## Bounty

[The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) on make.fun — $2 pool, closes 9 Dec 2026 07:05 WIB.

## License

MIT — see [LICENSE](LICENSE).
