// BTC Tomorrow: Sharpest Price Call Wins
// Writes tomorrow's BTC call — direction, catalyst, exact invalidation — to /output/entry.txt
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC reclaims $48,500 tomorrow as dip buyers defend the $46,000 shelf and spot ETF inflows return after the washout; invalid on a daily close below $45,500.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(entry);
console.log(`(${entry.length} characters)`);
