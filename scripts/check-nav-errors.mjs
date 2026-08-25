import { chromium } from "playwright";

const BASE = process.env.BASE || "http://localhost:3111";
const LINKS = ["Achievements", "About", "Contact"];

const browser = await chromium.launch();
const ctx = await browser.newContext();
const page = await ctx.newPage();

const errors = [];
page.on("pageerror", (e) =>
  errors.push({ where: page.url(), msg: e.message, stack: e.stack }),
);
page.on("console", (m) => {
  if (m.type() === "error") errors.push({ where: page.url(), msg: m.text() });
});

await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
console.log("loaded homepage, errors so far:", errors.length);

for (const name of LINKS) {
  const before = errors.length;
  console.log(`\n--- clicking "${name}" ---`);
  try {
    await page.getByRole("link", { name, exact: true }).first().click();
    await page.waitForTimeout(2500);
  } catch (e) {
    console.log(`   click failed: ${e.message.split("\n")[0]}`);
  }

  const crashed = await page.locator("text=Application error").count();
  console.log(`   url now: ${page.url()}`);
  console.log(`   crash boundary visible: ${crashed > 0 ? "YES" : "no"}`);

  for (const e of errors.slice(before)) {
    console.log(`   ERROR: ${e.msg}`);
    if (e.stack) console.log(`   STACK: ${e.stack.split("\n").slice(0, 6).join("\n          ")}`);
  }

  // back to home for the next link
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
}

await browser.close();
console.log(`\n=== total errors captured: ${errors.length}`);
