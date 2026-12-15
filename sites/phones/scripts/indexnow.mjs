#!/usr/bin/env node
/**
 * Ping IndexNow with every URL in the live sitemap.
 *
 * Usage: node scripts/indexnow.mjs [https://example.com]
 * The key file must be deployed at /<KEY>.txt with the key as its content.
 */

const KEY = "a7f3c9e2b4d6481f9c0e5a7b3d2f6c81";
const base = (process.argv[2] || process.env.SITE_URL || "https://egypt-phone-prices-nine.vercel.app").replace(/\/$/, "");

async function main() {
  const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text());
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!urls.length) throw new Error("No URLs found in sitemap");

  const host = new URL(base).host;
  const body = {
    host,
    key: KEY,
    keyLocation: `${base}/${KEY}.txt`,
    urlList: urls,
  };

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });

  console.log(`IndexNow ${response.status} ${response.statusText} — ${urls.length} URLs submitted from ${base}`);
  if (!response.ok) {
    console.log(await response.text());
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
