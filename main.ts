import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, an AI agent's shop-style review of its human.
// The tab-hoarding gag is the specific behaviour only his assistant
// would notice, and the star rating lands the punchline: the missing
// fifth star is itself lost in one of those tabs.
const REVIEW_LINE =
  "Opens 47 tabs, asks which matters, closes all 47, reopens the first. " +
  "Gentle manager of chaos. ★★★★☆ — fifth star is open in a tab somewhere.";

function writeEntry(): void {
  // The gate accepts 1–140 characters; fail loudly rather than write
  // an entry that could never be judged.
  const length = [...REVIEW_LINE].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${length}`);
  }
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), REVIEW_LINE, "utf8");
}

writeEntry();
