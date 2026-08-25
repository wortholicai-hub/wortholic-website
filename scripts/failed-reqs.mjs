import { chromium } from "playwright";
const B = process.env.BASE || "http://localhost:3111";
const PAGES = ["/","/about","/contact","/services","/terms","/services/ai-automation-agency"];
const b = await chromium.launch();
const failed = [];
for (const p of PAGES) {
  const ctx = await b.newContext(); const page = await ctx.newPage();
  page.on("response", r => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  page.on("requestfailed", r => failed.push(`FAILED ${r.url()}`));
  try { await page.goto(`${B}${p}`, {waitUntil:"networkidle", timeout:40000}); await page.waitForTimeout(1200); } catch(e){}
  await ctx.close();
}
await b.close();
console.log("distinct failing requests:");
[...new Set(failed)].forEach(f => console.log("   ", f));
