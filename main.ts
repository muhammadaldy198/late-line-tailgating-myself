import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry I'm late — the revolving door counted me twice, so security stopped me for tailgating myself.";

const outputPath = "/output/entry.txt";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
