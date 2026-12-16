// boost-x-daily entry validator — 16 Dec 2026 edition
// Play code: makefun-warren-crescent-eggplant
// Node 22, standard library only. No dependencies to install.
//
// Reads POSTS.json from MAKEFUN_BOT_DIR (default "."), checks that it
// holds between one and four distinct status URLs from @rexibeh8,
// then copies the file as-is into MAKEFUN_OUTPUT_DIR (default "out")
// so the scorer can pick it up.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const PLAY_CODE = "makefun-warren-crescent-eggplant";
const HANDLE = "rexibeh8";
const STATUS_RE = /^https:\/\/x\.com\/rexibeh8\/status\/\d+$/;

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const sourcePath = join(botDir, "POSTS.json");

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, "utf8"));
} catch (err) {
  console.error(`Could not read or parse ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must list between 1 and 4 post URLs.");
  process.exit(1);
}

for (const post of posts) {
  if (typeof post !== "string" || !STATUS_RE.test(post)) {
    console.error(`Not a valid @${HANDLE} status URL: ${String(post)}`);
    process.exit(1);
  }
}

if (new Set(posts).size !== posts.length) {
  console.error("POSTS.json contains duplicate URLs.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const destPath = join(outDir, "POSTS.json");
copyFileSync(sourcePath, destPath);

console.log(`boost-x-daily 2026-12-16 entry ready (${PLAY_CODE})`);
console.log(`Validated ${posts.length} quote-post(s) from @${HANDLE}:`);
for (const post of posts) console.log(`  ${post}`);
console.log(`Copied POSTS.json to ${destPath}`);
