import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://localhost:3111";
const OUT = "tmp-shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

// Hero (now carries the tech marquee)
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.waitForTimeout(2000);
await page.screenshot({ path: `${OUT}/1-hero.png` });

// Agile process section
const process = page.locator("#process");
await process.scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
await process.screenshot({ path: `${OUT}/2-process.png` });

// About page: the rebuilt filter
await page.goto(`${BASE}/about`, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
const filter = page.locator("text=Explore our solutions").first();
await filter.scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/3-filter.png` });

// Filter interaction: click "Industries"
await page.getByRole("tab", { name: /Industries/ }).click();
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/4-filter-industries.png` });

await browser.close();
console.log("done");
