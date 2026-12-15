# botslave-recon

Zero-dependency CLI for **target WAF reconnaissance** (Cloudflare, DataDome, Akamai, PerimeterX, AWS WAF, Imperva), **SSR vs CSR rendering analysis**, **`robots.txt` / `llms.txt` inspection**, and **batch IP/proxy DNSBL hygiene checks**.

Powered by the free public diagnostics endpoints at **[Botslave Engineering Tools](https://botslave.com/tools)** ([OpenAPI 3.1 Spec](https://botslave.com/openapi.json)).

## Quick Start

```bash
git clone https://github.com/Botslave111/botslave-recon.git
cd botslave-recon

# 1. Inspect a target URL for WAF, SSR/CSR mode & recommended scraper stack
node bin/botslave-recon.mjs waf https://botslave.com

# 2. Batch-audit egress proxy IPs (ASN type, Reverse DNS PTR, Tor/DroneBL/Spamhaus)
node bin/botslave-recon.mjs ip 8.8.8.8,95.216.193.1

# 3. Inspect raw HTTP headers & Client Hints observed by the edge
node bin/botslave-recon.mjs headers
```

## Browser & Visual Diagnostics Suite

- **[Anti-Bot & Browser Fingerprint Tester](https://botslave.com/bot-test)** — 24+ live probes for CDP `Runtime.enable` leaks, prototype/iframe tampering, SwiftShader WebGL, Canvas, WebRTC, and Client Hints.
- **[Target WAF & Crawl Inspector](https://botslave.com/waf-check)** — Interactive WAF & SSR/CSR report with shareable URLs.
- **[Bulk IP & Proxy Reputation Lab](https://botslave.com/ip-check)** — Paste up to 30 `ip:port:user:pass` lines (credentials stripped locally) and export CSV.
- **[cURL / HAR to Stealth Scraper Generator](https://botslave.com/curl-to-scraper)** — 100% client-side code generator for **Python `curl_cffi`**, **Node `got-scraping`**, **Playwright**, and **`httpx` (HTTP/2)**.
- **[24 WAF & Target Architecture Blueprints](https://botslave.com/targets)** — Pre-flight guides for [Cloudflare](https://botslave.com/targets/cloudflare), [DataDome](https://botslave.com/targets/datadome), [Akamai](https://botslave.com/targets/akamai), [PerimeterX](https://botslave.com/targets/perimeterx), [Shopify](https://botslave.com/targets/shopify), [Amazon](https://botslave.com/targets/amazon), [Zillow](https://botslave.com/targets/zillow), and more.

## License

MIT © [Botslave Engineering](https://botslave.com)
