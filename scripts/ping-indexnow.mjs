/**
 * Tells IndexNow (Bing, Yandex and others) about every page in the sitemap.
 * Run it after a deploy:
 *
 *   npm run ping:indexnow
 *
 * It never runs inside a build, so a slow or failed ping cannot delay the site.
 */
import { readFileSync } from "node:fs";

const SITE_URL = (process.env.SITE_URL ?? "https://egypt-daily-prices.vercel.app").replace(/\/$/, "");
const KEY = "8f3c1d7a92b45e6c0d1f7a3b5e8c2d94";
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;

/** The key file must be live before the ping, otherwise the engines reject it. */
function localKey() {
  return readFileSync(new URL(`../public/${KEY}.txt`, import.meta.url), "utf8").trim();
}

async function loadUrls() {
  // Local page list first (works right after a deploy), sitemap as a cross-check.
  const sitemapXml = await fetch(`${SITE_URL}/sitemap.xml`).then((res) => {
    if (!res.ok) throw new Error(`sitemap ${res.status}`);
    return res.text();
  });
  return [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

async function main() {
  if (localKey() !== KEY) throw new Error("key file does not match the key");

  const urlList = await loadUrls();
  if (urlList.length === 0) throw new Error("no URLs in the sitemap");
  console.log(`sending ${urlList.length} URLs to IndexNow`);

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  const body = await res.text();
  console.log("status:", res.status, res.statusText, body ? `\n${body}` : "");
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow rejected the ping: ${res.status}`);
  }
  console.log("done:", urlList.length, "URLs submitted");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
