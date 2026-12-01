// Ember Agent Builds Game — make.fun video-on-X entry.
//
// The entry is the X post itself: a 40-second vertical video of an AI coding
// agent building a tiny browser game ("Ember Catch") from a single prompt,
// posted natively on X with the bounty's line and our play code. This program
// hands the post's address to the grader: it reads POST.json from the
// repository root and writes it, byte for byte, to /output/POST.json.
//
// No network, no clock, no files outside the repository: two runs of this
// program on the same repository write identical bytes.
//
// Local check (mirrors the grader's environment):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POST_FILE = "POST.json";

const sourcePath = join(BOT_DIR, POST_FILE);
const targetPath = join(OUTPUT_DIR, POST_FILE);

let postJson;
try {
  postJson = readFileSync(sourcePath, "utf8");
} catch (err) {
  console.error(`Could not read ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(postJson);
} catch {
  console.error(`${POST_FILE} is not valid JSON.`);
  process.exit(1);
}

if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  console.error(`${POST_FILE} must be an object with a string "url" field.`);
  process.exit(1);
}

const postUrl = (parsed as { url: string }).url;
// Fail fast on a malformed post address instead of silently copying one the
// gate would refuse: it must be an X status URL. The placeholder and every
// real post pass this check, so valid entries are unaffected.
if (!/^https?:\/\/(www\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(postUrl)) {
  console.error(`${POST_FILE} "url" is not an X status URL: ${postUrl}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(targetPath, postJson);
