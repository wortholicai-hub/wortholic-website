import { chromium } from "playwright";

const BASE = process.env.BASE || "http://localhost:3111";
const PATHS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      "/",
      "/about",
      "/contact",
      "/bootcamp",
      "/achievements",
      "/internships",
      "/hire-developer",
      "/hire-team",
      "/hourly-developer",
      "/project-based",
      "/support-help",
      "/services/ai-automation-agency",
      "/industries/ai-automation-for-healthcare",
      "/tools/n8n-automation-agency",
      "/use-cases/ai-voice-receptionist-development",
    ];

const browser = await chromium.launch();
let failures = 0;

for (const path of PATHS) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const errors = [];

  page.on("pageerror", (e) => errors.push(`PAGEERROR: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`CONSOLE: ${m.text()}`);
  });

  try {
    await page.goto(`${BASE}${path}`, {
      waitUntil: "networkidle",
      timeout: 45000,
    });
    await page.waitForTimeout(1500);
  } catch (e) {
    errors.push(`NAV: ${e.message}`);
  }

  const crashed = await page
    .locator("text=Application error")
    .count()
    .catch(() => 0);

  const status = errors.length || crashed ? "FAIL" : "ok";
  if (status === "FAIL") failures++;
  console.log(`\n=== ${path} [${status}]${crashed ? " <APP CRASH BOUNDARY>" : ""}`);
  for (const e of [...new Set(errors)].slice(0, 6)) console.log(`   ${e}`);

  await ctx.close();
}

await browser.close();
console.log(`\n---\n${failures} of ${PATHS.length} pages had client-side errors.`);
