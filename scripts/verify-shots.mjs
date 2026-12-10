import { chromium } from "playwright";
import fs from "node:fs";
fs.mkdirSync("tmp-shots", { recursive: true });
const B = "http://localhost:3000";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
p.on("pageerror", e => errs.push(e.message));
p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });

// marquee must sit directly above "Industries We Serve"
await p.goto(`${B}/`, { waitUntil: "networkidle" });
await p.waitForTimeout(2500);
const ind = p.locator("text=Industries We Serve").first();
await ind.scrollIntoViewIfNeeded();
await p.evaluate(() => window.scrollBy(0, -620));
await p.waitForTimeout(1200);
await p.screenshot({ path: "tmp-shots/marquee-above-industries.png" });

for (const [name, url] of [["hire-developer","/hire-developer"],["contact","/contact"]]) {
  await p.goto(`${B}${url}`, { waitUntil: "networkidle" });
  await p.waitForTimeout(2000);
  await p.screenshot({ path: `tmp-shots/${name}.png` });
}
console.log("errors:", errs.length ? errs.slice(0,4) : "none");
await b.close();
