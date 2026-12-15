#!/usr/bin/env node
// Botslave Recon CLI — Zero-dependency WAF, SSR/CSR & Proxy Reputation Inspector
const API_BASE = process.env.BOTSLAVE_API_BASE || "https://botslave.com";

const args = process.argv.slice(2);
const cmd = args[0];

function usage() {
  console.log(`botslave-recon v1.0.0 — Web Scraping & WAF Pre-Flight CLI (https://botslave.com/tools)

Usage:
  botslave-recon waf <url> [--json]            Detect WAF/anti-bot vendors, SSR vs CSR, robots.txt & stack recommendation
  botslave-recon ip <ip1,ip2,...> [--json]     Batch-audit up to 30 IPs or ip:port:user:pass proxies (ASN, PTR, DNSBL)
  botslave-recon headers [--json]              Inspect raw HTTP headers & Client Hints seen by the edge
`);
}

function stripCreds(line) {
  const s = String(line || "").trim();
  if (!s) return "";
  try {
    if (s.includes("://")) {
      const u = new URL(s);
      return u.hostname;
    }
  } catch {}
  const atIdx = s.lastIndexOf("@");
  const hostPart = atIdx !== -1 ? s.slice(atIdx + 1) : s;
  return hostPart.split(":")[0];
}

async function run() {
  if (!cmd || cmd === "-h" || cmd === "--help") return usage();
  const asJson = args.includes("--json");

  if (cmd === "waf") {
    const target = args[1];
    if (!target) return usage();
    const res = await fetch(`${API_BASE}/api/waf-inspect?url=${encodeURIComponent(target)}`);
    const data = await res.json();
    if (asJson) return console.log(JSON.stringify(data, null, 2));
    if (!data.ok) {
      console.error("Error:", data.error || res.status);
      process.exit(1);
    }
    const wafs = data.waf.detected.length
      ? data.waf.detected.map((w) => `${w.name} [${w.category}]`).join(", ")
      : "None detected";
    console.log(`Target:            ${data.target.finalUrl} (HTTP ${data.target.status}, ${data.target.durationMs}ms)`);
    console.log(`Crawl Difficulty:  ${data.assessment.difficulty} (${data.assessment.difficultyScore}/100)`);
    console.log(`WAF / Anti-Bot:    ${wafs}`);
    console.log(`Rendering Mode:    ${data.rendering.mode} (${data.rendering.wordCount} words, JSON-LD: ${data.rendering.jsonLdCount})`);
    console.log(`robots.txt / llms: robots=${data.crawlPolicy.robots.present ? data.crawlPolicy.robots.defaultRule : "absent"} | llms.txt=${data.crawlPolicy.llmsTxt.present}`);
    console.log(`Recommended Stack: ${data.assessment.recommendedStack}`);
    console.log(`Full Web Report:   ${API_BASE}/waf-check?url=${encodeURIComponent(data.target.finalUrl)}`);
    return;
  }

  if (cmd === "ip") {
    const raw = args[1] || "";
    const ips = raw.split(/[\s,]+/).map(stripCreds).filter(Boolean);
    const url = ips.length ? `${API_BASE}/api/ip-check` : `${API_BASE}/api/ip-check`;
    const res = await fetch(url, ips.length ? {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ips }),
    } : undefined);
    const data = await res.json();
    if (asJson) return console.log(JSON.stringify(data, null, 2));
    if (!data.ok) {
      console.error("Error:", data.error || res.status);
      process.exit(1);
    }
    for (const r of data.results) {
      console.log(`${r.ip.padEnd(16)} | type=${String(r.ipType).padEnd(11)} | risk=${String(r.riskScore).padStart(3)}/100 | ${r.asn || "-"} ${r.org || ""} | ptr=${r.ptr || "none"} | dnsbl=${(r.dnsbl?.listings || []).join(",") || "clean"}`);
    }
    console.log(`\nInteractive Lab: ${API_BASE}/ip-check`);
    return;
  }

  if (cmd === "headers") {
    const res = await fetch(`${API_BASE}/api/bot-inspect`);
    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  usage();
}

run().catch((err) => {
  console.error("Fatal:", err.message);
  process.exit(1);
});
