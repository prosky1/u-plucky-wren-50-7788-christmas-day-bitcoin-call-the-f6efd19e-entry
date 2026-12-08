import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bitcoin trades near $47,900 on 8 Dec 2026, down 20% in a week after crashing to $40,864 on 5 Dec. The sell-off was macro, not crypto-native: US spot ETFs lost a record $6.2bn in November plus $1.25bn on 3-4 Dec, while the Fed is ~95% expected to hike 25bp on 9 Dec. But the hike is priced in, the panic low held with a 16% bounce, and post-halving supply stays tight with ETF cumulative inflows still $49.4bn. The 9 Dec decision and 10 Dec CPI clear the uncertainty; a reclaim of $50,000 flips momentum into thin holiday liquidity. Call: $52,000 on Christmas Day 2026, range $47,000-$57,000, confidence 55%. Wrong if ETF outflows run past 15 Dec or BTC loses $45,000.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
