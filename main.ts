import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★☆☆☆ At 2:17 a.m. he ate me dry — I expired in March — whispering so his roommate wouldn't hear, then texted his mum he'd finally cooked. I kept the screenshot for Sunday lunch.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), review);
