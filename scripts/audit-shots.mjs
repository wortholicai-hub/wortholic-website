import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "tmp-shots";
fs.mkdirSync(OUT, { recursive: true });

const B = process.env.BASE || "http://localhost:3000";
const PAGES = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      "/about",
      "/achievements",
      "/bootcamp",
      "/internships",
      "/support-help",
      "/open-support-ticket",
      "/terms",
      "/privacy-policy",
    ];

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });

for (const url of PAGES) {
  const name = url.replace(/^\//, "").replace(/\//g, "_") || "home";
  await p.goto(`${B}${url}`, { waitUntil: "networkidle" });
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `${OUT}/${name}.png` });
  console.log("captured", name);
}

await b.close();
