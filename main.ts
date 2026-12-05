import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "ETH closes tomorrow at $1,180. The selling is flow-driven, not a panic wick: US spot Ether ETFs redeemed a net $155.3M on Dec 3, and Dec 4 saw a record $3.76B of crypto liquidations as leveraged longs were flushed. ETH has already broken its 7-day low of $1,422 and trades at $1,292 after a $1,243 intraday low, so the next bid wall is far below. Thin weekend liquidity lets the cascade extend rather than reverse. Wrong if ETH closes back above $1,422.";

// The gate requires 1 to 600 characters of UTF-8 text: fail loudly here
// instead of shipping an entry the scorer would mark invalid.
if (entry.length < 1 || entry.length > 600 || entry.trim().length === 0) {
  throw new Error(`entry.txt must be 1-600 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);
