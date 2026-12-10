import { chromium } from "playwright";
const B = process.env.BASE || "http://localhost:3111";
const PAGES = ["/","/about","/contact","/services","/industries","/tools","/use-cases","/terms","/support-help","/achievements","/bootcamp","/internships","/hire-developer","/services/ai-automation-agency","/industries/ai-automation-for-healthcare"];
const b = await chromium.launch();
const all = [];
for (const p of PAGES) {
  const ctx = await b.newContext(); const page = await ctx.newPage();
  page.on("pageerror", e => all.push(e.message));
  page.on("console", m => { if (m.type()==="error") all.push(m.text()); });
  try { await page.goto(`${B}${p}`, {waitUntil:"networkidle", timeout:40000}); await page.waitForTimeout(1200); } catch(e){ all.push("NAV "+e.message); }
  await ctx.close();
}
await b.close();
const vercel = all.filter(e => /_vercel\/(insights|speed-insights)/.test(e));
const other  = all.filter(e => !/_vercel\/(insights|speed-insights)/.test(e));
console.log("vercel-analytics-only errors (expected locally):", vercel.length);
console.log("OTHER errors:", other.length);
[...new Set(other)].slice(0,10).forEach(e => console.log("   -", e));
