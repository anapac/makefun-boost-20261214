// Boost entry program, written for the 14 December 2026 round.
// The submitted X posts live in POSTS.json; this program copies
// that list to the output directory so the house scores the
// same four posts this repository names.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const entry = JSON.parse(readFileSync(join(root, "POSTS.json"), "utf8"));

if (!Array.isArray(entry.posts) || entry.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post");
}

const posts = entry.posts.map((url) => String(url).trim());

if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json lists the same post twice");
}
for (const url of posts) {
  if (!url.startsWith("https://x.com/") || !url.includes("/status/")) {
    throw new Error(`not an X status URL: ${url}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`boost entry: ${posts.length} post(s) copied for scoring`);
