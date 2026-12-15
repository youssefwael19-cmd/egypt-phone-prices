#!/usr/bin/env node
/**
 * refresh-prices.mjs
 *
 * Re-reads the price of every offer that has a product URL on a shop we can
 * read from Node. It updates data/prices.json and data/appliances.json.
 *
 * Rules (same as the site):
 * - Never invent a price.
 * - If a price cannot be read, keep the last good value and its date.
 * - Mark the offer "stale" only when the last good check is older than one day,
 *   so the page shows: السعر قديم — تحقق من المتجر.
 *
 * Usage:
 *   node scripts/refresh-prices.mjs            # update files
 *   node scripts/refresh-prices.mjs --dry-run  # report only, no writes
 *   node scripts/refresh-prices.mjs --only=phones
 *
 * Note: Jumia and Noon can block plain HTTP requests. When that happens this
 * script reports the failed offer and keeps the old value. To refresh blocked
 * shops, open the product URL in a real browser and copy the price by hand.
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pricesPath = path.join(root, "data", "prices.json");
const appliancesPath = path.join(root, "data", "appliances.json");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const onlyArg = args.find((a) => a.startsWith("--only="));
const only = onlyArg ? onlyArg.split("=")[1] : "all";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const today = new Date().toISOString().slice(0, 10);

function daysSince(iso) {
  const then = new Date(`${iso}T00:00:00Z`).getTime();
  return (Date.now() - then) / 86_400_000;
}

function cleanNumber(raw) {
  const value = Number(String(raw).replace(/[^\d.]/g, ""));
  return Number.isFinite(value) && value >= 200 ? value : null;
}

/** Read a price from the page HTML. No guess: only real markup values. */
function extractPrice(html) {
  const patterns = [
    /"price"\s*:\s*"?([0-9][0-9.,]{2,})"?/i,
    /itemprop=["']price["'][^>]*content=["']([0-9][0-9.,]{2,})["']/i,
    /content=["']([0-9][0-9.,]{2,})["'][^>]*itemprop=["']price["']/i,
    /data-price=["']([0-9][0-9.,]{2,})["']/i,
    /EGP\s*([0-9][0-9,]{2,}(?:\.[0-9]{1,2})?)/i,
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match) {
      const parsed = cleanNumber(match[1]);
      if (parsed) return parsed;
    }
  }
  return null;
}

async function fetchPrice(url) {
  if (!url || /\/search\//.test(url)) return { skipped: true };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20_000);
  try {
    const response = await fetch(url, {
      headers: {
        "user-agent": UA,
        accept: "text/html,application/xhtml+xml",
        "accept-language": "ar-EG,ar;q=0.9,en;q=0.8",
      },
      redirect: "follow",
      signal: controller.signal,
    });
    if (!response.ok) return { error: `HTTP ${response.status}` };
    const html = await response.text();
    const price = extractPrice(html);
    return price ? { price } : { error: "no price in markup" };
  } catch (error) {
    return { error: error.name === "AbortError" ? "timeout" : String(error.message || error) };
  } finally {
    clearTimeout(timer);
  }
}

async function updateOffers(offers, report) {
  for (const offer of offers) {
    const result = await fetchPrice(offer.url);
    if (result.skipped) continue;
    if (result.price) {
      if (result.price !== offer.price) {
        report.updated.push(`${offer.shop}: ${offer.price} -> ${result.price}`);
      } else {
        report.same.push(`${offer.shop}: ${result.price}`);
      }
      offer.price = result.price;
      offer.checked = today;
      offer.stale = false;
    } else {
      offer.stale = daysSince(offer.checked) >= 2;
      report.failed.push(`${offer.shop} (${offer.checked}): ${result.error}`);
    }
  }
}

async function main() {
  const prices = JSON.parse(await readFile(pricesPath, "utf8"));
  const appliances = JSON.parse(await readFile(appliancesPath, "utf8"));
  const report = { updated: [], same: [], failed: [] };

  if (only === "all" || only === "phones") {
    for (const phone of prices.phones) {
      await updateOffers(phone.offers, report);
    }
  }
  if (only === "all" || only === "appliances") {
    for (const category of appliances.categories) {
      for (const model of category.models) {
        await updateOffers(model.offers, report);
      }
    }
  }

  if (!dryRun) {
    if (only !== "appliances") {
      prices.meta.checked = today;
      await writeFile(pricesPath, `${JSON.stringify(prices, null, 2)}\n`);
    }
    if (only !== "phones") {
      appliances.meta.checked = today;
      await writeFile(appliancesPath, `${JSON.stringify(appliances, null, 2)}\n`);
    }
  }

  console.log(`updated: ${report.updated.length}`);
  report.updated.forEach((line) => console.log("  +", line));
  console.log(`unchanged: ${report.same.length}`);
  console.log(`failed (kept last good value): ${report.failed.length}`);
  report.failed.forEach((line) => console.log("  !", line));
  console.log(dryRun ? "dry run: no files written" : "files written");
  console.log("Reminder: refresh blocked shops in a browser, then edit the JSON by hand.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
