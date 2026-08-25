import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE || "http://localhost:3000";
fs.mkdirSync("tmp-shots", { recursive: true });

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });

const errs = [];
p.on("pageerror", (e) => errs.push(e.message));
p.on("console", (m) => {
  if (m.type() === "error") errs.push(m.text());
});
const failed = [];
p.on("requestfailed", (r) => failed.push(r.url()));
p.on("response", (r) => {
  if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
});

await p.goto(`${BASE}/`, { waitUntil: "networkidle" });
await p.waitForTimeout(2500);
await p.screenshot({
  path: "tmp-shots/header.png",
  clip: { x: 0, y: 0, width: 1440, height: 130 },
});

await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await p.waitForTimeout(2500);
await p.screenshot({ path: "tmp-shots/footer.png" });

console.log("console/page errors:", errs.length ? errs.slice(0, 5) : "none");
console.log("failed requests:", failed.length ? failed.slice(0, 8) : "none");
await b.close();
