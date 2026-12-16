// Save a full page (HTML, CSS, images inlined) as one file for offline study.
// Needs the monolith CLI: https://github.com/Y2Z/monolith (brew/cargo/snap install monolith)
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";

const url = process.argv[2];
if (!url) {
  console.error("Usage: pnpm inspect:save <url>");
  process.exit(1);
}
mkdirSync("output", { recursive: true });
const out = `output/${new URL(url).hostname}.html`;
const r = spawnSync("monolith", [url, "-o", out], { stdio: "inherit" });
if (r.error) {
  console.error("monolith is not installed: https://github.com/Y2Z/monolith#installation");
  process.exit(1);
}
console.log(`Saved ${out}`);
