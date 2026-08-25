import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
const errs = [];
p.on("pageerror", e => errs.push(e.message));
await p.goto("http://localhost:3000/contact", { waitUntil: "networkidle" });
await p.waitForTimeout(1500);

await p.fill("#name", "Test Person");
await p.fill("#email", "test@example.com");
await p.fill("#phone", "+1 555 000 1234");
await p.fill("#projectDetails", "Automated smoke test of the contact form submission path.");

const [resp] = await Promise.all([
  p.waitForResponse(r => r.url().includes("/api/contact"), { timeout: 20000 }),
  p.click('button[type="submit"]'),
]);
console.log("API status:", resp.status());
console.log("API body  :", (await resp.text()).slice(0, 200));

await p.waitForTimeout(1500);
const live = await p.locator('[aria-live="polite"]').innerText().catch(() => "");
console.log("UI feedback:", JSON.stringify(live.trim()));
console.log("page errors:", errs.length ? errs : "none");
await b.close();
