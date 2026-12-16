# tools/inspect: reverse engineering reference websites

Use these to learn how a site is built and to collect inspiration. **Don't copy another site's
branding, images, text or code as-is**: those are usually copyrighted. Check a site's terms and
`robots.txt` before scraping. Only intercept traffic or run security scans against sites you own or
have written permission to test.

| Goal                                         | Tool                                                                                                                                        | Command                                       |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Colors, fonts, spacing, logo → design tokens | [dembrandt](https://github.com/dembrandt/dembrandt)                                                                                         | `pnpm inspect:tokens https://example.com`     |
| Content & page structure → Markdown          | [Firecrawl](https://github.com/firecrawl/firecrawl)                                                                                         | `pnpm inspect:crawl https://example.com`      |
| Save full page offline                       | [monolith](https://github.com/Y2Z/monolith) / [SingleFile](https://github.com/gildas-lormeau/SingleFile) extension                          | `pnpm inspect:save https://example.com`       |
| Tech stack (framework, CMS, analytics)       | [httpx](https://github.com/projectdiscovery/httpx) with [webappanalyzer](https://github.com/enthec/webappanalyzer) rules                    | `httpx -u https://example.com -td`            |
| DOM, CSS, network, performance via AI agent  | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp), [playwright-mcp](https://github.com/microsoft/playwright-mcp) | see `.mcp.json` in the repo root              |
| API calls a site/app makes                   | [mitmproxy](https://github.com/mitmproxy/mitmproxy)                                                                                         | `mitmweb` then point your browser proxy at it |
| Screenshot → React/Tailwind starting point   | [screenshot-to-code](https://github.com/abi/screenshot-to-code)                                                                             | run its Docker image, then restyle the output |

dembrandt runs a headless browser; on first use run `npx playwright install chromium`.

After extracting tokens, copy the colors and fonts you want into
`apps/web/src/app/globals.css` (`:root` variables).
