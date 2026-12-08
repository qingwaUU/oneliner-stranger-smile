import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "You don't know it yet, but today you're the stranger someone will go home smiling about — I just got to meet you first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${sentence}\n`);
// One sentence, 119 characters — warm, with a small twist: the stranger is you.

