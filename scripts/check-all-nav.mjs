import { chromium } from "playwright";

const BASE = process.env.BASE || "http://localhost:3111";

const browser = await chromium.launch();
const ctx = await browser.newContext();
const page = await ctx.newPage();

const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});

await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

// Collect every internal href reachable from the homepage (header + footer).
const hrefs = await page.$$eval("a[href]", (as) =>
  [...new Set(as.map((a) => a.getAttribute("href")))].filter(
    (h) => h && h.startsWith("/") && !h.startsWith("//") && !h.includes("#"),
  ),
);

console.log(`found ${hrefs.length} internal links to exercise\n`);

let bad = 0;
for (const href of hrefs) {
  const before = errors.length;
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);

  // Client-side navigation, the path that was broken.
  const link = page.locator(`a[href="${href}"]`).first();
  try {
    await link.click({ timeout: 8000 });
    await page.waitForTimeout(1800);
  } catch {
    console.log(`  SKIP ${href} (not clickable from home)`);
    continue;
  }

  const crashed = await page.locator("text=Application error").count();
  const fresh = errors.slice(before);
  if (crashed || fresh.length) {
    bad++;
    console.log(`  FAIL ${href}${crashed ? " <CRASH>" : ""}`);
    for (const e of [...new Set(fresh)].slice(0, 3)) console.log(`        ${e}`);
  } else {
    console.log(`  ok   ${href}`);
  }
}

await browser.close();
console.log(`\n=== ${bad} link(s) with client-side errors ===`);
