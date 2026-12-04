import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The forecast: one text, 270 characters. Target hour is 21:00 WIB
// (14:00 UTC) on 5 December 2026, per the bounty judge's brief.
// Live context at build time (CoinGecko, 2026-12-04 ~02:00 UTC): BTC
// $52,693, -11.4% in 24h, after a flush from ~$60k to a $51.3k low.
// The call: a capitulation bounce that retraces 38% of the $60k -> $51.3k
// drop (51,300 + 0.38 * 8,700 = $54,606, rounded to $54,600), capped
// there by ETF outflows and pre-Fed caution ahead of the Dec 8-9 meeting.
// Risk is named: a break of $51k invalidates it, opening $48k.
const FORECAST =
  "BTC $54,600 at 21:00 WIB Dec 5. The flush from $60k to a $51.3k low (-11% in a day) looks like capitulation: buyers defend $52k, and a 38% retracement of the drop points to $54.6k, but ETF outflows and pre-Fed caution cap it there. Wrong if $51k breaks — then $48k fast.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate requires 1-280 characters, not only whitespace.
// Fail loudly here instead of shipping an invalid entry.
if (FORECAST.length < 1 || FORECAST.length > 280 || FORECAST.trim().length === 0) {
  throw new Error(`forecast must be 1-280 characters, got ${FORECAST.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
