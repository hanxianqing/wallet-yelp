import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Wallet's One-Line Yelp Review of Your Spending: at most 199 characters,
// star-rating energy, one impulse buy and one forgotten subscription. Angle:
// the wallet was there for the 2:07 a.m. LED strip and the meditation app
// unopened since March, then got called "light" for its trouble.
const LINE =
  "1 star: Marcus emptied me at 2:07 a.m. for a $43.99 LED strip, still pays $14.99/mo for a meditation app unopened since March, then called me 'light' like I chose this.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
