import { chromium } from "playwright";

const BASE = process.env.BASE || "http://localhost:3111";

const PAGES = [
  "/",
  "/about",
  "/contact",
  "/bootcamp",
  "/achievements",
  "/internships",
  "/hire-developer",
  "/hire-team",
  "/hourly-developer",
  "/project-based",
  "/support-help",
  "/open-support-ticket",
  "/privacy-policy",
  "/terms",
  "/services/ai-automation-agency",
  "/industries/ai-automation-for-healthcare",
  "/tools/n8n-automation-agency",
  "/use-cases/ai-voice-receptionist-development",
];

const browser = await chromium.launch();
const page = await browser.newPage();

const found = new Map(); // href -> Set of pages linking to it

for (const p of PAGES) {
  await page.goto(`${BASE}${p}`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(400);
  const hrefs = await page.$$eval("a[href]", (as) =>
    as
      .map((a) => a.getAttribute("href"))
      .filter((h) => h && h.startsWith("/") && !h.startsWith("//")),
  );
  for (const h of hrefs) {
    const clean = h.split("#")[0].split("?")[0];
    if (!clean) continue;
    if (!found.has(clean)) found.set(clean, new Set());
    found.get(clean).add(p);
  }
}
await browser.close();

console.log(`checking ${found.size} unique internal links\n`);
let broken = 0;
for (const [href, sources] of [...found].sort()) {
  const res = await fetch(`${BASE}${href}`, { redirect: "follow" });
  if (!res.ok) {
    broken++;
    console.log(`  ${res.status}  ${href}`);
    console.log(`        linked from: ${[...sources].join(", ")}`);
  }
}
console.log(`\n=== ${broken} broken internal link(s) ===`);
