// Boost X entry (@ridhobudika): hands the house four quote-post addresses.
// The posts themselves are the entry; this program only copies POSTS.json
// from the repository root to the output directory and exits 0.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The grader mounts the repository at /bot and collects /output; locally
// MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for those two paths.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
