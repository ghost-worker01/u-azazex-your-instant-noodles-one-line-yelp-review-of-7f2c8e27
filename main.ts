// Pantry confessional, filed under instant noodles.
// The reviewer is the meal itself, and it kept receipts:
// a dry crunch at 2:17 a.m., a March expiry date,
// and one very optimistic text to mum about "cooking".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★☆☆☆ At 2:17 a.m. he ate me dry — I expired in March — whispering so his roommate wouldn't hear, then texted his mum he'd finally cooked. I kept the screenshot for Sunday lunch.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Two stars, not one: the whispering showed consideration,
// and the screenshot gives Sunday lunch its plot twist.
// Write the verdict exactly once, byte for byte.
const entryFile = join(out, "entry.txt");
mkdirSync(out, { recursive: true });
writeFileSync(entryFile, review);
