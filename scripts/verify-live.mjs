import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext();
const page = await ctx.newPage();
const hits = [];
const errs = [];
page.on("request", r => { if (/_vercel\/(insights|speed-insights)|googletagmanager/.test(r.url())) hits.push(r.url()); });
page.on("response", r => { if (/_vercel\/(insights|speed-insights)/.test(r.url())) hits.push(`  -> ${r.status()} ${r.url()}`); });
page.on("pageerror", e => errs.push(e.message));
page.on("console", m => { if (m.type()==="error") errs.push(m.text()); });

await page.goto("https://wortholic.com/", { waitUntil: "networkidle" });
await page.waitForTimeout(3000);
// exercise client-side nav, the path that used to crash
await page.getByRole("link", { name: "About", exact: true }).first().click();
await page.waitForTimeout(2500);
const crashed = await page.locator("text=Application error").count();

console.log("analytics requests:");
[...new Set(hits)].forEach(h => console.log("  ", h));
console.log("\nurl after nav:", page.url());
console.log("crash boundary:", crashed ? "YES" : "no");
console.log("page errors:", errs.length ? [...new Set(errs)].slice(0,4) : "none");
await b.close();
