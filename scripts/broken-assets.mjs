import { chromium } from "playwright";
const B = process.env.BASE || "http://localhost:3000";
const PAGES = ["/","/about","/achievements","/bootcamp","/internships","/contact","/services","/industries","/tools","/use-cases","/terms","/support-help","/hire-developer","/services/ai-automation-agency","/industries/ai-automation-for-healthcare"];
const b = await chromium.launch();
const failed = [];
for (const p of PAGES) {
  const ctx = await b.newContext(); const page = await ctx.newPage();
  page.on("response", r => { if (r.status() >= 400 && !/_vercel\//.test(r.url())) failed.push(`${r.status()} ${r.url()}`); });
  try { await page.goto(`${B}${p}`, {waitUntil:"networkidle", timeout:45000}); await page.waitForTimeout(1500); } catch(e){}
  await ctx.close();
}
await b.close();
const u = [...new Set(failed)];
console.log(`broken assets across ${PAGES.length} pages: ${u.length}`);
u.slice(0,15).forEach(f => console.log("   ", f));
