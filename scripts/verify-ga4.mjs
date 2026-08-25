import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage();
const hits = [];
const errs = [];
p.on("request", r => {
  const u = r.url();
  if (/googletagmanager|google-analytics|analytics\.google/.test(u)) hits.push(u);
});
p.on("console", m => { if (m.type()==="error") errs.push(m.text()); });
p.on("pageerror", e => errs.push(e.message));

await p.goto("https://wortholic.com/", { waitUntil: "networkidle" });
await p.waitForTimeout(5000);

// confirm gtag is actually initialised in the page context
const state = await p.evaluate(() => ({
  gtag: typeof window.gtag,
  dataLayer: Array.isArray(window.dataLayer) ? window.dataLayer.length : "absent",
}));

console.log("GA4 network requests:");
[...new Set(hits)].forEach(h => console.log("  ", h.slice(0, 130)));
console.log("\nwindow.gtag     :", state.gtag);
console.log("dataLayer items :", state.dataLayer);
console.log("console errors  :", errs.length ? [...new Set(errs)].slice(0,3) : "none");
await b.close();
