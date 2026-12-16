// Turn a reference site's content and structure into Markdown with Firecrawl.
// Usage: FIRECRAWL_API_KEY=... pnpm inspect:crawl https://example.com
import { mkdir, writeFile } from "node:fs/promises";
import Firecrawl from "@mendable/firecrawl-js";

const url = process.argv[2];
if (!url) {
  console.error("Usage: pnpm inspect:crawl <url>");
  process.exit(1);
}
if (!process.env.FIRECRAWL_API_KEY) {
  console.error(
    "Set FIRECRAWL_API_KEY (https://firecrawl.dev) or self-host Firecrawl and set FIRECRAWL_API_URL.",
  );
  process.exit(1);
}

const app = new Firecrawl({
  apiKey: process.env.FIRECRAWL_API_KEY,
  apiUrl: process.env.FIRECRAWL_API_URL,
});
const doc = await app.scrape(url, { formats: ["markdown", "links"] });
const host = new URL(url).hostname;
await mkdir("output", { recursive: true });
await writeFile(`output/${host}.md`, doc.markdown ?? "");
await writeFile(`output/${host}.links.json`, JSON.stringify(doc.links ?? [], null, 2));
console.log(`Saved output/${host}.md and output/${host}.links.json`);
